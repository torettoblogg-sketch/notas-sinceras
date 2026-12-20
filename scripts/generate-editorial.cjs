// Generate indexable bilingual reviews and previews from the existing editorial data.
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
function generateEditorial(games,previews,sitemap) {
 const origin="https://criticgaming.com", esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])), safe=v=>{if(typeof v!=="string"||!v.trim())return "";try{const u=new URL(v,origin+"/");return ["https:","http:"].includes(u.protocol)?u.href:""}catch{return ""}};
 const output={}, entries=[]; const langs=["es","en"], params=["innovation","graphics","sound","story","gameplay"];
 const labels={es:["Innovación","Gráficos","Sonido","Historia","Jugabilidad"],en:["Innovation","Graphics","Sound","Story","Gameplay"]};
 const prefix=(lang,kind)=>`/${lang==="en"?"en/":""}${kind}/`, route=(lang,kind,id)=>prefix(lang,kind)+(id?id+"/":"");
 const num=(v,l)=>v.toLocaleString(l==="es"?"es-ES":"en-US",{minimumFractionDigits:1,maximumFractionDigits:2});
 const rInvalid=entity=>entity.reviewRating&&(!Number.isFinite(entity.reviewRating.ratingValue)||entity.reviewRating.ratingValue<0||entity.reviewRating.ratingValue>10);
 const description=(v,max=160)=>{const t=String(v??"").replace(/\s+/g," ").trim();if(t.length<=max)return t;const cut=t.slice(0,max-1),i=cut.lastIndexOf(" ");return (i>max-40?cut.slice(0,i):cut).replace(/[.,;:!?]+$/,"")+"…"};
 const cgScoreLabels = {es:["Injugable.","Desastre absoluto.","Muy mal juego. No merece tu tiempo ni tu dinero.","Mal juego. Sus defectos superan ampliamente sus virtudes.","Juego decepcionante. Difícil de recomendar.","Juego mediocre.","Buen juego, pero con matices.","Te gustará si te gusta el género.","Te gustará independientemente del género.","Obra maestra.","Top de obras maestras de todos los tiempos."],en:["Unplayable.","An absolute disaster.","A very bad game. Not worth your time or money.","A bad game. Its flaws far outweigh its strengths.","A disappointing game. Difficult to recommend.","A mediocre game.","A good game, but with caveats.","You will enjoy it if you like the genre.","You will enjoy it regardless of genre.","Masterpiece.","Among the greatest masterpieces of all time."]};
