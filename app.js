const listEl = document.querySelector("#lista");
const countEl = document.querySelector("#count");
const averageEl = document.querySelector("#average");
const averageNoteEl = document.querySelector("#average-note");
const histEl = document.querySelector("#hist");
const genreEl = document.querySelector("#genre");
const platformEl = document.querySelector("#platform");
const bandEl = document.querySelector("#band");
const sortEl = document.querySelector("#sort");
const queryEl = document.querySelector("#q");
const dialog = document.querySelector("#review");
const reviewCard = document.querySelector("#review-card");
const LANG_KEY = "notas-sinceras-lang";

// Avances editoriales bilingües; mismo formato de contenido que NEWS, sin notas finales.
const PREVIEWS = [
  {
    "id": "nightholme-first-impressions",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/EvGTQ5ofnbw/hqdefault.jpg",
    "trailer": "https://www.youtube.com/watch?v=EvGTQ5ofnbw",
    "trailerTitle": {
      "es": "Tráiler oficial de anuncio",
      "en": "Official announcement trailer"
    },
    "source": {
      "name": "Studio Ellipsis · Steam",
      "url": "https://store.steampowered.com/app/4108680/Nightholme/"
    },
    "text": {
      "es": {
        "title": "Nightholme — Primeras impresiones",
        "body": [
          "Buenas, chicos. Hoy hemos probado Nightholme. Lo primero que nos ha sorprendido ha sido el espacio que ocupaba la versión de prueba en disco: tan solo 8 GB. Nos ha parecido extraño, aunque inicialmente lo hemos atribuido a que posiblemente se tratase de un título independiente.",
          "Sin embargo, estamos ante el debut AAA de Studio Ellipsis, cuyo lanzamiento en PC (Steam) está previsto para finales del primer trimestre de 2027. A falta de aproximadamente tres meses, hemos encontrado un juego bastante incompleto y con numerosos aspectos por mejorar.",
          "Nightholme es un juego multijugador de terror y extracción en tercera persona para hasta 12 jugadores. Su principal novedad es la posibilidad de transformarnos en uno de los tres monstruos disponibles durante la prueba para causar más daño a los enemigos.",
          "El apartado gráfico no nos ha sorprendido precisamente para bien. Los diseños de los personajes son curiosos, pero no terminan de convencernos. El juego transmite la sensación de estar ante un título multijugador de hace bastantes años. Incluso los personajes principales se repiten, algo que perjudica la inmersión.",
          "La jugabilidad nos ha parecido francamente mala. Disponemos únicamente de un par de ataques muy simples, el sistema de fijación de objetivos no funciona adecuadamente y los enemigos son todos muy similares y se repiten una y otra vez.",
          "Otro de los principales problemas es la falta de objetivos claros. Durante la prueba hemos estado bastante perdidos, sin terminar de entender qué pretende ofrecernos el estudio.",
          "En fechas similares va a salir Back 4 Blood 2, y este va a ser un gran contendiente. Creemos que va a aplastar a Nightholme.",
          "Debemos tener en cuenta que Nightholme es el primer juego de Studio Ellipsis y que todavía quedan unos tres meses para su lanzamiento. Esperamos que el equipo aproveche este tiempo para corregir los problemas y mejorar la experiencia. Por eso creemos que puede ser que estemos ante la decepción del año."
        ]
      },
      "en": {
        "title": "Nightholme — First impressions",
        "body": [
          "Hi, everyone. Today we tried Nightholme. The first thing that surprised us was how little disk space the playtest took up: just 8 GB. It seemed unusual, although we initially assumed it might be an indie title.",
          "However, this is Studio Ellipsis's AAA debut, scheduled to launch on PC (Steam) towards the end of the first quarter of 2027. With roughly three months to go, we found the game quite unfinished, with many aspects in need of improvement.",
          "Nightholme is a third-person multiplayer extraction horror game for up to 12 players. Its main novelty is the ability to transform into one of the three monsters available during our playtest to deal more damage to enemies.",
          "The visuals did not impress us. The character designs are interesting, but they are not entirely convincing. The game feels like an online multiplayer title from many years ago. Even the player characters are repeated, which detracts from immersion.",
          "We found the gameplay frankly poor. There are only a couple of very simple attacks, the target lock-on system does not work properly, and the enemies look very similar and repeat over and over.",
          "Another major problem is the lack of clear objectives. Throughout the playtest, we felt rather lost and struggled to understand what the studio wanted to offer.",
          "Back 4 Blood 2 is set to come out around the same time, and it will be a major contender. We believe it will crush Nightholme.",
          "We should bear in mind that Nightholme is Studio Ellipsis's first game and that there are still around three months until its planned release. We hope the team uses that time to fix the issues and improve the experience. That is why we believe this could be the disappointment of the year."
        ]
      }
    }
  },
  {
    "id": "luna-abyss-first-impressions",
    "date": "2026-12-16",
    "image": "https://i.ytimg.com/vi/tUm25qcTYOA/maxresdefault.jpg",
    "trailer": "https://www.youtube.com/watch?v=tUm25qcTYOA",
    "trailerTitle": {
      "es": "Tráiler oficial de lanzamiento",
      "en": "Official launch trailer"
    },
    "source": {
      "name": "Kwalee · Luna Abyss",
      "url": "https://www.lunaabyss.com/"
    },
    "text": {
      "es": {
        "title": "Luna Abyss — Primeras impresiones: correcto, pero sin conseguir destacar",
        "body": [
          "Tras nuestras primeras horas con Luna Abyss, las sensaciones son algo agridulces. No nos ha parecido un mal juego, pero tampoco ha conseguido transmitirnos nada especial.",
          "La jugabilidad es buena y tiene un aire a Destiny, especialmente por las sensaciones que transmite su combate. Gráficamente es correcto, con un diseño artístico bastante particular, aunque resulta repetitivo.",
          "En cuanto a la historia, nos ha parecido bastante extraña durante nuestros primeros compases, mientras que el apartado sonoro cumple correctamente.",
          "El rendimiento en PC con nuestra RTX 4080 Super ha sido bueno, aunque no hemos conseguido jugar con mando durante nuestras pruebas.",
          "En definitiva, Luna Abyss nos parece una propuesta correcta, pero que no ha conseguido despertar especialmente nuestro interés. Las sensaciones que transmite nos recuerdan tanto a Destiny que, puestos a elegir, preferimos jugar directamente al título de Bungie.",
          "Primeras impresiones realizadas en PC. Sin puntuación definitiva."
        ]
      },
      "en": {
        "title": "Luna Abyss — First impressions: decent, but fails to stand out",
        "body": [
          "After our first few hours with Luna Abyss, our impressions are somewhat mixed. It doesn't strike us as a bad game, but it hasn't made a particularly strong impression either.",
          "The gameplay is good and has a Destiny-like feel, particularly in its combat. The visuals are decent, with a distinctive art direction that nevertheless feels repetitive.",
          "The story has struck us as rather strange in its opening stages, while the audio does its job.",
          "Performance on our RTX 4080 Super-equipped PC has been good, although we haven't managed to play with a controller during our testing.",
          "Ultimately, Luna Abyss seems like a decent game, but it hasn't really captured our interest. It reminds us so much of Destiny that, given the choice, we'd rather play Bungie's game itself.",
          "First impressions on PC. No final score."
        ]
      }
    }
  },
  {
    "id": "exodus-who-lives-forever",
    "image": "https://assets.exodusgame.com/4c6432d7e814cad44f20b36671579e74d1762ac0/dd8f38967b3601e1811786d7e55b4d6bdf2f92f8.jpg",
    "date": "2026-12-14",
    "trailer": "https://www.youtube.com/watch?v=KIju_Wj6PdM",
    "trailerTitle": {
      "es": "Tráiler oficial · Who Lives Forever",
      "en": "Official trailer · Who Lives Forever"
    },
    "source": {
      "name": "Archetype Entertainment",
      "url": "https://www.exodusgame.com/en-US/news/exodus-demo-out-now-new-trailer-and-pre-orders"
    },
    "text": {
      "es": {
        "title": "EXODUS — ¡Muy prometedor!",
        "body": [
          "Hoy hemos probado la demo de EXODUS. Soy un amante de la trilogía original de Mass Effect y diría que está en mi top 10 de videojuegos de todos los tiempos.",
          "La verdad es que, cuando he iniciado el juego, no me ha parecido mucho más que una copia cualquiera de la saga de BioWare, con fórmulas bastante repetidas. Pero, conforme avanzaba en la demo, he ido viendo un futuro prometedor.",
          "La historia parece interesante, el gunplay es bueno y ofrece combinaciones de ataques bastante interesantes. En cuanto al rendimiento, aunque no es perfecto, no está nada mal: con calidad gráfica media y un poquito de DLSS, hemos conseguido jugar a 4K y 60 FPS con nuestro equipo de pruebas (RTX 4080 Super).",
          "El único detalle que no nos ha gustado es que los enemigos parecen tenerte un odio especial: te atacan sin piedad, olvidándose de tus acompañantes, como si tuvieras todo el aggro tú.",
          "Dicho esto, esperamos con ganas el lanzamiento del juego completo. Si tiene una buena historia, EXODUS puede ser un gran juego."
        ]
      },
      "en": {
        "title": "EXODUS — Very promising!",
        "body": [
          "Today we tried the EXODUS demo. I'm a huge fan of the original Mass Effect trilogy, and I'd say it ranks among my top 10 video games of all time.",
          "When I first started playing, it honestly didn't seem like much more than another copy of BioWare's series, relying on some familiar formulas. But as I progressed through the demo, I began to see real promise.",
          "The story seems interesting, the gunplay is good, and there are some interesting attack combinations. Performance isn't perfect, but it's quite decent: with medium graphics settings and a little help from DLSS, we managed to play at 4K and 60 FPS on our test system (RTX 4080 Super).",
          "The one thing we didn't like is that enemies seem to have a personal grudge against you. They attack relentlessly, ignoring your companions, as if you had all the aggro.",
          "That said, we're looking forward to the full release. If it delivers a good story, EXODUS could be a great game."
        ]
      }
    }
  }
];

