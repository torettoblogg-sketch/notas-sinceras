const listEl = document.querySelector("#lista");
const countEl = document.querySelector("#count");
const averageEl = document.querySelector("#average");
const averageNoteEl = document.querySelector("#average-note");
const histEl = document.querySelector("#hist");
const genreEl = document.querySelector("#genre");
const bandEl = document.querySelector("#band");
const sortEl = document.querySelector("#sort");
const queryEl = document.querySelector("#q");
const dialog = document.querySelector("#review");
const reviewCard = document.querySelector("#review-card");
const LANG_KEY = "notas-sinceras-lang";

const I18N = {
  es: {
    title: "Índice · CriticGaming.com",
    "lang.label": "Idioma",
    contact: "Contacto",
    "nav.label": "Secciones",
    "nav.index": "Índice",
    "nav.news": "Noticias",
    "nav.entries": "Ranking",
    "nav.scale": "La nota",
    "nav.params": "Parámetros",
    skip: "Saltar al listado",
    kicker: "Proyecto personal · críticas reales",
    heading: "Índice",
    deck: "La nota es la media de cinco parámetros. Si el juego falla, la nota falla con él.",
    "average.label": "Mi media",
    "average.missing": "Falta mi nota.",
    "average.empty": "Todavía no hay juegos terminados",
    "average.one": "1 nota, sin redondear hacia arriba",
    "average.many": "{n} notas, sin redondear hacia arriba",
    entries: "Ranking",
    "news.title": "Noticias",
    "news.empty": "Todavía no hay noticias.",
    "news.source": "Fuente",
    "news.prev": "Anterior",
    "news.next": "Siguiente",
    search: "Buscar",
    "search.placeholder": "Título o estudio",
    genre: "Género",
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
    "comments.public": "Al publicar se abre GitHub. La reseña queda pública.",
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
    title: "Index · CriticGaming.com",
    "lang.label": "Language",
    contact: "Contact",
    "nav.label": "Sections",
    "nav.index": "Index",
    "nav.news": "News",
    "nav.entries": "Ranking",
    "nav.scale": "The score",
    "nav.params": "Criteria",
    skip: "Skip to the list",
    kicker: "Personal project · real criticism",
    heading: "Index",
    deck: "The score is the average of five criteria. If the game fails, the score fails with it.",
    "average.label": "My average",
    "average.missing": "My score is missing.",
    "average.empty": "No finished games yet",
    "average.one": "1 score, not rounded up",
    "average.many": "{n} scores, not rounded up",
    entries: "Ranking",
    "news.title": "News",
    "news.empty": "No news yet.",
    "news.source": "Source",
    "news.prev": "Previous",
    "news.next": "Next",
    search: "Search",
    "search.placeholder": "Title or studio",
    genre: "Genre",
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
    "comments.public": "Publishing opens GitHub. The review is public.",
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
  return values.reduce((sum, score) => sum + score, 0) / values.length;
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

function judgement(score) {
  if (!hasScore(score)) return t("judge.pending");
  if (score >= 9) return t("scale.9");
  if (score >= 7) return t("scale.7");
  if (score >= 5.5) return t("judge.ok");
  if (score >= 4) return t("judge.low");
  return t("judge.no");
}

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

function matches(game) {
  if (state.genre !== "all" && !game.genres.includes(state.genre)) return false;
  if (state.band !== "all" && bandOf(finalScore(game)) !== state.band) return false;
  if (!state.q) return true;
  const haystack = normalize([
    game.title,
    game.developer,
    game.aka,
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

async function loadReaderReviews() {
  try {
    const response = await fetch(`https://api.github.com/repos/${REVIEWS_REPO}/issues?state=open&labels=${encodeURIComponent("reseña")}&per_page=100`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error("reviews");
    const issues = await response.json();
    const next = {};
    issues.forEach((issue) => {
      const review = parseReviewIssue(issue);
      if (!review) return;
      if (!next[review.gameId]) next[review.gameId] = [];
      next[review.gameId].push(review);
    });
    readerReviews = next;
    reviewsFailed = false;
  } catch {
    reviewsFailed = true;
  }
  reviewsLoaded = true;
  renderList();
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

function newsEntries() {
  if (!Array.isArray(NEWS)) return [];
  return NEWS.filter((item) => newsCopy(item)?.title).sort((a, b) => {
    return newsStamp(b.date).localeCompare(newsStamp(a.date)) || newsCopy(a).title.localeCompare(newsCopy(b).title, locale());
  });
}

function renderNews() {
  const host = document.querySelector("#noticias-lista");
  if (!host) return;
  const items = newsEntries();
  host.replaceChildren();
  if (!items.length) {
    host.append(el("p", "empty", t("news.empty")));
    return;
  }

  const carousel = el("div", "news-carousel");
  const viewport = el("div", "news-viewport");
  const track = el("div", "news-track");
  let index = 0;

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
    } else {
      heading.textContent = copy.title;
    }
    const hour = newsHour(item.time);
    if (hour) {
      const stamp = el("span", "news-hour", hour);
      heading.append(stamp);
    }
    article.append(heading);
    const trailerId = youtubeId(item.trailer);
    if (!trailerId && typeof item.image === "string" && item.image.trim()) {
      const photo = document.createElement("img");
      photo.className = "news-photo";
      photo.src = item.image.trim();
      photo.alt = copy.title;
      article.append(photo);
    }
    if (trailerId) {
      const trailerTitle = item.trailerTitle?.[lang] || item.trailerTitle?.es || t("review.trailer");
      const trailer = el("div", "review-trailer");
      const frame = document.createElement("iframe");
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
      paragraphs.forEach((paragraph) => body.append(el("p", null, paragraph)));
      article.append(body);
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
    track.append(article);
  });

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
    comments.hidden = !!window.CGCommunity || count === 0;
    const copy = el("span", "copy");
    copy.append(
      el("h3", null, game.title),
      el("p", "meta", `${game.developer} · ${game.genres.map(genreName).join(", ")}`)
    );
    const verdict = copyOf(game).verdict;
    if (verdict) copy.append(el("p", "verdict", verdict));
    copy.append(comments);
    if (game.image) {
      row.classList.add("has-cover");
      const cover = document.createElement("img");
      cover.className = "cover";
      cover.src = game.image;
      cover.alt = "";
      if (game.coverPosition) cover.style.objectPosition = game.coverPosition;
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

function mountComments(game, host) {
  if (window.CGCommunity) { window.CGCommunity.mount(game, host); return; }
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
      const meta = `${comment.name || t("anonymous")} · ${formatWhen(comment.at)}`;
      head.append(el("p", "comment-meta", meta));
      article.append(head);
      if (comment.text) article.append(el("p", "comment-text", comment.text));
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

    const form = el("form", "comment-form");
    const nameLabel = el("label", null, t("name"));
    const nameInput = document.createElement("input");
    nameInput.name = "name";
    nameInput.maxLength = 40;
    nameInput.autocomplete = "nickname";
    nameInput.placeholder = t("anonymous");
    nameLabel.append(nameInput);

    const scoreLabel = el("label", "score-field", t("comment.score"));
    const scoreInput = document.createElement("input");
    scoreInput.name = "score";
    scoreInput.type = "number";
    scoreInput.required = true;
    scoreInput.min = "0";
    scoreInput.max = "10";
    scoreInput.step = "0.1";
    scoreInput.inputMode = "decimal";
    scoreLabel.append(scoreInput);

    const textLabel = el("label", null, t("comment.label"));
    const textInput = document.createElement("textarea");
    textInput.name = "text";
    textInput.required = true;
    textInput.maxLength = 600;
    textInput.rows = 3;
    textLabel.append(textInput);

    const error = el("p", "comment-error", "");
    error.hidden = true;
    const submit = el("button", "close-button", t("publish"));
    submit.type = "submit";
    const note = el("p", "review-kicker", t("comments.public"));
    form.append(nameLabel, scoreLabel, textLabel, error, note, submit);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = textInput.value.trim();
      const name = nameInput.value.trim() || t("anonymous");
      const score = Number(String(scoreInput.value).trim().replace(",", "."));
      if (!text) {
        error.hidden = false;
        error.textContent = t("comment.required");
        textInput.focus();
        return;
      }
      if (!Number.isFinite(score) || score < 0 || score > 10) {
        error.hidden = false;
        error.textContent = t("comment.score.required");
        scoreInput.focus();
        return;
      }
      const body = `Juego: ${game.id}\nNota: ${score}\nNombre: ${name}\n\n${text}`;
      const url = new URL(`https://github.com/${REVIEWS_REPO}/issues/new`);
      url.searchParams.set("labels", "reseña");
      url.searchParams.set("title", `Reseña: ${game.title}`);
      url.searchParams.set("body", body);
      window.open(url.toString(), "_blank", "noopener");
      error.hidden = true;
    });
    host.append(form);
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
  if (game.image) {
    const cover = document.createElement("img");
    cover.className = "review-cover";
    cover.src = game.image;
    cover.alt = "";
    if (game.coverPosition) cover.style.objectPosition = game.coverPosition;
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
    if (game.metacritic.critic != null && game.metacritic.criticCount != null) {
      const critic = el("p", "breakdown-row");
      critic.append(
        el("span", null, t("meta.critic")),
        el("span", null, `${game.metacritic.critic} · ${t("meta.reviews", { n: game.metacritic.criticCount.toLocaleString(locale()) })}`)
      );
      meta.append(critic);
    }
    if (game.metacritic.user != null && game.metacritic.userCount != null) {
      const users = el("p", "breakdown-row");
      users.append(
        el("span", null, t("meta.users")),
        el("span", null, `${formatScore(game.metacritic.user)} · ${t("meta.ratings", { n: game.metacritic.userCount.toLocaleString(locale()) })}`)
      );
      meta.append(users);
    }
    meta.append(el("p", "review-kicker", t("meta.note")));
    parts.push(meta);
  }
  parts.push(breakdown);
  const trailerId = youtubeId(game.trailer);
  if (trailerId) {
    const trailer = el("div", "review-trailer");
    const frame = document.createElement("iframe");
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
    const photos = Array.isArray(game.photos) ? game.photos : [];
    const gaps = Math.max(text.review.length - 1, 0);
    text.review.forEach((paragraph, index) => {
      body.append(el("p", null, paragraph));
      if (index >= gaps || !photos[index]) return;
      const photo = document.createElement("img");
      photo.className = "review-photo";
      photo.src = photos[index];
      photo.alt = "";
      body.append(photo);
    });
    photos.slice(gaps).forEach((src) => {
      const photo = document.createElement("img");
      photo.className = "review-photo";
      photo.src = src;
      photo.alt = "";
      body.append(photo);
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
  state.band = bandEl.value;
  state.sort = sortEl.value;
  renderList();
}

document.querySelector("#filters").addEventListener("input", readControls);
document.querySelector("#filters").addEventListener("change", readControls);
document.querySelector("#reset").addEventListener("click", () => {
  queryEl.value = "";
  genreEl.value = "all";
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
  renderNews();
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
  if (!id || typeof GAMES === "undefined") return;
  const game = GAMES.find((entry) => entry.id === id);
  if (game) openReview(game);
}

applyLanguage();
openFromHash();
window.addEventListener("hashchange", openFromHash);
loadReaderReviews();
