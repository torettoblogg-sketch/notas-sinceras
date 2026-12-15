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
    "id": "divinity-gameplay-pax-2027",
    "date": "2026-12-14",
    "image": "https://i.ytimg.com/vi/auLNxjs8-ME/hqdefault.jpg",
    "source": {
      "name": "Larian Studios",
      "url": "https://larian.com/news/divinity-community-update-1_153"
    },
    "text": {
      "es": {
        "title": "Divinity mostrará su primer gameplay en abril de 2027",
        "body": [
          "Larian presentará su próximo RPG en directo en PAX East, el 22 de abril de 2027. El estudio prepara una demostración en la que el público podrá intervenir en algunas decisiones de juego."
        ]
      },
      "en": {
        "title": "Divinity to debut gameplay in April 2027",
        "body": [
          "Larian will show its upcoming RPG live at PAX East on April 22, 2027. The studio is preparing a demonstration in which the audience can influence some in-game decisions."
        ]
      }
    }
  },
  {
    "id": "judas-devlog-3",
    "date": "2026-12-14",
    "image": "https://xboxwire.thesourcemediaassets.com/sites/2/2026/12/Judas-4k-a816d1c1767d2a6b53f9-1600x900.jpg",
    "source": {
      "name": "Ghost Story Games / Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/14/judas-fresh-look-ken-levine-next-game/"
    },
    "text": {
      "es": {
        "title": "Judas: nuevas imágenes y detalles del RPG de Ken Levine",
        "body": [
          "Ghost Story Games muestra cómo las decisiones alteran las alianzas con tres personajes centrales. El nuevo tráiler confirma 2027 como año de lanzamiento y explica un sistema de rivalidades que cambia en función de las acciones del jugador."
        ]
      },
      "en": {
        "title": "Judas: new images and details of Ken Levine’s next game",
        "body": [
          "Ghost Story Games shows how choices reshape alliances with three central characters. The new trailer confirms a 2027 release window and explains a rivalry system that responds to player actions."
        ]
      }
    }
  },
  {
    "id": "hell-let-loose-update-22",
    "date": "2026-12-14",
    "image": "https://i.ytimg.com/vi/wNEzXRUqpi0/hqdefault.jpg",
    "source": {
      "name": "Team17 / Expression Games",
      "url": "https://www.gamespress.com/HELL-LET-LOOSE-INTRODUCES-PLAYERS-TO-LAKE-BATALON-AS-NEW-MAP-DEBUTS-IN"
    },
    "text": {
      "es": {
        "title": "Hell Let Loose estrena el mapa Lake Balaton",
        "body": [
          "La actualización 22 añade un campo de batalla en Hungría con un lago helado, trincheras y cambios de jugabilidad. Ya está disponible para PC, PS5 y Xbox Series X|S."
        ]
      },
      "en": {
        "title": "Hell Let Loose introduces the Lake Balaton map",
        "body": [
          "Update 22 adds a Hungarian battlefield featuring a frozen lake, trenches and gameplay improvements. It is out now on PC, PS5 and Xbox Series X|S."
        ]
      }
    }
  },
  {
    "id": "dying-light-2-winter-tales",
    "date": "2026-12-14",
    "image": "https://dyinglightgame.com/wp-content/uploads/2026/12/HIGH-STAKES-16x9-1-1024x576.png",
    "source": {
      "name": "Techland",
      "url": "https://dyinglightgame.com/news/winter-update-is-here-1-31-dying-light-2-stay-human/"
    },
    "text": {
      "es": {
        "title": "Dying Light 2 inicia seis semanas de contenido invernal",
        "body": [
          "Winter Tales se celebra del 14 de diciembre al 25 de enero. El parche 1.31 incorpora un modo de riesgo elevado con inventario limitado y pérdida de equipo al morir, además de recompensas gratuitas."
        ]
      },
      "en": {
        "title": "Dying Light 2 begins six weeks of winter content",
        "body": [
          "Winter Tales runs from December 14 to January 25. Patch 1.31 introduces a high-risk mode with limited inventory and gear dropped upon death, plus free rewards."
        ]
      }
    }
  },
  {
    "id": "forza-horizon-6-okinawa-gameplay",
    "date": "2026-12-14",
    "image": "https://cdn.forza.net/strapi-uploads/assets/small_FH_6_Exp1_Reveal_Press_Kit_02_Naha_Night_16x9_WM_263ad91280.jpg",
    "source": {
      "name": "Forza / Playground Games",
      "url": "https://www.youtube.com/watch?v=JI0ULZRrAKM"
    },
    "text": {
      "es": {
        "title": "Forza Horizon 6 muestra gameplay de Okinawa",
        "body": [
          "Playground Games ofrece un nuevo vistazo a Racers Paradise, su primera expansión. La campaña de Okinawa llegará el 21 de enero de 2027 y contará con cuatro ambientes de competición distintos."
        ]
      },
      "en": {
        "title": "Forza Horizon 6 showcases Okinawa gameplay",
        "body": [
          "Playground Games offers a new look at Racers Paradise, its first expansion. The Okinawa campaign arrives on January 21, 2027, with four different racing scenes."
        ]
      }
    }
  },
  {
    "id": "halo-campaign-evolved-firefight",
    "date": "2026-12-14",
    "image": "https://xboxwire.thesourcemediaassets.com/sites/2/2026/12/HCE_Firefight_Update_VisID-795185ffb11c30171f3e-1600x900.jpg",
    "source": {
      "name": "Halo Studios / Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/14/halo-campaign-evolved-firefight-release-date/"
    },
    "text": {
      "es": {
        "title": "Halo: Campaign Evolved recupera Firefight con diez mapas",
        "body": [
          "La actualización gratuita llega el 15 de diciembre a las 19:00 en España peninsular. Incluye nueve modalidades de juego y diez mapas para la supervivencia cooperativa de hasta cuatro jugadores."
        ]
      },
      "en": {
        "title": "Halo: Campaign Evolved brings back Firefight with ten maps",
        "body": [
          "The free update arrives December 15 at 10 AM PT. It includes nine ways to play and ten maps for cooperative survival with up to four players."
        ]
      }
    }
  },
  {
    "id": "witcher-4-cintra-geralt",
    "date": "2026-12-11",
    "image": "https://i.ytimg.com/vi/9m71sMCwWFU/hqdefault.jpg",
    "source": {
      "name": "CD PROJEKT RED",
      "url": "https://www.cdprojekt.com/en/media/news/lady-gaga-matthew-lewis-and-travis-fimmel-join-the-witcher-4-cinematic-trailer-revealed-at-the-game-awards/"
    },
    "text": {
      "es": {
        "title": "The Witcher 4 confirma el regreso de Geralt y la región de Cintra",
        "body": [
          "CD Projekt RED presenta a Geralt como mentor de Ciri en el nuevo tráiler cinematográfico. Cintra será explorable por primera vez y el reparto incorpora a Lady Gaga, Matthew Lewis y Travis Fimmel. El estudio apunta a 2028 para PC, PS5 y Xbox Series X|S."
        ]
      },
      "en": {
        "title": "The Witcher 4 confirms Geralt’s return and the region of Cintra",
        "body": [
          "CD Projekt RED shows Geralt guiding Ciri in the new cinematic trailer. Cintra will be explorable for the first time, and Lady Gaga, Matthew Lewis and Travis Fimmel join the cast. The studio is targeting 2028 on PC, PS5 and Xbox Series X|S."
        ]
      }
    }
  },
  {
    "id": "kotor-remake-reveal",
    "date": "2026-12-11",
    "image": "https://lumiere-a.akamaihd.net/v1/images/star-wars-knights-of-the-old-republic-remake-announceme_8a09ce07.jpeg?region=0%2C0%2C1600%2C900",
    "source": {
      "name": "Lucasfilm Games / StarWars.com",
      "url": "https://www.starwars.com/news/star-wars-knights-of-the-old-republic-remake-trailer"
    },
    "text": {
      "es": {
        "title": "Star Wars: KOTOR Remake vuelve con un nuevo tráiler",
        "body": [
          "Saber Interactive y Lucasfilm Games reconstruyen desde cero el RPG de Star Wars. Sus directores explican que conservarán el núcleo narrativo y las decisiones del original, ampliando su contexto y puesta en escena. Jennifer Hale regresa como Bastila Shan."
        ]
      },
      "en": {
        "title": "Star Wars: KOTOR Remake returns with a new trailer",
        "body": [
          "Saber Interactive and Lucasfilm Games are rebuilding the Star Wars RPG from the ground up. Its directors explain that they are retaining the original's narrative core and choices while expanding its context and presentation. Jennifer Hale returns as Bastila Shan."
        ]
      }
    }
  },
  {
    "id": "gta-vi-original-score-december",
    "date": "2026-12-11",
    "image": "https://i.ytimg.com/vi/tJbzMqJGH4k/hqdefault.jpg",
    "source": {
      "name": "Rockstar Games",
      "url": "https://www.rockstargames.com/br/newswire/article/178oa87k22o9k5/grand-theft-auto-vi-original-score-by-justice-out-now"
    },
    "text": {
      "es": {
        "title": "GTA VI estrena su banda sonora original de Justice",
        "body": [
          "Rockstar confirma que la banda sonora original, compuesta por Justice, ya está disponible para escuchar y descargar en plataformas musicales. Incluye 51 pistas en su edición digital. El comunicado no anuncia una versión para PC."
        ]
      },
      "en": {
        "title": "GTA VI releases its original score by Justice",
        "body": [
          "Rockstar confirms the original score, composed by Justice, is now available to stream and download. The digital release includes 51 tracks. The announcement does not reveal a PC version."
        ]
      }
    }
  },
  {
    "id": "control-resonant-demo-update-15",
    "date": "2026-12-10",
    "image": "https://i.ytimg.com/vi/db4jhb1W9cg/hqdefault.jpg",
    "source": {
      "name": "Remedy Entertainment / Steam",
      "url": "https://store.steampowered.com/app/3669870/CONTROL_Resonant/"
    },
    "text": {
      "es": {
        "title": "Control Resonant recibe una demo gratuita y modo fotografía",
        "body": [
          "Remedy publica una demo de PC en Steam y la actualización 1.5, que añade modo fotografía, modo historia, cosméticos y soporte QSSR en PS5."
        ]
      },
      "en": {
        "title": "Control Resonant receives a free demo and photo mode",
        "body": [
          "Remedy releases a free PC demo on Steam and update 1.5, adding photo mode, story mode, cosmetics and QSSR support on PS5."
        ]
      }
    }
  }
];