const I18N = {
  es: {
    title: "CriticGaming | Análisis y noticias de videojuegos",
    "lang.label": "Idioma",
    contact: "Contacto",
    "nav.label": "Secciones",
    "nav.index": "Índice",
    "nav.news": "Noticias",
    "nav.previews": "Previews",
    "previews.title": "Previews",
    "previews.intro": "Primeras impresiones de demos, betas y versiones anticipadas. Sin nota definitiva.",
    "previews.empty": "Próximamente publicaremos nuestros primeros avances.",
    "nav.entries": "Ranking",
    "nav.scale": "La nota",
    "nav.params": "Parámetros",
    skip: "Saltar al listado",
    kicker: "Proyecto personal · críticas reales",
    heading: "Índice",
    deck: "No vendemos juegos. Hacemos análisis sinceros.",
    "average.label": "Mi media",
    "average.missing": "Falta mi nota.",
    "average.empty": "Todavía no hay juegos terminados",
    "average.one": "1 nota, sin redondear hacia arriba",
    "average.many": "{n} notas, sin redondear hacia arriba",
    entries: "Ranking",
    "news.title": "Noticias",
    "news.archive": "Archivo de noticias",
    "news.archive.open": "Ver archivo de noticias",
    "news.all": "Todas las noticias (páginas individuales)",
    "news.archive.empty": "Todavía no hay noticias archivadas.",
    "news.empty": "Todavía no hay noticias.",
    "news.source": "Fuente",
    "news.prev": "Anterior",
    "news.next": "Siguiente",
    search: "Buscar",
    "search.placeholder": "Título o estudio",
    genre: "Género",
    "filter.platform": "Sistema",
    band: "Tramo",
    sort: "Orden",
    clear: "Limpiar",
    "filter.all": "Todos",
    "band.alta": "8,5 o más",
    "band.buena": "7 a 8,4",
    "band.correcta": "5,5 a 6,9",
    "band.floja": "4 a 5,4",
    "band.no": "Menos de 4",
    "sort.desc": "Nota, de mayor a menor",
    "sort.asc": "Nota, de menor a mayor",
    "sort.year": "Año, más reciente",
    "sort.title": "Título",
    "scale.title": "Qué significa la nota",
    "scale.9": "Juego excelente",
    "scale.7": "Juego notable. Sin ser perfecto, es un juegazo.",
    "scale.55": "Se puede pasar. No lo recomendaríamos a ciegas.",
    "scale.4": "Los fallos pesan más que los aciertos.",
    "scale.0": "No merece las horas.",
    "params.title": "Parámetros de la nota",
    "params.innovation": "Innovación",
    "params.graphics": "Gráficos",
    "params.sound": "Sonido",
    "params.story": "Historia",
    "params.gameplay": "Gameplay",
    footer: "Notas de un jugador, no de una redacción ni de un anuncio. Las reseñas de los lectores son públicas.",
    "col.num": "Nº",
    "col.game": "Juego",
    "col.year": "Año",
    "col.score": "Nota final sincera",
    "count.one": "1 juego",
    "count.many": "{n} juegos",
    "empty.filter": "Ningún juego encaja con ese filtro. Prueba con otro tramo o limpia la búsqueda.",
    "empty.none": "Todavía no hay juegos terminados.",
    "judge.pending": "Nota pendiente",
    "judge.high": "Casi sin reservas",
    "judge.good": "Bueno, con peros",
    "judge.ok": "Se puede pasar",
    "judge.low": "Los fallos pesan",
    "judge.no": "No merece las horas",
    "comments.none": "Sin reseñas",
    "comments.one": "1 reseña",
    "comments.many": "{n} reseñas",
    "hist.caption": "Dónde caen las notas",
    "hist.count": "{n} juegos",
    "review.score": "Nota final sincera, sobre 10",
    "review.pending": "Nota final sincera pendiente, sobre 10",
    "review.short": "Pequeña reseña",
    "review.trailer": "Tráiler",
    "review.verdict": "Veredicto",
    "review.playedOn": "Analizado en {platform}",
    "meta.title": "Metacritic ({platform})",
    "meta.critic": "Crítica",
    "meta.users": "Usuarios",
    "meta.note": "No es la nota de esta página.",
    "meta.reviews": "{n} críticas",
    "meta.ratings": "{n} votos",
    "params.reality": "Si un juego es bueno tendrá buena nota, si es mediocre tendrá una nota mediocre y si es malo tendrá mala nota. Las notas se ajustarán a la realidad. La nota final sincera es la media de estas cinco.",
    close: "Cerrar",
    comments: "Reseñas de lectores",
    "comments.empty": "Todavía no hay reseñas de lectores.",
    "comments.of": "Reseñas de lectores de {title}",
    "comments.public": "La reseña queda pública.",
    "comments.github": "Ver en GitHub",
    "comments.load": "No se han podido cargar las reseñas.",
    name: "Nombre",
    anonymous: "Anónimo",
    "comment.label": "Tu reseña",
    "comment.score": "Tu nota",
    publish: "Publicar",
    "comment.required": "Escribe la reseña.",
    "comment.score.required": "Pon una nota del 0 al 10.",
    remove: "Borrar"
  },
  en: {
    title: "CriticGaming | Video game reviews and news",
    "lang.label": "Language",
    contact: "Contact",
    "nav.label": "Sections",
    "nav.index": "Index",
    "nav.news": "News",
    "nav.previews": "Previews",
    "previews.title": "Previews",
    "previews.intro": "First impressions of demos, betas and early builds. No final score.",
    "previews.empty": "Our first previews are coming soon.",
    "nav.entries": "Ranking",
    "nav.scale": "The score",
    "nav.params": "Criteria",
    skip: "Skip to the list",
    kicker: "Personal project · real criticism",
    heading: "Index",
    deck: "We don't sell games. We write honest reviews.",
    "average.label": "My average",
    "average.missing": "My score is missing.",
    "average.empty": "No finished games yet",
    "average.one": "1 score, not rounded up",
    "average.many": "{n} scores, not rounded up",
    entries: "Ranking",
    "news.title": "News",
    "news.archive": "News archive",
    "news.archive.open": "View news archive",
    "news.all": "All news (individual pages)",
    "news.archive.empty": "No archived news yet.",
    "news.empty": "No news yet.",
    "news.source": "Source",
    "news.prev": "Previous",
    "news.next": "Next",
    search: "Search",
    "search.placeholder": "Title or studio",
    genre: "Genre",
    "filter.platform": "Platform",
    band: "Range",
    sort: "Order",
    clear: "Clear",
    "filter.all": "All",
    "band.alta": "8.5 or higher",
    "band.buena": "7 to 8.4",
    "band.correcta": "5.5 to 6.9",
    "band.floja": "4 to 5.4",
    "band.no": "Under 4",
    "sort.desc": "Score, high to low",
    "sort.asc": "Score, low to high",
    "sort.year": "Year, newest",
    "sort.title": "Title",
    "scale.title": "What the score means",
    "scale.9": "Excellent game",
    "scale.7": "A notable game. Not perfect, but a great one.",
    "scale.55": "You can get through it. I would not recommend it blindly.",
    "scale.4": "The faults outweigh the strengths.",
    "scale.0": "Not worth the hours.",
    "params.title": "What the score is based on",
    "params.innovation": "Innovation",
    "params.graphics": "Graphics",
    "params.sound": "Sound",
    "params.story": "Story",
    "params.gameplay": "Gameplay",
    footer: "Scores from a player, not a newsroom or an ad. Reader reviews are public.",
    "col.num": "No.",
    "col.game": "Game",
    "col.year": "Year",
    "col.score": "Honest final score",
    "count.one": "1 game",
    "count.many": "{n} games",
    "empty.filter": "No game matches that filter. Try another range or clear the search.",
    "empty.none": "No finished games yet.",
    "judge.pending": "Score pending",
    "judge.high": "Almost no reservations",
    "judge.good": "Good, with objections",
    "judge.ok": "You can get through it",
    "judge.low": "The faults weigh more",
    "judge.no": "Not worth the hours",
    "comments.none": "No reviews",
    "comments.one": "1 review",
    "comments.many": "{n} reviews",
    "hist.caption": "Where the scores land",
    "hist.count": "{n} games",
    "review.score": "Honest final score, out of 10",
    "review.pending": "Honest final score pending, out of 10",
    "review.short": "Short review",
    "review.trailer": "Trailer",
    "review.verdict": "Verdict",
    "review.playedOn": "Reviewed on {platform}",
    "meta.title": "Metacritic ({platform})",
    "meta.critic": "Critics",
    "meta.users": "Users",
    "meta.note": "This is not this page's score.",
    "meta.reviews": "{n} reviews",
    "meta.ratings": "{n} ratings",
    "params.reality": "If a game is good, it gets a good score. If it is mediocre, it gets a mediocre score. If it is bad, it gets a bad score. Scores will be adjusted to reality. The honest final score is the average of these five.",
    close: "Close",
    comments: "Reader reviews",
    "comments.empty": "No reader reviews yet.",
    "comments.of": "Reader reviews of {title}",
    "comments.public": "The review is public.",
    "comments.github": "View on GitHub",
    "comments.load": "The reviews could not be loaded.",
    name: "Name",
    anonymous: "Anonymous",
    "comment.label": "Your review",
    "comment.score": "Your score",
    publish: "Publish",
    "comment.required": "Write the review.",
    "comment.score.required": "Enter a score from 0 to 10.",
    remove: "Delete"
  }
};

const PARAMS = ["innovation", "graphics", "sound", "story", "gameplay"];

const GENRES = {
  strategy: { es: "Estrategia", en: "Strategy" },
  rpg: { es: "RPG", en: "RPG" },
  platform: { es: "Plataformas", en: "Platformer" },
  fps: { es: "FPS", en: "FPS" },
  adventure: { es: "Aventura", en: "Adventure" },
  action: { es: "Acción", en: "Action" },
  horror: { es: "Terror", en: "Horror" },
  racing: { es: "Carreras", en: "Racing" }
};

let lang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "es";
let openGame = null;

