(() => {
  "use strict";
  const config = window.CG_COMMUNITY_CONFIG || {};
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.url || "") || !config.publishableKey) return;
  const clientPromise = import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm").then(m =>
    m.createClient(config.url, config.publishableKey));
  const tr = (es, en) => document.documentElement.lang === "en" ? en : es;
  const node = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const button = (text, fn) => {
    const b = node("button", text, "close-button");
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  };
  const field = (label, input) => {
    const n = node("label", label);
    n.append(input); return n;
  };
  const report = (n, message) => { n.textContent = message; };
  const failed = () => tr("No se pudo completar la operación. Inténtalo de nuevo.", "Could not complete the action. Please try again.");
  const redirect = () => location.origin + location.pathname;
  function authForm(host, client) {
    const form = node("form", null, "comment-form");
    const email = node("input");
    email.type = "email"; email.required = true; email.autocomplete = "email";
    const submit = node("button", tr("Registrarse / iniciar sesión", "Sign up / sign in"), "close-button");
    submit.type = "submit";
    const msg = node("p"); msg.setAttribute("role", "status");
    form.append(field(tr("Correo electrónico (privado)", "Email (private)"), email),
      node("p", tr("Te enviaremos un enlace de acceso. Tu correo nunca aparece en las reseñas.", "We will email you a sign-in link. Your email never appears in reviews."), "review-kicker"), submit, msg);
    form.addEventListener("submit", async e => {
      e.preventDefault(); submit.disabled = true;
      try {
        const {error} = await client.auth.signInWithOtp({email: email.value.trim(), options: {emailRedirectTo: redirect()}});
        if (error) throw error;
        report(msg, tr("Revisa tu correo y abre el enlace para entrar.", "Check your inbox and open the sign-in link."));
      } catch { report(msg, failed()); } finally { submit.disabled = false; }
    });
    if (config.googleEnabled) form.append(button(tr("Continuar con Google", "Continue with Google"), async () => {
      try {
        const {error} = await client.auth.signInWithOAuth({provider:"google", options:{redirectTo:redirect()}});
        if (error) throw error;
      } catch { report(msg, failed()); }
    }));
    host.append(form);
  }
  async function mount(game, host) {
    host.replaceChildren(node("h3", tr("Reseñas de la comunidad", "Community reviews"), "comments-title"));
    const status = node("p", tr("Cargando…", "Loading…"), "review-kicker");
    status.setAttribute("role","status"); host.append(status);
    try {
      const client = await clientPromise;
      const {data: {session}, error: authError} = await client.auth.getSession();
      if (authError) throw authError;
      const user = session?.user;
      const results = await Promise.all([
        client.rpc("cg_review_summary", {p_game:game.id}),
        client.from("cg_reviews").select("nickname,score,body,updated_at").eq("game_id",game.id).eq("status","approved").order("updated_at",{ascending:false}).limit(50),
        user ? client.from("cg_reviews").select("nickname,score,body,status").eq("game_id",game.id).eq("user_id",user.id).maybeSingle() : Promise.resolve({data:null,error:null})
      ]);
      if (results.some(r => r.error)) throw new Error("load");
      const summary = results[0].data?.[0];
      const reviews = results[1].data || [];
      const own = results[2].data;
      if (!host.isConnected) return;
      status.textContent = summary?.review_count > 0
        ? tr("Nota de la comunidad: ", "Community score: ") + Number(summary.average_score).toLocaleString(document.documentElement.lang,{maximumFractionDigits:1}) + "/10 · " + summary.review_count + tr(" reseñas", " reviews")
        : tr("Todavía no hay reseñas aprobadas.", "No approved reviews yet.");
      reviews.forEach(r => {
        const article = node("article",null,"comment");
        const header = node("div",null,"comment-head");
        header.append(node("p",Number(r.score).toLocaleString(document.documentElement.lang)+"/10","reader-score"),
          node("p",r.nickname + " · " + new Date(r.updated_at).toLocaleDateString(document.documentElement.lang),"comment-meta"));
        article.append(header,node("p",r.body,"comment-text")); host.append(article);
      });
      if (Number(summary?.review_count) > 50) host.append(node("p",tr("Mostrando las 50 reseñas más recientes.", "Showing the 50 newest reviews.")));
      const legacy = typeof commentsFor === "function" ? commentsFor(game.id) : [];
      if (legacy.length) {
        host.append(node("h4",tr("Reseñas anteriores (GitHub)","Previous reviews (GitHub)")));
        host.append(node("p",tr("Estas reseñas históricas no cuentan en la nueva media.","These historical reviews are not included in the new average."),"review-kicker"));
        for (const r of legacy) {
          const article = node("article",null,"comment");
          article.append(node("p",r.name || tr("Anónimo","Anonymous"),"comment-meta"));
          if (Number.isFinite(r.score) && r.score >= 0 && r.score <= 10) article.append(node("p",r.score+"/10","reader-score"));
          article.append(node("p",r.text,"comment-text")); host.append(article);
        }
      }
      if (!user) { authForm(host,client); return; }
      const form = node("form",null,"comment-form");
      const name = node("input"); name.required = true; name.minLength = 2; name.maxLength = 40; name.autocomplete = "nickname"; name.value = own?.nickname || "";
      const score = node("input"); score.type = "number"; score.min = "0"; score.max = "10"; score.step = "0.1"; score.required = true; score.value = own?.score ?? "";
      const body = node("textarea"); body.rows = 4; body.minLength = 10; body.maxLength = 600; body.required = true; body.value = own?.body || "";
      const msg = node("p"); msg.setAttribute("role","status");
      const submit = node("button", own ? tr("Guardar cambios", "Save changes") : tr("Enviar reseña", "Submit review"), "close-button"); submit.type = "submit";
      const states = {pending:tr("Pendiente de moderación", "Pending moderation"),approved:tr("Publicada", "Published"),rejected:tr("No aprobada", "Not approved")};
      if (own) form.append(node("p", states[own.status], "review-kicker"));
      form.append(field(tr("Nombre público", "Public nickname"),name),field(tr("Nota (0–10)", "Score (0–10)"),score),field(tr("Tu reseña", "Your review"),body),
        node("p",tr("Una reseña por juego. Las reseñas y sus cambios se moderan antes de publicarse. No incluyas datos personales ni insultos.", "One review per game. Reviews and edits are moderated before publication. Do not include personal data or abuse."),"review-kicker"),submit,msg);
      form.addEventListener("submit", async e => {
        e.preventDefault(); submit.disabled = true;
        try {
          const values = {nickname:name.value.trim(),score:Number(score.value),body:body.value.trim()};
          const query = client.from("cg_reviews");
          const result = own ? await query.update(values).eq("user_id",user.id).eq("game_id",game.id).select("status").single()
            : await query.insert({...values,game_id:game.id}).select("status").single();
          if (result.error) throw result.error;
          await mount(game,host);
        } catch { report(msg,failed()); } finally { submit.disabled = false; }
      });
      if (own) form.append(button(tr("Eliminar mi reseña","Delete my review"), async () => {
        if (!confirm(tr("¿Eliminar tu reseña?", "Delete your review?"))) return;
        try {
          const {error} = await client.from("cg_reviews").delete().eq("game_id",game.id).eq("user_id",user.id);
          if (error) throw error; await mount(game,host);
        } catch { report(msg,failed()); }
      }));
      host.append(form);
    } catch { status.textContent = failed(); }
  }
  window.CGCommunity = {mount};
  const account = node("dialog");
  account.setAttribute("aria-label","CriticGaming account");
  const accountBody = node("article");
  accountBody.style.padding = "1.5rem";
  account.append(accountBody); document.body.append(account);
  async function drawAccount() {
    accountBody.replaceChildren(node("h2",tr("Mi cuenta", "My account")),button(tr("Cerrar", "Close"),()=>account.close()));
    const msg = node("p"); msg.setAttribute("role","status"); accountBody.append(msg);
    try {
      const client = await clientPromise;
      const {data:{session},error} = await client.auth.getSession();
      if (error) throw error;
      if (!session) { authForm(accountBody,client); return; }
      accountBody.append(node("p",session.user.email || ""));
      accountBody.append(button(tr("Cerrar sesión","Sign out"),async()=>{
        const {error} = await client.auth.signOut();
        if (error) report(msg,failed()); else await drawAccount();
      }));
      const {data,error:reviewError} = await client.from("cg_reviews").select("game_id,score,status").eq("user_id",session.user.id).order("updated_at",{ascending:false});
      if (reviewError) throw reviewError;
      accountBody.append(node("h3",tr("Mis reseñas","My reviews")));
      const states = {pending:tr("Pendiente","Pending"),approved:tr("Publicada","Published"),rejected:tr("No aprobada","Not approved")};
      for (const r of data || []) {
        const game = typeof GAMES !== "undefined" ? GAMES.find(g=>g.id===r.game_id) : null;
        if (!game) continue;
        accountBody.append(button(game.title+" · "+r.score+"/10 · "+states[r.status],()=>{
          account.close();
          if (typeof openReview === "function") openReview(game,accountButton);
        }));
      }
      accountBody.append(node("p",tr("Para eliminar tu cuenta o ejercer tus derechos de privacidad, escribe a Press@criticgaming.com.", "To delete your account or exercise privacy rights, email Press@criticgaming.com.")));
    } catch { report(msg,failed()); }
  }
  const accountButton = button(tr("Mi cuenta","My account"),()=>{ if (!account.open) account.showModal(); drawAccount(); });
  document.querySelector(".site-tools")?.prepend(accountButton);
  new MutationObserver(()=>{ accountButton.textContent = tr("Mi cuenta","My account"); if(account.open) drawAccount(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  clientPromise.catch(()=>{ accountButton.title = failed(); });
})();
