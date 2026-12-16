// Cada objeto de este array es una noticia. La página lo pinta sola.
// Fuentes oficiales; fechas de los anuncios o actualizaciones.
const NEWS = [
  {
    "id": "criticgaming-sorteo-eneba-2026",
    "date": "2026-12-14",
    "source": {
      "name": "CriticGaming.com",
      "url": "https://criticgaming.com/#entradas"
    },
    "text": {
      "es": {
        "title": "Concurso CriticGaming: ¡gana una tarjeta Eneba de 30 €!",
        "body": [
          "Queremos celebrar el lanzamiento de nuestras reseñas de la comunidad con un sorteo de una tarjeta regalo de Eneba de 30 €.",
          "Participar es gratis: regístrate en CriticGaming.com, elige uno de los videojuegos que ya hemos analizado y publica una reseña original y razonada. Puedes valorar el juego de forma positiva o negativa.",
          "El ganador se elegirá al azar entre las participaciones válidas el 30 de diciembre de 2026. No es necesario realizar ninguna compra."
        ]
      },
      "en": {
        "title": "CriticGaming giveaway: win a €30 Eneba gift card!",
        "body": [
          "We're celebrating the launch of our community reviews with a €30 Eneba gift card giveaway.",
          "Entry is free: sign up at CriticGaming.com, choose a game we have already reviewed and publish an original, well-reasoned review. Positive and negative opinions are equally welcome.",
          "The winner will be randomly selected from valid entries on December 30, 2026. No purchase necessary."
        ]
      }
    }
  },
  {
    "id": "metroid-ravenous-direct-2027",
    "date": "2026-12-15",
    "image": "https://i.ytimg.com/vi/2fezEO5knDg/hqdefault.jpg",
    "source": {
      "name": "Nintendo",
      "url": "https://www.nintendo.com/us/whatsnew/tune-in-to-the-metroid-ravenous-direct-on-jan-7-at-6am-pt/"
    },
    "text": {
      "es": {
        "title": "Metroid Ravenous tendrá su propio Nintendo Direct",
        "body": [
          "Nintendo ha anunciado una presentación de unos 15 minutos para el 7 de enero de 2027 a las 15:00 (hora peninsular española). La nueva aventura de Samus llegará a Nintendo Switch 2 el 28 de enero."
        ]
      },
      "en": {
        "title": "Metroid Ravenous gets its own Nintendo Direct",
        "body": [
          "Nintendo has announced a roughly 15-minute presentation for January 7, 2027, at 6 a.m. Pacific. Samus's new adventure launches on Nintendo Switch 2 on January 28."
        ]
      }
    }
  },
  {
    "id": "steam-winter-sale-2026",
    "date": "2026-12-16",
    "source": {
      "name": "Valve / Steamworks",
      "url": "https://partner.steamgames.com/doc/marketing/upcoming_events/2026_winter_sale?l=english"
    },
    "text": {
      "es": {
        "title": "Las rebajas de invierno de Steam comienzan el 17 de diciembre",
        "body": [
          "Valve confirma que su campaña de descuentos comenzará a las 19:00 en España peninsular y se prolongará hasta el 4 de enero de 2027. También se podrá votar en los Premios Steam."
        ]
      },
      "en": {
        "title": "Steam Winter Sale starts December 17",
        "body": [
          "Valve confirms its seasonal sale begins at 10 a.m. Pacific and runs until January 4, 2027. Players can also vote in the Steam Awards."
        ]
      }
    }
  },
  {
    "id": "bloodstained-artplay-presents",
    "date": "2026-12-15",
    "image": "https://i.ytimg.com/vi/2qeLog98Qds/hqdefault.jpg",
    "source": {
      "name": "ArtPlay / comunicado de prensa",
      "url": "https://www.gamespress.com/Bloodstained-The-Scarlet-Engagement-Introduces-Artplay-Presents-A-Bran"
    },
    "text": {
      "es": {
        "title": "Bloodstained: The Scarlet Engagement prepara nuevo gameplay",
        "body": [
          "La serie ArtPlay Presents arrancará el 17 de diciembre a las 15:00 (hora peninsular española). Koji Igarashi presentará distintos aspectos de esta precuela, acompañados de nuevas imágenes de juego."
        ]
      },
      "en": {
        "title": "Bloodstained: The Scarlet Engagement prepares new gameplay",
        "body": [
          "ArtPlay Presents debuts December 17 at 14:00 GMT. Koji Igarashi will explore different aspects of the prequel alongside new gameplay footage."
        ]
      }
    }
  },
  {
    "id": "terranigma-new-arrangements",
    "date": "2026-12-15",
    "image": "https://i.ytimg.com/vi/Si67GaQKpRU/hqdefault.jpg",
    "source": {
      "name": "Clear River Games",
      "url": "https://www.youtube.com/watch?v=Si67GaQKpRU"
    },
    "text": {
      "es": {
        "title": "Terranigma recupera a sus compositores originales",
        "body": [
          "Miyoko Kobayashi y Masanori Hikichi han vuelto para preparar dos nuevos arreglos musicales del clásico. La reedición llegará el 14 de enero de 2027 a PC, PS5, Xbox Series y las dos consolas Switch."
        ]
      },
      "en": {
        "title": "Terranigma welcomes back its original composers",
        "body": [
          "Miyoko Kobayashi and Masanori Hikichi have returned to create two new arrangements. The re-release arrives January 14, 2027, on PC, PS5, Xbox Series and both Switch systems."
        ]
      }
    }
  },
  {
    "id": "the-invincible-switch-launch",
    "date": "2026-12-15",
    "image": "https://i.ytimg.com/vi/7MVMTItHRGc/hqdefault.jpg",
    "source": {
      "name": "Starward Industries / 11 bit studios",
      "url": "https://www.gamespress.com/tr/The-Invincible-Launches-on-Nintendo-Switch-with-a-30-Discount"
    },
    "text": {
      "es": {
        "title": "The Invincible llega a Nintendo Switch",
        "body": [
          "La aventura narrativa de ciencia ficción ambientada en Regis III ya está disponible en Nintendo Switch. Sus responsables han anunciado un descuento de lanzamiento del 30 % en la eShop."
        ]
      },
      "en": {
        "title": "The Invincible arrives on Nintendo Switch",
        "body": [
          "The narrative sci-fi adventure set on Regis III is now available on Nintendo Switch. Its creators announced a 30% launch discount on the eShop."
        ]
      }
    }
  },
  {
    "id": "dokev-gameplay-december-2026",
    "date": "2026-12-16",
    "image": "https://i.ytimg.com/vi/v3n_U61i72c/hqdefault.jpg",
    "source": {
      "name": "Pearl Abyss",
      "url": "https://www.pearlabyss.com/ko-KR/Board/Detail?_boardNo=15383"
    },
    "text": {
      "es": {
        "title": "DokeV mostrará nuevo gameplay el 16 de diciembre",
        "body": [
          "Pearl Abyss ha programado una presentación de su aventura de mundo abierto a las 15:00 en España peninsular. El estudio ha adelantado la cita mediante un breve vídeo en su canal oficial."
        ]
      },
      "en": {
        "title": "DokeV gameplay reveal set for December 16",
        "body": [
          "Pearl Abyss has scheduled a new look at its open-world adventure for 6 a.m. Pacific. The studio announced the event with a short teaser on its official channel."
        ]
      }
    }
  },
  {
    "id": "yooka-laylee-impossible-lair-definitive",
    "date": "2026-12-15",
    "image": "https://i.ytimg.com/vi/b9_LPM4Enfs/hqdefault.jpg",
    "source": {
      "name": "Playtonic",
      "url": "https://www.youtube.com/watch?v=b9_LPM4Enfs"
    },
    "text": {
      "es": {
        "title": "Yooka-Laylee and the Impossible Lair estrena edición definitiva",
        "body": [
          "La nueva edición de la aventura de plataformas está disponible desde el 15 de diciembre en PC, PS5 y Nintendo Switch 2. Incluye mejoras visuales y de rendimiento, además de contenido adicional."
        ]
      },
      "en": {
        "title": "Yooka-Laylee and the Impossible Lair launches Definitive Edition",
        "body": [
          "The new edition of the platforming adventure is available from December 15 on PC, PS5 and Nintendo Switch 2, featuring visual and performance enhancements and additional content."
        ]
      }
    }
  },
  {
    "id": "nso-snes-december-2026",
    "date": "2026-12-15",
    "image": "https://i.ytimg.com/vi/zGwI1e2INY8/hqdefault.jpg",
    "source": {
      "name": "Nintendo",
      "url": "https://www.nintendo.com/my/news/article/43KVrCMV4t5q7q1f3dLq0h"
    },
    "text": {
      "es": {
        "title": "Nintendo Switch Online incorpora tres clásicos de SNES",
        "body": [
          "Mr. Nutz, Dragon View y Umihara Kawase se incorporan al catálogo de Super Nintendo para los suscriptores de Nintendo Switch Online, tanto en Switch como en Switch 2."
        ]
      },
      "en": {
        "title": "Nintendo Switch Online adds three SNES classics",
        "body": [
          "Mr. Nutz, Dragon View and Umihara Kawase join the Super Nintendo library for Nintendo Switch Online members on Switch and Switch 2."
        ]
      }
    }
  },
  {
    "id": "fire-emblem-fortunes-weave-dlc-wave2",
    "date": "2026-12-16",
    "image": "https://images.ctfassets.net/pkeegl0voupm/688Yrs1ESCon9suIy904BA/609b7990719443a6190ac43049098923/fe_dlc_bnr.jpg",
    "source": {
      "name": "Nintendo",
      "url": "https://www.nintendo.com/my/news/article/6rSkiAMFwxqlZ11Ldm1H2t"
    },
    "text": {
      "es": {
        "title": "Fire Emblem: Fortune’s Weave recibe su segundo DLC",
        "body": [
          "Nintendo ha fechado para el 16 de diciembre la segunda parte del pase de expansión. También llega la actualización gratuita 1.2.0, disponible aunque no se haya comprado el DLC."
        ]
      },
      "en": {
        "title": "Fire Emblem: Fortune’s Weave receives its second DLC wave",
        "body": [
          "Nintendo has scheduled the second expansion pass wave for December 16. The free 1.2.0 update also arrives, including for players who do not own the DLC."
        ]
      }
    }
  },
  {
    "id": "half-grip-early-access-2027",
    "date": "2026-12-15",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4163270/685a8d0b597f94086c47ae232ddac87e6d12d2fc/header.jpg?t=1797345633",
    "source": {
      "name": "Half Games / Steam",
      "url": "https://store.steampowered.com/app/4163270"
    },
    "text": {
      "es": {
        "title": "Half Grip anuncia su lanzamiento en acceso anticipado",
        "body": [
          "El juego de carreras y combate con elementos roguelike llegará a Steam el 14 de enero de 2027. Contará con modalidades individuales y multijugador, incluido cooperativo. Ya dispone de una demo."
        ]
      },
      "en": {
        "title": "Half Grip announces Early Access launch",
        "body": [
          "The roguelike combat racing game arrives on Steam Early Access on January 14, 2027. It offers single-player and multiplayer modes, including co-op. A demo is available now."
        ]
      }
    }
  }
];