function t(key, vars) {
  let value = I18N[lang][key] ?? I18N.es[key] ?? key;
  if (vars) {
    Object.entries(vars).forEach(([name, replacement]) => {
      value = value.replaceAll(`{${name}}`, String(replacement));
    });
  }
  return value;
}

function locale() {
  return lang === "en" ? "en-US" : "es-ES";
}

function genreName(id) {
  return GENRES[id]?.[lang] || id;
}

function copyOf(game) {
  return game.text[lang] || game.text.es;
}

const BANDS = [
  { id: "no", label: "Menos de 4", test: (score) => score < 4 },
  { id: "floja", label: "4 a 5,4", test: (score) => score >= 4 && score < 5.5 },
  { id: "correcta", label: "5,5 a 6,9", test: (score) => score >= 5.5 && score < 7 },
  { id: "buena", label: "7 a 8,4", test: (score) => score >= 7 && score < 8.5 },
  { id: "alta", label: "8,5 o más", test: (score) => score >= 8.5 }
];

const state = {
  q: "",
  genre: "all",
  platform: "all",
  band: "all",
  sort: "score-desc"
};

let lastOpener = null;

function hasScore(score) {
  return typeof score === "number" && !Number.isNaN(score);
}

function youtubeId(value) {
  if (!value || typeof value !== "string") return "";
  const trimmed = value.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) return url.pathname.replace(/^\//, "").slice(0, 11);
    const fromQuery = url.searchParams.get("v");
    if (fromQuery) return fromQuery;
    const embed = url.pathname.match(/\/(?:embed|shorts)\/([\w-]{11})/);
    return embed?.[1] || "";
  } catch {
    return "";
  }
}

function finalScore(game) {
  const values = PARAMS.map((id) => game.scores?.[id]).filter(hasScore);
  if (!values.length) return null;
  const average = values.reduce((sum, score) => sum + score, 0) / values.length;
  return ["civilization-vii","grand-theft-auto-vi"].includes(game.id) ? Math.round(average * 10) / 10 : average;
}

function formatScore(score) {
  if (!hasScore(score)) return "—";
  return score.toLocaleString(locale(), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2
  });
}

function normalize(value) {
  return value
    .toLocaleLowerCase(locale())
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

const cgScoreLabels = {es:["Injugable.","Desastre absoluto.","Muy mal juego. No merece tu tiempo ni tu dinero.","Mal juego. Sus defectos superan ampliamente sus virtudes.","Juego decepcionante. Difícil de recomendar.","Juego mediocre.","Buen juego, pero con matices.","Te gustará si te gusta el género.","Te gustará independientemente del género.","Obra maestra.","Top de obras maestras de todos los tiempos."],en:["Unplayable.","An absolute disaster.","A very bad game. Not worth your time or money.","A bad game. Its flaws far outweigh its strengths.","A disappointing game. Difficult to recommend.","A mediocre game.","A good game, but with caveats.","You will enjoy it if you like the genre.","You will enjoy it regardless of genre.","Masterpiece.","Among the greatest masterpieces of all time."]};
function cgScoreTier(score) { const shown=Number(score.toFixed(2)); return shown >= 9.5 ? 10 : Math.max(0, Math.min(9, Math.floor(shown))); }
function judgement(score) { return hasScore(score) ? cgScoreLabels[lang][cgScoreTier(score)] : t("judge.pending"); }

function bandOf(score) {
  if (!hasScore(score)) return null;
  return BANDS.find((band) => band.test(score))?.id ?? null;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function scoreRank(game) {
  const score = finalScore(game);
  return hasScore(score) ? score : -1;
}

function compare(a, b) {
  if (state.sort === "score-asc") return scoreRank(a) - scoreRank(b) || a.title.localeCompare(b.title, locale());
  if (state.sort === "year-desc") return b.year - a.year || a.title.localeCompare(b.title, locale());
  if (state.sort === "title") return a.title.localeCompare(b.title, locale());
  return scoreRank(b) - scoreRank(a) || a.title.localeCompare(b.title, locale());
}

function reviewedPlatform(game) {
  const name = normalize(String(game.playedOn || ""));
  if (/^(pc|windows|steam)(?:\b|$)/.test(name)) return "pc";
  if (/\b(?:ps5|playstation 5)\b/.test(name)) return "ps5";
  if (/\bswitch\s*2\b/.test(name)) return "switch2";
  return "";
}

function matches(game) {
  if (state.platform !== "all" && reviewedPlatform(game) !== state.platform) return false;
  if (state.genre !== "all" && !game.genres.includes(state.genre)) return false;
  if (state.band !== "all" && bandOf(finalScore(game)) !== state.band) return false;
  if (!state.q) return true;
  const haystack = normalize([
    game.title,
    game.developer,
    game.aka,
    game.playedOn,
    reviewedPlatform(game) === "ps5" ? "PS5 PlayStation 5" : reviewedPlatform(game) === "switch2" ? "Switch 2 Nintendo Switch 2" : reviewedPlatform(game) === "pc" ? "PC" : "",
    game.genres.map(genreName).join(" "),
    copyOf(game).verdict
  ].join(" "));
  return haystack.includes(normalize(state.q));
}

const REVIEWS_REPO = "torettoblogg-sketch/notas-sinceras";
let readerReviews = {};
let reviewsLoaded = false;
let reviewsFailed = false;

function commentsFor(gameId) {
  const items = readerReviews[gameId];
  return Array.isArray(items) ? items : [];
}

function parseReviewIssue(issue) {
  const body = issue.body || "";
  const game = body.match(/^Juego:\s*(\S+)/m);
  if (!game || !GAMES.some((item) => item.id === game[1])) return null;
  const scoreMatch = body.match(/^Nota:\s*([0-9]+(?:[.,][0-9]+)?)/m);
  const nameMatch = body.match(/^Nombre:\s*(.+)$/m);
  const text = body.replace(/^Juego:\s*\S+\s*\nNota:\s*.+\s*\nNombre:\s*.+\s*\n+/, "").trim();
  const score = scoreMatch ? Number(scoreMatch[1].replace(",", ".")) : null;
  return {
    id: issue.number,
    gameId: game[1],
    score: Number.isFinite(score) ? score : null,
    name: nameMatch ? nameMatch[1].trim() : "",
    text,
    at: issue.created_at,
    url: issue.html_url
  };
}

const cgClient = import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.102.0/+esm")
  .then(({createClient}) => {
    const client = createClient("https://ubijglfhkekcileqgpcw.supabase.co", "sb_publishable_MwujzScUGGI_C-LskxI_zQ_ie0Blktt");
    client.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session?.user?.id) {
        setTimeout(() => showPasswordRecovery(client, session.user.id), 0);
      }
    });
    return client;
  })
  .catch(() => null);
const cgText = (es, en) => lang === "en" ? en : es;
function cgFounderBadge(n) { const badge = el("span","cg-founder-badge"); if (!n) return document.createTextNode(""); badge.textContent = "★ " + cgText("Fundador","Founding member") + " #" + String(n).padStart(3,"0"); badge.style.cssText = "display:inline-block;margin-left:.4em;padding:.16em .5em;border:1px solid #a87b24;border-radius:4px;background:linear-gradient(135deg,#fff1bc,#e4bd65);color:#4b320c;font-size:.78em;font-weight:700;line-height:1.35;white-space:nowrap;vertical-align:baseline;"; return badge; }
async function cgFounderBanner(host) {
  const box=el("div","cg-founder-box");
  box.style.cssText="margin:.85rem 0;padding:1rem;border:1px solid #b18b3b;border-radius:8px;background:var(--paper);";
  box.append(el("strong",null,cgText("Los 100 miembros fundadores de CriticGaming","CriticGaming's 100 founding members")),el("p",null,cgText("Forma parte de nuestra historia. Regístrate gratis y consigue un distintivo permanente si eres uno de los primeros 100 usuarios.","Be part of our history. Sign up free and earn a permanent badge if you are one of the first 100 users.")));
  const count=el("p","review-kicker",""); box.append(count);host.append(box);
  try {
    const client=await cgClient; if(!client)return;
    const {data}=await client.from("cg_founder_stats").select("claimed").eq("id",true).maybeSingle();
    if(data){const remaining=100-data.claimed;count.textContent=remaining>0?cgText(remaining+" plazas disponibles",remaining+" places available"):cgText("Las 100 plazas están asignadas.","All 100 places are assigned.");}
    const {data:s}=await client.auth.getSession();
    if(s?.session?.user){const {data:f}=await client.from("cg_founders").select("founder_number").eq("user_id",s.session.user.id).maybeSingle();if(f){const badgeLine=el("p",null,cgText("Tu distintivo:","Your badge:"));badgeLine.append(cgFounderBadge(f.founder_number));box.append(badgeLine);}}
  }catch{}
}