function cgScoreTier(score) { const shown=Number(score.toFixed(2)); return shown >= 9.5 ? 10 : Math.max(0, Math.min(9, Math.floor(shown))); }

 const rating=g=>{const values=params.map(k=>g.scores?.[k]).filter(Number.isFinite);return values.length?values.reduce((a,b)=>a+b,0)/values.length:null};
 const photo=(v,alt,cl="review-photo")=>safe(v)?`<img class="${cl}" src="${esc(safe(v))}" alt="${esc(alt)}" loading="lazy" style="max-width:100%;height:auto">`:"";
 const trailer=(v,title)=>{if(!safe(v))return "";try{let u=new URL(v),id=u.hostname==="youtu.be"?u.pathname.slice(1):u.searchParams.get("v")||u.pathname.match(/^\/embed\/([^/]+)/)?.[1];if(!/^[\w-]{11}$/.test(id||""))return `<p><a href="${esc(safe(v))}">${esc(title)}</a></p>`;return `<h2 class="comments-title">${esc(title)}</h2><div class="review-trailer"><iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}" title="${esc(title)}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`}catch{return ""}};
 function shell(lang,title,desc,p,alt,body,ld,img){let en=lang==="en";return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · CriticGaming</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${origin+p}"><link rel="alternate" hreflang="${lang}" href="${origin+p}"><link rel="alternate" hreflang="${en?"es":"en"}" href="${origin+alt}">
<link rel="icon" type="image/webp" sizes="180x180" href="/favicon.webp"><meta property="og:site_name" content="CriticGaming"><link rel="stylesheet" href="/styles.css?v=43"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${origin+p}"><meta property="og:type" content="${ld?"article":"website"}">${safe(img)?`<meta property="og:image" content="${esc(safe(img))}">`:""}${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`:""}
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TD2VD8X6"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());</script>
</head><body><header class="site-header"><div class="site-bar"><a class="wordmark" href="/">CriticGaming.com</a><nav class="site-nav"><a href="${prefix(lang,"noticias")}">${en?"News":"Noticias"}</a><a href="${prefix(lang,"analisis")}">${en?"Reviews":"Análisis"}</a><a href="${prefix(lang,"previews")}">Previews</a><a href="${alt}" hreflang="${en?"es":"en"}">${en?"Español":"English"}</a></nav></div></header>
<main><section class="news" style="max-width:850px;margin:2rem auto;padding:0 1rem">${body}</section></main>
<footer class="colophon"><p class="wordmark">CriticGaming.com</p><p><a href="mailto:Press@criticgaming.com">Press@criticgaming.com</a></p></footer></body></html>\n`}
 function put(l,k,id,title,desc,body,ld,img,date){let p=route(l,k,id);output[p.slice(1)+"index.html"]=shell(l,title,desc,p,route(l==="es"?"en":"es",k,id),body,ld,img);entries.push(`  <url><loc>${origin+p}</loc>${date?`<lastmod>${esc(date)}</lastmod>`:""}</url>`)}
 for(const data of [games,previews]){if(new Set(data.map(x=>x.id)).size!==data.length||data.some(x=>!/^[a-z0-9-]+$/.test(x.id)))throw Error("Invalid or duplicate editorial ID")}
 for(const l of langs){const en=l==="en";
  for(const [kind,data] of [["analisis",games],["previews",previews]]){
   const listTitle=kind==="analisis"?(en?"Video game reviews":"Análisis de videojuegos"):(en?"Video game previews":"Previews de videojuegos");
   const links=data.map(x=>`<li style="margin:.85rem 0"><a href="${route(l,kind,x.id)}">${esc(kind==="analisis"?x.title:(x.text[l]||x.text.es).title)}</a>${kind==="analisis"&&rating(x)!==null?` · ${num(rating(x),l)}/10`:""}</li>`).join("");
   put(l,kind,"",listTitle,listTitle+" · CriticGaming",`<h1>${esc(listTitle)}</h1><ul>${links}</ul>`);
   for(const x of data){const copy=x.text[l]||x.text.es;if(!copy)throw Error("Missing editorial text "+x.id);const isReview=kind==="analisis",title=isReview?`${x.title} — ${en?"Review":"Análisis"}${x.playedOn?` ${en?"on":"en"} ${x.playedOn}`:""}`:copy.title, p=route(l,kind,x.id), head=`<nav aria-label="${en?"Breadcrumb":"Ruta de navegación"}"><p><a href="${prefix(l,kind)}">${esc(listTitle)}</a> › <span aria-current="page">${esc(title)}</span></p></nav><article><h1 style="font-size:clamp(2rem,5vw,3rem);line-height:1.12">${esc(title)}</h1>`, desc=isReview?`${title}. ${copy.verdict||copy.review?.[0]||""}`:(copy.body?.[0]||title);
    let body=head, ld;
    if(isReview){const r=rating(x);body+=`<p class="review-kicker">${esc(x.developer)} · ${esc(x.year)} · ${esc(x.platforms)}</p>${x.playedOn?`<p class="review-kicker">${en?"Reviewed on":"Analizado en"} ${esc(x.playedOn)}</p>`:""}${photo(x.image,x.title,"review-cover")}${copy.verdict?`<p class="review-verdict">${esc(copy.verdict)}</p>`:""}${r!==null?`<p class="review-score">${num(r,l)}/10</p><p class="cg-score-verdict">${esc(cgScoreLabels[l][cgScoreTier(r)])}</p>`:""}<ul class="breakdown">${params.map((k,i)=>Number.isFinite(x.scores?.[k])||x.unscored?.includes(k)?`<li class="breakdown-row"><span>${labels[l][i]}</span><span>${Number.isFinite(x.scores?.[k])?num(x.scores[k],l):"—"}</span></li>`:"").join("")}</ul>`;
     if(x.metacritic){const m=x.metacritic;body+=`<section class="metacritic"><p><a href="${esc(safe(m.url))}">Metacritic (${esc(m.platform)})</a></p><p>${en?"Critics":"Crítica"}: ${m.critic!=null?esc(m.critic)+"/100":en?"Not verified":"Pendiente de verificar"}</p><p>${en?"Users":"Usuarios"}: ${m.user!=null?esc(m.user)+"/10":en?"Not verified":"Pendiente de verificar"}</p></section>`}
     body+=trailer(x.trailer,x.title+" · "+(en?"Trailer":"Tráiler"));const photos=[...new Set((x.photos||[]).filter(Boolean))].slice(0,5), paragraphs=copy.review||[], slots=new Map(), gaps=Math.max(paragraphs.length-1,1); photos.forEach((src,i)=>{const slot=Math.min(gaps-1,Math.max(0,Math.round((i+1)*(gaps+1)/(photos.length+1))-1));if(!slots.has(slot))slots.set(slot,[]);slots.get(slot).push(src)});body+=`<div class="review-body">${paragraphs.map((t,i)=>`<p>${esc(t)}</p>${(slots.get(i)||[]).map(v=>photo(v,x.title)).join("")}`).join("")}${copy.closing?`<p class="review-verdict">${esc(copy.closing)}</p>`:""}</div><p><a href="/#${esc(x.id)}">${en?"Read or post community reviews on the main site":"Lee o publica reseñas de la comunidad en la web principal"}</a></p>`;
     ld={"@context":"https://schema.org","@type":"Review",name:title,inLanguage:l,mainEntityOfPage:origin+p,author:{"@type":"Organization",name:"CriticGaming",url:origin},publisher:{"@type":"Organization","@id":origin+"/#organization",name:"CriticGaming",url:origin},itemReviewed:{"@type":["VideoGame","SoftwareApplication"],name:x.title,applicationCategory:"GameApplication",...(x.platforms?{gamePlatform:String(x.platforms).split(",").map(v=>v.trim()).filter(Boolean)}:{}),...(safe(x.image)?{image:safe(x.image)}:{})},reviewBody:(copy.review||[]).join("\n"),...(r!==null?{reviewRating:{"@type":"Rating",ratingValue:Number(r.toFixed(2)),bestRating:10,worstRating:0}}:{})};
    }else{body+=`<p class="news-date"><time datetime="${esc(x.date)}">${esc(x.date)}</time></p>${photo(x.image,title,"news-photo")}${trailer(x.trailer,x.trailerTitle?.[l]||(en?"Trailer":"Tráiler"))}<div class="news-body">${(copy.body||[]).map(t=>`<p>${esc(t)}</p>`).join("")}</div>${x.source?.name?`<p class="news-source">${en?"Source":"Fuente"}: ${safe(x.source.url)?`<a href="${esc(safe(x.source.url))}">${esc(x.source.name)}</a>`:esc(x.source.name)}</p>`:""}`;
     ld={"@context":"https://schema.org","@type":"Article",headline:title,inLanguage:l,datePublished:x.date,mainEntityOfPage:origin+p,author:{"@type":"Organization",name:"CriticGaming",url:origin},...(safe(x.image)?{image:[safe(x.image)]}:{})}}
    const breadcrumb={"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:listTitle,item:origin+prefix(l,kind)},{"@type":"ListItem",position:2,name:title,item:origin+p}]};
    const {"@context":context,...entity}=ld;
    if(isReview&&rInvalid(entity))throw Error("Invalid review rating "+x.id);
    if(isReview){const tags=new Set(x.genres||[]);const related=games.filter(g=>g.id!==x.id).map(g=>({g,score:(g.genres||[]).filter(t=>tags.has(t)).length*3+(x.playedOn&&g.playedOn===x.playedOn?1:0)})).filter(v=>v.score>0).sort((a,b)=>b.score-a.score).slice(0,4);if(related.length)body+=`<section aria-label="${en?"Related reviews":"Análisis relacionados"}"><h2>${en?"Related reviews":"Análisis relacionados"}</h2><ul>${related.map(({g})=>`<li><a href="${route(l,"analisis",g.id)}">${esc(g.title)}${g.playedOn?` — ${esc(g.playedOn)}`:""}</a></li>`).join("")}</ul></section>`;}
    put(l,kind,x.id,title,description(desc),body+"</article>",{"@context":context,"@graph":[entity,breadcrumb]},x.image,isReview?null:x.date);
   }
  }
 }
 if(!sitemap.includes("</urlset>"))throw Error("Missing sitemap closing tag");
 output["sitemap.xml"]=sitemap.replace(/^\s*<url><loc>https:\/\/criticgaming\.com\/(?:en\/)?(?:analisis|previews)\/[^<]*<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>\s*$/gm,"").replace("</urlset>",entries.join("\n")+"\n</urlset>");
 const locations=Array.from(output["sitemap.xml"].matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]);
 if(new Set(locations).size!==locations.length)throw Error("Duplicate sitemap URL");
 for(const file of Object.keys(output)){if(file==="sitemap.xml")continue;const url=origin+"/"+file.replace(/index\.html$/,"");if(!locations.includes(url))throw Error("Missing editorial URL from sitemap: "+url);if(!output[file].includes(`<link rel="canonical" href="${url}">`))throw Error("Missing canonical: "+url);}
 return output;
}
const games=vm.runInNewContext(fs.readFileSync("games.js","utf8")+"\nGAMES",Object.create(null),{timeout:1000});
const app=fs.readFileSync("app.js","utf8");
const previews=JSON.parse(app.match(/const PREVIEWS = (\[[\s\S]*?\n\]);/)[1]);
const files=generateEditorial(games,previews,fs.readFileSync("sitemap.xml","utf8"));
for(const [file,content] of Object.entries(files)){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,content);}
console.log("Generated "+Object.keys(files).length+" editorial files");
