// Cada objeto de este array es una noticia. La página lo pinta sola.
// Vacío, la sección dice que todavía no hay. La más reciente sale primero.
const NEWS = [
  {
    id: "mario-kart-world-provisional",
    date: "2026-12-12",
    time: "21:11",
    image: "images/mario-kart-world.png",
    text: {
      es: {
        title: "Mario Kart World.",
        body: ["Estamos analizando Mario Kart World, sacamos análisis en unos minutos."]
      },
      en: {
        title: "Mario Kart World.",
        body: ["We are reviewing Mario Kart World, the review is coming out in a few minutes."]
      }
    }
  },
  {
    id: "mario-kart-world",
    game: "mario-kart-world",
    date: "2026-12-12",
    time: "21:02",
    notes: [
      {
        id: "innovation",
        score: 7,
        text: {
          es: "En cuanto a innovación, este juego es un Mario Kart. Es decir, ya sabemos lo que es. Intenta innovar añadiendo caminos y añadiendo un modo como de mundo libre, que no aporta absolutamente nada al juego, la verdad.",
          en: "As for innovation, this game is a Mario Kart. That is, we already know what it is. It tries to innovate by adding paths and by adding a kind of open-world mode, which adds absolutely nothing to the game, to be honest."
        }
      }
    ],
    text: {
      es: {
        title: "Mario Kart World",
        body: ["Mario Kart World es una pequeña evolución de la saga, e intenta introducir unos nuevos elementos que tampoco funcionan muy bien, la verdad. Pero no obstante es un Mario Kart. Eso significa lo de siempre, divertido, para jugar con amigos, divertido para jugar tú solo. Un juego divertido, divertido y divertido."]
      },
      en: {
        title: "Mario Kart World",
        body: ["Mario Kart World is a small evolution of the series, and it tries to introduce some new elements that do not work very well, to be honest. But it is still a Mario Kart. That means the usual: fun, for playing with friends, fun to play on your own. A fun game, fun and fun."]
      }
    }
  },
  {
    id: "path-of-exile-gratuito",
    date: "2026-12-12",
    time: "20:39",
    trailer: "https://www.youtube.com/watch?v=BwYNNQJO-AE",
    trailerTitle: { es: "Path of Exile 2", en: "Path of Exile 2" },
    text: {
      es: {
        title: "Path of Exile gratuito desde el día 11 de diciembre de 2026.",
        body: ["Noticia importante para los frikis del Path of Exile. Lo acaban de publicar en el nuevo modelo free to play a partir de ahora, con todas sus campañas y todo su contenido. Gratuito desde el día 11 de diciembre de 2026."]
      },
      en: {
        title: "Path of Exile free from December 11, 2026.",
        body: ["Important news for Path of Exile fans. They have just released it on the new free-to-play model from now on, with all its campaigns and all its content. Free from December 11, 2026."]
      }
    }
  },
  {
    id: "bioshock-remake-memento-mori",
    date: "2026-12-12",
    time: "20:30",
    trailer: "https://www.youtube.com/watch?v=MY6Kkd5XR3Q",
    trailerTitle: { es: "BioShock Memento Mori", en: "BioShock Memento Mori" },
    text: {
      es: {
        title: "BioShock presenta dos nuevos juegos: el remake del original y Memento Mori.",
        body: ["BioShock anuncia en The Game Awards dos juegos nuevos: primero el remake del original y, a continuación, Memento Mori, después del juego original. Anuncia el regreso de las franquicias más emblemáticas de los videojuegos. Será lanzado en 2028. Se actualiza gratuitamente. The Collection."]
      },
      en: {
        title: "BioShock presents two new games: the remake of the original and Memento Mori.",
        body: ["At The Game Awards, BioShock announces two new games: first the remake of the original and then Memento Mori, after the original game. It announces the return of the most emblematic video game franchises. It will be released in 2028. It updates for free. The Collection."]
      }
    }
  },
  {
    id: "code-veronica-2027",
    date: "2026-12-12",
    time: "20:25",
    trailer: "https://www.youtube.com/watch?v=R0i683XDWQs",
    trailerTitle: { es: "Resident Evil Veronica", en: "Resident Evil Veronica" },
    text: {
      es: {
        title: "Presentación de Code Verónica para 2027 por parte de Capcom.",
        body: ["Capcom anuncia Code Verónica para 2027 y presenta su tráiler en The Game Awards 2026."]
      },
      en: {
        title: "Capcom presents Code Veronica for 2027.",
        body: ["Capcom announces Code Veronica for 2027 and presents its trailer at The Game Awards 2026."]
      }
    }
  },
  {
    id: "gta-6-goty-2026",
    date: "2026-12-12",
    time: "18:57",
    image: "images/gta-6.webp",
    text: {
      es: {
        title: "GTA 6 ha ganado el GOTY 2026.",
        body: ["Ha ganado ocho premios de sus nominaciones en los Game Awards de 2026. Ha ganado el GOTY al mejor juego del año, a la mejor dirección, a la mejor narrativa, a la mejor banda sonora, al mejor diseño de sonido, a la mejor interpretación por Manny L. Pérez como Lucía, al mejor juego de acción y aventura, y el premio del público también lo ha ganado. Con todos estos premios, GTA se ha convertido en el juego más ganado en los GOTY en la historia de los Game Awards."]
      },
      en: {
        title: "GTA 6 has won GOTY 2026.",
        body: ["It has won eight awards from its nominations at the 2026 Game Awards. It won GOTY for game of the year, best direction, best narrative, best score, best sound design, best performance for Manny L. Pérez as Lucía, best action-adventure game, and the audience award as well. With all these awards, GTA has become the most awarded game in GOTY history at the Game Awards."]
      }
    }
  },
  {
    id: "witcher-4-2028",
    date: "2026-12-12",
    time: "19:03",
    trailer: "https://www.youtube.com/watch?v=kCn3wJLJR_8",
    trailerTitle: { es: "El mundo al límite", en: "World on the Brink" },
    text: {
      es: {
        title: "The Witcher 4 confirma su objetivo de lanzamiento para 2028",
        body: ["CD Projekt Red protagoniza uno de los grandes anuncios en los Game Awards y presenta este tráiler cinematográfico de The Witcher 4 llamado El mundo al límite."]
      },
      en: {
        title: "The Witcher 4 confirms its release target for 2028",
        body: ["CD Projekt Red leads one of the big announcements at the Game Awards and presents this cinematic trailer for The Witcher 4 called World on the Brink."]
      }
    }
  },
  {
    id: "prueba-cyberpunk",
    game: "cyberpunk",
    date: "2026-12-12",
    time: "12:00",
    image: "images/cyberpunk.jpg",
    text: {
      es: { title: "Análisis de Cyberpunk 2077", body: ["El análisis de Cyberpunk 2077 ya está en el índice."] },
      en: { title: "Cyberpunk 2077 review", body: ["The Cyberpunk 2077 review is already in the index."] }
    }
  },
  {
    id: "prueba-marathon",
    game: "marathon",
    date: "2026-12-11",
    time: "12:00",
    image: "images/marathon.jpg",
    text: {
      es: { title: "La historia de Marathon queda en 1", body: ["En el análisis de Marathon la historia pasa a 1 y la media queda en 4,8."] },
      en: { title: "Marathon story score is 1", body: ["In the Marathon review the story score is 1 and the average is 4.8."] }
    }
  },
  {
    id: "prueba-fotos-cyberpunk",
    game: "cyberpunk",
    date: "2026-12-11",
    time: "12:00",
    text: {
      es: { title: "Fotos en el análisis de Cyberpunk", body: ["El análisis de Cyberpunk 2077 lleva cinco fotos entre los párrafos."] },
      en: { title: "Photos in the Cyberpunk review", body: ["The Cyberpunk 2077 review has five photos between the paragraphs."] }
    }
  },
  {
    id: "prueba-stellar-blade",
    game: "stellar-blade",
    date: "2026-12-10",
    time: "12:00",
    image: "images/stellar-blade.jpg",
    text: {
      es: { title: "Análisis de Stellar Blade", body: ["Stellar Blade tiene análisis en el índice."] },
      en: { title: "Stellar Blade review", body: ["Stellar Blade has a review in the index."] }
    }
  },
  {
    id: "prueba-demeo",
    game: "demeo",
    date: "2026-12-10",
    time: "12:00",
    image: "images/demeo.jpg",
    text: {
      es: { title: "Análisis de Demeo", body: ["Demeo tiene análisis en el índice."] },
      en: { title: "Demeo review", body: ["Demeo has a review in the index."] }
    }
  }
];