// English translations of published community reviews, keyed by the exact original.
// Edited or new reviews retain their original text until a translation is available.
const communityReviewTranslations = new Map([
  [
    "El RE4 original es parte de mis recuerdos, siempre tendré un cariño especial por aquellas tardes jugando en casa de mi primo. Por eso, este remake tiene algo especial: es volver a ese juego que tanto disfrutábamos, pero con tantos cambios que no se siente repetitivo. Nos hace revivir aquella nostalgia y recordar por qué nos gustaba tanto. Se siente como volver un poquito a la infancia mientras disfrutas de su ambientación impecable, sus enemigos y la evolución de León Kennedy",
    "The original RE4 is part of my memories, and I will always have a special fondness for those afternoons playing at my cousin's house. That's why this remake has something special: it's a return to the game we enjoyed so much, but with enough changes that it doesn't feel repetitive. It brings back that nostalgia and reminds us why we liked it so much. It feels like revisiting a little piece of childhood while enjoying its impeccable atmosphere, enemies and Leon Kennedy's evolution."
  ],
  [
    "Sinceramente es de los mejores juegos que he jugado en mi vida y mira que he jugado muchísimos dejarme explicarme. La historia nos presenta un Leon Kennedy mucho más mayor y con más experiencia que en R2, lo cual da paso a una rama de habilidades nuevas que nos permiten disfrutar mucho más de lo que lo habíamos hecho en R2. León sigue teniendo el carisma que tenía aunque un poco más maduro dado el paso del tiempo y eso se agradece. Visualmente es para mí el mejor resident Evil ya que no es ultra realista como el village o el 9 pero tampoco es una castaña como sería otro juego menos realista.",
    "Honestly, this is one of the best games I've played in my life, and I've played a great many. Let me explain. The story introduces a much older and more experienced Leon Kennedy than in RE2, opening up a new range of abilities that let us enjoy it much more than we did RE2. Leon still has his old charisma, but he's a little more mature with the passage of time, which is welcome. Visually, it's the best Resident Evil for me: it's not ultra-realistic like Village or RE9, but it doesn't look awful like a less realistic game might."
  ],
  [
    "Uno de los mejores contenidos secundarios que he visto en un juego de mundo abierto, Narrativa espectacular de principio a fin personajes que aunque algunos caigan en ciertos estereotipos se sienten como personas reales por las increibles actuaciones de los actores de captura de movimiento, Elementos RPG y Progresion muy trabajados y satisfactorios de  combinar para realizar distintas builds que cambian el juego por completo. Grafica y artisticamente aun a dia de hoy sigue siendo top, su punto flaco es que su mundo es mas decorativo que reactivo. Encima cuenta con el mejor dlc que he jugado.",
    "Some of the best side content I've seen in an open-world game, with spectacular storytelling from start to finish and characters who, even if some fall into stereotypes, feel like real people thanks to the incredible performances of the motion-capture actors. Its RPG elements and progression are very well designed and satisfying to combine into different builds that completely change the game. Visually and artistically, it is still top-tier today. Its weakness is that its world is more decorative than reactive. On top of that, it has the best DLC I've ever played."
  ],
  [
    "Resident Evil 4 Remake consigue algo que parecia bastante complicado: coger uno de los juegos mas importantes de la historia y rehacerlo practicamente desde cero sin perder la esencia del original. Todo se siente familiar pero al mismo tiempo suficientemente renovado como para que incluso alguien que haya jugado al original decenas de veces pueda volver a disfrutarlo como si fuera la primera vez. Es uno de esos juegos que puedo terminar y tener ganas de volver a empezar inmediatamente tiene un ritmo perfecto, un sistema de combate super dinamico y frenetico. Un must play en mi opinion.",
    "Resident Evil 4 Remake achieves something that seemed quite difficult: taking one of the most important games in history and rebuilding it practically from scratch without losing the essence of the original. Everything feels familiar yet sufficiently refreshed that even someone who has played the original dozens of times can enjoy it again as if it were their first time. It's one of those games I can finish and immediately want to start again. It has perfect pacing and a super-dynamic, frenetic combat system. A must-play in my opinion."
  ],
  [
    "Una obra maestra del survival horror, la mejor campaña de toda la saga resident evil combinando secciones de accion y survival horror puro y duro. Graficamente el RE engine luce espectacular conforme mas se trabaja en el motor ademas que es practicamente el motor perfecto para resident evil ya que donde brilla es en juegos mas lineales/pasilleros. Grace es un personaje con mucho potencial del cual se podria hacer un spin off y que decir de Leon Kennedy que no sepamos ya. Lo unico malo que le pondria es que el boss final no esta a la altura del juego pero por el resto de lo mejor de la saga.",
    "A survival horror masterpiece, with the best campaign in the entire Resident Evil series, combining action sections and pure survival horror. Graphically, the RE Engine looks spectacular as more work goes into it. It's practically the perfect engine for Resident Evil, since it shines in more linear, corridor-based games. Grace is a character with a lot of potential who could have her own spin-off, and what can be said about Leon Kennedy that we don't already know? My only complaint is that the final boss doesn't live up to the rest of the game, but otherwise it's one of the best entries in the series."
  ]
]);
function communityReviewText(original) {
  return lang === "en" ? (communityReviewTranslations.get(original) || original) : original;
}
function communityReviewTranslationNote(original) {
  if (lang !== "en") return "";
  return communityReviewTranslations.has(original) ? "English translation" : "Original review (translation not available)";
}


function showPasswordRecovery(client, userId) {
  if (document.getElementById("cg-password-recovery")) return;
  const modal = document.createElement("dialog");
  modal.id = "cg-password-recovery";
  modal.setAttribute("aria-labelledby", "cg-recovery-title");
  const content = el("div", "comment-form");
  content.style.padding = "1.5rem";
  const heading = el("h2", null, cgText("Restablecer contraseña", "Reset password"));
  heading.id = "cg-recovery-title";
  const form = el("form", "comment-form");
  const field = (labelText) => {
    const label = el("label", null, labelText);
    const input = document.createElement("input");
    input.type = "password";
    input.autocomplete = "new-password";
    input.minLength = 8;
    input.required = true;
    label.append(input);
    form.append(label);
    return input;
  };
  const password = field(cgText("Nueva contraseña (mínimo 8 caracteres)", "New password (at least 8 characters)"));
  const confirm = field(cgText("Repite la contraseña", "Confirm password"));
  const status = el("p", "review-kicker", "");
  status.setAttribute("role", "status");
  const save = el("button", "close-button", cgText("Guardar nueva contraseña", "Save new password"));
  save.type = "submit";
  const cancel = el("button", "close-button", cgText("Cancelar", "Cancel"));
  cancel.type = "button";
  let busy = false;
  let completed = false;
  const leave = async () => {
    if (busy) return;
    if (!completed) {
      busy = true;
      save.disabled = true;
      cancel.disabled = true;
      try {
        const {error} = await client.auth.signOut({scope:"local"});
        if (error) throw error;
      } catch {
        status.textContent = cgText("No se pudo cerrar la sesión. Inténtalo de nuevo.", "Could not sign out. Try again.");
        busy = false;
        save.disabled = false;
        cancel.disabled = false;
        return;
      }
    }
    modal.close();
    modal.remove();
    location.reload();
  };
  cancel.addEventListener("click", leave);
  modal.addEventListener("cancel", event => { event.preventDefault(); void leave(); });
  form.append(status, save, cancel);
  content.append(heading, form);
  modal.append(content);
  document.body.append(modal);
  modal.showModal();
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy || completed) return;
    if (password.value !== confirm.value) {
      status.textContent = cgText("Las contraseñas no coinciden.", "Passwords do not match.");
      return;
    }
    busy = true;
    save.disabled = true;
    cancel.disabled = true;
    status.textContent = "";
    try {
      const current = await client.auth.getUser();
      if (current.error || current.data?.user?.id !== userId) {
        status.textContent = cgText("El enlace ya no es válido. Solicita otro.", "This link is no longer valid. Request a new one.");
        return;
      }
      const result = await client.auth.updateUser({password:password.value});
      if (result.error) {
        status.textContent = cgText("No se pudo cambiar la contraseña. Comprueba los requisitos o solicita otro enlace.", "Could not change your password. Check the requirements or request a new link.");
        return;
      }
      password.value = "";
      confirm.value = "";
      password.disabled = true;
      confirm.disabled = true;
      save.hidden = true;
      completed = true;
      cancel.textContent = cgText("Continuar", "Continue");
      const signedOut = await client.auth.signOut();
      if (signedOut.error) {
        completed = false;
        status.textContent = cgText("Contraseña cambiada. Pulsa Continuar para cerrar sesión.", "Password changed. Select Continue to sign out.");
      } else {
        status.textContent = cgText("Contraseña cambiada. Ya puedes iniciar sesión con la nueva contraseña.", "Password changed. You can now sign in with your new password.");
      }
    } catch {
      status.textContent = cgText("No se pudo completar la operación. Inténtalo de nuevo.", "Could not complete the operation. Try again.");
    } finally {
      busy = false;
      save.disabled = false;
      cancel.disabled = false;
    }
  });
}

async function loadReaderReviews() {
  const next = {};
  const add = (review) => {
    if (!review) return;
    (next[review.gameId] ||= []).push(review);
  };
  let failed = false;
  try {
    const client = await cgClient;
    if (!client) throw Error("connection");
    const {data, error} = await client.from("cg_reviews")
      .select("game_id,user_id,score,body,created_at,cg_profiles(alias)")
      .order("created_at", {ascending:false});
    if (error) throw error;
    const founderIds = [...new Set(data.map(r => r.user_id))];
    const founders = founderIds.length ? await client.from("cg_founders").select("user_id,founder_number").in("user_id",founderIds) : {data:[]};
    const founderNumbers = new Map((founders.data || []).map(r => [r.user_id,r.founder_number]));
    data.forEach(r => add({id:r.user_id,gameId:r.game_id,score:Number(r.score),
      name:r.cg_profiles?.alias || "",text:r.body,at:r.created_at,founder:founderNumbers.get(r.user_id)}));
  } catch { failed = true; }
  // Preserve previously published GitHub reader reviews, read-only.
  try {
    const response = await fetch(`https://api.github.com/repos/${REVIEWS_REPO}/issues?state=open&labels=${encodeURIComponent("reseña")}&per_page=100`, {headers:{Accept:"application/vnd.github+json"}});
    if (response.ok) (await response.json()).forEach(issue => add(parseReviewIssue(issue)));
  } catch {}
  readerReviews = next;
  reviewsFailed = failed;
  reviewsLoaded = true;
  renderList();
  renderCommunity();
  if (openGame && dialog.open) openReview(openGame, lastOpener);
}

function commentLabel(count) {
  if (count === 0) return t("comments.none");
  if (count === 1) return t("comments.one");
  return t("comments.many", { n: count });
}

function formatWhen(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(locale(), { dateStyle: "medium", timeStyle: "short" });
}

function setCommentCount(gameId) {
  const node = listEl.querySelector(`[data-comments="${gameId}"]`);
  if (!node) return;
  const count = commentsFor(gameId).length;
  node.hidden = count === 0;
  node.textContent = commentLabel(count);
}

