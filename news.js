// Cada objeto de este array es una noticia. La página lo pinta sola.
// Fuentes oficiales; fechas de los anuncios o actualizaciones.
const NEWS = [
  {
    "id": "silksong-sea-of-sorrow",
    "image": "https://images.squarespace-cdn.com/content/v1/606d4deb4db8c15ea53b3624/af1cac65-0389-434e-9af2-c643639076c2/banner2.jpg",
    "date": "2026-12-11",
    "source": {
      "name": "Team Cherry",
      "url": "https://www.teamcherry.com.au/blog/sos-release"
    },
    "text": {
      "es": {
        "title": "Hollow Knight: Silksong recibe gratis Sea of Sorrow",
        "body": [
          "Team Cherry ha publicado Sea of Sorrow, la primera gran actualización de contenido de Silksong. Está disponible desde el 11 de diciembre sin coste adicional para los jugadores."
        ]
      },
      "en": {
        "title": "Hollow Knight: Silksong gets free Sea of Sorrow update",
        "body": [
          "Team Cherry has released Sea of Sorrow, Silksong's first major content update. It has been available at no additional cost to players since December 11."
        ]
      }
    }
  },
  {
    "id": "tales-of-the-abyss-reprise",
    "image": "https://us-east-1-bandai.graphassets.com/AXzioIclSWilEjFtsMJPwz/resize=width:1448/auto_image/cmxh26fiqk7bl07lkd5kq3ijd",
    "date": "2026-12-11",
    "source": {
      "name": "Bandai Namco",
      "url": "https://www.bandainamcoent.com/games/tales-of-the-abyss-reprise/news"
    },
    "text": {
      "es": {
        "title": "Tales of the Abyss regresa con Reprise",
        "body": [
          "Bandai Namco recupera el clásico JRPG con una reinterpretación que renueva su apartado visual y conserva la apuesta por los combates en tiempo real."
        ]
      },
      "en": {
        "title": "Tales of the Abyss returns with Reprise",
        "body": [
          "Bandai Namco is revisiting the classic JRPG with a reimagining featuring rebuilt visuals and real-time combat."
        ]
      }
    }
  },
  {
    "id": "back-4-blood-2",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2411680/6ba12a972d1cba6c548321d53b4ca29acec4180b/header.jpg?t=1796962559",
    "date": "2026-12-11",
    "source": {
      "name": "Turtle Rock Studios / Steam",
      "url": "https://store.steampowered.com/app/2411680/Back_4_Blood_2/"
    },
    "text": {
      "es": {
        "title": "Back 4 Blood 2 llegará en mayo de 2027",
        "body": [
          "Turtle Rock Studios prepara una nueva entrega de su shooter cooperativo. La fecha de lanzamiento anunciada es el 27 de mayo de 2027 para PC, PS5 y Xbox Series X|S."
        ]
      },
      "en": {
        "title": "Back 4 Blood 2 arrives in May 2027",
        "body": [
          "Turtle Rock Studios is preparing a new entry in its cooperative shooter series. The announced release date is May 27, 2027, for PC, PS5 and Xbox Series X|S."
        ]
      }
    }
  },
  {
    "id": "resident-evil-requiem-echoes",
    "image": "https://i.ytimg.com/vi/uU874rm9jtI/hqdefault.jpg",
    "date": "2026-12-11",
    "trailer": "https://www.youtube.com/watch?v=uU874rm9jtI",
    "trailerTitle": {
      "es": "Tráiler oficial",
      "en": "Official trailer"
    },
    "source": {
      "name": "Capcom / Games Press",
      "url": "https://www.gamespress.com/en-US/Capcom-Delivers-an-Unprecedented-Year-End-Celebration-at-The-Game-Awar"
    },
    "text": {
      "es": {
        "title": "Resident Evil Requiem ampliará su historia con Echoes of Spencer",
        "body": [
          "Capcom ha presentado Echoes of Spencer, una expansión narrativa que llegará el 19 de marzo de 2027 junto a la Anniversary Edition del juego."
        ]
      },
      "en": {
        "title": "Resident Evil Requiem expands its story with Echoes of Spencer",
        "body": [
          "Capcom has revealed Echoes of Spencer, a story expansion launching on March 19, 2027, alongside the game's Anniversary Edition."
        ]
      }
    }
  },
  {
    "id": "spyro-a-realm-beyond",
    "image": "https://blog.activision.com/content/dam/atvi/activision/atvi-touchui/blog/spyro/spyro-a-realm-beyond/SPYRO-LAUNCH-TOUT.jpg",
    "date": "2026-12-10",
    "source": {
      "name": "Activision",
      "url": "https://blog.activision.com/uk/en/spyro/2026/12/spyro-a-realm-beyond-launch-announcement"
    },
    "text": {
      "es": {
        "title": "Spyro: A Realm Beyond confirma su fecha de lanzamiento",
        "body": [
          "El dragón de Activision regresará el 2 de abril de 2027 con una nueva aventura. El lanzamiento está previsto para PC, PS5, Xbox Series X|S y Nintendo Switch 2, además de Game Pass."
        ]
      },
      "en": {
        "title": "Spyro: A Realm Beyond confirms its release date",
        "body": [
          "Activision's dragon returns on April 2, 2027, with a new adventure. The game is scheduled for PC, PS5, Xbox Series X|S and Nintendo Switch 2, as well as Game Pass."
        ]
      }
    }
  },
  {
    "id": "god-of-war-laufey",
    "image": "https://blog.playstation.com/tachyon/2026/12/3fb433676fb034e0d5e36d332d7bfa6a07bc98c4-scaled.jpeg?crop_strategy=smart&resize=1088,612",
    "date": "2026-12-10",
    "trailer": "https://www.youtube.com/watch?v=Rmr4aw8GdNE",
    "trailerTitle": {
      "es": "Tráiler oficial",
      "en": "Official trailer"
    },
    "source": {
      "name": "PlayStation Blog",
      "url": "https://blog.playstation.com/2026/12/10/god-of-war-laufeys-new-story-trailer-showcases-fayes-deadly-magic/"
    },
    "text": {
      "es": {
        "title": "God of War Laufey muestra un nuevo tráiler de su historia",
        "body": [
          "Santa Monica Studio ha mostrado nuevos detalles de la aventura de Faye y sus poderes mágicos. El juego llegará a PS5 el 20 de mayo de 2027."
        ]
      },
      "en": {
        "title": "God of War Laufey reveals a new story trailer",
        "body": [
          "Santa Monica Studio has shared new details about Faye's adventure and her magical abilities. The game is coming to PS5 on May 20, 2027."
        ]
      }
    }
  },
  {
    "id": "exodus-demo",
    "image": "https://assets.exodusgame.com/6477ecb47640f3dd55d8e384225d6e5d91b4760c/d987f13b0fec49aa5f29806a69047005b9dd6486.jpg",
    "date": "2026-12-10",
    "source": {
      "name": "EXODUS",
      "url": "https://www.exodusgame.com/es-ES/news/exodus-demo-out-now-new-trailer-and-pre-orders"
    },
    "text": {
      "es": {
        "title": "EXODUS estrena una demo gratuita",
        "body": [
          "El RPG de ciencia ficción ha presentado un nuevo tráiler y una demo que ya se puede jugar. También se han abierto las reservas de cara al lanzamiento del 7 de abril de 2027."
        ]
      },
      "en": {
        "title": "EXODUS launches a free demo",
        "body": [
          "The science-fiction RPG has revealed a new trailer and a playable demo. Pre-orders are also open ahead of its April 7, 2027 release."
        ]
      }
    }
  },
  {
    "id": "nvidia-reflex-2-the-finals",
    "image": "https://img.youtube.com/vi_webp/N1Tn9NKzlWU/maxresdefault.webp",
    "date": "2026-12-10",
    "source": {
      "name": "NVIDIA",
      "url": "https://www.nvidia.com/en-gb/geforce/news/reflex-2-frame-warp-available-now-in-the-finals/"
    },
    "text": {
      "es": {
        "title": "NVIDIA Reflex 2 llega a THE FINALS",
        "body": [
          "La tecnología Frame Warp de Reflex 2 ya está disponible en THE FINALS. Según NVIDIA, al combinarla con el modo de baja latencia de Reflex se puede reducir la latencia del PC hasta un 74 % en determinadas condiciones. La cifra depende de la configuración y no supone un aumento equivalente de FPS."
        ]
      },
      "en": {
        "title": "NVIDIA Reflex 2 arrives in THE FINALS",
        "body": [
          "Reflex 2 Frame Warp is now available in THE FINALS. NVIDIA says combining it with Reflex Low Latency mode can reduce PC latency by up to 74% in certain conditions. Results depend on the configuration and do not imply an equivalent FPS increase."
        ]
      }
    }
  },
  {
    "id": "unreal-engine-59",
    "image": "https://cms-assets.unrealengine.com/AiKUh5PQCTaOFnmJDZJBfz/resize=width:1920/quality=value:90/auto_image/cmx7o9c6l7c1a06ohhiydzm4s?width=1920",
    "date": "2026-12-10",
    "source": {
      "name": "Epic Games",
      "url": "https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available?lang=es-ES"
    },
    "text": {
      "es": {
        "title": "Unreal Engine 5.9 ya está disponible",
        "body": [
          "Epic Games ha publicado la versión 5.9 de su motor gráfico, con nuevas herramientas de animación, renderizado y asistencia al desarrollo. La actualización también introduce cambios en su licencia de uso."
        ]
      },
      "en": {
        "title": "Unreal Engine 5.9 is now available",
        "body": [
          "Epic Games has released version 5.9 of its game engine, with new animation, rendering and development assistance tools. The update also introduces changes to its licensing agreement."
        ]
      }
    }
  },
  {
    "id": "dawn-of-war-iv-patch-1",
    "image": "https://www.deepsilver.com/media/yp0ab1oo/steam_header_patch1.png?v=1dd88c4021549a0&width=375",
    "date": "2026-12-10",
    "source": {
      "name": "Deep Silver",
      "url": "https://www.deepsilver.com/games/dawn-of-war-iv/news"
    },
    "text": {
      "es": {
        "title": "Dawn of War IV recibe su primer gran parche",
        "body": [
          "La primera gran actualización posterior al lanzamiento mejora la respuesta de los controles y la búsqueda de partidas, ajusta el equilibrio del multijugador y de Last Stand e incorpora correcciones de errores."
        ]
      },
      "en": {
        "title": "Dawn of War IV receives its first major patch",
        "body": [
          "The first major post-launch update improves input responsiveness and matchmaking, adjusts multiplayer and Last Stand balance, and includes bug fixes."
        ]
      }
    }
  }
];
