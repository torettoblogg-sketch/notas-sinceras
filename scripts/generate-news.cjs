// Run from the repository root after changing news.js: node scripts/generate-news.cjs
const fs = require("node:fs");
const path = require("node:path");
function generate(data) {
  const origin="https://criticgaming.com";
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safe=v=>{try{const u=new URL(v,origin);return ["https:","http:"].includes(u.protocol)?u.href:""}catch{return ""}};
  const path=(id,lang)=>`/${lang==="en"?"en/":""}noticias/${id}/`;
  const listing=lang=>`/${lang==="en"?"en/":""}noticias/`;
  const files={}; const urls=[{url:origin+"/"}]; const newsEntries=[];
  const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const yesterday=new Date(Date.parse(today+"T00:00:00Z")-86400000).toISOString().slice(0,10);
  const about=lang=>listing(lang)+"sobre-criticgaming/";
  const sorted=[...data].sort((a,b)=>b.date.localeCompare(a.date));
  if(new Set(data.map(x=>x.id)).size!==data.length||data.some(x=>!/^[a-z0-9-]+$/.test(x.id))) throw Error("Invalid or duplicate news ID");
  const shell=(lang,title,desc,canonical,alternate,body,extra="")=>`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · CriticGaming</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${origin+canonical}"><link rel="alternate" hreflang="${lang}" href="${origin+canonical}"><link rel="alternate" hreflang="${lang==="es"?"en":"es"}" href="${origin+alternate}">
<link rel="icon" type="image/webp" sizes="180x180" href="/favicon.webp"><meta property="og:site_name" content="CriticGaming"><link rel="stylesheet" href="/styles.css?v=40"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${origin+canonical}">${extra}
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TD2VD8X6"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());</script>
</head><body><header class="site-header"><div class="site-bar"><a class="wordmark" href="/">CriticGaming.com</a><nav class="site-nav"><a href="${listing(lang)}">${lang==="es"?"Todas las noticias":"All news"}</a><a href="/#previews">Previews</a><a href="/#entradas">Ranking</a><a href="${alternate}" hreflang="${lang==="es"?"en":"es"}">${lang==="es"?"English":"Español"}</a></nav></div></header>
<main><section class="news" style="max-width:850px;margin:2rem auto"><p><a href="${listing(lang)}">${lang==="es"?"Todas las noticias":"All news"}</a></p>${body}</section></main>
<footer class="colophon"><p class="wordmark">CriticGaming.com</p><p><a href="${about(lang)}">${lang==="es"?"Sobre CriticGaming y política editorial":"About CriticGaming and editorial policy"}</a> · <a href="mailto:Press@criticgaming.com">Press@criticgaming.com</a></p></footer></body></html>\n`;
  for(const lang of ["es","en"]){
    const other=lang==="es"?"en":"es";
    const listTitle=lang==="es"?"Archivo de noticias":"News archive";
    const listDesc=lang==="es"?"Todas las noticias de videojuegos publicadas en CriticGaming, ordenadas por fecha.":"All video game news published on CriticGaming, sorted by date.";
    const links=sorted.map(x=>`<li style="margin:.85rem 0"><time datetime="${esc(x.date)}">${esc(x.date)}</time> · <a href="${path(x.id,lang)}">${esc(x.text[lang].title)}</a></li>`).join("\n");
    files[listing(lang).slice(1)+"index.html"]=shell(lang,listTitle,listDesc,listing(lang),listing(other),`<h1>${listTitle}</h1><p>${esc(listDesc)}</p><ul>${links}</ul>`);
    urls.push({url:origin+listing(lang)});
    const aboutTitle=lang==="es"?"Sobre CriticGaming y política editorial":"About CriticGaming and editorial policy";
    const aboutBody=lang==="es"?`<h1>${aboutTitle}</h1><p>CriticGaming es un medio independiente dedicado a las noticias, análisis y primeras impresiones de videojuegos de PC y consolas.</p><h2>Redacción y fuentes</h2><p>Las noticias identificadas con la firma Redacción de CriticGaming se publican bajo la responsabilidad editorial del medio. Nuestro objetivo es distinguir los hechos confirmados de los rumores y las opiniones, contrastar la información y enlazar las fuentes utilizadas.</p><h2>Independencia y transparencia</h2><p>Los análisis expresan valoraciones editoriales. Las claves de prensa, el acceso anticipado, el patrocinio y otros vínculos relevantes deben indicarse cuando correspondan. Una colaboración comercial no debe determinar una puntuación.</p><h2>Correcciones y contacto</h2><p>Si detectas un error o quieres contactar con la redacción, escribe a <a href="mailto:Press@criticgaming.com">Press@criticgaming.com</a>. Nuestro objetivo es corregir los errores comprobados de forma transparente.</p>`:`<h1>${aboutTitle}</h1><p>CriticGaming is an independent publication covering PC and console video game news, reviews and first impressions.</p><h2>Editorial team and sources</h2><p>News credited to the CriticGaming editorial team is published under the publication’s editorial responsibility. We aim to distinguish confirmed facts from rumours and opinions, verify information and link to our sources.</p><h2>Independence and transparency</h2><p>Reviews express editorial opinions. Review keys, early access, sponsorship and other relevant relationships should be disclosed where applicable. Commercial arrangements should not determine a review score.</p><h2>Corrections and contact</h2><p>To report an error or contact the editorial team, email <a href="mailto:Press@criticgaming.com">Press@criticgaming.com</a>. We aim to correct verified errors transparently.</p>`;
    files[about(lang).slice(1)+"index.html"]=shell(lang,aboutTitle,aboutTitle,about(lang),about(other),aboutBody);
    urls.push({url:origin+about(lang)});
    for(const x of sorted){
      const copy=x.text[lang], p=path(x.id,lang), alt=path(x.id,other), desc=copy.body.join(" ").slice(0,160);
      const img=x.image?safe(x.image):"", source=x.source?.url?safe(x.source.url):"";
      const inlineImage=typeof x.imageInline==="string"&&/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(x.imageInline)?x.imageInline:"";
      const photo=(inlineImage||img)?`<img class="news-photo" src="${esc(inlineImage||img)}" alt="${esc(copy.title)}" loading="eager" style="max-width:100%;height:auto">`:"";
      const body=`<article><p class="news-date"><time datetime="${esc(x.date)}">${esc(x.date)}</time></p><h1 style="font-size:clamp(2rem,5vw,3rem);line-height:1.12">${esc(copy.title)}</h1><p class="news-date">${lang==="es"?"Por":"By"} <a rel="author" href="${about(lang)}">${lang==="es"?"Redacción de CriticGaming":"CriticGaming editorial team"}</a></p>${photo}<div class="news-body">${copy.body.map(t=>`<p>${esc(t)}</p>`).join("")}</div>${x.source?.name?`<p class="news-source">${lang==="es"?"Fuente":"Source"}: ${source?`<a href="${esc(source)}" rel="noopener noreferrer">${esc(x.source.name)}</a>`:esc(x.source.name)}</p>`:""}</article>`;
      const ld={"@context":"https://schema.org","@type":"NewsArticle",headline:copy.title,datePublished:x.date,inLanguage:lang,mainEntityOfPage:origin+p,author:{"@type":"Organization",name:lang==="es"?"Redacción de CriticGaming":"CriticGaming editorial team",url:origin+about(lang)},publisher:{"@type":"Organization",name:"CriticGaming",url:origin,logo:{"@type":"ImageObject",url:origin+"/favicon.webp"}},...(img?{image:[img]}:{})};
      const meta=`<meta property="og:type" content="article">${img?`<meta property="og:image" content="${esc(img)}">`:""}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`;
      files[p.slice(1)+"index.html"]=shell(lang,copy.title,desc,p,alt,body,meta);
      urls.push({url:origin+p,lastmod:x.date});
      if(x.date>=yesterday&&x.date<=today&&!/sorteo|giveaway|concurso/i.test(x.id))newsEntries.push(`  <url><loc>${esc(origin+p)}</loc><news:news><news:publication><news:name>CriticGaming</news:name><news:language>${lang}</news:language></news:publication><news:publication_date>${esc(x.date)}</news:publication_date><news:title>${esc(copy.title)}</news:title></news:news></url>`);
    }
  }
  files["sitemap.xml"]=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(x=>`  <url><loc>${esc(x.url)}</loc>${x.lastmod?`<lastmod>${esc(x.lastmod)}</lastmod>`:""}</url>`).join("\n")}\n</urlset>\n`;
  files["noticias/sitemap-news.xml"]=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${newsEntries.slice(0,1000).join("\n")}\n</urlset>\n`;
  files["robots.txt"]="User-agent: *\nAllow: /\nSitemap: https://criticgaming.com/sitemap.xml\nSitemap: https://criticgaming.com/noticias/sitemap-news.xml\n";
  return files;
}
const raw=fs.readFileSync("news.js","utf8");
const news=JSON.parse(raw.slice(raw.indexOf("["),raw.lastIndexOf("]")+1));
const files=generate(news);
for (const [file,content] of Object.entries(files)) { fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,content); }
console.log("Generated "+Object.keys(files).length+" files");

// Keep the full sitemap in sync whenever news is regenerated.
require("./generate-editorial.cjs");
