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
const STANCE_KEY = "notas-sinceras-stance-2";
const LANG_KEY = "notas-sinceras-lang";

const I18N = {
  es: {
    title: "Índice · CriticGaming.com",
    "lang.label": "Idioma",
    contact: "Contacto",
    "nav.label": "Secciones",
    "nav.index": "Índice",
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
    entries: "Entradas",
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
    footer: "Notas de un jugador, no de una redacción ni de un anuncio. Las reseñas de los lectores son públicas. Cada juego se vota una vez, y solo una opción.",
    "stance.label": "¿De acuerdo con la nota?",
    "stance.agree": "De acuerdo",
    "stance.disagree": "En desacuerdo",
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
    entries: "Entries",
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
    footer: "Scores from a player, not a newsroom or an ad. Reader reviews are public. Each game can be voted once, and only one option.",
    "stance.label": "Agree with this score?",
    "stance.agree": "Agree",
    "stance.disagree": "Disagree",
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
  adventure: { es: "Aventura", en: "Adventure" }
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

function finalScore(game) {
  const values = PARAMS.map((id) => game.scores?.[id]);
  if (!values.every(hasScore)) return null;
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

function loadStance() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STANCE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function stanceFor(gameId) {
  const value = loadStance()[gameId];
  return value === "agree" || value === "disagree" ? value : "";
}

function icon(kind) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const paths = kind === "agree"
    ? ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"]
    : ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"];
  paths.forEach((d) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    svg.append(path);
  });
  return svg;
}

const COUNTER_NS = "criticgaming.com";
const counts = {};

function counterKey(gameId, vote) {
  return `${gameId}-${vote}-2`;
}

async function readCount(gameId, vote) {
  const response = await fetch(`https://abacus.jasoncameron.dev/get/${COUNTER_NS}/${counterKey(gameId, vote)}`);
  if (response.status === 404) return 0;
  if (!response.ok) throw new Error("count");
  const data = await response.json();
  return Number(data.value) || 0;
}

async function addCount(gameId, vote) {
  const response = await fetch(`https://abacus.jasoncameron.dev/hit/${COUNTER_NS}/${counterKey(gameId, vote)}`);
  if (!response.ok) throw new Error("count");
  const data = await response.json();
  return Number(data.value) || 0;
}

function paintCounts() {
  document.querySelectorAll(".stance-button").forEach((button) => {
    const value = counts[button.dataset.countKey];
    const node = button.querySelector(".stance-count");
    const shown = value == null ? "–" : String(value);
    if (node) node.textContent = shown;
    const name = t(`stance.${button.dataset.vote}`);
    button.setAttribute("aria-label", value == null ? name : `${name}, ${shown}`);
  });
}

function loadCounts() {
  GAMES.forEach((game) => {
    ["agree", "disagree"].forEach((vote) => {
      readCount(game.id, vote)
        .then((value) => {
          counts[counterKey(game.id, vote)] = value;
          paintCounts();
        })
        .catch(() => {});
    });
  });
}

const pendingVotes = new Set();

function paintStance(group) {
  const current = stanceFor(group.dataset.stanceFor);
  group.querySelectorAll(".stance-button").forEach((button) => {
    const on = button.dataset.vote === current;
    button.classList.toggle("is-on", on);
    button.disabled = Boolean(current);
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function stanceGroup(gameId, withLabel) {
  const group = el("div", withLabel ? "stance stance-labeled" : "stance");
  group.dataset.stanceFor = gameId;
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", t("stance.label"));
  ["agree", "disagree"].forEach((vote) => {
    const button = el("button", "stance-button");
    button.type = "button";
    button.dataset.vote = vote;
    button.dataset.countKey = counterKey(gameId, vote);
    const count = el("span", "stance-count", "–");
    button.append(icon(vote), count);
    if (withLabel) button.append(document.createTextNode(t(`stance.${vote}`)));
    button.addEventListener("click", async () => {
      if (stanceFor(gameId) || pendingVotes.has(gameId)) return;
      pendingVotes.add(gameId);
      button.disabled = true;
      try {
        counts[counterKey(gameId, vote)] = await addCount(gameId, vote);
        const data = loadStance();
        data[gameId] = vote;
        localStorage.setItem(STANCE_KEY, JSON.stringify(data));
        document.querySelectorAll(`[data-stance-for="${CSS.escape(gameId)}"]`).forEach(paintStance);
        paintCounts();
      } catch {
        button.disabled = false;
        paintCounts();
      } finally {
        pendingVotes.delete(gameId);
      }
    });
    group.append(button);
  });
  paintStance(group);
  return group;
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
    row.append(button, stanceGroup(game.id, false));
    wrap.append(row);
  });
  listEl.append(wrap);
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
    const row = el("li", "breakdown-row");
    row.append(el("span", null, t(`params.${id}`)), el("span", null, formatScore(game.scores?.[id])));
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
  parts.push(stanceGroup(game.id, true), breakdown);
  if (game.metacritic) {
    const meta = el("section", "metacritic");
    const link = document.createElement("a");
    link.href = game.metacritic.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = t("meta.title", { platform: game.metacritic.platform });
    meta.append(link);
    const critic = el("p", "breakdown-row");
    critic.append(
      el("span", null, t("meta.critic")),
      el("span", null, `${game.metacritic.critic} · ${t("meta.reviews", { n: game.metacritic.criticCount.toLocaleString(locale()) })}`)
    );
    const users = el("p", "breakdown-row");
    users.append(
      el("span", null, t("meta.users")),
      el("span", null, `${formatScore(game.metacritic.user)} · ${t("meta.ratings", { n: game.metacritic.userCount.toLocaleString(locale()) })}`)
    );
    meta.append(critic, users, el("p", "review-kicker", t("meta.note")));
    parts.push(meta);
  }
  if (text.review.length) {
    const body = el("div", "review-body");
    text.review.forEach((paragraph) => body.append(el("p", null, paragraph)));
    parts.push(el("h3", "comments-title", t("review.short")), body);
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
  if (openGame && dialog.open) openReview(openGame, lastOpener);
  paintCounts();
}

document.querySelectorAll(".lang-button").forEach((button) => {
  button.addEventListener("click", () => {
    lang = button.dataset.lang === "en" ? "en" : "es";
    localStorage.setItem(LANG_KEY, lang);
    applyLanguage();
  });
});

applyLanguage();
loadCounts();
loadReaderReviews();
