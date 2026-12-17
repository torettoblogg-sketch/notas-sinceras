// Mantener todas las noticias publicadas; app.js separa las diez más recientes del archivo.
// Fechas de publicación en CriticGaming; fuentes de los anuncios enlazadas.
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
    "id": "tomb-raider-legacy-of-atlantis-doblaje-castellano",
    "date": "2026-12-17",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3558670/d0d4229807e9bd939c2374cb94a1264aa1386398/header.jpg?t=1797006732",
    "source": {
      "name": "Change.org — Firmar la petición / Sign the petition",
      "url": "https://www.change.org/p/add-spanish-spain-italian-polish-and-more-dubbing-to-tomb-raider-legacy-of-atlantis"
    },
    "text": {
      "es": {
        "title": "Más de 19.000 jugadores piden el doblaje al castellano de Tomb Raider: Legacy of Atlantis",
        "body": [
          "La petición iniciada el 12 de diciembre de 2025 en Change.org suma 19.307 firmas verificadas a 17 de diciembre de 2026. La comunidad pide a Amazon Game Studios, Crystal Dynamics, Flying Wild Hog y Embracer Group que amplíen el doblaje del nuevo Tomb Raider.",
          "La web oficial y la ficha de Steam confirman que el español de España contará con textos y subtítulos, pero no con voces propias de lanzamiento. Sí habrá doblaje en español latinoamericano y polaco, entre otros idiomas. El estreno está previsto para el 12 de febrero de 2027.",
          "Desde CriticGaming apoyamos la iniciativa y defendemos que los jugadores puedan elegir entre ambas variantes del español, así como una mayor diversidad de idiomas. Animamos a quienes compartan esta petición a firmarla a través del enlace de la fuente."
        ]
      },
      "en": {
        "title": "Over 19,000 fans call for European Spanish voice acting in Tomb Raider: Legacy of Atlantis",
        "body": [
          "The Change.org petition launched on December 12, 2025, has reached 19,307 verified signatures as of December 17, 2026. Fans are asking Amazon Game Studios, Crystal Dynamics, Flying Wild Hog and Embracer Group to expand the game's voice language options.",
          "The official website and Steam listing confirm European Spanish interface text and subtitles but no dedicated voice track at launch. Latin American Spanish and Polish voice acting are among the confirmed options. The game is scheduled for February 12, 2027.",
          "At CriticGaming, we support the initiative and believe players should be able to choose between both Spanish variants, alongside a wider range of languages. Readers who share this view can sign the petition using the source link."
        ]
      }
    }
  },
  {
    "id": "squadron-42-release-date-2027",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/D2PJzlonUYw/hqdefault.jpg",
    "source": {
      "name": "Cloud Imperium Games / comunicado oficial",
      "url": "https://www.gamespress.com/PREPARE-FOR-LAUNCH-SQUADRON-42-SETS-COURSE-FOR-JUNE-30-2027-RELEASE"
    },
    "text": {
      "es": {
        "title": "Squadron 42 confirma su fecha de lanzamiento",
        "body": [
          "Cloud Imperium Games anunció el 16 de diciembre que la campaña individual ambientada en el universo de Star Citizen llegará a PC el 30 de junio de 2027, a través de Steam y RSI. El anuncio viene acompañado de un nuevo tráiler."
        ]
      },
      "en": {
        "title": "Squadron 42 confirms its release date",
        "body": [
          "On December 16, Cloud Imperium Games announced that the single-player campaign set in the Star Citizen universe will launch on PC on June 30, 2027, via Steam and RSI, alongside a new trailer."
        ]
      }
    }
  },
  {
    "id": "marathon-free-starter-edition",
    "date": "2026-12-17",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3065800/header.jpg",
    "source": {
      "name": "Bungie",
      "url": "https://www.bungie.net/7/en/News/Article/marathon_free_starter_edition_announcement"
    },
    "text": {
      "es": {
        "title": "Marathon tendrá una edición gratuita",
        "body": [
          "Bungie prepara una edición de acceso gratuito para marzo de 2027, coincidiendo con la actualización Evolved. Permitirá probar parte del juego con amigos y pasar a la versión completa posteriormente. El estudio todavía no ha detallado todas sus limitaciones."
        ]
      },
      "en": {
        "title": "Marathon is getting a free Starter Edition",
        "body": [
          "Bungie plans to launch a free entry-level edition in March 2027 alongside the Evolved update. Players can try part of the game with friends and upgrade to the full experience later. Full limitations have yet to be detailed."
        ]
      }
    }
  },
  {
    "id": "exodus-million-wishlists",
    "date": "2026-12-17",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3230960/header.jpg",
    "source": {
      "name": "Archetype Entertainment / EXODUS",
      "url": "https://www.exodusgame.com/es-ES/news/celebrating-over-1-million-plus-wishlists-and-650k-demo-downloads"
    },
    "text": {
      "es": {
        "title": "EXODUS supera el millón de listas de deseos",
        "body": [
          "El estudio comunicó el 15 de diciembre que su RPG de ciencia ficción supera el millón de listas de deseos y las 650.000 descargas de la demo. Su lanzamiento está previsto para el 7 de abril de 2027."
        ]
      },
      "en": {
        "title": "EXODUS surpasses one million wishlists",
        "body": [
          "On December 15, the studio announced that its sci-fi RPG has exceeded one million wishlists and 650,000 demo downloads. The game is scheduled to launch on April 7, 2027."
        ]
      }
    }
  },
  {
    "id": "dokev-gameplay-december-2026",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/wFZ0w9mhCec/hqdefault.jpg",
    "source": {
      "name": "Pearl Abyss",
      "url": "https://www.youtube.com/watch?v=wFZ0w9mhCec"
    },
    "text": {
      "es": {
        "title": "DokeV reaparece con nuevo gameplay y apunta a 2028",
        "body": [
          "Pearl Abyss mostró el 16 de diciembre nuevos fragmentos de su aventura de mundo abierto centrada en la captura de criaturas. El estudio apunta a 2028 para su llegada a PC, PS5 y Xbox Series."
        ]
      },
      "en": {
        "title": "DokeV returns with new gameplay and targets 2028",
        "body": [
          "On December 16, Pearl Abyss showcased new footage of its open-world creature-collecting adventure. The studio is targeting a 2028 release on PC, PS5 and Xbox Series."
        ]
      }
    }
  },
  {
    "id": "metroid-ravenous-direct-2027",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/2fezEO5knDg/hqdefault.jpg",
    "source": {
      "name": "Nintendo",
      "url": "https://www.nintendo.com/us/whatsnew/tune-in-to-the-metroid-ravenous-direct-on-jan-7-at-6am-pt/"
    },
    "text": {
      "es": {
        "title": "Metroid Ravenous tendrá su propio Nintendo Direct",
        "body": [
          "Nintendo ofrecerá una presentación de unos 15 minutos el 7 de enero de 2027 a las 15:00 en España peninsular. El nuevo Metroid 2D llegará a Switch 2 el 28 de enero."
        ]
      },
      "en": {
        "title": "Metroid Ravenous gets its own Nintendo Direct",
        "body": [
          "Nintendo will broadcast a roughly 15-minute presentation on January 7, 2027, at 6 a.m. Pacific. The new 2D Metroid game launches on Switch 2 on January 28."
        ]
      }
    }
  },
  {
    "id": "ubisoft-roger-collum-creative-house-4",
    "date": "2026-12-17",
    "image": "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/2klg8Z5enqURGmInI5ZHMH/495189637863ba0124ebf7ece440cc14/Roger-Collum_Headshot.jpg",
    "source": {
      "name": "Ubisoft",
      "url": "https://news.ubisoft.com/en-gb/article/pjp4lMB6KURRZrKYpGpBc/ubisoft-appoints-roger-collum-as-general-manager-for-creative-house-4"
    },
    "text": {
      "es": {
        "title": "Ubisoft reorganiza la división responsable de Rayman",
        "body": [
          "Roger Collum asumirá la dirección de Creative House 4 el 11 de enero de 2027. La división reúne equipos de Mainz, Milán y Montpellier y gestiona franquicias como Rayman, Prince of Persia y Beyond Good & Evil. No se ha anunciado un nuevo Rayman en este comunicado."
        ]
      },
      "en": {
        "title": "Ubisoft appoints new leadership for its Rayman division",
        "body": [
          "Roger Collum will take charge of Creative House 4 on January 11, 2027. The division brings together teams in Mainz, Milan and Montpellier and oversees franchises including Rayman, Prince of Persia and Beyond Good & Evil. The announcement does not reveal a new Rayman game."
        ]
      }
    }
  },
  {
    "id": "steam-replay-2026",
    "date": "2026-12-17",
    "source": {
      "name": "Valve / Steam",
      "url": "https://store.steampowered.com/news/app/593110/view/685272339021037992"
    },
    "text": {
      "es": {
        "title": "Steam publica su resumen anual de 2026",
        "body": [
          "Valve ha habilitado Steam Replay 2026, que permite consultar estadísticas personales, juegos más utilizados y hábitos de juego durante el año. Se puede acceder desde la página de Steam Replay."
        ]
      },
      "en": {
        "title": "Steam releases its 2026 Replay",
        "body": [
          "Valve has launched Steam Replay 2026, allowing players to revisit their personal statistics, most-played games and gaming habits throughout the year. It is available on the Steam Replay page."
        ]
      }
    }
  },
  {
    "id": "total-war-40k-orks-aeldari-gameplay",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/f8hKqgspRCY/hqdefault.jpg",
    "source": {
      "name": "Creative Assembly",
      "url": "https://www.youtube.com/watch?v=f8hKqgspRCY"
    },
    "text": {
      "es": {
        "title": "Total War: Warhammer 40.000 muestra su multijugador",
        "body": [
          "Creative Assembly ha mostrado una batalla entre los Orkos y los Aeldari disputada por dos miembros de su equipo. Las imágenes corresponden a una versión en desarrollo y permiten conocer mejor sus combates tácticos."
        ]
      },
      "en": {
        "title": "Total War: Warhammer 40,000 showcases multiplayer",
        "body": [
          "Creative Assembly has showcased a battle between the Orks and Aeldari played by two team members. The footage is from a work-in-progress build and offers a closer look at its tactical combat."
        ]
      }
    }
  },
  {
    "id": "ratchet-clank-classic-ps4-ps5",
    "date": "2026-12-17",
    "image": "https://blog.es.playstation.com/tachyon/sites/14/2026/12/b45295658657dd7c050732fb81a17e9b4e08bec9.jpeg?fit=1024,1024",
    "source": {
      "name": "PlayStation Store",
      "url": "https://store.playstation.com/es-es/product/UP9000-PPSA31556_00-SCUS971990000000"
    },
    "text": {
      "es": {
        "title": "Ratchet & Clank original llega a PS5 y PS4",
        "body": [
          "El clásico de PS2 está disponible desde el 15 de diciembre en PS4 y PS5, con renderizado mejorado, rebobinado, guardado rápido y filtros visuales. También forma parte del catálogo de PlayStation Plus Premium."
        ]
      },
      "en": {
        "title": "The original Ratchet & Clank arrives on PS5 and PS4",
        "body": [
          "The PS2 classic has been available on PS4 and PS5 since December 15, with enhanced rendering, rewind, quick saves and visual filters. It is also included in the PlayStation Plus Premium catalog."
        ]
      }
    }
  },
  {
    "id": "pragmata-three-million-sales",
    "date": "2026-12-17",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3357650/header.jpg",
    "source": {
      "name": "Capcom / comunicado recogido por Gematsu",
      "url": "https://www.gematsu.com/2026/12/pragmata-sales-top-three-million"
    },
    "text": {
      "es": {
        "title": "Pragmata supera los tres millones de copias",
        "body": [
          "Capcom ha comunicado que su nueva propiedad intelectual de ciencia ficción ha superado los tres millones de unidades vendidas en todo el mundo. El juego se estrenó en abril de 2026 y combina acción con puzles durante el combate."
        ]
      },
      "en": {
        "title": "Pragmata surpasses three million copies sold",
        "body": [
          "Capcom has announced that its new sci-fi IP has surpassed three million units sold worldwide. The game launched in April 2026 and combines action with puzzles during combat."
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
