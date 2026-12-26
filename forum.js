/* CriticGaming forum — uses the site's existing Supabase session. */
(() => {
  "use strict";
  const host = document.getElementById("cg-forum");
  if (!host) return;
  const tr = (es,en) => document.documentElement.lang === "en" ? en : es;
  const cats = [
    ["general","Debate general","General discussion"],["pc","PC, hardware y rendimiento","PC, hardware and performance"],
    ["ps5","PlayStation 5","PlayStation 5"],["switch2","Nintendo Switch 2","Nintendo Switch 2"],
    ["xbox","Xbox","Xbox"],["reviews","Reseñas y recomendaciones","Reviews and recommendations"],
    ["contests","Concursos y sorteos","Contests and giveaways"],["suggestions","Sugerencias para CriticGaming","CriticGaming suggestions"]
  ];
  const catName = id => {const c=cats.find(x=>x[0]===id);return c?tr(c[1],c[2]):id;};
  const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
  const btn=(text,action,primary=false)=>{const b=node("button",text,primary?"cg-join-button":"cg-forum-button");b.type="button";b.addEventListener("click",action);return b;};
  const date=d=>new Date(d).toLocaleString(tr("es-ES","en-GB"),{dateStyle:"medium",timeStyle:"short"});
  let client,user=null,category="",selected=null,page=0,replyPage=0,revision=0;
  const limit=20;
  const failure=()=>tr("No se pudo completar la operación. Inténtalo de nuevo.","The operation could not be completed. Please try again.");
  function field(form,label,tag,maximum,min=1){
    const l=node("label",label),f=node(tag);if(tag==="input")f.type="text";if(tag==="textarea")f.rows=5;
    f.required=true;f.maxLength=maximum;f.minLength=min;l.append(f);form.append(l);return f;
  }
  async function authors(rows){
    const ids=[...new Set(rows.map(r=>r.user_id))];
    if(!ids.length)return new Map();
    const [p,f]=await Promise.all([client.from("cg_profiles").select("user_id,alias").in("user_id",ids),client.from("cg_founders").select("user_id,founder_number").in("user_id",ids)]);
    const m=new Map((p.data||[]).map(x=>[x.user_id,{alias:x.alias}]));
    (f.data||[]).forEach(x=>{if(m.has(x.user_id))m.get(x.user_id).founder=x.founder_number;});
    return m;
  }
  function meta(r,map){
    const a=map.get(r.user_id)||{},m=node("p",a.alias||tr("Miembro","Member"),"cg-forum-meta");
    if(a.founder)m.append(typeof cgFounderBadge==="function"?cgFounderBadge(a.founder):node("span"," ★ "+tr("Fundador","Founding member")+" #"+String(a.founder).padStart(3,"0")));
    m.append(document.createTextNode(" · "+date(r.created_at)));return m;
  }
  function removeButton(r,table,topic=false){
    if(!user||(user.id!==r.user_id&&String(user.email).toLowerCase()!=="press@criticgaming.com"))return null;
    return btn(tr("Eliminar","Delete"),async e=>{
      if(!confirm(topic?tr("¿Eliminar el tema y todas sus respuestas?","Delete this topic and all its replies?"):tr("¿Eliminar esta respuesta?","Delete this reply?")))return;
      const b=e.currentTarget;b.disabled=true;
      try{const x=await client.from(table).delete().eq("id",r.id).select("id");if(x.error||!x.data?.length)throw Error();if(topic){selected=null;page=0;}await draw();}catch{alert(failure());b.disabled=false;}
    });
  }
  async function ensureProfile(form){
    if(!user?.email_confirmed_at)throw Error("auth");
    const q=await client.from("cg_profiles").select("alias").eq("user_id",user.id).maybeSingle();
    if(q.error)throw q.error;if(q.data)return;
    const alias=form.querySelector("[data-forum-alias]")?.value.trim();
    if(!alias||alias.length<2||alias.includes("@"))throw Error("alias");
    const x=await client.from("cg_profiles").insert({user_id:user.id,alias});if(x.error)throw x.error;
  }
  async function composer(parent,topic,rev){
    if(!user?.email_confirmed_at){
      const p=node("p",tr("Inicia sesión o regístrate gratis para participar.","Sign in or register for free to join the conversation."));
      const login=btn(tr("Iniciar sesión","Sign in"),()=>openCommunityAccount(login,false),true);
      const join=btn(tr("Crear cuenta","Create account"),()=>openCommunityAccount(join,true));
      const row=node("div",null,"cg-forum-actions");row.append(login,join);parent.append(p,row);return;
    }
    const form=node("form",null,"cg-forum-form");
    form.append(node("h3",topic?tr("Responder al tema","Reply to topic"):tr("Crear un tema","Create a topic")));
    const profile=await client.from("cg_profiles").select("alias").eq("user_id",user.id).maybeSingle();
    if(rev!==revision)return;
    if(profile.error){parent.append(node("p",failure()));return;}
    if(!profile.data){const a=field(form,tr("Tu alias público (no uses tu correo)","Your public alias (not your email)"),"input",40,2);a.dataset.forumAlias="1";a.pattern="[^@]+";}
    let c,t;
    if(!topic){
      const l=node("label",tr("Categoría","Category"));c=node("select");
      cats.forEach(x=>{const o=node("option",catName(x[0]));o.value=x[0];c.append(o);});c.value=category||"general";l.append(c);form.append(l);
      t=field(form,tr("Título","Title"),"input",120,3);
    }
    const body=field(form,tr("Mensaje","Message"),"textarea",4000);
    const submit=node("button",tr("Publicar","Publish"),"cg-join-button");submit.type="submit";
    const status=node("p","");status.setAttribute("role","status");form.append(submit,status);
    form.addEventListener("submit",async e=>{
      e.preventDefault();if(!body.value.trim()||(!topic&&t.value.trim().length<3)){status.textContent=tr("Completa los campos.","Complete the fields.");return;}
      submit.disabled=true;
      try{await ensureProfile(form);const result=topic?await client.from("cg_forum_replies").insert({topic_id:topic.id,body:body.value.trim()}):await client.from("cg_forum_topics").insert({category:c.value,title:t.value.trim(),body:body.value.trim()}).select("id").single();
        if(result.error)throw result.error;
        if(!topic){category=c.value;selected=result.data.id;replyPage=0;}else{const count=await client.from("cg_forum_replies").select("id",{count:"exact",head:true}).eq("topic_id",topic.id);if(!count.error)replyPage=Math.max(0,Math.ceil(count.count/limit)-1);}
        await draw();
      }catch{status.textContent=failure();submit.disabled=false;}
    });
    parent.append(form);
  }
  function pagination(parent,n,p,set){
    const row=node("div",null,"cg-forum-actions");
    if(p>0)row.append(btn(tr("Anterior","Previous"),()=>{set(p-1);draw();}));
    if(n>(p+1)*limit)row.append(btn(tr("Siguiente","Next"),()=>{set(p+1);draw();}));
    parent.append(row);
  }
  async function draw(){
    const rev=++revision;host.replaceChildren();
    const heading=node("h2",tr("Comunidad CriticGaming · Foro","CriticGaming Community · Forum"));heading.id="cg-forum-title";host.append(heading,node("p",tr("Habla de videojuegos, comparte tus experiencias y conoce a otros jugadores. Respeta a los demás y evita el spam.","Talk about games, share your experiences and meet other players. Respect others and avoid spam.")));
    const account=node("div",null,"cg-forum-actions");
    if(user)account.append(node("span",tr("Sesión iniciada","Signed in")),btn(tr("Cerrar sesión","Sign out"),async()=>{const r=await client.auth.signOut();if(r.error)alert(failure());}));
    account.append(btn(tr("Actualizar","Refresh"),()=>draw()));host.append(account);
    const main=node("div"),status=node("p",tr("Cargando…","Loading…"));status.setAttribute("role","status");host.append(main,status);
    try{
      if(!client)throw Error();
      if(selected){
        main.append(btn(tr("← Todos los temas","← All topics"),()=>{selected=null;replyPage=0;draw();}));
        const [q,r]=await Promise.all([client.from("cg_forum_topics").select("*").eq("id",selected).maybeSingle(),client.from("cg_forum_replies").select("*",{count:"exact"}).eq("topic_id",selected).order("created_at",{ascending:true}).order("id").range(replyPage*limit,(replyPage+1)*limit-1)]);
        if(rev!==revision)return;if(q.error||r.error)throw Error();if(!q.data){selected=null;draw();return;}
        const topic=q.data,map=await authors([topic,...r.data]);if(rev!==revision)return;
        status.remove();const post=node("article",null,"cg-forum-post");post.append(node("p",catName(topic.category),"cg-forum-meta"),node("h3",topic.title),meta(topic,map),node("p",topic.body,"cg-forum-body"));const del=removeButton(topic,"cg_forum_topics",true);if(del)post.append(del);main.append(post,node("h3",tr("Respuestas","Replies")+" ("+r.count+")"));
        if(!r.data.length)main.append(node("p",tr("Todavía no hay respuestas.","No replies yet.")));
        r.data.forEach(x=>{const a=node("article",null,"cg-forum-post");a.append(meta(x,map),node("p",x.body,"cg-forum-body"));const d=removeButton(x,"cg_forum_replies");if(d)a.append(d);main.append(a);});
        pagination(main,r.count,replyPage,n=>replyPage=n);await composer(main,topic,rev);
      }else{
        const filters=node("div",null,"cg-forum-categories");
        [["",tr("Todos","All")],...cats.map(x=>[x[0],catName(x[0])])].forEach(([id,label])=>{const b=btn(label,()=>{category=id;page=0;draw();});b.setAttribute("aria-pressed",String(category===id));filters.append(b);});main.append(filters);
        let q=client.from("cg_forum_topics").select("*",{count:"exact"}).order("created_at",{ascending:false}).order("id").range(page*limit,(page+1)*limit-1);if(category)q=q.eq("category",category);
        const r=await q;if(rev!==revision)return;if(r.error)throw r.error;
        const map=await authors(r.data);if(rev!==revision)return;status.remove();
        if(!r.data.length)main.append(node("p",tr("Todavía no hay temas en esta sección. ¡Abre el primero!","No topics in this section yet. Start the first one!")));
        r.data.forEach(x=>{const a=node("article",null,"cg-forum-post"),b=btn(x.title,()=>{selected=x.id;replyPage=0;draw();});b.classList.add("cg-forum-title");a.append(node("p",catName(x.category),"cg-forum-meta"),b,meta(x,map),node("p",x.body.slice(0,180)+(x.body.length>180?"…":""),"cg-forum-body"));main.append(a);});
        pagination(main,r.count,page,n=>page=n);await composer(main,null,rev);
      }
    }catch(error){console.warn("CriticGaming forum query:",error);if(rev===revision){if(!status.isConnected)host.append(status);status.textContent=failure();}}
  }
  // Render the forum without waiting for the authentication session.
  let starting=false;
  async function start(){
    if(starting)return;
    starting=true;
    try{
      let pending;
      try{pending=cgClient;}catch{}
      if(!pending){
        pending=import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.102.0/+esm").then(({createClient})=>createClient("https://ubijglfhkekcileqgpcw.supabase.co","sb_publishable_MwujzScUGGI_C-LskxI_zQ_ie0Blktt"));
      }
      client=await Promise.race([pending,new Promise((_,reject)=>setTimeout(()=>reject(Error("Connection timeout")),12000))]);
      if(!client)throw Error("Connection unavailable");
      client.auth.onAuthStateChange((_event,session)=>{
        const next=session?.user||null;
        const changed=next?.id!==user?.id||next?.email_confirmed_at!==user?.email_confirmed_at;
        user=next;if(changed)setTimeout(draw,0);
      });
      draw();
    }catch(error){
      console.warn("CriticGaming forum initialization:",error);
      host.replaceChildren(node("h2",tr("Comunidad CriticGaming · Foro","CriticGaming Community · Forum")),node("p",tr("No se pudo conectar con el foro. Pulsa Reintentar.","Unable to connect to the forum. Press Retry.")),btn(tr("Reintentar","Retry"),start,true));
    }finally{starting=false;}
  }
  new MutationObserver(()=>{if(client)draw();else if(!starting)start();}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  start();
})();
