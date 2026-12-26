/* CriticGaming forum — uses the site's existing Supabase session. */
(() => {
  "use strict";
  const host = document.getElementById("cg-forum");
  if (!host) return;
  const tr = (es,en) => document.documentElement.lang === "en" ? en : es;
  const cats = [
    ["general","Debate","Discussion"],
    ["reviews","Ranking","Ranking"],
    ["suggestions","Sugerencias","Suggestions"]
  ];
  // Keep the existing database category IDs and include any legacy discussions.
  const debateCategories = ["general","pc","ps5","switch2","xbox","contests"];
  const catName = id => {const c=cats.find(x=>x[0]===(debateCategories.includes(id)?"general":id));return c?tr(c[1],c[2]):id;};
  const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
  const btn=(text,action,primary=false)=>{const b=node("button",text,primary?"cg-join-button":"cg-forum-button");b.type="button";b.addEventListener("click",action);return b;};
  const date=d=>new Date(d).toLocaleString(tr("es-ES","en-GB"),{dateStyle:"medium",timeStyle:"short"});
  let client,user=null,category=null,selected=null,page=0,replyPage=0,revision=0,composing=false;
  const limit=20;
  let boardSort="recent";
  const boardImages={
    general:"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3335310/5582eceba79cd68b39dea18b87376e83ed798a2e/capsule_616x353.jpg",
    reviews:"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1295660/header.jpg",
    suggestions:"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/633360/header.jpg"
  };
  const replyCount=topic=>topic.cg_forum_replies?.[0]?.count??0;

  async function boardTopics(rev){
    const query=()=>{
      let result=client.from("cg_forum_topics").select("*,cg_forum_replies(count)",{count:"exact"})
        .order("created_at",{ascending:false}).order("id");
      if(category==="general")result=result.in("category",debateCategories);
      else if(category)result=result.eq("category",category);
      return result;
    };
    if(boardSort==="recent")return query().range(page*limit,(page+1)*limit-1);
    const topics=[];
    for(let offset=0;;offset+=200){
      const result=await query().range(offset,offset+199);
      if(result.error||rev!==revision)return result;
      topics.push(...result.data);
      if(topics.length>=result.count||!result.data.length)break;
    }
    const ordered=boardSort==="popular"
      ?topics.sort((a,b)=>replyCount(b)-replyCount(a))
      :topics.filter(topic=>replyCount(topic)===0);
    return {data:ordered.slice(page*limit,(page+1)*limit),count:ordered.length};
  }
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
    const a=map.get(r.user_id)||{},name=a.alias||tr("Miembro","Member"),m=node("div",null,"cg-forum-meta cg-forum-author"); const avatar=node("span",Array.from(name.trim())[0]?.toUpperCase()||"?","cg-forum-avatar");avatar.setAttribute("aria-hidden","true");m.append(avatar,node("strong",name));
    if(a.founder)m.append(typeof cgFounderBadge==="function"?cgFounderBadge(a.founder):node("span"," ★ "+tr("Fundador","Founding member")+" #"+String(a.founder).padStart(3,"0")));
    m.append(node("time",date(r.created_at)));return m;
  }
  async function likes(ids){
    const totals=new Map(),mine=new Set();if(!ids.length)return {totals,mine};
    try{const [a,b]=await Promise.all([client.from("cg_forum_like_counts").select("topic_id,total").in("topic_id",ids),user?client.from("cg_forum_likes").select("topic_id").in("topic_id",ids):Promise.resolve({data:[]})]);
      if(a.error||b.error)throw Error();ids.forEach(id=>totals.set(id,0));(a.data||[]).forEach(x=>totals.set(x.topic_id,Number(x.total)));(b.data||[]).forEach(x=>mine.add(x.topic_id));}catch{}
    return {totals,mine};
  }
  function likeButton(id,data){
    if(!data.totals.has(id))return null;
    const label=()=> "♥ "+data.totals.get(id)+" "+tr("Me gusta","Likes");
    const b=btn(label(),async()=>{
      if(!user?.email_confirmed_at){if(typeof openCommunityAccount==="function")openCommunityAccount(b,false);else alert(tr("Inicia sesión para votar.","Sign in to vote."));return;}
      b.disabled=true;
      try{const liked=data.mine.has(id),q=liked?await client.from("cg_forum_likes").delete().eq("topic_id",id).eq("user_id",user.id):await client.from("cg_forum_likes").insert({topic_id:id});
        if(q.error)throw q.error;const fresh=await likes([id]);if(!fresh.totals.has(id))throw Error();data.totals.set(id,fresh.totals.get(id));if(fresh.mine.has(id))data.mine.add(id);else data.mine.delete(id);b.textContent=label();b.setAttribute("aria-pressed",String(data.mine.has(id)));
      }catch{alert(failure());}finally{b.disabled=false;}
    });b.classList.add("cg-community-like");b.setAttribute("aria-pressed",String(data.mine.has(id)));return b;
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
        if(!topic){category=c.value;selected=result.data.id;replyPage=0;composing=false;}else{const count=await client.from("cg_forum_replies").select("id",{count:"exact",head:true}).eq("topic_id",topic.id);if(!count.error)replyPage=Math.max(0,Math.ceil(count.count/limit)-1);}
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
    const shell=node("div",null,"cg-discord-shell"),rail=node("aside",null,"cg-discord-rail"),side=node("aside",null,"cg-discord-sidebar"),pane=node("div",null,"cg-discord-pane");
    const logo=node("span","CG","cg-discord-logo");logo.setAttribute("aria-label","CriticGaming");rail.append(logo,node("span",null,"cg-discord-rule"));const home=btn("⌂",()=>{category=null;selected=null;composing=false;page=0;draw();});home.title=tr("Inicio de la comunidad","Community home");home.setAttribute("aria-label",home.title);home.classList.add("cg-discord-home");rail.append(home);
    const heading=node("h2","CriticGaming","cg-discord-server");heading.id="cg-forum-title";side.append(heading,node("p",tr("COMUNIDAD","COMMUNITY"),"cg-discord-section-label"));
    const filters=node("nav",null,"cg-forum-categories");filters.setAttribute("aria-label",tr("Categorías del foro","Forum categories"));
    const channels=[[null,tr("inicio","home")],...cats.map(([id])=>[id,catName(id).toLowerCase()])];
    channels.forEach(([id,label])=>{const b=btn("",()=>{category=id;selected=null;composing=false;page=0;replyPage=0;draw();});b.classList.add("cg-discord-channel");b.setAttribute("aria-pressed",String(category===id));b.append(node("span","#","cg-discord-hash"),node("span",label));filters.append(b);});side.append(filters);
    const account=node("div",null,"cg-discord-account");if(user){account.append(node("span",tr("● Conectado","● Online"),"cg-discord-online"),btn(tr("Cerrar sesión","Sign out"),async()=>{const r=await client.auth.signOut();if(r.error)alert(failure());}));}else{const login=btn(tr("Iniciar sesión","Sign in"),()=>openCommunityAccount(login,false));const join=btn(tr("Registrarse","Register"),()=>openCommunityAccount(join,true));account.append(login,join);}side.append(account);
    const hero=node("header",null,"cg-community-hero"),copy=node("div",null,"cg-discord-heading");copy.append(node("span","#","cg-discord-hash"),node("strong",selected?tr("Conversación","Conversation"):category?catName(category).toLowerCase():tr("inicio","home")));hero.append(copy);const actions=node("div",null,"cg-discord-toolbar");const refresh=btn("↻",()=>draw());refresh.title=tr("Actualizar","Refresh");refresh.setAttribute("aria-label",refresh.title);actions.append(refresh);if(!selected)actions.append(btn(composing?tr("Cancelar","Cancel"):tr("+ Nuevo tema","+ New post"),()=>{composing=!composing;draw();},true));hero.append(actions);pane.append(hero);
    const main=node("div",null,"cg-discord-content"),status=node("p",tr("Cargando…","Loading…"),"cg-discord-status");status.setAttribute("role","status");pane.append(main,status);shell.append(rail,side,pane);host.append(shell);
    try{
      if(!client)throw Error();
      if(selected){
        main.append(btn(tr("← Conversaciones","← Conversations"),()=>{selected=null;replyPage=0;composing=false;draw();}));
        const [q,r]=await Promise.all([client.from("cg_forum_topics").select("*").eq("id",selected).maybeSingle(),client.from("cg_forum_replies").select("*",{count:"exact"}).eq("topic_id",selected).order("created_at",{ascending:true}).order("id").range(replyPage*limit,(replyPage+1)*limit-1)]);
        if(rev!==revision)return;if(q.error||r.error)throw Error();if(!q.data){selected=null;draw();return;}
        const topic=q.data,[map,votes]=await Promise.all([authors([topic,...r.data]),likes([topic.id])]);if(rev!==revision)return;
        status.remove();const post=node("article",null,"cg-forum-post");post.append(node("p",catName(topic.category),"cg-forum-meta"),node("h3",topic.title),meta(topic,map),node("p",topic.body,"cg-forum-body"));const like=likeButton(topic.id,votes);if(like){const footer=node("div",null,"cg-community-footer");footer.append(like);post.append(footer);}const del=removeButton(topic,"cg_forum_topics",true);if(del)post.append(del);main.append(post,node("h3",tr("Respuestas","Replies")+" ("+r.count+")"));
        if(!r.data.length)main.append(node("p",tr("Todavía no hay respuestas.","No replies yet.")));
        r.data.forEach(x=>{const a=node("article",null,"cg-forum-post cg-discord-reply");a.append(meta(x,map),node("p",x.body,"cg-forum-body"));const d=removeButton(x,"cg_forum_replies");if(d)a.append(d);main.append(a);});
        pagination(main,r.count,replyPage,n=>replyPage=n);await composer(main,topic,rev);if(rev!==revision)return;const reply=main.querySelector(".cg-forum-form textarea");if(reply){const b=btn(tr("Responder","Reply"),()=>{reply.focus();reply.scrollIntoView({block:"center",behavior:"smooth"});},true);post.append(b);}
      }else{
        if(composing){const panel=node("div",null,"cg-community-compose");main.append(panel);await composer(panel,null,rev);if(rev!==revision)return;}const listhead=node("div",null,"cg-community-listhead");listhead.append(node("h3",category?catName(category):tr("Últimas conversaciones","Latest conversations")));if(category)listhead.append(btn(tr("Ver todas","View all"),()=>{category=null;page=0;draw();}));main.append(listhead);
        const sorting=node("label",tr("Orden","Sort"),"cg-board-sort");
        const select=node("select");
        for(const [value,label] of [["recent",tr("Recientes","Recent")],["popular",tr("Más comentados","Most discussed")],["unanswered",tr("Sin respuesta","Unanswered")]]){
          const option=node("option",label);option.value=value;select.append(option);
        }
        select.value=boardSort;
        select.addEventListener("change",()=>{boardSort=select.value;page=0;draw();});
        sorting.append(select);listhead.append(sorting);
        const r=await boardTopics(rev);if(rev!==revision)return;if(r.error)throw r.error;
        const [map,votes]=await Promise.all([authors(r.data),likes(r.data.map(x=>x.id))]);if(rev!==revision)return;
        status.remove();
        if(!r.data.length&&boardSort==="unanswered"){main.append(node("p",tr("No hay temas sin respuesta en esta vista.","There are no unanswered topics in this view."),"cg-community-empty"));}
        else if(!r.data.length){const empty=node("div",null,"cg-community-empty");empty.append(node("strong",tr("Sé el primero en participar","Be the first to join")),node("p",tr("Todavía no hay conversaciones aquí. ¡Abre un tema!","No conversations here yet. Start a topic!")));if(!composing)empty.append(btn(tr("+ Nuevo tema","+ New topic"),()=>{composing=true;draw();},true));main.append(empty);}
        r.data.forEach(x=>{const a=node("article",null,"cg-forum-post"),b=btn(x.title,()=>{selected=x.id;category=debateCategories.includes(x.category)?"general":x.category;replyPage=0;draw();});b.classList.add("cg-forum-title");a.append(node("span",catName(x.category),"cg-community-tag"),b,meta(x,map),node("p",x.body.slice(0,180)+(x.body.length>180?"…":""),"cg-forum-body"));const footer=node("div",null,"cg-community-footer"),count=replyCount(x);footer.append(btn("💬 "+(count==null?tr("Ver respuestas","View replies"):count+" "+tr(count===1?"respuesta":"respuestas",count===1?"reply":"replies")),()=>{selected=x.id;category=debateCategories.includes(x.category)?"general":x.category;replyPage=0;draw();}));const like=likeButton(x.id,votes);if(like)footer.append(like);a.append(footer);const cover=node("img",null,"cg-board-cover");cover.alt="";cover.loading="lazy";cover.src=boardImages[debateCategories.includes(x.category)?"general":x.category]||boardImages.general;cover.addEventListener("error",()=>{cover.hidden=true;},{once:true});a.prepend(cover);main.append(a);});
        pagination(main,r.count,page,n=>page=n);
      }
    }catch(error){console.warn("CriticGaming forum query:",error);if(rev===revision){if(!status.isConnected)pane.append(status);status.textContent=failure();}}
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
      host.replaceChildren(node("h2",tr("Comunidad","Community")),node("p",tr("No se pudo conectar con la comunidad. Pulsa Reintentar.","Unable to connect to the community. Press Retry.")),btn(tr("Reintentar","Retry"),start,true));
    }finally{starting=false;}
  }
  new MutationObserver(()=>{if(client)draw();else if(!starting)start();}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  start();
})();
