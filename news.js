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
    "id": "silver-palace-launch",
    "image": "https://imgeucdn.gamespress.com/cdn/files/Games%20Press/2026/12/110916-62da5999/KV.jpg?bgcolor=white&format=jpg&mode=max&otf=y&quality=90&sky=42ccda0798ddc78c2b1a4c331bc021188196575aa600e5aee6045455961ee625&w=533",
    "date": "2026-12-14",
    "source": {
      "name": "Elementa / Games Press",
      "url": "https://www.gamespress.com/Silver-Palace-Officially-Launches-Today"
    },
    "text": {
      "es": {
        "title": "Silver Palace ya está disponible",
        "body": [
          "El RPG de acción y detectives de Elementa, desarrollado con Unreal Engine 5, se estrena el 14 de diciembre en PC, PS5, Android e iOS. Combina investigación, exploración urbana y combate en tiempo real."
        ]
      },
      "en": {
        "title": "Silver Palace is out now",
        "body": [
          "Elementa's Unreal Engine 5 detective action RPG launches December 14 on PC, PS5, Android and iOS, combining investigation, urban exploration and real-time combat."
        ]
      }
    }
  },
  {
    "id": "palworld-epic-side-by-side",
    "image": "https://cdn.getshifter.co/4cf51f4bd2c52300046e22057221adc8e88f21a9/uploads/2026/12/Palworld1.1_KV-1024x576.png",
    "date": "2026-12-11",
    "source": {
      "name": "Pocketpair",
      "url": "https://www.pocketpair.jp/en/game-news/palworld-launches-on-the-epic-games-store-december-15/"
    },
    "text": {
      "es": {
        "title": "Palworld llega a Epic Games Store el 15 de diciembre",
        "body": [
          "Pocketpair confirma el lanzamiento en Epic y una bonificación de dos cosméticos de Fortnite para sus compradores. Ese mismo día se estrena Side by Side, la actualización 1.1 que permite reclutar a los jefes de las torres."
        ]
      },
      "en": {
        "title": "Palworld hits Epic Games Store December 15",
        "body": [
          "Pocketpair confirms the Epic launch and two Fortnite cosmetic bonuses for buyers. The Side by Side 1.1 update also arrives that day, adding recruitable tower bosses."
        ]
      }
    }
  },
  {
    "id": "eve-online-security",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/8500/fed1ea9b01dd6564101518a5201740fb44929fb4/header.jpg?t=1794836994",
    "date": "2026-12-11",
    "source": {
      "name": "EVE Online",
      "url": "https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026"
    },
    "text": {
      "es": {
        "title": "EVE Online confirma una filtración de datos",
        "body": [
          "El estudio informa de la exposición de información de cuentas, incluidos correos y nombres de personajes. Según su comunicado, no se vieron afectadas las contraseñas ni los datos de pago. Recomienda activar la autenticación en dos pasos."
        ]
      },
      "en": {
        "title": "EVE Online confirms account data breach",
        "body": [
          "The studio reports exposed account information, including email addresses and character names. It says passwords and payment data were not involved and recommends enabling two-factor authentication."
        ]
      }
    }
  },
  {
    "id": "forza-horizon-6-racers-paradise",
    "image": "https://cdn.forza.net/strapi-uploads/assets/small_FH_6_Exp1_Reveal_Press_Kit_02_Naha_Night_16x9_WM_263ad91280.jpg",
    "date": "2026-12-11",
    "source": {
      "name": "Playground Games / Forza",
      "url": "https://forza.net/es-MX/news/forza-horizon-6-racers-paradise"
    },
    "text": {
      "es": {
        "title": "Forza Horizon 6 viajará a Okinawa",
        "body": [
          "Racers Paradise llegará el 21 de enero de 2027 con una nueva campaña en Okinawa y cuatro escenas automovilísticas. Una actualización gratuita añadirá iluminación inferior personalizable y otras novedades."
        ]
      },
      "en": {
        "title": "Forza Horizon 6 heads to Okinawa",
        "body": [
          "Racers Paradise arrives January 21, 2027, with a new Okinawa campaign and four car scenes. A free update adds customizable underglow and other features."
        ]
      }
    }
  },
  {
    "id": "monster-hunter-wilds-ascendance-beta",
    "image": "https://www.capcomfrance.fr/wp-content/uploads/2026/06/Imagecarree.jpg",
    "date": "2026-12-11",
    "source": {
      "name": "Capcom",
      "url": "https://www.capcomfrance.fr/participez-des-aujourdhui-a-la-beta-ouverte-de-monster-hunter-wilds-ascendance/"
    },
    "text": {
      "es": {
        "title": "Monster Hunter Wilds: Ascendance abre su beta",
        "body": [
          "La prueba de la expansión está disponible hasta el 15 de diciembre a las 06:00 (hora peninsular española) en PC, PS5 y Xbox Series X|S. Incluye juego cruzado; Switch 2 tendrá una prueba más adelante."
        ]
      },
      "en": {
        "title": "Monster Hunter Wilds: Ascendance opens its beta",
        "body": [
          "The expansion's test runs until December 15 at 05:00 UTC on PC, PS5 and Xbox Series X|S. Cross-play is supported; a Switch 2 test will follow later."
        ]
      }
    }
  },
  {
    "id": "wuthering-waves-4",
    "image": "https://i.ytimg.com/vi/QMGPtx5ETK4/hqdefault.jpg",
    "date": "2026-12-11",
    "source": {
      "name": "Kuro Games / YouTube",
      "url": "https://www.youtube.com/watch?v=QMGPtx5ETK4"
    },
    "text": {
      "es": {
        "title": "Wuthering Waves prepara su versión 4.0",
        "body": [
          "El avance de la versión 4.0 confirma el 22 de diciembre como fecha de lanzamiento (UTC+8) del nuevo capítulo anual Embers of the Everbright."
        ]
      },
      "en": {
        "title": "Wuthering Waves prepares version 4.0",
        "body": [
          "The version 4.0 preview confirms December 22 (UTC+8) as the launch date for the new annual chapter, Embers of the Everbright."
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
    "id": "dead-rising-wreckoning",
    "image": "https://i.ytimg.com/vi/SHv0-_08TIE/hqdefault.jpg",
    "date": "2026-12-10",
    "source": {
      "name": "Capcom",
      "url": "https://captown.capcom.com/es_us/theaters/deadrising/69"
    },
    "text": {
      "es": {
        "title": "Dead Rising Wreckoning traerá de vuelta a Frank West",
        "body": [
          "Capcom anuncia una nueva entrega ambientada en un estudio de cine. Está prevista para 2028 en PC, PS5, Xbox Series X|S y Nintendo Switch 2."
        ]
      },
      "en": {
        "title": "Dead Rising Wreckoning brings back Frank West",
        "body": [
          "Capcom announces a new entry set in a film studio, scheduled for 2028 on PC, PS5, Xbox Series X|S and Nintendo Switch 2."
        ]
      }
    }
  },
  {
    "id": "simpsons-hit-and-run-remaster",
    "image": "https://blog.activision.com/content/dam/atvi/activision/atvi-touchui/blog/simpsons/hitandrun/simpsons-hit-and-run-announce/SIMPSONSHR-ANNOUNCE-TOUT.jpg",
    "date": "2026-12-10",
    "source": {
      "name": "Activision",
      "url": "https://blog.activision.com/uk/en/hitandrunthegame/2026/12/simpsons-hit-and-run-is-coming-back"
    },
    "text": {
      "es": {
        "title": "The Simpsons: Hit & Run regresará en 2027",
        "body": [
          "Activision confirma una remasterización del clásico de 2003 con gráficos, controles y jugabilidad modernizados. Llegará en verano de 2027 a PC, PS5, Xbox Series X|S y Switch 2."
        ]
      },
      "en": {
        "title": "The Simpsons: Hit & Run returns in 2027",
        "body": [
          "Activision confirms a remaster of the 2003 classic with modernized visuals, controls and gameplay. It arrives in summer 2027 on PC, PS5, Xbox Series X|S and Switch 2."
        ]
      }
    }
  },
  {
    "id": "spyro-a-realm-beyond",
    "image": "https://blog.activision.com/content/dam/atvi/activision/atvi-touchui/blog/spyro/spyro-a-realm-beyond/SPYRO-LAUNCH-001.webp",
    "date": "2026-12-10",
    "source": {
      "name": "Activision",
      "url": "https://blog.activision.com/es/spyro/2026/12/spyro-a-realm-beyond-launch-announcement"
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
  }
];
