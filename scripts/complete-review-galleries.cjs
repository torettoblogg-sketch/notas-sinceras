// Build-time review screenshot completion. Never fabricate or duplicate images.
const fs=require("node:fs"), vm=require("node:vm"), path=require("node:path"), crypto=require("node:crypto");
const games=vm.runInNewContext(fs.readFileSync("games.js","utf8")+"\nGAMES",Object.create(null),{timeout:1000});
const steam={"bye-sweet-carole":2428980,"tomb-raider-iv-vi-remastered":2525380,"tomb-raider-i-iii-remastered":2478970,"pragmata":3357650,"007-first-light":3768760,"red-dead-redemption-2":1174180,"hogwarts-legacy":990080,"robocop-rogue-city":1681430,"tomb-raider":203160,"rise-of-the-tomb-raider":391220,"shadow-of-the-tomb-raider":750920,"resident-evil-2":883710,"resident-evil-3":952060,"marathon":3065800,"stellar-blade":3489700};
const nintendo={
 "princess-peach-showtime":["https://www.nintendo.se/nintendo-switch-familjen/spel/princess-peach-showtime","https://www.nintendo.com/es-es/Juegos/Juegos-de-Nintendo-Switch/Princess-Peach-Showtime--2444445.html","https://www.nintendo.com/sg/news/article/5iG84aupUgQRGQrYV5Knj9"],
 "yoshi-and-the-mysterious-book":["https://www.nintendo.se/nintendo-switch-2-family/spel/yoshi-and-the-mysterious-book"],
 "metroid-prime-4-beyond":["https://www.nintendo.se/nintendo-switch-2-family/spel/metroid-prime-4-beyond-nintendo-switch-2-edition"],
 "donkey-kong-bananza":["https://www.nintendo.se/nintendo-switch-2-family/spel/donkey-kong-bananza"]
};
const seeds={
 "yoshi-and-the-mysterious-book":["https://www.nintendo.se/images/products_26/sw_ns2_yoshi_and_mysterious_book/screenshots/YoshiAndTheMysteriousBook-scrn-15.png"],
 "metroid-prime-4-beyond":["https://www.nintendo.dk/images/products_25/sw_ns2_metroid_prime_4_beyond_NS2E/screenshots/MetroidPrime4Beyond-NintendoSwitch2Edition-scrn-06.jpg"]
};
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function request(url){const r=await fetch(url,{signal:AbortSignal.timeout(14000),headers:{"User-Agent":"CriticGaming/1.0 editorial image check"}});if(!r.ok)throw Error("HTTP "+r.status);return r;}
function extension(b){if(b.length<10000)return null;if(b[0]===255&&b[1]===216&&b[2]===255)return "jpg";if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return "png";if(b.toString("ascii",0,4)==="RIFF"&&b.toString("ascii",8,12)==="WEBP")return "webp";if(b.toString("ascii",4,12)==="ftypavif")return "avif";return null;}
async function storePhotos(app){try{const u="https://store.steampowered.com/api/appdetails?appids="+app+"&filters=screenshots";const j=await (await request(u)).json();return (j[String(app)]?.data?.screenshots||[]).map(x=>x.path_full).filter(u=>typeof u==="string"&&/^https:\/\/[^/]*steamstatic\.com\//i.test(u));}catch(e){console.warn("Steam "+app+": "+e.message);return [];}}
async function officialNintendo(page){try{let html=await (await request(page)).text();html=html.replace(/\\\//g,"/").replace(/&amp;/g,"&");const found=[];for(const m of html.matchAll(/(?:https?:\/\/|\/)?[A-Za-z0-9_%./-]*(?:screenshots?\/|scrn[-_]|screenshot[-_]|_scrn|_screenshot)[A-Za-z0-9_%./-]*\.(?:jpg|jpeg|png|webp)(?:\?[^"' \t\r\n<>]*)?/gi)){try{const u=new URL(m[0],new URL("/",page));if(/(^|\.)nintendo\.(se|dk|com)$|(^|\.)nintendo-europe\.com$/.test(u.hostname)&&!/thumb|icon|logo|banner/i.test(u.pathname))found.push(u.href);}catch{}}return [...new Set(found)];}catch(e){console.warn(page+": "+e.message);return [];}}
async function cacheSelectedCover(g){
 if(g.id!=="phantom-blade-zero"||!/^https:\/\//i.test(g.listImage||""))return;
 const original=g.listImage;
 const sources=[original,"https://dixgamer.com/cdn-cgi/image/width=640,quality=85,format=auto/"+new URL(original).pathname.replace(/^\//,"")];
 for(const src of [...new Set(sources)]){
  try{
   const r=await fetch(src,{signal:AbortSignal.timeout(14000),headers:{"User-Agent":"Mozilla/5.0","Referer":"https://dixgamer.com/shop/juegos/ps5/accion-ps5/phantom-blade-zero-ps5/"}});
   if(!r.ok||Number(r.headers.get("content-length")||0)>12000000)continue;
   const b=Buffer.from(await r.arrayBuffer()),ext=extension(b);
   if(!ext||b.length>12000000)continue;
   const dir="images/review-covers";fs.mkdirSync(dir,{recursive:true});
   const local=dir+"/"+g.id+"-"+hash(b).slice(0,12)+"."+ext;fs.writeFileSync(local,b);
   g.listImage="/"+local;console.log(g.id+" selected cover cached locally");return;
  }catch(e){console.warn(g.id+" cover: "+e.message);}
 }
 console.warn(g.id+" selected cover could not be cached; preserving source URL");
}
async function complete(g){
 await cacheSelectedCover(g);const old=[...new Set((g.photos||[]).filter(Boolean))], chosen=[], seen=new Set(), dir="images/review-gallery/"+g.id;
 const candidates=old.length>=5?[...old]:[...(seeds[g.id]||[]),...old];
 async function take(src){try{let b;if(/^https?:\/\//i.test(src)){const r=await request(src);const length=Number(r.headers.get("content-length")||0);if(length>12000000)return; b=Buffer.from(await r.arrayBuffer());if(b.length>12000000)return;}else{const file=src.replace(/^\/+/,"");if(!file.startsWith("images/")||!fs.existsSync(file))return;b=fs.readFileSync(file);}const ext=extension(b);if(!ext)return;const digest=hash(b);if(seen.has(digest))return;seen.add(digest);if(/^https?:\/\//i.test(src)){fs.mkdirSync(dir,{recursive:true});const local=dir+"/"+digest.slice(0,20)+"."+ext;fs.writeFileSync(local,b);chosen.push("/"+local);}else chosen.push("/"+src.replace(/^\/+/,""));}catch(e){console.warn(g.id+" image unavailable: "+src+" ("+e.message+")");}}
 // First try publisher-supplied gallery images for titles with missing photos.
 if(old.length<5){let official=[];if(steam[g.id])official.push(...await storePhotos(steam[g.id]));for(const page of nintendo[g.id]||[])official.push(...await officialNintendo(page));candidates.unshift(...official);}
 for(const src of [...new Set(candidates)]){if(chosen.length>=5)break;await take(src);}
 if(chosen.length<5&&old.length>=5){let extra=[];if(steam[g.id])extra.push(...await storePhotos(steam[g.id]));for(const page of nintendo[g.id]||[])extra.push(...await officialNintendo(page));for(const src of [...new Set(extra)]){if(chosen.length>=5)break;await take(src);}}
 g.photos=chosen;
 // Ensure at least six display paragraphs when the existing text allows it.
 // Split only at sentence boundaries; preserve every word and punctuation mark.
 for(const copy of Object.values(g.text||{})){const ps=copy.review;if(!Array.isArray(ps))continue;while(ps.length<6){let best=null;for(let i=0;i<ps.length;i++){const value=ps[i];if(typeof value!=="string")continue;for(const m of value.matchAll(/[.!?…]\s+(?=[A-ZÁÉÍÓÚÜÑ¿¡])/gu)){const cut=m.index+m[0].length;const a=value.slice(0,cut).trimEnd(),b=value.slice(cut);if(a.length<45||b.length<45)continue;const score=Math.min(a.length,b.length);if(!best||score>best.score)best={i,a,b,score};}}if(!best)break;ps.splice(best.i,1,best.a,best.b);}}
 console.log(g.id+": "+chosen.length+"/5 verified distinct photos");
 return {id:g.id,count:chosen.length};
}
(async()=>{const report=[];for(let i=0;i<games.length;i+=5)report.push(...await Promise.all(games.slice(i,i+5).map(complete)));fs.writeFileSync("games.js","const GAMES = "+JSON.stringify(games,null,2)+";\n");const incomplete=report.filter(r=>r.count<5);fs.writeFileSync("review-gallery-report.json",JSON.stringify({total:report.length,complete:report.length-incomplete.length,entries:report},null,2));if(incomplete.length)console.warn("Incomplete galleries: "+incomplete.map(r=>r.id+" "+r.count+"/5").join(", "));const file="index.html";let html=fs.readFileSync(file,"utf8");for(const name of ["games","app"]){const digest=hash(fs.readFileSync(name+".js")).slice(0,12);html=html.replace(new RegExp(name+"\\.js\\?v=[A-Za-z0-9]+","g"),name+".js?v="+digest);}fs.writeFileSync(file,html);})().catch(e=>{console.error(e);process.exitCode=1;});