function renderSummary() {
  const scores = GAMES.map(finalScore).filter(hasScore);
  if (!scores.length) {
    averageEl.textContent = "—";
    averageNoteEl.textContent = GAMES.length ? t("average.missing") : t("average.empty");
  } else {
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    averageEl.textContent = formatScore(average);
    averageNoteEl.textContent = scores.length === 1
      ? t("average.one")
      : t("average.many", { n: scores.length });
  }

  const counts = BANDS.map((band) => GAMES.filter((game) => hasScore(finalScore(game)) && band.test(finalScore(game))).length);
  const max = Math.max(...counts, 1);
  histEl.replaceChildren();
  BANDS.forEach((band, index) => {
    const column = el("div", "hist-col");
    const bar = el("div", counts[index] ? "hist-bar" : "hist-bar is-empty");
    bar.style.height = counts[index] ? `${Math.max(14, (counts[index] / max) * 72)}px` : "2px";
    bar.title = t("hist.count", { n: counts[index] });
    column.append(bar, el("span", "hist-label", `${t(`band.${band.id}`)} · ${counts[index]}`));
    histEl.append(column);
  });
}

function renderGenres() {
  const genres = [...new Set(GAMES.flatMap((game) => game.genres))].sort((a, b) => genreName(a).localeCompare(genreName(b), locale()));
  const selected = state.genre;
  genreEl.replaceChildren(el("option", null, t("filter.all")));
  genreEl.firstChild.value = "all";
  genres.forEach((genre) => {
    const option = el("option", null, genreName(genre));
    option.value = genre;
    genreEl.append(option);
  });
  genreEl.value = genres.includes(selected) || selected === "all" ? selected : "all";
  state.genre = genreEl.value;
}

function newsCopy(item) {
  return item.text?.[lang] || item.text?.es || null;
}

function newsParagraphs(copy) {
  if (!copy) return [];
  if (Array.isArray(copy.body)) {
    return copy.body.filter((paragraph) => typeof paragraph === "string" && paragraph.trim());
  }
  if (typeof copy.body === "string" && copy.body.trim()) return [copy.body.trim()];
  return [];
}

function newsStamp(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
}

function newsHour(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : "";
}

function newsDate(value) {
  const stamp = newsStamp(value);
  if (!stamp) return "";
  const date = new Date(`${stamp}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(locale(), { dateStyle: "medium" });
}

function httpUrl(value) {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

function newsEntries(source = NEWS) {
  if (!Array.isArray(source)) return [];
  return source.filter((item) => newsCopy(item)?.title).sort((a, b) => {
    return newsStamp(b.date).localeCompare(newsStamp(a.date)) || newsCopy(a).title.localeCompare(newsCopy(b).title, locale());
  });
}

// Preserve all published news; the front page shows only the ten newest, plus the contest.
function splitNews(source = NEWS) {
  const contest = source.filter(item => item.id === "criticgaming-sorteo-eneba-2026");
  const regular = source.filter(item => item.id !== "criticgaming-sorteo-eneba-2026")
    .sort((a,b) => newsStamp(b.date).localeCompare(newsStamp(a.date)));
  const limit = Number.isInteger(regular[0]?.editionSize) ? regular[0].editionSize : 10;
  return { recent: [...contest, ...regular.slice(0, limit)], archive: regular.slice(limit) };
}

function renderNews(selector = "#noticias-lista", source = NEWS, emptyKey = "news.empty", archiveMode = false) {
  const host = document.querySelector(selector);
  if (!host) return;
  const items = newsEntries(source);
  host.replaceChildren();
  if (!items.length) {
    host.append(el("p", "empty", t(emptyKey)));
    return;
  }

  const previewMode = selector === "#previews-lista";
  const cardMode = (selector === "#noticias-lista" || previewMode) && !archiveMode;
  const carousel = el("div", "news-carousel");
  const viewport = el("div", "news-viewport");
  const track = el("div", cardMode ? "cg-news-grid" : "news-track");
  let index = 0;
  let archiveGroup = null;
  let archiveDate = null;

  function show(next) {
    index = (next + items.length) % items.length;
    track.style.transform = `translateX(${-index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
  }

  items.forEach((item) => {
    const copy = newsCopy(item);
    const article = el("article", "news-item");
    if (cardMode) article.id = `${previewMode ? "preview" : "noticia"}-${item.id}`;
    const when = newsDate(item.date);
    if (when) {
      const time = el("time", "news-date", when);
      time.dateTime = item.date;
      article.append(time);
    }
    const heading = document.createElement("h3");
    const game = typeof GAMES !== "undefined" ? GAMES.find((entry) => entry.id === item.game) : null;
    if (game) {
      const link = document.createElement("a");
      link.className = "news-title-link";
      link.href = `#${game.id}`;
      link.textContent = copy.title;
      heading.append(link);
    } else if (selector !== "#previews-lista") {
      const link = document.createElement("a");
      link.className = "news-title-link";
      link.href = `${lang === "en" ? "/en" : ""}/noticias/${encodeURIComponent(item.id)}/`;
      link.textContent = copy.title;
      heading.append(link);
    } else {
      const link = document.createElement("a");
      link.className = "news-title-link";
      link.href = `${lang === "en" ? "/en" : ""}/previews/${encodeURIComponent(item.id)}/`;
      link.textContent = copy.title;
      heading.append(link);
    }
    const hour = newsHour(item.time);
    if (hour) {
      const stamp = el("span", "news-hour", hour);
      heading.append(stamp);
    }
    article.append(heading);
    if (!game && selector !== "#previews-lista") { const discuss=el("a","news-title-link",lang === "en" ? "Comment on this news" : "Comentar esta noticia"); discuss.href=(lang === "en" ? "/en" : "")+"/noticias/"+encodeURIComponent(item.id)+"/#cg-article-comments"; article.append(discuss); }
    const trailerId = youtubeId(item.trailer);
    const inlineImage = typeof item.imageInline === "string" && /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(item.imageInline) ? item.imageInline : "";
    const imageSrc = inlineImage || (typeof item.image === "string" && item.image.trim() ? item.image.trim() : (cardMode && trailerId ? "https://i.ytimg.com/vi/" + trailerId + "/hqdefault.jpg" : ""));
    if (imageSrc && (cardMode || !trailerId || previewMode)) {
      const photo = document.createElement("img");
      photo.className = "news-photo";
      photo.alt = copy.title;
      photo.loading = "lazy";
      photo.decoding = "async";
      photo.addEventListener("error", () => {
        if (cardMode) {
          const fallback = el("div", "cg-news-placeholder", item.source?.name || "CriticGaming");
          fallback.setAttribute("aria-hidden", "true");
          photo.replaceWith(fallback);
        } else photo.remove();
      });
      photo.src = imageSrc;
      if (previewMode) {
        const coverLink = document.createElement("a");
        coverLink.href = `${lang === "en" ? "/en" : ""}/previews/${encodeURIComponent(item.id)}/`;
        coverLink.append(photo);
        article.prepend(coverLink);
      } else if (cardMode) article.prepend(photo);
      else article.append(photo);
    } else if (cardMode) {
      const placeholder = el("div", "cg-news-placeholder", item.source?.name || "CriticGaming");
      placeholder.setAttribute("aria-hidden", "true");
      article.prepend(placeholder);
    }
    if (trailerId && !previewMode) {
      const trailerTitle = item.trailerTitle?.[lang] || item.trailerTitle?.es || t("review.trailer");
      const trailer = el("div", "review-trailer");
      const frame = document.createElement("iframe");
      frame.loading = "lazy";
      frame.src = `https://www.youtube.com/embed/${trailerId}`;
      frame.title = trailerTitle;
      frame.setAttribute("allowfullscreen", "");
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      trailer.append(frame);
      article.append(el("h3", "comments-title", trailerTitle), trailer);
    }
    const paragraphs = newsParagraphs(copy);
    if (paragraphs.length) {
      const body = el("div", "news-body");
      (previewMode ? paragraphs.slice(0, 1) : paragraphs).forEach((paragraph) => body.append(el("p", null, paragraph)));
      article.append(body);
    }
    if (previewMode) {
      const readMore = el("a", "news-title-link", lang === "en" ? "Read full preview" : "Leer preview completa");
      readMore.href = `${lang === "en" ? "/en" : ""}/previews/${encodeURIComponent(item.id)}/`;
      article.append(readMore);
    }
    if (Array.isArray(item.notes)) {
      item.notes.forEach((note) => {
        if (!hasScore(note.score)) return;
        const label = note.id ? t(`params.${note.id}`) : "";
        if (!label) return;
        const list = el("ul", "breakdown");
        const row = el("li", "breakdown-row");
        row.append(el("span", null, label), el("span", null, formatScore(note.score)));
        list.append(row);
        article.append(list);
        const paragraph = note.text?.[lang] || note.text?.es;
        if (paragraph) article.append(el("p", null, paragraph));
      });
    }
    if (item.source?.name) {
      const source = el("p", "news-source", `${t("news.source")}: `);
      const href = httpUrl(item.source.url);
      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = item.source.name;
        source.append(link);
      } else {
        source.append(item.source.name);
      }
      article.append(source);
    }
    if (archiveMode) {
      const day = newsStamp(item.date);
      if (!archiveGroup || archiveDate !== day) {
        archiveDate = day;
        archiveGroup = el("div", "cg-archive-day");
        archiveGroup.append(el("h3", "cg-archive-date", when || (lang === "en" ? "Undated" : "Sin fecha")));
        host.append(archiveGroup);
      }
      const details = document.createElement("details");
      details.id = `noticia-${item.id}`;
      details.className = "cg-archive-item";
      const summary = document.createElement("summary");
      summary.textContent = copy.title;
      details.append(summary, article);
      archiveGroup.append(details);
    } else {
      track.append(article);
    }
  });

  if (archiveMode) return;
  if (cardMode) { host.append(track); return; }

  const prev = document.createElement("button");
  prev.type = "button";
  prev.className = "news-arrow news-prev";
  prev.textContent = t("news.prev");
  prev.addEventListener("click", () => show(index - 1));

  const next = document.createElement("button");
  next.type = "button";
  next.className = "news-arrow news-next";
  next.textContent = t("news.next");
  next.addEventListener("click", () => show(index + 1));

  const dots = items.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "news-dot";
    dot.setAttribute("aria-label", String(i + 1));
    dot.addEventListener("click", () => show(i));
    return dot;
  });
  const pager = el("div", "news-dots");
  dots.forEach((dot) => pager.append(dot));

  viewport.append(track);
  carousel.append(prev, viewport, next, pager);
  host.append(carousel);
  show(0);
}

