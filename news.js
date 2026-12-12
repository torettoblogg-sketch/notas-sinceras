// Cada objeto de este array es una noticia. La página lo pinta sola.
// Vacío, la sección dice que todavía no hay. La más reciente sale primero.
// Estas cinco piezas son de prueba. No son noticias reales.
const NEWS = [
  {
    id: "prueba-cyberpunk",
    game: "cyberpunk",
    date: "2026-12-12",
    text: {
      es: { title: "Prueba: análisis de Cyberpunk 2077", body: ["Texto de prueba. El análisis de Cyberpunk 2077 ya está en el índice."] },
      en: { title: "Test: Cyberpunk 2077 review", body: ["Placeholder. The Cyberpunk 2077 review is already in the index."] }
    }
  },
  {
    id: "prueba-marathon",
    game: "marathon",
    date: "2026-12-11",
    text: {
      es: { title: "Prueba: la historia de Marathon queda en 1", body: ["Texto de prueba. En el análisis de Marathon la historia pasa a 1 y la media queda en 4,8."] },
      en: { title: "Test: Marathon story score is 1", body: ["Placeholder. In the Marathon review the story score is 1 and the average is 4.8."] }
    }
  },
  {
    id: "prueba-fotos-cyberpunk",
    game: "cyberpunk",
    date: "2026-12-11",
    text: {
      es: { title: "Prueba: fotos en el análisis de Cyberpunk", body: ["Texto de prueba. El análisis de Cyberpunk 2077 lleva cinco fotos entre los párrafos."] },
      en: { title: "Test: photos in the Cyberpunk review", body: ["Placeholder. The Cyberpunk 2077 review has five photos between the paragraphs."] }
    }
  },
  {
    id: "prueba-stellar-blade",
    game: "stellar-blade",
    date: "2026-12-10",
    text: {
      es: { title: "Prueba: análisis de Stellar Blade", body: ["Texto de prueba. Stellar Blade tiene análisis en el índice."] },
      en: { title: "Test: Stellar Blade review", body: ["Placeholder. Stellar Blade has a review in the index."] }
    }
  },
  {
    id: "prueba-demeo",
    game: "demeo",
    date: "2026-12-10",
    text: {
      es: { title: "Prueba: análisis de Demeo", body: ["Texto de prueba. Demeo tiene análisis en el índice."] },
      en: { title: "Test: Demeo review", body: ["Placeholder. Demeo has a review in the index."] }
    }
  }
];
