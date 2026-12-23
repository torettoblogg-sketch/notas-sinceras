(() => {
"use strict";
const host=document.getElementById("cg-article-comments");
if(!host || !/^(noticias|analisis|previews)\/[a-z0-9-]+$/.test(host.dataset.articleKey)) return;
const en=document.documentElement.lang==="en",t=(es,enText)=>en?enText:es;
const make=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e};
const btn=(text,action)=>{const b=make("button",text);b.type="button";b.className="text-button";b.addEventListener("click",action);return b};
const founder=n=>{if(!n)return document.createTextNode("");const b=make("span","★ "+t("Fundador #","Founding member #")+String(n).padStart(3,"0"));b.className="cg-founder-badge";b.style.cssText="display:inline-block;margin-left:.4em;padding:.16em .5em;border:1px solid #a87b24;border-radius:4px;background:linear-gradient(135deg,#fff1bc,#e4bd65);color:#4b320c;font-size:.78em;font-weight:700;line-height:1.35;white-space:nowrap;vertical-align:baseline;";return b};
const notice=make("p",t("Cargando comentarios…","Loading comments…"));notice.setAttribute("role","status");
host.style.cssText="border-top:2px solid var(--line,#bbb);margin-top:2rem;padding:1rem 0;overflow-wrap:anywhere";
host.append(make("h2",t("Comentarios de la comunidad","Community comments")),notice);
const formArea=make("div"),list=make("div");host.append(formArea,list);
let client,user=null,profile=null,reply=null,rows=[];
const status=s=>{notice.textContent=s};
const field=(form,label,type,max)=>{const l=make("label",label),i=make(type==="textarea"?"textarea":"input");if(type!=="textarea")i.type=type;if(max)i.maxLength=max;i.required=true;i.style.cssText="display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;font:inherit";l.append(i);form.append(l);return i};
async function load(){
 const {data,error}=await client.from("cg_article_comments").select("id,user_id,parent_id,body,created_at,cg_profiles(alias)").eq("article_key",host.dataset.articleKey).order("created_at",{ascending:false}).limit(100);
 if(error){status(t("No se pudieron cargar los comentarios.","Could not load comments."));return}
 rows=(data||[]).reverse();
 const ids=[...new Set(rows.map(r=>r.user_id))];
 const result=ids.length?await client.from("cg_founders").select("user_id,founder_number").in("user_id",ids):{data:[]};
 const numbers=new Map((result.data||[]).map(r=>[r.user_id,r.founder_number]));
 const byId=new Map(rows.map(r=>[r.id,r]));
 list.replaceChildren();status(rows.length?t(rows.length+" comentarios",rows.length+" comments"):t("Sé el primero en comentar.","Be the first to comment."));
 for(const r of rows){
  const card=make("article");card.style.cssText="border-top:1px solid var(--line,#bbb);padding:1rem 0";
  const name=make("strong",r.cg_profiles?.alias||t("Jugador","Player"));name.append(founder(numbers.get(r.user_id)));card.append(name);
  const time=make("small"," · "+new Date(r.created_at).toLocaleString(en?"en-GB":"es-ES"));card.append(time);
  if(r.parent_id){const parent=byId.get(r.parent_id);card.append(make("p",t("En respuesta a ","In reply to ")+(parent?.cg_profiles?.alias||t("otro comentario","another comment"))))}
  const body=make("p",r.body);body.style.whiteSpace="pre-wrap";card.append(body);
  if(user?.email_confirmed_at){const controls=make("div");controls.style.cssText="display:flex;gap:.8rem;flex-wrap:wrap";
   controls.append(btn(t("Responder","Reply"),()=>{reply=r;drawForm();formArea.scrollIntoView({block:"center"});}));
   if(r.user_id!==user.id)controls.append(btn(t("Denunciar","Report"),async()=>{if(!confirm(t("¿Denunciar este comentario a la moderación?","Report this comment to moderators?")))return;const {error}=await client.from("cg_comment_reports").insert({comment_id:r.id});status(error&&error.code!=="23505"?t("No se pudo enviar la denuncia.","Could not report."):t("Denuncia registrada.","Report recorded."));}));
   if(r.user_id===user.id||user.email?.toLowerCase()==="press@criticgaming.com")controls.append(btn(t("Eliminar","Delete"),async()=>{if(!confirm(t("¿Eliminar este comentario?","Delete this comment?")))return;const {error}=await client.from("cg_article_comments").delete().eq("id",r.id);if(error)status(t("No se pudo eliminar.","Could not delete."));else await load();}));
   card.append(controls);
  }list.append(card);
 }
}
function drawForm(){
 formArea.replaceChildren();const info=make("p");formArea.append(info);
 if(!user?.email_confirmed_at){
  info.textContent=t("Inicia sesión con tu cuenta de CriticGaming para comentar.","Sign in with your CriticGaming account to comment.");
  const reg=make("a",t("Crear cuenta gratis / recuperar contraseña","Create a free account / reset password"));reg.href="/#cg-community";formArea.append(reg);
  if(user){formArea.append(btn(t("Cerrar sesión","Sign out"),async()=>{await client.auth.signOut();await refresh()}));return;}
  const form=make("form");form.style.cssText="max-width:30rem;margin:1rem 0";
  const email=field(form,t("Correo","Email"),"email",254);email.autocomplete="email";
  const pass=field(form,t("Contraseña","Password"),"password");pass.autocomplete="current-password";
  const submit=make("button",t("Iniciar sesión","Sign in"));submit.type="submit";form.append(submit);formArea.append(form);
  form.addEventListener("submit",async e=>{e.preventDefault();submit.disabled=true;const {error}=await client.auth.signInWithPassword({email:email.value.trim(),password:pass.value});pass.value="";if(error){status(t("No se pudo iniciar sesión. Revisa tus datos y confirma tu correo.","Sign in failed. Check your credentials and confirm your email."));submit.disabled=false;return}await refresh()});return;
 }
 info.textContent=t("Participa con respeto. No publiques datos personales ni spam.","Be respectful. Do not post personal data or spam.");
 const form=make("form");form.style.cssText="margin:1rem 0";
 if(reply)form.append(make("p",t("Respondiendo a ","Replying to ")+(reply.cg_profiles?.alias||t("Jugador","Player"))),btn(t("Cancelar respuesta","Cancel reply"),()=>{reply=null;drawForm()}));
 let alias=null;
 if(!profile){alias=field(form,t("Alias público (no uses tu correo)","Public nickname (not your email)"),"text",40);alias.minLength=2;}
 const body=field(form,t("Tu comentario","Your comment"),"textarea",1500);body.rows=4;
 const submit=make("button",t("Publicar comentario","Post comment"));submit.type="submit";form.append(submit);formArea.append(form);
 formArea.append(btn(t("Cerrar sesión","Sign out"),async()=>{await client.auth.signOut();await refresh()}));
 form.addEventListener("submit",async e=>{e.preventDefault();if(!body.value.trim())return;submit.disabled=true;
 try{
  if(!profile){const nickname=alias.value.trim();if(nickname.length<2||nickname.includes("@"))throw Error("alias");const p=await client.from("cg_profiles").insert({user_id:user.id,alias:nickname});if(p.error)throw p.error;profile={alias:nickname};}
  const {error}=await client.from("cg_article_comments").insert({article_key:host.dataset.articleKey,parent_id:reply?.id||null,body:body.value.trim()});if(error)throw error;
  reply=null;drawForm();await load();status(t("Comentario publicado.","Comment posted."));
 }catch{status(t("No se pudo publicar. Comprueba tu cuenta, alias y límite de comentarios.","Could not post. Check your account, nickname and comment limit."));submit.disabled=false;}
 });
}
async function refresh(){const {data}=await client.auth.getUser();user=data?.user||null;profile=null;reply=null;if(user){const p=await client.from("cg_profiles").select("alias").eq("user_id",user.id).maybeSingle();profile=p.data;}drawForm();await load()}
import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.102.0/+esm").then(async ({createClient})=>{client=createClient("https://ubijglfhkekcileqgpcw.supabase.co","sb_publishable_MwujzScUGGI_C-LskxI_zQ_ie0Blktt");await refresh()}).catch(()=>status(t("Comentarios temporalmente no disponibles.","Comments temporarily unavailable.")));
})();