function renderList() {
  const visible = GAMES.filter(matches).sort(compare);
  countEl.textContent = visible.length === 1 ? t("count.one") : t("count.many", { n: visible.length });
  listEl.replaceChildren();

  if (!visible.length) {
    listEl.append(el("p", "empty", GAMES.length ? t("empty.filter") : t("empty.none")));
    return;
  }

  const wrap = el("div", "game-list");
  const head = el("div", "index-head");
  [t("col.num"), t("col.game"), t("col.year"), t("col.score")].forEach((label) => head.append(el("span", null, label)));
  wrap.append(head);
  visible.forEach((game, index) => {
    const row = el("div", "game");
    const button = el("button", "game-open");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    const count = commentsFor(game.id).length;
    const comments = el("p", "meta", count ? commentLabel(count) : "");
    comments.dataset.comments = game.id;
    comments.hidden = count === 0;
    const copy = el("span", "copy");
    copy.append(
      el("h3", null, game.title),
      el("p", "meta", [game.developer, game.playedOn ? (lang === "en" ? "Reviewed on: " : "Analizado en: ") + game.playedOn : null, game.genres.map(genreName).join(", ")].filter(Boolean).join(" · "))
    );
    const verdict = copyOf(game).verdict;
    if (verdict) copy.append(el("p", "verdict", verdict));
    copy.append(comments);
    if (game.image) {
      row.classList.add("has-cover");
      const cover = document.createElement("img");
      cover.className = "cover";
      cover.alt = "";
      cover.loading = "lazy";
      cover.decoding = "async";
      cover.style.objectFit = "contain";
      cover.style.objectPosition = "center";
      const coverSources = [...new Set([game.listImage, game.image].filter(Boolean))];
      let coverIndex = 0;
      cover.addEventListener("error", () => {
        coverIndex += 1;
        if (coverIndex < coverSources.length) {
          cover.src = coverSources[coverIndex];
        } else {
          const placeholder = el("span", "cover", game.title);
          placeholder.style.cssText = "display:flex;align-items:center;justify-content:center;text-align:center;padding:.3rem;box-sizing:border-box;font-size:.62rem;line-height:1.15;overflow-wrap:anywhere";
          cover.replaceWith(placeholder);
        }
      });
      cover.src = coverSources[0];
      button.append(cover);
    }
    button.append(
      el("span", "num", String(index + 1).padStart(2, "0")),
      copy,
      el("span", "year", String(game.year)),
      el("span", "score", formatScore(finalScore(game)))
    );
    button.addEventListener("click", () => openReview(game, button));
    row.append(button);
    wrap.append(row);
  });
  listEl.append(wrap);
}

// Community registration uses the same Supabase account as reader reviews.
function communityButton(label, action, primary = false) {
  const button = el("button", primary ? "cg-join-button" : "close-button", label);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}
function openCommunityAccount(opener, register = true) {
  const previous = document.getElementById("cg-account");
  if (previous) { previous.focus(); return; }
  const modal = document.createElement("dialog");
  modal.id = "cg-account";
  modal.setAttribute("aria-labelledby", "cg-account-title");
  const content = el("div", "cg-account-content");
  modal.append(content);
  document.body.append(modal);
  modal.addEventListener("close", () => { modal.remove(); opener?.focus(); });
  modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });
  const goToReviews = () => {
    modal.close();
    document.getElementById("entradas").scrollIntoView({block:"start"});
  };
  async function draw(create) {
    content.replaceChildren();
    const header = el("div", "cg-account-head");
    const title = el("h2", null, create ? cgText("Crea tu cuenta gratis", "Create your free account") : cgText("Iniciar sesión", "Sign in"));
    title.id = "cg-account-title";
    header.append(title, communityButton(cgText("Cerrar", "Close"), () => modal.close()));
    content.append(header);
    const status = el("p", "review-kicker", cgText("Cargando…", "Loading…"));
    status.setAttribute("role", "status");
    content.append(status);
    try {
      const client = await cgClient;
      if (!modal.isConnected) return;
      if (!client) throw Error("connection");
      const {data, error} = await client.auth.getSession();
      if (!modal.isConnected) return;
      if (error) throw error;
      if (data?.session?.user?.email_confirmed_at) {
        status.textContent = cgText("Ya tienes una cuenta activa. Elige un juego y publica tu reseña.", "Your account is active. Choose a game and publish your review.");
        content.append(communityButton(cgText("Elegir un juego", "Choose a game"), goToReviews, true));
        return;
      }
      status.textContent = "";
      const form = el("form", "comment-form");
      const field = (label, type, autocomplete) => {
        const wrap = el("label", null, label);
        const input = document.createElement("input");
        input.type = type; input.autocomplete = autocomplete; input.required = true;
        wrap.append(input); form.append(wrap); return input;
      };
      const email = field(cgText("Correo electrónico", "Email"), "email", "email");
      email.maxLength = 254;
      const password = field(cgText("Contraseña", "Password"), "password", create ? "new-password" : "current-password");
      if (create) password.minLength = 8;
      const submit = el("button", "cg-join-button", create ? cgText("Crear cuenta gratis", "Create free account") : cgText("Iniciar sesión", "Sign in"));
      submit.type = "submit";
      const toggle = communityButton(create ? cgText("Ya tengo cuenta", "I already have an account") : cgText("Registrarme", "Register"), () => draw(!create));
      const feedback = el("p", "review-kicker", "");
      feedback.setAttribute("role", "status");
      form.append(el("p", "review-kicker", cgText("Tu correo no se publicará. Confírmalo para poder reseñar juegos.", "Your email will not be public. Confirm it to publish reviews.")), submit, toggle, feedback);
      if (!create) {
        const recover = communityButton(cgText("Recuperar contraseña", "Reset password"), async () => {
          if (!email.reportValidity()) return;
          recover.disabled = true;
          try {
            const result = await client.auth.resetPasswordForEmail(email.value.trim(), {redirectTo:"https://criticgaming.com"});
            feedback.textContent = result.error && (result.error.status === 429 || result.error.status >= 500)
              ? cgText("Inténtalo más tarde.", "Try again later.")
              : cgText("Si existe esa cuenta, recibirás un enlace. Revisa también spam.", "If that account exists, you will receive a link. Check spam too.");
          } catch { feedback.textContent = cgText("Error de conexión.", "Connection error."); }
          finally { recover.disabled = false; }
        });
        form.append(recover);
      }
      form.addEventListener("submit", async event => {
        event.preventDefault();
        submit.disabled = true; toggle.disabled = true; feedback.textContent = "";
        try {
          const credentials = {email:email.value.trim(), password:password.value};
          const result = create ? await client.auth.signUp({...credentials,options:{emailRedirectTo:"https://criticgaming.com"}}) : await client.auth.signInWithPassword(credentials);
          password.value = "";
          if (result.error) {
            feedback.textContent = create ? cgText("No se pudo crear la cuenta. Comprueba los datos o inténtalo más tarde.", "Could not create your account. Check your details or try again later.") : cgText("Comprueba tus datos y confirma tu correo.", "Check your details and confirm your email.");
          } else if (result.data.session?.user?.email_confirmed_at) {
            await draw(false);
          } else {
            feedback.textContent = cgText("Revisa tu correo, también la carpeta de spam, y confirma tu cuenta. Después inicia sesión.", "Check your inbox and spam folder and confirm your account. Then sign in.");
          }
        } catch { feedback.textContent = cgText("Error de conexión. Inténtalo de nuevo.", "Connection error. Try again."); }
        finally { submit.disabled = false; toggle.disabled = false; }
      });
      content.append(form);
      email.focus();
    } catch { status.textContent = cgText("No se pudo conectar. Inténtalo de nuevo.", "Connection failed. Try again."); }
  }
  modal.showModal();
  draw(register);
}
function renderCommunity() {
  const host = document.getElementById("cg-community");
  if (!host) return;
  host.replaceChildren();
  const heading = el("h2", null, cgText("Tu opinión también cuenta", "Your opinion matters too"));
  heading.id = "cg-community-title";
  const actions = el("div", "cg-community-actions");
  const join = communityButton(cgText("Crear cuenta gratis", "Create free account"), () => openCommunityAccount(join), true);
  const login = communityButton(cgText("Ya tengo cuenta", "I already have an account"), () => openCommunityAccount(login, false));
  actions.append(join, login);
  host.append(heading, el("p", null, cgText("Comenta las noticias, puntúa videojuegos y publica tus propios análisis en CriticGaming.", "Comment on news, rate games and publish your own reviews on CriticGaming.")), actions,
    el("p", "review-kicker", cgText("Sin suscripciones ni costes.", "No subscriptions or fees.")));
  cgFounderBanner(host);
  const contest = (typeof NEWS !== "undefined" ? NEWS : []).find(item => item.id === "criticgaming-sorteo-eneba-2026");
  if (contest && Date.now() < Date.parse("2026-12-30T23:00:00+01:00")) {
    const promo = el("div", "cg-contest");
    const rules = document.createElement("a");
    rules.href = "#noticias"; rules.textContent = cgText("Ver las bases del concurso", "See giveaway details");
    promo.append(el("strong", null, cgText("Concurso: tarjeta Eneba de 30 €", "Giveaway: €30 Eneba gift card")),
      el("p", null, cgText("Regístrate y publica una reseña original de un juego ya analizado. Sorteo el 30 de diciembre.", "Register and publish an original review of a game we have reviewed. Draw on December 30.")), rules);
    host.append(promo);
  }
  const section = el("div", "cg-community-reviews");
  section.append(el("h3", null, cgText("Reseñas recientes de la comunidad", "Recent community reviews")));
  const recent = Object.values(readerReviews).flat().filter(r => GAMES.some(g => g.id === r.gameId) && r.text).sort((a,b) => String(b.at).localeCompare(String(a.at))).slice(0,3);
  if (!reviewsLoaded) section.append(el("p", "review-kicker", cgText("Cargando reseñas…", "Loading reviews…")));
  else if (!recent.length) section.append(el("p", null, reviewsFailed ? cgText("No se pudieron cargar las reseñas.", "Could not load reviews.") : cgText("Sé de los primeros en compartir tu opinión.", "Be one of the first to share your opinion.")));
  else recent.forEach(r => {
    const game = GAMES.find(g => g.id === r.gameId);
    const item = el("article", "cg-community-review");
    const label = game.title + (hasScore(r.score) ? " · " + formatScore(r.score) : "");
    const link = communityButton(label, () => openReview(game, link));
    const translated = communityReviewText(r.text);
    const author = el("p", "review-kicker", r.name || t("anonymous")); author.append(cgFounderBadge(r.founder));
    item.append(link, author, el("p", null, translated.length > 180 ? translated.slice(0,180) + "…" : translated));
    const translationNote = communityReviewTranslationNote(r.text);
    if (translationNote) item.append(el("p", "review-kicker", translationNote));
    section.append(item);
  });
  const browse = document.createElement("a");
  browse.href = "#entradas"; browse.textContent = cgText("Elige un juego para reseñar", "Choose a game to review");
  section.append(browse); host.append(section);
}

