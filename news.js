// Cada objeto de este array es una noticia. La página lo pinta sola.
// Vacío, la sección dice que todavía no hay. La más reciente sale primero.
//
// {
//   id: "identificador-estable",
//   date: "AAAA-MM-DD",
//   source: { name: "Medio", url: "https://…" },
//   text: {
//     es: { title: "", body: [""] },
//     en: { title: "", body: [""] }
//   }
// }
//
// source es opcional. body es una lista de párrafos, como review en games.js.
const NEWS = [];