function mountComments(game, host) {
  const draw = () => {
    host.replaceChildren(el("h3", "comments-title", t("comments")));
    const items = commentsFor(game.id);
    if (!reviewsLoaded) host.append(el("p", "review-kicker", "…"));
    else if (reviewsFailed) host.append(el("p", "comment-error", t("comments.load")));
    else if (!items.length) host.append(el("p", "review-kicker", t("comments.empty")));
    items.forEach((comment) => {
      const article = el("article", "comment");
      const head = el("div", "comment-head");
      if (hasScore(comment.score)) head.append(el("p", "reader-score", formatScore(comment.score)));
      const meta = el("p", "comment-meta", comment.name || t("anonymous"));
      meta.append(cgFounderBadge(comment.founder), ` · ${formatWhen(comment.at)}`);
      head.append(meta);
      article.append(head);
      if (comment.text) {
        article.append(el("p", "comment-text", communityReviewText(comment.text)));
        const translationNote = communityReviewTranslationNote(comment.text);
        if (translationNote) article.append(el("p", "review-kicker", translationNote));
      }
      if (comment.url) {
        const link = document.createElement("a");
        link.className = "text-button";
        link.href = comment.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = t("comments.github");
        article.append(link);
      }
      host.append(article);
    });

    const panel = el("div", "comment-form");
    host.append(panel);
    const message = (value) => el("p", "review-kicker", value);
    const btn = (label) => {
      const node = el("button", "close-button", label);
      node.type = "button";
      return node;
    };
    const field = (form, label, type, auto, max) => {
      const wrap = el("label", null, label);
      const input = document.createElement(type === "textarea" ? "textarea" : "input");
      if (type !== "textarea") input.type = type;
      input.required = true;
      if (auto) input.autocomplete = auto;
      if (max) input.maxLength = max;
      wrap.append(input); form.append(wrap); return input;
    };
    const show = async () => {
      const client = await cgClient;
      if (!panel.isConnected) return;
      panel.replaceChildren();
      if (!client) {
        panel.append(message(cgText("No se pudo conectar. Recarga la página.", "Connection failed. Reload the page.")));
        return;
      }
      const {data, error} = await client.auth.getSession();
      if (!panel.isConnected) return;
      const user = data?.session?.user;
      if (error) {
        panel.append(message(cgText("No se pudo comprobar la sesión. Recarga la página.", "Could not check session. Reload the page.")));
        return;
      }
      if (!user || !user.email_confirmed_at) {
        const open = btn(cgText("Pon tu nota y escribe una reseña", "Rate and review this game"));
        open.classList.add("cg-join-button");
        panel.append(message(cgText("¿No estás de acuerdo con nuestra nota? Pon la tuya.", "Disagree with our score? Give it your own.")), open);
        open.addEventListener("click", () => authForm(true));
        const login = btn(cgText("Ya tengo cuenta", "I already have an account"));
        login.addEventListener("click", () => authForm(false));
        panel.append(login);
        function authForm(register) {
          panel.replaceChildren(message(cgText("Para publicar una reseña debes iniciar sesión o registrarte.", "Sign in or register to publish a review.")));
          const form = el("form", "comment-form");
          const email = field(form, cgText("Correo electrónico", "Email"), "email", "email", 254);
          const password = field(form, cgText("Contraseña", "Password"), "password", register ? "new-password" : "current-password");
          if (register) password.minLength = 8;
          const status = message("");
          status.setAttribute("role","status");
          const submit = btn(register ? cgText("Crear cuenta", "Create account") : cgText("Iniciar sesión", "Sign in"));
          submit.type = "submit";
          const toggle = btn(register ? cgText("Ya tengo cuenta", "I already have an account") : cgText("Registrarme", "Register"));
          toggle.addEventListener("click", () => authForm(!register));
          form.append(status, submit, toggle);
          if (!register) {
            const forgot = btn(cgText("¿Has olvidado tu contraseña?", "Forgot your password?"));
            forgot.addEventListener("click", () => {
              const previousEmail = email.value.trim();
              panel.replaceChildren(message(cgText("Introduce tu correo para recuperar la contraseña.", "Enter your email to reset your password.")));
              const recoveryForm = el("form", "comment-form");
              const recoveryEmail = field(recoveryForm, cgText("Correo electrónico", "Email"), "email", "email", 254);
              recoveryEmail.value = previousEmail;
              const recoveryStatus = message("");
              recoveryStatus.setAttribute("role", "status");
              const send = btn(cgText("Enviar enlace de recuperación", "Send recovery link"));
              send.type = "submit";
              const back = btn(cgText("Volver al inicio de sesión", "Back to sign in"));
              back.addEventListener("click", () => authForm(false));
              recoveryForm.append(recoveryStatus, send, back);
              panel.append(recoveryForm);
              recoveryEmail.focus();
              recoveryForm.addEventListener("submit", async event => {
                event.preventDefault();
                send.disabled = true;
                recoveryStatus.textContent = "";
                try {
                  const result = await client.auth.resetPasswordForEmail(recoveryEmail.value.trim(), {redirectTo:"https://criticgaming.com"});
                  if (result.error && (result.error.status === 429 || result.error.status >= 500)) {
                    recoveryStatus.textContent = cgText("No se pudo enviar la solicitud ahora. Inténtalo más tarde.", "Could not send the request now. Try again later.");
                  } else {
                    recoveryStatus.textContent = cgText("Si existe una cuenta con ese correo, recibirás un enlace. Revisa también el correo no deseado.", "If an account exists for that email, you will receive a link. Check your spam folder too.");
                  }
                } catch {
                  recoveryStatus.textContent = cgText("Error de conexión. Inténtalo de nuevo.", "Connection error. Try again.");
                } finally { send.disabled = false; }
              });
            });
            form.append(forgot);
          }
          panel.append(form);
          form.addEventListener("submit", async event => {
            event.preventDefault();
            submit.disabled = true;
            status.textContent = "";
            try {
              const credentials = {email:email.value.trim(),password:password.value};
              const result = register
                ? await client.auth.signUp({...credentials,options:{emailRedirectTo:"https://criticgaming.com"}})
                : await client.auth.signInWithPassword(credentials);
              password.value = "";
              if (result.error) {
                status.textContent = register
                  ? cgText("No se pudo crear la cuenta. Comprueba los datos o inténtalo más tarde.", "Could not create account. Check your details or try again later.")
                  : cgText("No se pudo iniciar sesión. Comprueba tus datos y confirma el correo.", "Sign-in failed. Check your details and confirm your email.");
              } else if (result.data.session) {
                await show();
              } else {
                status.textContent = cgText("Revisa tu correo y confirma la cuenta. Después vuelve aquí e inicia sesión.", "Check your inbox and confirm your account, then return and sign in.");
              }
            } catch {
              status.textContent = cgText("Error de conexión. Inténtalo de nuevo.", "Connection error. Try again.");
            } finally { submit.disabled = false; }
          });
        }
        return;
      }
      const profile = await client.from("cg_profiles").select("alias").eq("user_id",user.id).maybeSingle();
      const previous = await client.from("cg_reviews").select("score,body").eq("game_id",game.id).eq("user_id",user.id).maybeSingle();
      if (!panel.isConnected) return;
      const logout = btn(cgText("Cerrar sesión", "Sign out"));
      logout.addEventListener("click", async () => {
        const result = await client.auth.signOut();
        if (!result.error) await show();
        else panel.append(message(cgText("No se pudo cerrar sesión.", "Could not sign out.")));
      });
      panel.append(logout);
      if (profile.error || previous.error) {
        panel.append(message(cgText("No se pudieron cargar tus datos. Recarga la página.", "Could not load your data. Reload the page.")));
        return;
      }
      const form = el("form", "comment-form");
      const alias = field(form, cgText("Alias público (no uses tu correo)", "Public nickname (not your email)"), "text", "nickname", 40);
      alias.minLength = 2;
      alias.value = profile.data?.alias || "";
      const score = field(form,t("comment.score"),"number");
      score.min="0"; score.max="10"; score.step="0.1"; score.inputMode="decimal";
      const body = field(form,t("comment.label"),"textarea",null,600);
      body.rows=3;
      if(previous.data){score.value=previous.data.score;body.value=previous.data.body;}
      const status = message("");
      status.setAttribute("role","status");
      const publish = btn(previous.data ? cgText("Actualizar reseña", "Update review") : t("publish"));
      publish.type="submit";
      form.append(message(cgText("Tu alias, nota y reseña serán públicos. Tu correo no se publicará.", "Your nickname, score and review will be public. Your email will not be published.")),status,publish);
      panel.append(form);
      form.addEventListener("submit", async event => {
        event.preventDefault();
        const nickname = alias.value.trim(), review = body.value.trim(), rating = Number(score.value);
        if(nickname.length<2 || /[@\x00-\x1f\x7f]/.test(nickname) || !review || score.value==="" || !Number.isFinite(rating) || rating<0 || rating>10){
          status.textContent=cgText("Revisa el alias, la nota y el texto.", "Check your nickname, score and review.");return;
        }
        publish.disabled=true;status.textContent="";
        try{
          const account=await client.auth.getUser();
          if(account.error || account.data.user?.id!==user.id || !account.data.user.email_confirmed_at) throw Error("auth");
          const p=profile.data
            ? await client.from("cg_profiles").update({alias:nickname}).eq("user_id",user.id)
            : await client.from("cg_profiles").insert({user_id:user.id,alias:nickname});
          if(p.error)throw p.error;
          const r=previous.data
            ? await client.from("cg_reviews").update({score:rating,body:review}).eq("game_id",game.id).eq("user_id",user.id).select("game_id").single()
            : await client.from("cg_reviews").insert({game_id:game.id,user_id:user.id,score:rating,body:review}).select("game_id").single();
          if(r.error)throw r.error;
          status.textContent=cgText("Reseña publicada.", "Review published.");
          await loadReaderReviews();
        }catch{
          status.textContent=cgText("No se pudo publicar. Comprueba tu sesión o inténtalo más tarde.", "Could not publish. Check your session or try again later.");
        }finally{publish.disabled=false;}
      });
    };
    panel.append(message(cgText("Cargando…", "Loading…")));
    show().catch(() => { if(panel.isConnected) panel.replaceChildren(message(cgText("No se pudo conectar. Recarga la página.", "Connection failed. Reload the page."))); });
  };

  draw();
}

function openReview(game, opener) {
  lastOpener = opener;
  openGame = game;
  reviewCard.replaceChildren();
  const score = finalScore(game);
  const breakdown = el("ul", "breakdown");
  PARAMS.forEach((id) => {
    const value = game.scores?.[id];
    const unscored = Array.isArray(game.unscored) && game.unscored.includes(id);
    if (!hasScore(value) && !unscored) return;
    const row = el("li", "breakdown-row");
    row.append(el("span", null, t(`params.${id}`)), el("span", null, hasScore(value) ? formatScore(value) : "—"));
    breakdown.append(row);
  });

  const top = el("div", "review-top");
  const scoreBlock = el("div");
  scoreBlock.append(
    el("p", "review-kicker", hasScore(score) ? t("review.score") : t("review.pending")),
    el("p", "review-score", formatScore(score))
  );
  if (hasScore(score)) {
    scoreBlock.append(el("p", "cg-score-verdict", judgement(score)));
  }
  const close = el("button", "close-button", t("close"));
  close.type = "button";
  close.addEventListener("click", () => dialog.close());
  top.append(scoreBlock, close);

  const text = copyOf(game);
  const comments = el("section");
  comments.setAttribute("aria-label", t("comments.of", { title: game.title }));
  const head = el("div", "review-head");
  const identity = el("div");
  identity.append(
    el("h2", null, game.title),
    el("p", "review-kicker", `${game.developer} · ${game.year} · ${game.platforms}`)
  );
  if (game.playedOn) {
    identity.append(el("p", "review-kicker", t("review.playedOn", { platform: game.playedOn })));
  }
  if (text.verdict) identity.append(el("p", "review-verdict", text.verdict));
  const permalink = el("a", "news-title-link", lang === "en" ? "Permanent review link" : "Enlace permanente al análisis");
  permalink.href = `${lang === "en" ? "/en" : ""}/analisis/${encodeURIComponent(game.id)}/`;
  identity.append(permalink);
  if (game.listImage || game.image) {
    const cover = document.createElement("img");
    cover.className = "review-cover";
    cover.alt = game.title;
    cover.decoding = "async";
    cover.style.objectFit = "contain";
    cover.style.objectPosition = "center";
    const sources = [...new Set([game.listImage, game.image].filter(Boolean))];
    let index = 0;
    cover.addEventListener("error", () => {
      if (++index < sources.length) cover.src = sources[index];
      else cover.remove();
    });
    cover.src = sources[0];
    head.append(cover);
  }
  head.append(identity);
  const parts = [top, head];
  if (game.metacritic) {
    const meta = el("section", "metacritic");
    const link = document.createElement("a");
    link.href = game.metacritic.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = t("meta.title", { platform: game.metacritic.platform });
    meta.append(link);
    if (game.metacritic.critic != null) {
      const critic = el("p", "breakdown-row");
      critic.append(
        el("span", null, t("meta.critic")),
        el("span", null, game.metacritic.criticCount != null ? `${game.metacritic.critic} · ${t("meta.reviews", { n: game.metacritic.criticCount.toLocaleString(locale()) })}` : String(game.metacritic.critic))
      );
      meta.append(critic);
    }
    if (game.metacritic.user != null) {
      const users = el("p", "breakdown-row");
      users.append(
        el("span", null, t("meta.users")),
        el("span", null, game.metacritic.userCount != null ? `${formatScore(game.metacritic.user)} · ${t("meta.ratings", { n: game.metacritic.userCount.toLocaleString(locale()) })}` : formatScore(game.metacritic.user))
      );
      meta.append(users);
    }
    if (game.metacritic.critic == null) {
      const row = el("p", "breakdown-row");
      row.append(el("span", null, t("meta.critic")), el("span", null, lang === "en" ? "Not verified" : "Pendiente de verificar"));
      meta.append(row);
    }
    if (game.metacritic.user == null) {
      const row = el("p", "breakdown-row");
      row.append(el("span", null, t("meta.users")), el("span", null, lang === "en" ? "Not verified" : "Pendiente de verificar"));
      meta.append(row);
    }
    meta.append(el("p", "review-kicker", t("meta.note")));
    parts.push(meta);
  }
  parts.push(breakdown);
  const trailerId = youtubeId(game.trailer);
  if (trailerId) {
    const trailer = el("div", "review-trailer");
    const frame = document.createElement("iframe");
    frame.loading = "lazy";
    frame.src = `https://www.youtube.com/embed/${trailerId}`;
    frame.title = `${game.title} · ${t("review.trailer")}`;
    frame.setAttribute("allowfullscreen", "");
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    trailer.append(frame);
    parts.push(el("h3", "comments-title", t("review.trailer")), trailer);
  }
  if (text.review.length) {
    const body = el("div", "review-body");
    const photos = [...new Set(Array.isArray(game.photos) ? game.photos.filter(Boolean) : [])].slice(0, 5);
    const slots = new Map();
    const gaps = Math.max(text.review.length - 1, 1);
    photos.forEach((src, i) => {
      const slot = Math.min(gaps - 1, Math.max(0, Math.round((i + 1) * (gaps + 1) / (photos.length + 1)) - 1));
      if (!slots.has(slot)) slots.set(slot, []);
      slots.get(slot).push(src);
    });
    text.review.forEach((paragraph, index) => {
      body.append(el("p", null, paragraph));
      (slots.get(index) || []).forEach(src => {
        const photo = document.createElement("img");
        photo.className = "review-photo";
        photo.alt = game.title;
        photo.loading = "lazy";
        photo.decoding = "async";
        photo.src = src;
        body.append(photo);
      });
    });
    if (game.id === "mario-kart-world") parts.push(body);
    else parts.push(el("h3", "comments-title", t("review.short")), body);
  }
  if (text.closing) {
    const closing = el("div", "review-body");
    closing.append(el("p", "review-verdict", text.closing));
    if (game.id === "mario-kart-world") parts.push(closing);
    else parts.push(el("h3", "comments-title", t("review.verdict")), closing);
  }
  parts.push(comments);
  reviewCard.append(...parts);
  reviewCard.querySelector("h2").id = "review-title";
  mountComments(game, comments);
  dialog.showModal();
}

function readControls() {
  state.q = queryEl.value.trim();
  state.genre = genreEl.value;
  state.platform = platformEl?.value || "all";
  state.band = bandEl.value;
  state.sort = sortEl.value;
  renderList();
}

document.querySelector("#filters").addEventListener("input", readControls);
document.querySelector("#filters").addEventListener("change", readControls);
document.querySelector("#reset").addEventListener("click", () => {
  queryEl.value = "";
  genreEl.value = "all";
  if (platformEl) platformEl.value = "all";
  bandEl.value = "all";
  sortEl.value = "score-desc";
  readControls();
  queryEl.focus();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  openGame = null;
  lastOpener?.focus();
});

function applyLanguage() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
  renderSummary();
  renderGenres();
  renderList();
  const news = splitNews();
  renderNews("#noticias-lista", news.recent);
  // Remove legacy home-page archive markup, including cached HTML.
  document.querySelectorAll("#archivo-noticias, #news-archive-toggle, #noticias-archivo-lista").forEach(node => node.remove());
  const allNews = document.querySelector("#all-news-link");
  if (allNews) allNews.href = lang === "en" ? "/en/noticias/" : "/noticias/";
  const allReviews = document.querySelector("#all-reviews-link");
  const allPreviews = document.querySelector("#all-previews-link");
  if (allReviews) { allReviews.href = lang === "en" ? "/en/analisis/" : "/analisis/"; allReviews.textContent = lang === "en" ? "All reviews" : "Todos los análisis"; }
  if (allPreviews) { allPreviews.href = lang === "en" ? "/en/previews/" : "/previews/"; allPreviews.textContent = lang === "en" ? "All previews" : "Todas las previews"; }
  renderNews("#previews-lista", PREVIEWS, "previews.empty");
  renderCommunity();
  if (openGame && dialog.open) openReview(openGame, lastOpener);
}

document.querySelectorAll(".lang-button").forEach((button) => {
  button.addEventListener("click", () => {
    lang = button.dataset.lang === "en" ? "en" : "es";
    localStorage.setItem(LANG_KEY, lang);
    applyLanguage();
  });
});

function openFromHash() {
  const id = location.hash.replace(/^#/, "");
  if (id === "archivo-noticias" || id === "noticias-archivo-lista") return;
  if (!id || typeof GAMES === "undefined") return;
  const game = GAMES.find((entry) => entry.id === id);
  if (game) openReview(game);
}

applyLanguage();
document.querySelectorAll('a[href="#archivo-noticias"], a[href="#noticias-archivo-lista"]').forEach(link => link.remove());
openFromHash();
window.addEventListener("hashchange", openFromHash);
loadReaderReviews();
