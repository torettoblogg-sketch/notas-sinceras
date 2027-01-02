// Archivo de noticias; edición actual y concurso en portada.
const NEWS = [
  {
    "id": "payday-3-gratis-epic",
    "date": "2027-01-02",
    "editionSize": 5,
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1272080/09c5de97a56b64a13a8522f09d3ba9788ce6b816/capsule_616x353.jpg?t=1797524403",
    "source": {
      "name": "Epic Games Store",
      "url": "https://store.epicgames.com/p/payday-3"
    },
    "text": {
      "es": {
        "title": "Payday 3 se puede reclamar gratis en Epic hasta el 7 de enero",
        "body": [
          "Epic ofrece el juego base de Starbreeze para PC hasta el jueves 7 de enero a las 17:00, hora peninsular española. Su modo cooperativo permite preparar y ejecutar atracos con hasta cuatro jugadores."
        ]
      },
      "en": {
        "title": "Payday 3 is free to claim on Epic until January 7",
        "body": [
          "Epic is offering Starbreeze’s base game on PC until January 7 at 16:00 UTC. Its co-op mode lets up to four players plan and carry out heists."
        ]
      }
    }
  },
  {
    "id": "fortnite-horas-infinitas-2-enero-2027",
    "date": "2027-01-02",
    "image": "https://thespike-strapi-cms.s3.us-east-1.amazonaws.com/How_to_get_every_Sprite_in_Fortnite_Chapter_7_Season_3_1_a62c06ed34.jpg",
    "source": {
      "name": "Epic Games",
      "url": "https://www.fortnite.com/@epic"
    },
    "text": {
      "es": {
        "title": "Fortnite celebra hoy la primera sesión de Horas Infinitas del año",
        "body": [
          "La primera sesión comienza a las 20:00 del sábado en la España peninsular y la segunda a las 03:00 del domingo. Durante las sesiones, los jugadores empiezan con tres granadas de choque y los sprites congelados aparecen con mayor frecuencia en los cofres."
        ]
      },
      "en": {
        "title": "Fortnite holds its first Infinite Hours session of the year today",
        "body": [
          "The first session starts Saturday at 19:00 UTC and the second on Sunday at 02:00 UTC. Players start with three Shockwave Grenades, and Frozen Sprites appear more often in chests."
        ]
      }
    }
  },
  {
    "id": "ea-sports-fc-27-running-riot",
    "date": "2027-01-02",
    "image": "https://drop-assets.ea.com/images/34dbI3weCYexVr3WNAxU08/fd2123ae20d3937fa85efce4d8189f9b/FC27_RUNNING_RIOT_SR_16x9.jpg",
    "source": {
      "name": "EA",
      "url": "https://www.ea.com/es/games/ea-sports-fc/fc-27/news/fc-27-running-riot"
    },
    "text": {
      "es": {
        "title": "EA Sports FC 27 estrena Running Riot en Ultimate Team",
        "body": [
          "EA ha añadido a los sobres 30 cartas de futbolistas en buena racha. Otras 11 se pueden conseguir por vías como los desafíos de creación de plantillas y los objetivos de Ultimate Team."
        ]
      },
      "en": {
        "title": "EA Sports FC 27 launches Running Riot in Ultimate Team",
        "body": [
          "EA has added 30 in-form player items to packs. Another 11 can be earned through routes including Squad Building Challenges and Ultimate Team Objectives."
        ]
      }
    }
  },
  {
    "id": "popaholic-demo-steam",
    "date": "2027-01-02",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5617740/b7974ef9be4f63d087cf8d3814c0b64b576ded84/capsule_616x353.jpg?t=1797074533",
    "source": {
      "name": "SteamDB",
      "url": "https://steamdb.info/app/5820320/info/"
    },
    "text": {
      "es": {
        "title": "Popaholic prepara su demo gratuita para esta tarde en Steam",
        "body": [
          "SteamDB sitúa el lanzamiento de la demo el 2 de enero a las 20:00, hora peninsular española. En este juego en primera persona, los globos elevan cargas y hay que aprovechar el aire disponible para soltarlas."
        ]
      },
      "en": {
        "title": "Popaholic schedules its free Steam demo for this evening",
        "body": [
          "SteamDB lists the demo for January 2 at 19:00 UTC. In this first-person game, balloons lift cargo, and players must make the most of their air supply to drop it."
        ]
      }
    }
  },
  {
    "id": "fourafts-xbox-estreno",
    "date": "2027-01-02",
    "image": "https://store-images.s-microsoft.com/image/apps.42634.14279331131680113.85a773cd-0ffb-4c1a-8671-9fb1d5cc746c.fa3c4a35-ce73-43b5-8003-35f83c2ad918?q=90&w=960&h=540",
    "source": {
      "name": "Xbox",
      "url": "https://www.xbox.com/es-ES/games/store/fourafts/9pjvms02lx50"
    },
    "text": {
      "es": {
        "title": "FouRafts llega a Xbox por 4,99 €",
        "body": [
          "La tienda española de Xbox ya ofrece FouRafts, de Phoenix Reborn Games. La ficha lo clasifica como una mezcla de aventura y simulación y confirma una versión optimizada para Xbox Series X|S."
        ]
      },
      "en": {
        "title": "FouRafts arrives on Xbox for €4.99",
        "body": [
          "The Spanish Xbox store is now selling Phoenix Reborn Games’ FouRafts. The listing describes it as a mix of adventure and simulation and confirms Xbox Series X|S optimization."
        ]
      }
    }
  },
  {
    "id": "ps-plus-enero-2027-juegos-mensuales",
    "date": "2027-01-01",
    "editionSize": 10,
    "image": "https://blog.playstation.com/tachyon/2026/12/28dedf9cdd3d160debca86f37d18345284a5d4c8.jpg",
    "source": {
      "name": "PlayStation Blog",
      "url": "https://blog.playstation.com/2026/12/30/playstation-plus-monthly-games-for-january-ghost-of-yotei-legends-kena-bridge-of-spirits-party-animals-tails-of-iron-2-whiskers-of-winter/"
    },
    "text": {
      "es": {
        "title": "Ghost of Yōtei Legends y Kena encabezan los juegos de enero de PlayStation Plus",
        "body": [
          "Sony anunció cuatro juegos mensuales que se podrán reclamar del 5 de enero al 1 de febrero. Ghost of Yōtei Legends y Kena: Bridge of Spirits van acompañados de Party Animals y Tails of Iron 2: Whiskers of Winter."
        ]
      },
      "en": {
        "title": "Ghost of Yōtei Legends and Kena lead January’s PlayStation Plus lineup",
        "body": [
          "Sony announced four monthly games that subscribers can claim from January 5 through February 1. Ghost of Yōtei Legends and Kena: Bridge of Spirits join Party Animals and Tails of Iron 2: Whiskers of Winter."
        ]
      }
    }
  },
  {
    "id": "99-nights-apocalypse-steam",
    "date": "2027-01-01",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4362490/dde3b0f4a740de9e6ba56bf5c48f702f79e10fd9/capsule_616x353.jpg?t=1798723607",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4362490/"
    },
    "text": {
      "es": {
        "title": "99 Nights in the Apocalypse inicia su acceso anticipado en Steam",
        "body": [
          "El juego de supervivencia tiene previsto abrir su acceso anticipado el 1 de enero a las 09:00 en la España peninsular. Hasta cinco jugadores pueden preparar un campamento y defenderlo de las oleadas nocturnas."
        ]
      },
      "en": {
        "title": "99 Nights in the Apocalypse enters Steam Early Access",
        "body": [
          "The survival game is scheduled to enter Early Access on January 1 at 08:00 UTC. Up to five players can build a camp and defend it from waves of enemies at night."
        ]
      }
    }
  },
  {
    "id": "sunwash-steam",
    "date": "2027-01-01",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5877630/43de7c4aeeb2605d3b6308f9a6ff68d951ec6448/capsule_616x353.jpg?t=1798782486",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5877630/"
    },
    "text": {
      "es": {
        "title": "Sunwash convierte la limpieza de una biblioteca en una aventura de PC",
        "body": [
          "Steam fecha para hoy este juego en primera persona. Además de restaurar una biblioteca, podrás entrar en los jardines de un libro ilustrado y limpiarlos."
        ]
      },
      "en": {
        "title": "Sunwash turns cleaning a library into a PC adventure",
        "body": [
          "Steam lists the first-person game for today. Along with restoring a library, players can step inside a picture book to clean the gardens within."
        ]
      }
    }
  },
  {
    "id": "nostalgiallo-steam",
    "date": "2027-01-01",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5127630/c2868fc90ed68c0ba988a50f24ad199232b359ba/capsule_616x353.jpg?t=1798146852",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5127630/"
    },
    "text": {
      "es": {
        "title": "Nostalgiallo lleva el terror inspirado en los tebeos españoles a Steam",
        "body": [
          "La aventura gráfica figura en Steam con fecha del 1 de enero. Su mundo deformado toma como referencia el humor físico de los tebeos españoles e incorpora combates que se resuelven por votación."
        ]
      },
      "en": {
        "title": "Nostalgiallo brings Spanish comic-inspired horror to Steam",
        "body": [
          "Steam lists the point-and-click adventure for January 1. Its distorted world draws on Spanish slapstick comics and includes vote-based combat."
        ]
      }
    }
  },
  {
    "id": "rifted-universe-new-beginnings-steam",
    "date": "2027-01-01",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5626250/f23055609aae52250b83e75fdae7f1b9fa9a042d/capsule_616x353.jpg?t=1798472777",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5626250/"
    },
    "text": {
      "es": {
        "title": "Rifted Universe: New Beginnings propone explorar una galaxia generada por el juego",
        "body": [
          "Steam fecha hoy el estreno. La exploración combina combates por botín con la instalación de estaciones para obtener recursos y mejorar la nave."
        ]
      },
      "en": {
        "title": "Rifted Universe: New Beginnings offers a procedurally generated galaxy",
        "body": [
          "Steam lists the release for today. Exploration combines battles for loot with deploying stations to gather resources and upgrade your ship."
        ]
      }
    }
  },
  {
    "id": "forge-and-empire-steam",
    "date": "2027-01-01",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5717460/0d01870509e00d4857e0ad2a87f3e445c2d67da7/capsule_616x353.jpg?t=1798697783",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5717460/"
    },
    "text": {
      "es": {
        "title": "Forge and Empire propone abastecer a un gremio desde una herrería",
        "body": [
          "Steam fecha hoy el estreno de este simulador de gestión. El jugador fabrica equipo, negocia con sus clientes y envía a los héroes a buscar materiales para nuevos encargos."
        ]
      },
      "en": {
        "title": "Forge and Empire puts players in charge of a guild’s blacksmith shop",
        "body": [
          "Steam lists the management sim for today. Players craft equipment, haggle with customers and send heroes out to gather materials for new commissions."
        ]
      }
    }
  },
  {
    "id": "fleeting-escape-steam",
    "date": "2027-01-01",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4440440/99825b3cb85b704560140e8a479e108268359a05/capsule_616x353.jpg?t=1797330279",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4440440/"
    },
    "text": {
      "es": {
        "title": "Fleeting Escape mezcla terror, oleadas y huida entre islas",
        "body": [
          "El título de PC figura entre los estrenos de hoy. Al final de cada oleada hay que abandonar la isla y buscar recursos en la siguiente para seguir con vida."
        ]
      },
      "en": {
        "title": "Fleeting Escape mixes survival horror with island escapes",
        "body": [
          "The PC title is listed for today. At the end of each wave, players must leave the island and look for resources on the next one to stay alive."
        ]
      }
    }
  },
  {
    "id": "kana-space-assault-steam",
    "date": "2027-01-01",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5817550/db1caa94fbcf00a08bb54556f30a1d523c1bd2c7/capsule_616x353.jpg?t=1797431862",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5817550/"
    },
    "text": {
      "es": {
        "title": "Kana Space Assault convierte la práctica del japonés en un arcade espacial",
        "body": [
          "Steam fecha hoy el estreno. Para derribar las naves, el jugador escribe en alfabeto latino las sílabas que aparecen en hiragana o katakana."
        ]
      },
      "en": {
        "title": "Kana Space Assault turns Japanese practice into a space arcade game",
        "body": [
          "Steam lists the release for today. Players shoot down ships by typing the romanized syllables shown in hiragana or katakana."
        ]
      }
    }
  },
  {
    "id": "fizbits-kingdom-steam",
    "date": "2027-01-01",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3893490/9208ecbd871ec4ebade54c6815418ff0764699ce/capsule_616x353.jpg?t=1797889253",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/3893490/"
    },
    "text": {
      "es": {
        "title": "Fizbits Kingdom reúne misiones cooperativas y duelos en PC",
        "body": [
          "Steam sitúa hoy el estreno de este multijugador. El equipo conseguido se puede llevar entre sus modos, que incluyen misiones con amigos y una arena de uno contra uno."
        ]
      },
      "en": {
        "title": "Fizbits Kingdom brings co-op quests and duels to PC",
        "body": [
          "Steam lists the multiplayer game for today. Gear carries across modes, including quests with friends and a one-on-one arena."
        ]
      }
    }
  },
  {
    "id": "idle-fighter-steam",
    "date": "2027-01-01",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5830050/20a75b740b5b1a3b24cf8fc618c67ae82f00c5ce/capsule_616x353.jpg?t=1797843389",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5830050/"
    },
    "text": {
      "es": {
        "title": "Idle Fighter lleva a Steam un RPG incremental gratuito de artes marciales",
        "body": [
          "El juego figura en Steam con fecha del 1 de enero. Ofrece tres disciplinas, karate, boxeo y taekwondo, y permite progresar también mientras estás desconectado."
        ]
      },
      "en": {
        "title": "Idle Fighter brings a free-to-play martial arts idle RPG to Steam",
        "body": [
          "Steam lists the game for January 1. It offers karate, boxing and taekwondo and lets players continue progressing while offline."
        ]
      }
    }
  },
  {
    "id": "game-pass-ocho-salidas-fin-2026",
    "date": "2026-12-31",
    "editionSize": 10,
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1173770/capsule_616x353.jpg?t=1796383648",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/01/xbox-game-pass-december-2026-wave-1/"
    },
    "text": {
      "es": {
        "title": "Ocho juegos salen hoy de Game Pass, entre ellos Final Fantasy y tres Mana",
        "body": [
          "Xbox Wire fecha para el 31 de diciembre las salidas de Final Fantasy, Legend of Mana, Trials of Mana, Visions of Mana, House Flipper, Nickelodeon All-Star Brawl 2, Brews & Bastards y Arkheron (Game Preview). La retirada afecta a nube, consola y PC."
        ]
      },
      "en": {
        "title": "Eight games leave Game Pass today, including Final Fantasy and three Mana titles",
        "body": [
          "Xbox Wire lists Final Fantasy, Legend of Mana, Trials of Mana, Visions of Mana, House Flipper, Nickelodeon All-Star Brawl 2, Brews & Bastards and Arkheron (Game Preview) as leaving December 31 across cloud, console and PC."
        ]
      }
    }
  },
  {
    "id": "power-rangers-battle-grid-cierre-online",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1110100/capsule_616x353.jpg?t=1621987614",
    "source": {
      "name": "Comunicado oficial en Steam",
      "url": "https://store.steampowered.com/news/app/1110100/view/698783137904201025?l=english"
    },
    "text": {
      "es": {
        "title": "Power Rangers: Battle for the Grid cierra sus servicios en línea",
        "body": [
          "La editora fijó el 31 de diciembre para el cierre del juego en línea. Quienes ya compraron el título o sus DLC podrán seguir descargándolos y jugando a los modos sin conexión."
        ]
      },
      "en": {
        "title": "Power Rangers: Battle for the Grid ends its online services",
        "body": [
          "The publisher scheduled the online shutdown for December 31. Owners can still download the game and purchased DLC and play offline modes."
        ]
      }
    }
  },
  {
    "id": "another-crabs-treasure-gratis-epic",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1887840/capsule_616x353.jpg?t=1785949147",
    "source": {
      "name": "Epic Games Store",
      "url": "https://store.epicgames.com/p/another-crabs-treasure-643c46"
    },
    "text": {
      "es": {
        "title": "Another Crab’s Treasure se puede reclamar gratis en Epic hasta las 17:00",
        "body": [
          "La tienda de Epic ofrece el juego de Aggro Crab para PC hasta las 17:00, hora peninsular española. La aventura sigue a un cangrejo ermitaño que busca un tesoro para recuperar su caparazón."
        ]
      },
      "en": {
        "title": "Another Crab’s Treasure is free to claim on Epic until 16:00 UTC",
        "body": [
          "Epic is giving away Aggro Crab’s PC game until 16:00 UTC. The adventure follows a hermit crab searching for treasure to buy back his shell."
        ]
      }
    }
  },
  {
    "id": "arkheron-cierre-servidores-bonfire",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3333850/3a1778ed0be11ffd6dc03d100107ea45e4e7d5a7/capsule_616x353.jpg?t=1796697311",
    "source": {
      "name": "Bonfire Studios",
      "url": "https://arkheron.com/en_US/news/a-farewell-to-the-arkheron-community/"
    },
    "text": {
      "es": {
        "title": "Bonfire Studios apaga hoy los servidores de Arkheron",
        "body": [
          "Bonfire fijó el 31 de diciembre para el cierre de los servidores de su juego multijugador. El estudio anunció también su cierre y explicó que el estreno en acceso anticipado quedó por debajo de los ingresos y del número de jugadores que necesitaba."
        ]
      },
      "en": {
        "title": "Bonfire Studios shuts down Arkheron’s servers today",
        "body": [
          "Bonfire scheduled its multiplayer game’s server shutdown for December 31. The studio also announced it was closing, saying the early-access launch fell short of the player numbers and revenue it needed."
        ]
      }
    }
  },
  {
    "id": "steam-demos-mas-jugadas-2026",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2638890/d1dbd37ec8ae2471bfd07f4235ea57dfc1f2a767/capsule_616x353.jpg?t=1797296491",
    "source": {
      "name": "Vandal",
      "url": "https://vandal.elespanol.com/noticia/2026364009/estas-son-las-demos-mas-jugadas-de-steam-en-2026-solo-una-pertenece-a-un-juego-triple-a/"
    },
    "text": {
      "es": {
        "title": "Onimusha: Way of the Sword figura entre las demos más jugadas de Steam en 2026",
        "body": [
          "La demo de Capcom aparece en la selección anual de Valve dedicada a las pruebas más jugadas. El listado agrupa las demos destacadas sin asignarles un puesto individual."
        ]
      },
      "en": {
        "title": "Onimusha: Way of the Sword ranks among Steam’s most-played demos of 2026",
        "body": [
          "Capcom’s demo features in Valve’s annual roundup of the most-played demos. The list groups the highlighted demos without assigning individual ranks."
        ]
      }
    }
  },
  {
    "id": "unfit-steam-estreno",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5402540/869baace98fc24318401b45f4aa49d846b02ab3d/capsule_616x353.jpg?t=1798675892",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5402540/"
    },
    "text": {
      "es": {
        "title": "UNFIT lleva sus pruebas multijugador a Steam",
        "body": [
          "Steam fecha para hoy este juego para entre dos y ocho personas. Propone más de 40 pruebas cortas de supervivencia en las que los participantes pueden estorbarse entre sí."
        ]
      },
      "en": {
        "title": "UNFIT brings its multiplayer trials to Steam",
        "body": [
          "Steam lists the two-to-eight-player game for today. It offers more than 40 short survival trials where players can get in each other’s way."
        ]
      }
    }
  },
  {
    "id": "lone-city-steam-acceso-anticipado",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3764180/ed8aaf50d018a031bec7e5fbf153d4a56167271e/capsule_616x353.jpg?t=1798574564",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/3764180/"
    },
    "text": {
      "es": {
        "title": "Lone City fecha su acceso anticipado para hoy en PC",
        "body": [
          "Steam sitúa el estreno el 31 de diciembre. El juego combina exploración de una ciudad posapocalíptica, búsqueda de suministros y combates contra zombis y mutantes."
        ]
      },
      "en": {
        "title": "Lone City schedules its PC early-access launch for today",
        "body": [
          "Steam lists December 31 as the release date. The game combines exploration of a post-apocalyptic city, scavenging and fights against zombies and mutants."
        ]
      }
    }
  },
  {
    "id": "daisy-la-fleur-steam",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3959230/3d1693e57a88b08489e4f062b19f395fedd6bbaa/capsule_616x353.jpg?t=1798513237",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/3959230/"
    },
    "text": {
      "es": {
        "title": "Daisy la Fleur lleva a Steam una aventura inspirada en la primera PlayStation",
        "body": [
          "La aventura de Hyacinth figura para el 31 de diciembre en acceso anticipado. Ambientada en la Francia de principios del siglo XX, mezcla estética art nouveau con gráficos de inspiración noventera y requiere mando en PC."
        ]
      },
      "en": {
        "title": "Daisy la Fleur brings a PlayStation-inspired adventure to Steam",
        "body": [
          "Hyacinth’s adventure is listed for early access on December 31. Set in early twentieth-century France, it combines art nouveau with nineties-inspired graphics and requires a controller on PC."
        ]
      }
    }
  },
  {
    "id": "epic-car-factory-2-steam",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4503200/e116a25b55073937b08ec5884d660a6715af1c5b/capsule_616x353.jpg?t=1798689050",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4503200/"
    },
    "text": {
      "es": {
        "title": "Epic Car Factory 2 propone dirigir una marca de coches desde 1900",
        "body": [
          "Steam fecha para hoy el simulador de gestión de Zwetan Letschew. Los jugadores diseñan vehículos, organizan su fabricación y expanden la empresa por Europa."
        ]
      },
      "en": {
        "title": "Epic Car Factory 2 lets players run a car company from 1900",
        "body": [
          "Steam lists Zwetan Letschew’s management sim for today. Players design cars, organize manufacturing and expand the company across Europe."
        ]
      }
    }
  },
  {
    "id": "tile-error-steam",
    "date": "2026-12-31",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5041210/7939d6b1d55f956b4cafb864e4dc97c4df303470/capsule_616x353.jpg?t=1787209253",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5041210/"
    },
    "text": {
      "es": {
        "title": "Tile & Error mezcla puzles de palabras y progresión roguelite",
        "body": [
          "El juego de Mangodachs está previsto para hoy en Steam. Cada partida exige formar palabras para alcanzar objetivos de puntuación y permite modificar las fichas para cambiar sus efectos."
        ]
      },
      "en": {
        "title": "Tile & Error mixes word puzzles with roguelite progression",
        "body": [
          "Mangodachs’ game is scheduled for Steam today. Each run involves building words to reach score targets and modifying tiles to change their effects."
        ]
      }
    }
  },
  {
    "id": "monster-hunter-wilds-poogie-diciembre",
    "date": "2026-12-30",
    "editionSize": 10,
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3697060/c1fe91337b2037e126fa1d372dfe8df39350df65/capsule_616x353.jpg?t=1785801689",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/3697060/"
    },
    "text": {
      "es": {
        "title": "Monster Hunter Wilds recibe dos colgantes gratuitos de Poogie en PC",
        "body": [
          "Capcom fecha para el 30 de diciembre dos cosméticos gratuitos en Steam. Ambos muestran a Poogie haciendo equilibrio sobre una pelota, con un diseño floral de temporada y otro de estilo sakura."
        ]
      },
      "en": {
        "title": "Monster Hunter Wilds gets two free Poogie pendants on PC",
        "body": [
          "Capcom lists two free Steam cosmetics for December 30. Both feature Poogie balancing on a ball, with seasonal floral and sakura designs."
        ]
      }
    }
  },
  {
    "id": "the-survivalists-gratis-epic",
    "date": "2026-12-30",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/897450/capsule_616x353.jpg?t=1784119159",
    "source": {
      "name": "Epic Games",
      "url": "https://www.youtube.com/watch?v=0DT7zYIZhf4"
    },
    "text": {
      "es": {
        "title": "The Survivalists se puede reclamar gratis en Epic hasta esta tarde",
        "body": [
          "Epic ofrece el juego de supervivencia de Team17 hasta las 17:00, hora peninsular española. Se puede explorar el archipiélago en cooperativo con hasta tres amigos."
        ]
      },
      "en": {
        "title": "The Survivalists is free to claim on Epic until this afternoon",
        "body": [
          "Epic is giving away Team17’s survival game until 16:00 UTC. Players can explore its islands in co-op with up to three friends."
        ]
      }
    }
  },
  {
    "id": "meka-gakuen-steam",
    "date": "2026-12-30",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5495910/821ef5e88461f2b748b93dff7422ca2e48cbb543/capsule_616x353.jpg?t=1798556828",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5495910/"
    },
    "text": {
      "es": {
        "title": "Meka Gakuen lleva a Steam su academia de pilotos y los combates por turnos",
        "body": [
          "Steam fecha para hoy este juego táctico. Además de gestionar la academia, diriges a sus cadetes en combate, donde cada baja es permanente."
        ]
      },
      "en": {
        "title": "Meka Gakuen brings its pilot academy and turn-based battles to Steam",
        "body": [
          "Steam lists the tactical game for today. Alongside managing the academy, you lead its cadets into battle, where casualties are permanent."
        ]
      }
    }
  },
  {
    "id": "while-the-fallen-sleep-steam",
    "date": "2026-12-30",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5822630/d0debba7e32b71358f12fc8e2ac288ee6c0a1907/capsule_616x353.jpg?t=1797439682",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5822630/"
    },
    "text": {
      "es": {
        "title": "While The Fallen Sleep combina construcción y asedios nocturnos",
        "body": [
          "El juego de estrategia está previsto hoy en PC. De día construyes el asentamiento y de noche defiendes la fortaleza de un enemigo al que se suman tus soldados caídos."
        ]
      },
      "en": {
        "title": "While The Fallen Sleep combines settlement building and night sieges",
        "body": [
          "The strategy game is scheduled for PC today. Build your settlement by day and defend the fortress by night as fallen soldiers return on the enemy side."
        ]
      }
    }
  },
  {
    "id": "chess-of-the-hidden-gates-steam",
    "date": "2026-12-30",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4981020/a351a1d03ba6a2a2d8503f686a6f44d781645993/capsule_616x353.jpg?t=1797509682",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4981020/"
    },
    "text": {
      "es": {
        "title": "Chess of the Hidden Gates convierte el ajedrez chino en un roguelike de cartas",
        "body": [
          "Steam lista para hoy este juego de estrategia. Las cartas reproducen movimientos del ajedrez chino y los enemigos marcan de antemano la casilla que van a atacar."
        ]
      },
      "en": {
        "title": "Chess of the Hidden Gates turns Chinese chess into a deckbuilding roguelike",
        "body": [
          "Steam lists the strategy game for today. Cards represent Chinese chess moves, and enemies telegraph the squares they are about to attack."
        ]
      }
    }
  },
  {
    "id": "northlight-steam",
    "date": "2026-12-30",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5833580/765feaa203f8e09ef60353712b180ae5e0c9b0e1/capsule_616x353.jpg?t=1797722088",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5833580/"
    },
    "text": {
      "es": {
        "title": "Northlight lleva a Steam un simulador de navegación costera",
        "body": [
          "El estreno está previsto hoy. Además de pilotar y atracar cada barco, el juego te permite reinvertir los ingresos en ampliar la flota y contratar patrones."
        ]
      },
      "en": {
        "title": "Northlight brings a coastal shipping simulator to Steam",
        "body": [
          "The game is scheduled for today. Players steer and dock each ship themselves, then reinvest their fares to expand the fleet and hire skippers."
        ]
      }
    }
  },
  {
    "id": "long-march-25000-li-steam",
    "date": "2026-12-30",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5467170/307e447bfc184bae3814b2e85b8e495d150013fd/capsule_616x353.jpg?t=1797756940",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5467170/"
    },
    "text": {
      "es": {
        "title": "Long March: 25000 Li recrea la Larga Marcha con táctica por turnos",
        "body": [
          "La ficha de Steam fecha para hoy el juego para PC. Su campaña parte de 1934 y recorre episodios históricos como el cruce del río Chishui y el puente de Luding."
        ]
      },
      "en": {
        "title": "Long March: 25000 Li revisits the Long March through turn-based tactics",
        "body": [
          "Steam lists the PC game for today. Its campaign begins in 1934 and follows historical episodes including the Chishui River crossings and Luding Bridge."
        ]
      }
    }
  },
  {
    "id": "pengulp-steam",
    "date": "2026-12-30",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5496430/ef6699fa465f2a943df2689e7f60558241d99fd7/capsule_616x353.jpg?t=1797918370",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5496430/"
    },
    "text": {
      "es": {
        "title": "PENGULP enfrenta a pingüinos y focas en partidas de hasta 20 jugadores",
        "body": [
          "Steam prevé hoy el estreno de este juego multijugador. Los dos equipos compiten en una variante del pilla-pilla en la que incluso puedes seguir hablando después de que te trague una foca."
        ]
      },
      "en": {
        "title": "PENGULP pits penguins against seals in matches for up to 20 players",
        "body": [
          "Steam lists the multiplayer game for today. Two teams play a variation on freeze tag in which you can keep talking even after a seal swallows you."
        ]
      }
    }
  },
  {
    "id": "the-waters-edge-steam",
    "date": "2026-12-30",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5818960/0d23671ea9c471a1cb55d0895414a33579227efc/capsule_616x353.jpg?t=1797412273",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5818960/"
    },
    "text": {
      "es": {
        "title": "The Waters Edge propone investigar una desaparición en PC",
        "body": [
          "Steam fecha para hoy esta aventura detectivesca. La desaparición en un campamento junto al río se investiga a partir de entrevistas, informes y grabaciones de cámaras."
        ]
      },
      "en": {
        "title": "The Waters Edge brings a missing-person investigation to PC",
        "body": [
          "Steam lists the detective adventure for today. A disappearance at a riverside campsite is investigated through interviews, reports and camera footage."
        ]
      }
    }
  },
  {
    "id": "where-is-mabel-steam",
    "date": "2026-12-30",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4228330/5a0e46b5f0357cb83bb00a9406491ef97879f464/capsule_616x353.jpg?t=1797310383",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4228330/"
    },
    "text": {
      "es": {
        "title": "Where Is Mabel? convierte una biblioteca en un misterio de puzles",
        "body": [
          "El lanzamiento para PC está previsto hoy en Steam. Emily recorre una biblioteca, resuelve puzles y reúne pistas en busca de su hermana."
        ]
      },
      "en": {
        "title": "Where Is Mabel? turns a library into a puzzle mystery",
        "body": [
          "The PC release is scheduled for today on Steam. Emily explores a library, solves puzzles and gathers clues as she searches for her sister."
        ]
      }
    }
  },
  {
    "id": "discopup-switch",
    "date": "2026-12-29",
    "editionSize": 10,
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3380950/383169439960d1578368e08ccd20273327d22b93/ss_383169439960d1578368e08ccd20273327d22b93.1920x1080.jpg?t=1768581881",
    "source": {
      "name": "Nintendo",
      "url": "https://www.nintendo.com/es-es/Juegos/Programas-descargables-Nintendo-Switch/DISCOPUP-3273214.html"
    },
    "text": {
      "es": {
        "title": "DISCOPUP lleva su búsqueda del disfraz perfecto a Switch",
        "body": [
          "La eShop europea fecha para hoy la aventura de Parry Mechanics, en la que exploras una ciudad en busca de un disfraz de perro."
        ]
      },
      "en": {
        "title": "DISCOPUP brings its search for the perfect costume to Switch",
        "body": [
          "The European eShop lists Parry Mechanics’ adventure for today. It sends players around a city in search of a dog costume."
        ]
      }
    }
  },
  {
    "id": "overhours-xbox",
    "date": "2026-12-29",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2439500/header.jpg",
    "source": {
      "name": "SomosXbox",
      "url": "https://www.somosxbox.com/lanzamientos-xbox-del-28-al-31-de-diciembre-6-juegos-precios-en-espana-y-ninguno-con-game-pass/"
    },
    "text": {
      "es": {
        "title": "Overhours lleva su defensa de torres a Xbox Series",
        "body": [
          "La edición para Xbox Series X|S figura para hoy. El juego de CtrlD Studio combina defensas que se colocan antes de cada oleada con combate isométrico directo."
        ]
      },
      "en": {
        "title": "Overhours brings tower defense to Xbox Series",
        "body": [
          "The Xbox Series X|S edition is listed for today. CtrlD Studio’s game combines defenses set up before each wave with direct isometric combat."
        ]
      }
    }
  },
  {
    "id": "big-brawl-pc",
    "date": "2026-12-29",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5630750/201d299d56a26fdb7ffeb112bba82e4741c62638/capsule_616x353.jpg?t=1798065604",
    "source": {
      "name": "IndieGaming.News",
      "url": "https://indiegaming.news/upcoming-indie-games/big-brawl/"
    },
    "text": {
      "es": {
        "title": "Big Brawl prepara combates para hasta 20 jugadores en Steam",
        "body": [
          "El juego de Red Key Games figura para hoy en PC. Sus enfrentamientos ofrecen partidas por equipos o todos contra todos en más de 40 mapas."
        ]
      },
      "en": {
        "title": "Big Brawl lines up 20-player battles on Steam",
        "body": [
          "Red Key Games’ title is listed for PC today, with team and free-for-all battles across more than 40 maps."
        ]
      }
    }
  },
  {
    "id": "delivery-survivors-pc",
    "date": "2026-12-29",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4033640/9a624da42fd3ef3aa8298ae00a92d8ed823260a6/capsule_616x353.jpg?t=1798471767",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4033640/"
    },
    "text": {
      "es": {
        "title": "Delivery Survivors apuesta por la acción roguelite en PC",
        "body": [
          "Steam sitúa hoy el lanzamiento del juego de Barbarian Studios, un roguelite de acción con vista cenital y combates contra oleadas."
        ]
      },
      "en": {
        "title": "Delivery Survivors brings roguelite action to PC",
        "body": [
          "Steam lists Barbarian Studios’ top-down action roguelite for today, with wave-based combat."
        ]
      }
    }
  },
  {
    "id": "no-more-bzzz-pc",
    "date": "2026-12-29",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5695060/2b7f15204518e2fde30a4c1cbbeb79444488822c/capsule_616x353.jpg?t=1798437336",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5695060/"
    },
    "text": {
      "es": {
        "title": "No More BzZz convierte una plaga de mosquitos en un juego de PC",
        "body": [
          "El juego figura en el calendario de Steam para hoy. Empieza con herramientas como sartenes y permite avanzar hacia trampas automatizadas."
        ]
      },
      "en": {
        "title": "No More BzZz turns a mosquito infestation into a PC game",
        "body": [
          "The game is listed for today on Steam. It starts with tools such as frying pans and lets players work up to automated traps."
        ]
      }
    }
  },
  {
    "id": "overbooked-pc",
    "date": "2026-12-29",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4482970/1151889e1e374cc399517172d5dd63c167f4993a/capsule_616x353.jpg?t=1798023329",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4482970/"
    },
    "text": {
      "es": {
        "title": "Overbooked tiene marcado hoy su estreno en Steam",
        "body": [
          "La ficha de Steam fecha para hoy este juego independiente de estrategia para un jugador, con logros y estadísticas."
        ]
      },
      "en": {
        "title": "Overbooked is scheduled to launch on Steam today",
        "body": [
          "Steam lists this single-player indie strategy game for today, with achievements and stats."
        ]
      }
    }
  },
  {
    "id": "recycle-shop-eco-pc",
    "date": "2026-12-29",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5110300/f981cf14cde6beafc22639172638e44f5133246e/capsule_616x353.jpg?t=1797382907",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5110300/"
    },
    "text": {
      "es": {
        "title": "RecycleShopECO mezcla puzles de tres en raya y terror",
        "body": [
          "La aventura de PC figura entre los estrenos de hoy. Combina puzles de emparejar tres piezas con una historia de terror en formato de novela visual."
        ]
      },
      "en": {
        "title": "RecycleShopECO mixes match-three puzzles with horror",
        "body": [
          "The PC adventure is listed among today’s releases. It combines match-three puzzles with a horror story told in visual novel form."
        ]
      }
    }
  },
  {
    "id": "dustbloom-pc",
    "date": "2026-12-29",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5157580/0277f7fa00a50871a06cacdf92f8c248543a7aa0/capsule_616x353.jpg?t=1798145695",
    "source": {
      "name": "GAMES.GG",
      "url": "https://games.gg/lists/releases/2026/december/"
    },
    "text": {
      "es": {
        "title": "Dustbloom figura entre los estrenos de PC del 29",
        "body": [
          "El calendario de GAMES.GG sitúa hoy el estreno del juego independiente. Su ficha de Steam lo presenta como una mezcla de acción, aventura y simulación en acceso anticipado."
        ]
      },
      "en": {
        "title": "Dustbloom is listed among December 29 PC releases",
        "body": [
          "GAMES.GG lists the indie release for today. Its Steam page describes it as an early-access mix of action, adventure, and simulation."
        ]
      }
    }
  },
  {
    "id": "i-grew-a-planet-pc",
    "date": "2026-12-29",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5450050/84d63bc280d53d1b0b6c77c74ced09d8831598d7/capsule_616x353.jpg?t=1798442322",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5450050/"
    },
    "text": {
      "es": {
        "title": "I Grew a Planet propone cultivar un planeta en PC",
        "body": [
          "El calendario de Steam lo sitúa hoy. Durante la aventura reúnes palabras para modificar el funcionamiento de tus armas y cultivas un planeta que después puedes visitar."
        ]
      },
      "en": {
        "title": "I Grew a Planet lets players grow a planet on PC",
        "body": [
          "Steam lists it for today. The adventure lets players collect words to change how their weapons work and grow a planet they can later visit."
        ]
      }
    }
  },
  {
    "id": "moonflock-pc",
    "date": "2026-12-29",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5822370/212d89067db6587d5fd7a865ad95d0ef0a722485/capsule_616x353.jpg?t=1797512825",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5822370/"
    },
    "text": {
      "es": {
        "title": "Moonflock fecha su estreno en Steam para hoy",
        "body": [
          "La ficha de Steam marca el 29 de diciembre. La progresión permite pasar de atacar manualmente a desbloquear ataques automáticos y mejorar los poderes del grupo."
        ]
      },
      "en": {
        "title": "Moonflock is scheduled to debut on Steam today",
        "body": [
          "Steam lists December 29 as the release date. Progression moves from manual attacks to unlocking automated attacks and upgrading the flock’s powers."
        ]
      }
    }
  },
  {
    "id": "vivid-world-switch-europa",
    "date": "2026-12-28",
    "editionSize": 10,
    "image": "https://nfapi.noobfeed.com/storage/media/43602/Vivid-World-1.jpg",
    "source": {
      "name": "MeriStation",
      "url": "https://as.com/meristation/noticias/los-lanzamientos-de-videojuegos-mas-destacados-de-la-semana-desde-el-28-de-diciembre-al-3-de-enero-de-2027-f202612-n/"
    },
    "text": {
      "es": {
        "title": "Vivid World llega a Switch y Switch 2 en Europa",
        "body": [
          "El roguelike de Asobism desembarca hoy en la eShop europea. Combina la creación de equipos con combates automáticos e incluye cooperativo en la versión para consolas Nintendo."
        ]
      },
      "en": {
        "title": "Vivid World arrives on Switch and Switch 2 in Europe",
        "body": [
          "Asobism’s roguelike arrives on the European eShop today. It combines party building with auto-battles and includes co-op on Nintendo consoles."
        ]
      }
    }
  },
  {
    "id": "mourning-tide-xbox",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2799050/header.jpg",
    "source": {
      "name": "MeriStation",
      "url": "https://as.com/meristation/noticias/los-lanzamientos-de-videojuegos-mas-destacados-de-la-semana-desde-el-28-de-diciembre-al-3-de-enero-de-2027-f202612-n/"
    },
    "text": {
      "es": {
        "title": "Mourning Tide lleva su terror de pesca a Xbox Series",
        "body": [
          "La edición para Xbox Series X|S está prevista para el 28 de diciembre. Liquid Squid convierte la pesca en una aventura de terror psicológico en la que las capturas se vuelven cada vez más inquietantes."
        ]
      },
      "en": {
        "title": "Mourning Tide brings fishing horror to Xbox Series",
        "body": [
          "The Xbox Series X|S edition is scheduled for December 28. Liquid Squid turns fishing into a psychological horror adventure in which the catch grows increasingly unsettling."
        ]
      }
    }
  },
  {
    "id": "steam-awards-2026-votacion",
    "date": "2026-12-28",
    "image": "https://static.tweaktown.com/news/1/0/103629_10_steam-sets-new-40-million-concurrent-users-record-but-only-31-of-users-were-playing-games_full.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/news/app/593110/view/678517573151623428?l=english"
    },
    "text": {
      "es": {
        "title": "La votación de los Steam Awards 2026 cierra el 2 de enero",
        "body": [
          "Valve cerrará la votación el 2 de enero a las 19:00 en la España peninsular. Los ganadores se anunciarán justo después."
        ]
      },
      "en": {
        "title": "Voting for the 2026 Steam Awards closes January 2",
        "body": [
          "Voting closes January 2 at 10 a.m. Pacific, and Valve will announce the winners shortly afterward."
        ]
      }
    }
  },
  {
    "id": "vast-estreno-steam",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/4900510/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4900510/"
    },
    "text": {
      "es": {
        "title": "VAST prepara su estreno en Steam con una economía espacial en manos de los jugadores",
        "body": [
          "Steam fecha para hoy este MMO espacial. Su propuesta combina fabricación, comercio y minería con facciones que disputan el control del territorio."
        ]
      },
      "en": {
        "title": "VAST heads to Steam with a player-driven space economy",
        "body": [
          "Steam lists the space MMO for today. It combines crafting, trading, and mining with factions competing for territory."
        ]
      }
    }
  },
  {
    "id": "ghost-keeper-xbox",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2708880/header.jpg",
    "source": {
      "name": "MeriStation",
      "url": "https://as.com/meristation/noticias/los-lanzamientos-de-videojuegos-mas-destacados-de-la-semana-desde-el-28-de-diciembre-al-3-de-enero-de-2027-f202612-n/"
    },
    "text": {
      "es": {
        "title": "Ghost Keeper lleva su estrategia sobrenatural a Xbox Series",
        "body": [
          "El lanzamiento en Xbox Series X|S está previsto para el 29 de diciembre. Los jugadores dirigen un grupo de criaturas sobrenaturales y combinan sus habilidades para asustar a los habitantes de la Inglaterra victoriana."
        ]
      },
      "en": {
        "title": "Ghost Keeper brings supernatural strategy to Xbox Series",
        "body": [
          "The Xbox Series X|S release is scheduled for December 29. Players lead supernatural creatures and combine their abilities to scare Victorian England’s inhabitants."
        ]
      }
    }
  },
  {
    "id": "fairyland-online-steam",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/4766400/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/4766400/"
    },
    "text": {
      "es": {
        "title": "Fairyland Online prepara su estreno internacional en Steam",
        "body": [
          "La edición internacional del veterano MMO de Lager Network Technologies está prevista para el 29 de diciembre. Su mundo de cuento incluye captura de mascotas y profesiones artesanales."
        ]
      },
      "en": {
        "title": "Fairyland Online prepares for its international Steam release",
        "body": [
          "Lager Network Technologies’ long-running MMO is due to get an international edition on December 29. Its fairy-tale world features pet collecting and crafting professions."
        ]
      }
    }
  },
  {
    "id": "the-secret-beneath-steam",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/5585920/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5585920/"
    },
    "text": {
      "es": {
        "title": "The Secret Beneath propone explorar una cueva en cooperativo",
        "body": [
          "Steam fecha para el 28 de diciembre este juego de exploración subterránea. Cada nivel de la cueva plantea sus propios desafíos y se puede jugar en solitario o en cooperativo por internet o LAN."
        ]
      },
      "en": {
        "title": "The Secret Beneath offers co-op cave exploration",
        "body": [
          "Steam lists this underground exploration game for December 28. Each layer of the cave poses its own challenges, with solo play and online or LAN co-op."
        ]
      }
    }
  },
  {
    "id": "ultimate-hunting-steam",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1376880/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/1376880/"
    },
    "text": {
      "es": {
        "title": "Ultimate Hunting tiene marcado hoy su estreno en Steam",
        "body": [
          "La ficha de Steam marca el 28 de diciembre para este simulador de caza de Wildlands Interactive. La propuesta se centra en seguir rastros y adaptar el equipo a distintas especies."
        ]
      },
      "en": {
        "title": "Ultimate Hunting is scheduled for Steam today",
        "body": [
          "Steam lists December 28 for Wildlands Interactive’s hunting simulator. The game focuses on tracking animals and choosing equipment suited to different species."
        ]
      }
    }
  },
  {
    "id": "knallbunt-steam",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/5733110/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5733110/"
    },
    "text": {
      "es": {
        "title": "Knallbunt combina disparos de estética cómic y carreras contrarreloj",
        "body": [
          "El estreno en Steam figura para el 28 de diciembre. Incluye partidas con amigos o bots y 36 recorridos en los que se puede competir contra la repetición de una marca propia."
        ]
      },
      "en": {
        "title": "Knallbunt combines comic-book shooting and time trials",
        "body": [
          "Steam lists its release for December 28. It features matches with friends or bots and 36 courses where players can race their own ghosts."
        ]
      }
    }
  },
  {
    "id": "what-the-boom-am-i-steam",
    "date": "2026-12-28",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/5283140/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5283140/"
    },
    "text": {
      "es": {
        "title": "WHAT THE BOOM AM I? lleva a Steam un juego de adivinanzas para hasta ocho personas",
        "body": [
          "Steam fecha para hoy el juego de Good Mood Games. En sus partidas en línea, cada participante intenta adivinar la palabra que los demás pueden ver sobre su frente."
        ]
      },
      "en": {
        "title": "WHAT THE BOOM AM I? brings an eight-player guessing game to Steam",
        "body": [
          "Steam lists Good Mood Games’ title for today. In online sessions, each player tries to guess the word everyone else can see on their forehead."
        ]
      }
    }
  },
  {
    "id": "gta-vi-influencia-final-gta-iv",
    "date": "2026-12-27",
    "editionSize": 5,
    "image": "https://media.vandal.net/i/240x135/12-2026/22/2026122217371629_1.jpg",
    "source": {
      "name": "Vandal",
      "url": "https://vandal.elespanol.com/noticia/2026361006/rockstar-explica-por-que-el-final-de-gta-4-le-hizo-cambiar-una-importante-decision-de-diseno-en-gta-6/"
    },
    "text": {
      "es": {
        "title": "Rockstar explica cómo el final de GTA IV influyó en GTA VI",
        "body": [
          "Rob Nelson, codirector de Rockstar North, explicó que volver a Liberty City tras acabar GTA IV le dejó una sensación de vacío. Esa experiencia influyó en cómo el equipo planteó el cierre de la historia de Jason y Lucía en GTA VI."
        ]
      },
      "en": {
        "title": "Rockstar explains how GTA IV’s ending influenced GTA VI",
        "body": [
          "Rockstar North co-head Rob Nelson said that returning to Liberty City after finishing GTA IV felt empty. That experience influenced how the team approached the ending of Jason and Lucía’s story in GTA VI."
        ]
      }
    }
  },
  {
    "id": "god-save-birmingham-devolver",
    "date": "2026-12-27",
    "image": "https://i0.wp.com/www.otakupt.com/wp-content/uploads/2024/08/God-Birmingham-Announced-gamescom-2024.jpg?fit=1920%2C1080&ssl=1",
    "source": {
      "name": "Vandal",
      "url": "https://vandal.elespanol.com/noticia/2026361002/el-juego-se-supervivencia-zombi-medieval-consigue-nueva-editora-y-god-save-birmingham-estrena-nuevo-trailer/"
    },
    "text": {
      "es": {
        "title": "Devolver Digital publicará God Save Birmingham",
        "body": [
          "Ocean Drive Studio presentó un nuevo tráiler de su juego de supervivencia zombi medieval y confirmó a Devolver Digital como editora. El acceso anticipado en Steam está previsto para marzo de 2027."
        ]
      },
      "en": {
        "title": "Devolver Digital to publish God Save Birmingham",
        "body": [
          "Ocean Drive Studio released a new trailer for its medieval zombie survival game and confirmed Devolver Digital as publisher. Steam Early Access is planned for March 2027."
        ]
      }
    }
  },
  {
    "id": "orbitals-diseno-cooperativo-switch-2",
    "date": "2026-12-27",
    "image": "https://media.vandal.net/i/620x348/8-2026/7/2026871482620_2.jpg",
    "source": {
      "name": "Vandal",
      "url": "https://vandal.elespanol.com/noticia/2026361001/psicologia-y-diseno-los-creadores-de-orbitals-sobre-las-dificultades-de-crear-un-juego-cooperativo/"
    },
    "text": {
      "es": {
        "title": "Orbitals explica cómo diseña sus puzles cooperativos para Switch 2",
        "body": [
          "Los directores de Orbitals explican cómo aplicaron principios de psicología al diseño de su aventura cooperativa. Los puzles están pensados para que los dos jugadores se comuniquen y coordinen sus acciones."
        ]
      },
      "en": {
        "title": "Orbitals developers explain how they design co-op puzzles for Switch 2",
        "body": [
          "The directors of Orbitals explained how they applied principles of psychology to their co-op adventure. Its puzzles are designed around two players communicating and coordinating their actions."
        ]
      }
    }
  },
  {
    "id": "epic-juego-gratis-27-diciembre-2026",
    "date": "2026-12-27",
    "image": "https://outputlag.com/wp-content/uploads/2026/12/epic-games-store-mystery-game-vault-art.jpg",
    "source": {
      "name": "Output Lag",
      "url": "https://outputlag.com/guides/epic-games-store-mystery-games/"
    },
    "text": {
      "es": {
        "title": "Epic releva a UNBEATABLE en su promoción de juegos gratis",
        "body": [
          "La promoción de UNBEATABLE termina el 27 de diciembre a las 17:00 (hora peninsular española). El siguiente juego misterioso está previsto a esa misma hora. Consulta la tienda para ver qué título está disponible y cuándo acaba la oferta."
        ]
      },
      "en": {
        "title": "Epic rotates UNBEATABLE out of its free games promotion",
        "body": [
          "The UNBEATABLE giveaway ends on December 27 at 16:00 UTC. The next mystery game is scheduled to unlock at the same time. Check the store to see which title is available and when its offer ends."
        ]
      }
    }
  },
  {
    "id": "calendario-videojuegos-febrero-2027",
    "date": "2026-12-27",
    "image": "https://cdn1.epicgames.com/spt-assets/bf227e013ac745aa8307985753358de1/gozo-149zc.jpg",
    "source": {
      "name": "Meristation",
      "url": "https://as.com/meristation/noticias/febrero-es-el-nuevo-mes-de-la-muerte-del-videojuego-todos-los-grandes-lanzamientos-con-los-que-arranca-2027-f202612-n/"
    },
    "text": {
      "es": {
        "title": "Metro 2039, Tomb Raider, Persona 4 y Fable se concentran en febrero",
        "body": [
          "El calendario de lanzamientos de febrero de 2027 sitúa Metro 2039 el día 4, Tomb Raider: Legacy of Atlantis el 12, Persona 4 Revival el 18 y Fable el 23. Persona 4 Revival y Fable están previstos en Game Pass desde su lanzamiento."
        ]
      },
      "en": {
        "title": "Metro 2039, Tomb Raider, Persona 4 and Fable headline February",
        "body": [
          "The February 2027 release calendar lists Metro 2039 for February 4, Tomb Raider: Legacy of Atlantis for February 12, Persona 4 Revival for February 18 and Fable for February 23. Persona 4 Revival and Fable are scheduled to join Game Pass at launch."
        ]
      }
    }
  },
  {
    "id": "criticgaming-sorteo-eneba-2026",
    "trailer": "16dC6q2fUSQ",
    "trailerTitle": {
      "es": "Vídeo del concurso",
      "en": "Giveaway video"
    },
    "date": "2026-12-31",
    "image": "https://criticgaming.com/concurso-navidad.webp",
    "imageInline": "data:image/webp;base64,UklGRtIVAABXRUJQVlA4IMYVAAAQfACdASpAAbQAPzWCtFOvKLAwsRo8ohAmiWwn6S8NYGirPi4PeO+fx/Jf3v1+L6ocJyfDPEVZ9c2VvEN5Wq3wze/PJ92BBRGN5keCdm7w/9uhZYG05J6L0pZj56g784eFADQ/Apbn0ZkVGPpzhE6HNUfPt++b5Ul0miO1xjkw6zwdmJkNCHllpDLAP/+Czsq/4Q6hh37/IyRi1rPBKMKSVbqb1eVQsYnio66i2rbK2QyiRlkUGJWulozzaBcTEIDEGtOn5AJkLrWN0j04yyl8I5EtQJRD7GFc8hwkpx4sWUA+Cy1f3bqnOSN9Ro1TTuG4x7gNcdYZatkB1E30izruAoTJzBRb9BKVXYHWYIcdmdS0q2VG5AjnLwnhsHn89HJG+Iw4R1OveY2jfN7kOZLH2jD19j2F05G6XQg5jRiH55CTUvSMz8sqHWMxfj1MVZh5++UCbBsvCFi3DLkSU2ypevc4jGggPZwR7W5Fi+yKosy9ezGKSWgojnb1TfCSjktES29vDWfHpsPtgWtx5KM7k6NmmHIoPahXxYxKtEOUSaq+Y/yyTRNsnuu2FDO5LcpfWD7PTnWr/Lz/Jbx1wYU6q5107QCI6DZzyYYgrdopIj4mmm95++Jh7DwaRpAYSgtFCgX+bJJJngcyKklsuQFnZJJ/2fO4QoaZC2M47HKbf3zMHalYB3rN80PTa7dTtd2pyj5mTUxEx/tmdM8EbeB0+HGVO1LCxb1MWbWrYrhj3eUI9Kh9bc7JSwbnd31vpcktJ4gwINne6eo8I5uvAVc9HhwI7piZ4ktd4Axsin7AK2rMWLSgWkizbMPvuQDslJ8UAPZafy51VQXAeqf3THnR+LuO9tF0seDAPwppUp96BTWsTfGvDvS0ti/7mjoJbff1UFvR7xgTXyQ89lT7PKtsDzBlVJCF9iJjJ5v1J9j6sAxfxa6ljKMmg39qqzOaYdgfbUMt6uY1aYaawfo2y2ODARlE3GcShWpAuijzspU8VHzgaEvkhpQr5nQyqOo5k3fk05+jOcr/KNu8xUbRFlGrVMtGfXXQY/j7Okk+sshsFS2jjMEGDOGVU8L40vJESsoutO8DL8wk0/sneDjtyFXcWbPOdpFSFi5WGsz88FAtxcNS++CIauCvrns7lqtPtuzNyfP8jKjfreYRB4jqq5ZW4hHWAmM29aC/dRr3PFHQk+10jeIHxGhNdcqreGy6/E/V+LU5DvTTDwAXlNhNJsNaR+S1jlMV18jHO0xBlxt+s6hKsgs67QwVqMIQ/01u5930r7QIW2ca3gGf0dwhxs9yBpWPXfqFWVCIRqHk0Sg2CoEc+GiWCXkaAAD+t3Pt+Yx29iHsPW+P0cryUgin+oIWVLaIdBoAjOZaP04cPauS11Dec/JY6qBDgeyvA8da80O0UVvwnm6OOmoVzWY2H1ICS++NwlieB9intK34HEuOBp+79jTDtOuEl/0a34zj4dOzFa32FXoTVXO9SPDq2SkjXeXOsER7kIgFEWzTZYY9vrcXAbKXm8svW4e7NmmgocGPnTE6sJTrugxOsgOfZrst87QelFUhHt2U9M/w+Gyb6dhAzc3dmXncjxAl/xO/EtMluyqWXDHVnC3esbtbEe30EkNgXFfaF6KoO9VDsIK0G+Eh3L/3SvFEvNCvOFHkDoyIB+e84UoylZSVaHgDxomlpyB1ETCZCV2bhobkl0IGfKFlE/TGi4tOgWFcbsUkDsyN2D7sYc5ZOCXnN2L53kfdoPBUMOIb602OHZJMr0J1tVPis8VgHxELIP+SDPW1dsf79WQgp+1wWrFVjNGF2Oio8FHo95JQXPoYZZSLgikPBOOHhbvkZtgDmzDUmgZ7TxhSJNE8hpHoX8DePHR0ulBSwslX+CvKKRq1jVQFuXRD2ei5Z8Yb8yZ/rdghSi+adOJJr1Ix5ZCsNPQvQeSEY0nG5wKElMNbWnIFT4zwQHsbR8NLZOt39tTNRq4SRQEjtZfF6CU2WOBlLyVxXcl2YDtTczApnTp1ro5QgbNYx4eMODxd8yJ01jI2Y7ZK9Pupynd+RKMeEHoerkQWHTW0pGML3sNW1GTX2rI9JgBptCVI2UJNGF56n9jOZ/DD4E/vrJxN1+4IwU3M2Kbd636+n6hJxBMsmE1BBZEY4DHayAWziEB3U+c5IxmLWVvLtLM9Xd9z2viX0mvtO6a7fpKZHa36lqD7Y1KQs6DwSiRe5jfBAkk+QryESb13oLQGWbYT/0ykkRuKiZw8kjD54dE+OJ5CyfszlpcOo5WSyMliB5lu185v9ffx+LPNIUIJr4OMmPCbZySWX4rfXOuBbWxZR4IU5TYvRQY6ruCu/IjLvKDBtwhgewczhoFn4/U+m5M6agORwQE910WyB+bqpI51DfJiyN5P9+PpTyob0CetEJL1uVu2IXsYLd1Y0XaFqoskmFlatJ8QIMpx+kkPuBmDkcje33zMF4sUzJizR2M8z+0OPFASXXmUVtg3qiIwyFRbf0QRGaRvwrgEr+iiwWOFkyM1Hs0FPB7tnl3QjGtDQBjpD15OKcr2m61efvks8X+NRBQIdakgfQ1SrzFMjVHMG8C8rSj11wIsXFoirjkcY9bTcAzqUzB+lY3fJDN+65EKGf5CisjY3hg060R7sE9XekpEmnHK7uIjDFMmx+TNIqWMnaiFIQJFRdUJ8N0HZirHaGKAWz/TXjs+2ExmquX0faGwuRGOBqeYChrBLlXovmbVbOLTuKhbVoJtRF6usO9iAhK+JupLI8brX4Bm79J+EhuQM3VHeLui1HU7ZdMpqvGIVLzKWbJdhLsD4/RTBiiO03GMCCheFk1dqSgkYYI1r6Tai73+aAL4eoLvUdTlQDIS11LL/bGbLLOgLSoDlHVMyQv6WZdrD7HSSD5vpfUx54wI2+9MG/Nsm2X+QYQBcC3BPcQ31AzcYvy1Q+rBlCESEBqbk7I6/c2VYxlEdO+vgHgk6anQQF7MLMSpQmuiEtFRxjKQFsfyJWFUfOqi0hanxn8sjez+wF9TlUAZGSrphanluRcHn5Glh8OVLP6ytAIj11Dkw+LpUtUeOiq10mfYk05zPVdxwsDtj9E8A2Rt4siAUNUX/sQJmL7SQIXCAc7kRGaYgtad+nviO+I1pow1FCDQeMR/ap5LJJzotSAF5woMHpz2cS7smqNujjzDhPOnT522pTpVcjeGfnkKaIjTQKSCk38SLh4qtMmsQVQ+tOqKQxw26CJPuWuMr0ePYEMEEsI9Gr9yeXCUsdzfYm2i4ejf8n8kaUEhFSe+q94Gw6fpjii3ZVz8NDLd5MDYXfvQLIYwM2PFAAHu4bNTouRtU/0nBQMExEOS8jOXkUJUfWEtnCkXrjA2cWDau8y0FFSTraz4HS1uctnymWfGlCOeV9thYtUjHcx3ytOEIHmOyc/JNXGr4AurXZgRAyQslyBYR+L0WoeuE8Xl4roKZ3Eo4wXRV+2fgvc6sJyFWg2eVOngSSsX6hPtIIP0SNApzRvoAj1/XijVvObFm3iBlXTksdaNKKafS+1JnJws36URPqwusO3euzrRsN/bZY7Yew7Eh4MyW0lHN299MKC+NDHOkz9os9MZB7h3asRZLFr7pGclRZVVuTQtChQHhdJk7Z/f5hJ52jfiaEsPGlD74qbvqFUQ/cp9Zyf80GEaDdxKormQOnsgeCqMVStksbiy+6rCYWc4Lr8KNGQPv0Mx9cojc/wy0SS8RJ8aY9/uxQ4pxzdK7/NmeyTQLqIvePKdQxZNHPeV+3CIngbauYekwZDIDvu6bTGpLvnJSIzo5u76KwPHegY7AKGXgxh4Y8YnyX6OL/zn26S3XnqjBOc1uBa8nA8OiQJrbWNYjp9UVxdUDVHGT8mWbE5u7gZOCusMsJ80GmuItFmcQLjNiDfxExti9hXGPsN80hCEx9quBQW7QqM5q0yeTeJHcjcMDUM1WJB10V+1EKwBxHDRejFEUhV2f931/v+brhmTFYGJhugEJzv49kGGaGt1Gr6/5PhXkUEqG8BFNJxcDKbDslY9LYVwf8eNiT4GaYyz+3tD0llEyvzBV7ReLtAZmgEE9qdYWx3aendYwM3vW6Fypc5fr9Vvd7r/Pki4Wgm++rso2ucUGwWCniLsCy/+dY8H1FhpYrAw0taMej/smuYVH41N5/LMYRPsMNBane0v5Upm0uy/x4uWLiw9jfDIAXDwA4um2aGTzgIV3jmjJkujmwBN8VqkuwqoZW22NP0tSNZR7uYfEzAKpXkjYCkyscCJ4hPvgicqwZGfMIawI9S3no/kkUsKtoVQrwgSsHKpPJhtIxAZoeH/5tFJ7GB5gD4oE66DZNmohhXciAm2/y01uGnSvSAGZ2NCZzQJ1lTNLfxYPz57fU368y3wACC7mS794Ajup1JfPpp+jTcwKDaa5/IdEeq7oefpg9Fxb8ad7qgIW7LHYcah67rPJXzvYE6IP2foSq3KZe0xZSFVBZW7jkz/H84lfzV5GwPDS6ObPywZ5YTI2zG4HJ9+M4oRKUNGz9e/CzQUC6A9ANPsn0P434XzL6bJRU9gWiNQ6ccn2N/YSeMJRzEVvdbUezES5G7i110iuWnm+CovE+v6dD7GiJRPCMAM2Hzz6i5RTO7rk6oZFCGM8bqLG5t2RIRdXNVwRGSX80lGmclUbqgD9emB1dE9rognRrHxC1qFGEq7DgyQbl4hy9h5NFkZOnHf+bK8ZofgZC0CHN0zPz0NDc0KC+mjDUpFwfCRYUt+nIUmwxNfEIT/RrBhBk1JjOww4XCLqlj0ggu5vZMepuuRqTagLNBifpQvQ2sZ7kwV40VdjSSRk9MfbjeynpQ2P8W8uCuLXjFmHt8GWRmdN77FVrnSv2e4Zwqg44TgxJcJyRQkheYxl9vUCj6MEz+dJpDVzu2dQ7FKMRn2TSutc494qEvNm1O6f9Zmdkso1bvHnltBr6tAH40/tGrnvsgcFRH06ydTQQ1sBCENCKVRUkmQzM81iqF3f9q6frD6KO1JLv4WskPuCEqYpDpwrrIqzEzeSGFBVuvU+kCSR62a0nhcsuLoWpSw+P8rWWNDOnbPtce2SultiYHbe7Z56oJb/PKTptKAuVtQWEet+y0bOT9e/HbEBpcPBhLiKLiXbOUIew8zsn8/GOsqfFEl8/AKC4G583eOO0NWkSbW4bYgHmiKsUIBIVFrXzbNFX6KO1oMw0jfPcS4apoGJPIlglO0BKR3ciZnjoBzwAfF/AcevoItEkG/rzTtMc4mSRei3W+ffTCtBjkEusJYfqs4XOG+wEH9F+Ym46EhPVdb7qBpfSW8J0RLmhgVr/mrddGCJFohHtd0G4S18g4xaTjjdJmMlKzsrR250sLTNJhUz8UBTLjc2bIVQXkA81GOcqnuVV6nk59Am/jKuvNki2TkqcmyIcRGekCUnXQr1HCW9um0D+QILbqTyhq/BNegWIwMNXn36hhGoJN+u0AiBY6UaA9R0bZA8fk+UNl5IKxIkChtbkg60uoUXsf2wbDP8L7pG5eEBU8ykj49GAcCDT4R9rrUHtbCxAU5Z8rX91Ja2oyuKHpQN/fD06ugT/KzscqAeyfBsTkGaSwNvbCpBQnNYLvnuTOrig67zvmOtgHDjge825PL3hv+EOyy8/cXK/0AmjOCr67AG96NNp8qQfxTDsc57oEL2jMrc05mkR0kxh0HelBLG5Tt15MK0Hzqwaqjdx/RNki5n2x7cgoPuwDpbuvho6EJ/vWxXxhVAbMt2oYIjpX3AGUqIFsI8obdR4zrLF1AFGaET1LZZR2kGwzLcdBHXSCkDF7vnAdfYlotUcBlCD4AURGsYgiaD4thyjokX9XVdYqIoAHjifymyB3RTQ8js0H87UGUMM7apRFJJl19UhQwB5Kc4qqBDk7UVgWKSvuwoP9RFmTiX3arlZBeiltNFyY8nGe74wpx77SOyIE6v70Dt2s/59LB/hAIVrBhQuaZogRi3y9OBAHgE7mYOD552iJlY7CdES3QsOj3Z6gapYnI2oVvtIXsBN1XvaamWmKrEuaPZjQas8DX0mAzDAOt+Tgl1mNJh35m+l3P3WVM9hi7zjojylrFz5LCNYcN/eux+gVErMHWgCRuXIueDmUDk7rRPM60UHDbCLmm4Q9m6bz3LgPJqdht/YdZp1Ikr3XjknRIWrcFfAZtGIdG0lldbxZwFNmHSD/obowEOn+ugH29dVQWUR93lMHW7SDD5bC/ah0FZXoXoogQWbugp5ippTEaWMyNFNQxM9v2gEC3dudurWZq0Tru/8KdcpiilMFVsrS/Fia7f20+7dh07WwG2SgI+g8B8bO0vDGzYRDURYOIuzKdXsYbghADqvI/WjVj1JkQz6LaOjIJy8qIkFF8ZWxhlP0hY+dm+tnXOVabY330bh33/SKwgR1x0/mxbitiFBLr1utKDHMJY4OWvm9UQ9oXdUQi1jOOW2D3GcnRNwz2TGKuAcB/Yvg6zVEpXr1GvV+8xyi2idOj9I04CpnsQk607GXwT7jqD/D+SiltF3gQ1ZaUw+zVy4pPsQH15WtRHv4p0FM02qQBmrpMfD9m1rW8qsDiAOHrI6gKY7lZt9EBbS+hzobERH0zORybYkkcy880sLZn0sCFlxaSoWKsxnuMrlMV9FpuY48O4RABAwI0kwzSMxsJTJVGAScS6ROc4YFzHk5hrNPFXZsPiwXR0/9p0J26zzGsEOFjnbiDXuc54ZXS9lxEJE1uVKerfm/E5TGB9ZhPtfUnsCeFlOtegPmUL0+bxZoq1KEULzOXuBGhh7nXmMFHVeuXH+EegcV6CoKtON+6JVraRSZvzj4Ipit444mWwWEy/2WGCQeNQpqLJKPsECfXMAvlN0YKN+V3G1BCs1TyDqx/XXZLBODgXgfRBpWoF/OEEpOUCJYSbMUD/pNMpB+SHFX5C2Yn5lKtqL2X79lZ5RzxK0V6tGBmDPOhBQQ+JaGfWo0TrUn2/6bGDM4j5DCT6iB7bFKRLAL5ginJvxHM2Wo72n0RJIcYM94Qhvw9JwORE94GfPGY+RCpIuzPHoVOc9jkKz6q4HfY7E37QOqVaQMBBzSCSnmRbdoh89PQjA5VZQSiP4A2aiKOV8xi/lbTrs2+0iGI16H2FbCJxb8pxfbJ0yXypi737lPc8+KB5RPpLjEX58Qr5+xzUSzWr6lY/mb4c8CWM3IBY96BNlvJXi7SGBbBkDXuCJUhFndmK6mRfngmkSydx76bLpaT/9mEGUQmDt+aE+IYnpK8uRSsReIF0bENCxVS4pT6IWsseeHfi58xSFhuytHXMN5GhFkw22+tlCecp5cYGpFDD6ZPV+irHrJC34KaSxeZeC9UmeqR0yeR0ebwcr7ektVAJPXp/T+cLmzWQFAXzzd3VzzzufaQSRS81DZXhboIM+CC/nht1IsJnmyyIBam2Y0O5xTzNtyO+4gBtNYAAAA=",
    "source": {
      "name": "CriticGaming.com",
      "url": "https://criticgaming.com/#entradas"
    },
    "text": {
      "es": {
        "title": "Samu_arnau gana el concurso de Navidad de CriticGaming",
        "body": [
          "¡Ya tenemos ganador! Samu_arnau se lleva una tarjeta regalo de Eneba de 30 € en nuestro concurso de Navidad.",
          "El plazo de participación terminó el 31 de diciembre de 2026 a las 00:00 (hora peninsular española), con cinco reseñas de tres participantes. No se admiten nuevas participaciones en este concurso.",
          "El ganador participó con una reseña de Resident Evil 4, al que otorgó un 9,3 sobre 10. ¡Enhorabuena, Samu_arnau!",
          "Gracias a todos por participar y formar parte de CriticGaming. Las reseñas de la comunidad siguen abiertas."
        ]
      },
      "en": {
        "title": "Samu_arnau wins the CriticGaming Christmas giveaway",
        "body": [
          "We have a winner! Samu_arnau has won a €30 Eneba gift card in our Christmas giveaway.",
          "Entries closed on December 31, 2026, at 00:00 (mainland Spain time), with five reviews from three participants. No further entries will be accepted for this giveaway.",
          "The winner entered with a Resident Evil 4 review, awarding it 9.3 out of 10. Congratulations, Samu_arnau!",
          "Thank you to everyone who entered and joined the CriticGaming community. Community reviews remain open."
        ]
      }
    }
  },
  {
    "id": "gta-vi-cnf-90fps-december",
    "date": "2026-12-26",
    "image": "https://gamegpu.com/images/ggpu_thumbs/236/649e46d6ff36d5ec25428f7a2fb60da4.webp",
    "source": {
      "name": "GameGPU · 26/12",
      "url": "https://en.gamegpu.com/news/igry/neofitsialnyj-port-gta-vi-ot-razrabotchika-cnf-vydajot-90-fps-na-geforce-rtx-5090-bez-generatsii-kadrov"
    },
    "text": {
      "es": {
        "title": "GTA VI en PC: una prueba no oficial alcanza 90 FPS con RTX 5090",
        "body": [
          "GameGPU informa de una prueba de CNF con Ryzen 9 7950X3D y RTX 5090 que alcanza 90 FPS sin generación de fotogramas. Utiliza DLSS Performance (1080p interno reescalado a 4K), en una escena poco exigente. La misma telemetría registra caídas importantes, con un 1% low de 14 FPS. No es una versión oficial de Rockstar ni una prueba independiente; no demuestra rendimiento sostenido ni 4K nativo."
        ]
      },
      "en": {
        "title": "GTA VI on PC: unofficial test reaches 90 FPS on RTX 5090",
        "body": [
          "GameGPU reports a CNF test on a Ryzen 9 7950X3D and RTX 5090 reaching 90 FPS without frame generation. It uses DLSS Performance (1080p internal resolution upscaled to 4K) in a relatively undemanding scene. The same telemetry shows significant dips, with a 1% low of 14 FPS. This is neither an official Rockstar release nor an independent test and does not establish sustained performance or native 4K."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "red-dead-redemption-3-rubino",
    "date": "2026-12-26",
    "image": "https://owp.klarna.com/product/640x640/1911909895/Red-Dead-Redemption-II-%28PC%29.jpg?ph=true",
    "source": {
      "name": "Meristation · 24/12",
      "url": "https://as.com/meristation/noticias/un-ex-de-rockstar-desvela-como-podria-ser-red-dead-redemption-3-y-deja-una-polemica-prediccion-lo-llamaran-basura-f202612-n/"
    },
    "text": {
      "es": {
        "title": "Red Dead Redemption 3: un antiguo empleado de Rockstar especula sobre su futuro",
        "body": [
          "Joe Rubino, antiguo responsable de cinemáticas de Rockstar, plantea en una entrevista con SkyCoach que una hipotética tercera entrega podría recurrir a la IA para acelerar su desarrollo. Se trata de una opinión personal: Rockstar no ha anunciado Red Dead Redemption 3 ni ha confirmado su desarrollo. Imagen de Red Dead Redemption 2."
        ]
      },
      "en": {
        "title": "Red Dead Redemption 3: former Rockstar employee speculates about its future",
        "body": [
          "Former Rockstar cinematics developer Joe Rubino suggested in an interview with SkyCoach that a hypothetical third installment might use AI to speed development. This is his personal speculation: Rockstar has not announced Red Dead Redemption 3 or confirmed development. Image from Red Dead Redemption 2."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "sony-mando-patente-latencia",
    "date": "2026-12-26",
    "image": "https://newpatentwatch.com/fig/US-20260402569-A1.png?turned=",
    "source": {
      "name": "Solicitud de patente US 2026/0402569 · publicada 17/12",
      "url": "https://patents.justia.com/patent/20260402569"
    },
    "text": {
      "es": {
        "title": "Sony explora un mando capaz de anticipar las pulsaciones",
        "body": [
          "Una solicitud de Sony Interactive Entertainment, presentada el 17 de junio de 2025 y publicada el 17 de diciembre de 2026, describe sensores y aprendizaje automático para detectar la intención de pulsar antes de completar la acción. El objetivo es reducir la latencia. No hay un producto anunciado ni confirmación de que llegue a PS6. Imagen: esquema de la solicitud."
        ]
      },
      "en": {
        "title": "Sony explores a controller that predicts button presses",
        "body": [
          "A Sony Interactive Entertainment patent application, filed June 17, 2025 and published December 17, 2026, describes sensors and machine learning that detect an intended button press before the action is complete. The aim is to reduce latency. No product has been announced and PS6 implementation is unconfirmed. Image: patent diagram."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "ps5-windows-11-pswloader",
    "date": "2026-12-26",
    "image": "https://gamegpu.com/images/ggpu_thumbs/236/964532bfd4ed10b011c56aaf702bd912.webp",
    "source": {
      "name": "Windows Central · 25/12",
      "url": "https://www.windowscentral.com/microsoft/windows-11/windows-11-ps5-pswloader-github-pc-gaming"
    },
    "text": {
      "es": {
        "title": "Windows 11 en PS5: PSWloader demuestra un arranque no oficial",
        "body": [
          "El proyecto experimental PSWloader, del desarrollador mr-Native, permite iniciar Windows 11 directamente en determinadas PS5 modificadas con versiones compatibles del sistema. El soporte de controladores y funciones sigue siendo limitado; no equivale a convertir cualquier PS5 en un PC gaming listo para usar. Sony y Microsoft no ofrecen soporte oficial para este procedimiento. Imagen ilustrativa de GameGPU."
        ]
      },
      "en": {
        "title": "Windows 11 on PS5: PSWloader demonstrates unofficial booting",
        "body": [
          "Developer mr-Native's experimental PSWloader project allows Windows 11 to boot directly on certain modified PS5 consoles with compatible firmware. Driver and feature support remains limited; it does not turn every PS5 into a ready-to-use gaming PC. Sony and Microsoft do not officially support the procedure. Illustrative image: GameGPU."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "gpu-precios-diciembre-2026",
    "date": "2026-12-26",
    "image": "https://gamegpu.com/images/ggpu_thumbs/236/822de29218680af4a1bed5c852eaa042.webp",
    "source": {
      "name": "GameGPU · 26/12",
      "url": "https://en.gamegpu.com/news/zhelezo/tseny-na-videokarty-geforce-rtx-50-i-radeon-rx-9000-vyrosli-v-srednem-na-41-s-iyulya-2026-goda"
    },
    "text": {
      "es": {
        "title": "Las GPU RTX 50 y RX 9000 suben un 41% de media en un seguimiento de EE. UU.",
        "body": [
          "GameGPU recoge un seguimiento de las ofertas mínimas de Amazon Estados Unidos del 23 de diciembre: diez modelos de NVIDIA y AMD cuestan de media un 40,5% más que a mediados de julio. El informe no representa todos los comercios ni los precios españoles. La evolución varía según modelo y disponibilidad. Imagen: GameGPU."
        ]
      },
      "en": {
        "title": "RTX 50 and RX 9000 GPU prices rise by 41% on average in US tracking",
        "body": [
          "GameGPU reports tracking minimum Amazon US offers on December 23: ten NVIDIA and AMD models cost an average of 40.5% more than in mid-July. The report does not represent every retailer or Spanish prices. Changes vary by model and availability. Image: GameGPU."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "poe2-evento-karui-diciembre",
    "date": "2026-12-26",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2694490/header.jpg",
    "source": {
      "name": "PC Gamer · 25/12",
      "url": "https://www.pcgamer.com/games/rpg/on-saturday-path-of-exile-2s-karui-faction-is-set-to-unleash-a-weapon-of-mass-corruption-on-its-foes/"
    },
    "text": {
      "es": {
        "title": "Path of Exile 2 celebra hoy un evento de la guerra de facciones",
        "body": [
          "Grinding Gear Games ha anunciado un giro en la liga Conquerors of Wraeclast. La facción que controle una fortaleza Karui el 26 de diciembre a las 20:00 (hora peninsular española) podrá activar un nuevo poder de corrupción. Sus efectos concretos todavía no se han detallado. Imagen oficial del juego."
        ]
      },
      "en": {
        "title": "Path of Exile 2 holds a faction-war event today",
        "body": [
          "Grinding Gear Games announced a twist in the Conquerors of Wraeclast league. The faction controlling a Karui fortress on December 26 at 19:00 UTC will gain access to a new corruption ability. Its exact effects have not yet been detailed. Official game artwork."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "deathloop-epic-navidad-2026",
    "date": "2026-12-26",
    "image": "https://i.ytimg.com/vi/g_u41swmHB8/hqdefault.jpg",
    "source": {
      "name": "Epic Games · 25/12",
      "url": "https://www.youtube.com/watch?v=g_u41swmHB8"
    },
    "text": {
      "es": {
        "title": "Deathloop, gratis en Epic Games Store hasta las 17:00 del 26 de diciembre",
        "body": [
          "Epic Games anunció el 25 de diciembre que Deathloop se puede reclamar gratuitamente hasta las 17:00 del 26 de diciembre (hora peninsular española). El juego de Arkane permite explorar Blackreef y romper un bucle temporal. Quienes lo reclamen durante la promoción podrán conservarlo. Consulta la tienda para comprobar si sigue vigente."
        ]
      },
      "en": {
        "title": "Deathloop free on Epic Games Store until 16:00 UTC on December 26",
        "body": [
          "Epic Games announced on December 25 that Deathloop is free to claim until 16:00 UTC on December 26. Arkane's game lets players explore Blackreef and break a time loop. Those who claim it during the promotion can keep it. Check the store to see whether the offer is still active."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "kingdom-hearts-iv-yasue-2027",
    "date": "2026-12-26",
    "image": "https://i.ytimg.com/vi/FBlKkt0Vj3Y/hqdefault.jpg",
    "source": {
      "name": "Noisy Pixel / Famitsu · 25/12",
      "url": "https://noisypixel.net/kingdom-hearts-iv-2027-release-plans-new-worlds-gameplay-content/"
    },
    "text": {
      "es": {
        "title": "Kingdom Hearts IV mantiene su objetivo de finales de 2027",
        "body": [
          "Tai Yasue, codirector del RPG, ha explicado en el especial de fin de año de Famitsu que el equipo espera concluir el desarrollo y lanzar el juego en 2027. Destaca la variedad de mundos y la cantidad de contenido. Square Enix ya había anunciado finales de 2027 para PS5, Xbox Series, PC y Switch 2; no se ha comunicado un día concreto. Imagen del tráiler oficial."
        ]
      },
      "en": {
        "title": "Kingdom Hearts IV remains on track for late 2027",
        "body": [
          "RPG co-director Tai Yasue told Famitsu's year-end feature that the team expects to finish development and release the game in 2027. He highlighted the variety of worlds and amount of content. Square Enix had already announced late 2027 for PS5, Xbox Series, PC and Switch 2; no exact day has been announced. Official trailer image."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "fable-dialogos-relaciones-diciembre",
    "date": "2026-12-26",
    "image": "https://gamegpu.com/images/ggpu_thumbs/236/7c0e3dc89973663f3bb38b21b7f10db2.webp",
    "source": {
      "name": "GamesRadar · 24/12 (relaciones); información anterior sobre diálogos",
      "url": "https://www.gamesradar.com/games/rpg/fable-doesnt-restrict-how-many-npcs-you-can-romance-but-the-punishingly-expensive-divorce-and-blackmail-will-probably-stop-you-from-marrying-them-all/"
    },
    "text": {
      "es": {
        "title": "Fable: 150.000 líneas de diálogo y consecuencias para las relaciones",
        "body": [
          "Playground Games ha explicado que Fable no limita de forma directa el número de romances, pero que las infidelidades pueden provocar divorcios y la pérdida de la mitad del oro. En declaraciones anteriores, Ralph Fulton confirmó más de 150.000 líneas grabadas con más de cien actores. Esa cifra no es un anuncio de hoy. Imagen: GameGPU / material promocional."
        ]
      },
      "en": {
        "title": "Fable: 150,000 dialogue lines and consequences for relationships",
        "body": [
          "Playground Games explained that Fable does not directly limit the number of romances, but infidelity can lead to divorce and the loss of half your gold. In earlier comments, Ralph Fulton confirmed more than 150,000 recorded lines with over a hundred voice actors. That figure is not a new announcement today. Image: GameGPU / promotional material."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "saber-mass-effect-interes",
    "date": "2026-12-26",
    "image": "https://gamegpu.com/images/ggpu_thumbs/236/9b71a6b720876d2e253a94907bc37cb5.webp",
    "source": {
      "name": "VGC / Game File · 23/12",
      "url": "https://www.videogameschronicle.com/news/star-wars-kotor-remake-publisher-saber-open-to-mass-effect-revival/"
    },
    "text": {
      "es": {
        "title": "Saber Interactive expresa interés por recuperar Mass Effect",
        "body": [
          "Matt Karch, máximo responsable de Saber Interactive, dijo a Game File que la empresa estaría dispuesta a considerar un proyecto relacionado con Mass Effect por su relevancia cultural. VGC publicó la información el 23 de diciembre. No se ha anunciado una compra de derechos, un acuerdo con EA ni un nuevo juego. Imagen ilustrativa de la franquicia, vía GameGPU."
        ]
      },
      "en": {
        "title": "Saber Interactive expresses interest in reviving Mass Effect",
        "body": [
          "Saber Interactive CEO Matt Karch told Game File the company would consider a Mass Effect project because of the franchise's cultural significance. VGC reported the comments on December 23. No rights purchase, deal with EA or new game has been announced. Illustrative franchise image via GameGPU."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "where-winds-meet-jiangnan-navidad",
    "date": "2026-12-25",
    "image": "https://xboxwire.thesourcemediaassets.com/sites/2/2026/12/Image-0-Key-Art%EF%BC%88%E5%89%AF%E6%9C%AC%EF%BC%89-57503a234340de1b24fc-1600x900.jpg",
    "source": {
      "name": "Everstone Studio / Xbox Wire · 04/12",
      "url": "https://news.xbox.com/en-us/2026/12/04/where-winds-meets-biggest-expansion-jiangnan-arrives-december-25/"
    },
    "text": {
      "es": {
        "title": "Where Winds Meet estrena Jiangnan, su mayor expansión gratuita",
        "body": [
          "La expansión llega el 25 de diciembre y comienza en Hangzhou, una ciudad de canales. Incorpora el capítulo Memories of Jiangnan, la campaña Blood and Silk y nuevas actividades. El 14 de enero de 2027 está prevista otra fase con un arma y una campaña adicionales."
        ]
      },
      "en": {
        "title": "Where Winds Meet launches Jiangnan, its biggest free expansion",
        "body": [
          "The expansion arrives December 25, starting in Hangzhou, a city of canals. It adds the Memories of Jiangnan chapter, the Blood and Silk campaign and new activities. A further phase featuring a new weapon and campaign is scheduled for January 14, 2027."
        ]
      }
    },
    "editionSize": 6
  },
  {
    "id": "sea-of-stars-epic-navidad",
    "date": "2026-12-25",
    "image": "https://i.ytimg.com/vi/71PUTJ7hKS4/hqdefault.jpg",
    "source": {
      "name": "Epic Games Store · 24–25/12",
      "url": "https://store.epicgames.com/p/sea-of-stars-sunset-edition-c9cf97"
    },
    "text": {
      "es": {
        "title": "Sea of Stars: Sunset Edition, gratis para PC hasta las 17:00",
        "body": [
          "Epic Games Store ofrece gratuitamente el RPG de Sabotage Studio hasta las 17:00 del 25 de diciembre (hora peninsular española). Si lo reclamas durante la promoción, podrás conservarlo. La edición incluye Throes of the Watchmaker y admite cooperativo local para hasta tres jugadores."
        ]
      },
      "en": {
        "title": "Sea of Stars: Sunset Edition is free on PC until 16:00 UTC",
        "body": [
          "Epic Games Store is giving away Sabotage Studio's RPG until 16:00 UTC on December 25. Claim it during the promotion to keep it. The edition includes Throes of the Watchmaker and supports local co-op for up to three players."
        ]
      }
    },
    "editionSize": 6
  },
  {
    "id": "red-dead-redemption-2-dlss5-demo",
    "date": "2026-12-25",
    "image": "https://i.ytimg.com/vi/s9ELZo_ISOc/hqdefault.jpg",
    "source": {
      "name": "GameGPU / Phoenix Ascent Gaming · 23/12",
      "url": "https://en.gamegpu.com/news/igry/red-dead-redemption-2-vyglyadit-kak-fotorealistichnyj-film-s-nvidia-dlss-5"
    },
    "text": {
      "es": {
        "title": "Red Dead Redemption 2: una demostración no oficial muestra DLSS 5 en 4K",
        "body": [
          "El vídeo publicado el 23 de diciembre por Phoenix Ascent Gaming muestra una prueba de renderizado neuronal durante una misión en Rhodes. GameGPU señala mejoras visuales en iluminación y texturas, pero también posibles costes de rendimiento. No es una actualización oficial de Rockstar ni de NVIDIA; la compatibilidad y el rendimiento no están confirmados de forma independiente."
        ]
      },
      "en": {
        "title": "Red Dead Redemption 2: unofficial showcase demonstrates DLSS 5 in 4K",
        "body": [
          "A video posted on December 23 by Phoenix Ascent Gaming shows a neural rendering experiment during a mission in Rhodes. GameGPU reports changes to lighting and textures, alongside potential performance costs. This is not an official Rockstar or NVIDIA update; compatibility and performance have not been independently confirmed."
        ]
      }
    },
    "editionSize": 6
  },
  {
    "id": "god-of-war-ascension-ps5-demo",
    "date": "2026-12-25",
    "image": "https://images.pushsquare.com/screenshots/40377/large.jpg",
    "source": {
      "name": "GameGPU / Michele Media · 25/12",
      "url": "https://en.gamegpu.com/news/zhelezo/god-of-war-ascension-poluchila-rozhdestvenskij-bild-dlya-vzlomannoj-ps5-s-fsr-i-60-fps"
    },
    "text": {
      "es": {
        "title": "God of War: Ascension muestra una prueba no oficial en PS5 con FSR",
        "body": [
          "GameGPU recoge una demostración de Michele Media en una PS5 modificada, con resolución de 1080p y reescalado mediante FSR. Aunque el proyecto apunta a 60 FPS, varias escenas de la prueba registran alrededor de 42 FPS. No se trata de una remasterización oficial ni de un lanzamiento comercial. Imagen ilustrativa del juego original de PS3."
        ]
      },
      "en": {
        "title": "God of War: Ascension showcased in an unofficial PS5 test with FSR",
        "body": [
          "GameGPU reports a demonstration by Michele Media on a modified PS5, running at 1080p with FSR upscaling. Although the project targets 60 FPS, several scenes in the test show around 42 FPS. This is neither an official remaster nor a commercial release. Illustrative image from the original PS3 game."
        ]
      }
    },
    "editionSize": 6
  },
  {
    "id": "aion-2-rmt-enforcement-navidad",
    "date": "2026-12-25",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3393110/header.jpg",
    "source": {
      "name": "NCSoft / Steam · 25/12",
      "url": "https://store.steampowered.com/news/app/3393110/view/478108116433504768"
    },
    "text": {
      "es": {
        "title": "AION 2 intensifica las sanciones contra el comercio ilegal",
        "body": [
          "NCSoft ha publicado una actualización sobre sus medidas contra la compraventa de bienes del juego por dinero real. El equipo quiere acelerar la detección de infracciones y contempla nuevas sanciones según la gravedad y el historial de cada cuenta. También desarrolla restricciones de acceso a Abyss y Arena para cuentas con saldo negativo de Kina."
        ]
      },
      "en": {
        "title": "AION 2 steps up enforcement against real-money trading",
        "body": [
          "NCSoft has issued an update on its measures against real-money trading. The team aims to identify violations faster and may apply further sanctions based on severity and account history. It is also developing restrictions on Abyss and Arena access for accounts with negative Kina balances."
        ]
      }
    },
    "editionSize": 6
  },
  {
    "id": "path-of-exile-2-mystery-box-navidad",
    "date": "2026-12-25",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2694490/header.jpg",
    "source": {
      "name": "Grinding Gear Games / Titanquisitor · 24/12",
      "url": "https://titanquisitor.com/2026/12/24/path-of-exile-2-free-christmas-mystery-box-2026/"
    },
    "text": {
      "es": {
        "title": "Path of Exile 2 regala una caja de cosméticos por Navidad",
        "body": [
          "Grinding Gear Games anunció el 24 de diciembre una caja gratuita Conquerors of Wraeclast para cuentas creadas antes de ese día. Para reclamarla hay que abrir la tienda de microtransacciones dentro del juego. La promoción termina el 8 de enero de 2027."
        ]
      },
      "en": {
        "title": "Path of Exile 2 gives away a Christmas cosmetics box",
        "body": [
          "Grinding Gear Games announced a free Conquerors of Wraeclast Mystery Box on December 24 for accounts created before that date. Open the in-game microtransaction shop to claim it. The promotion ends January 8, 2027."
        ]
      }
    },
    "editionSize": 6
  },
  {
    "id": "persona-4-revival-wishlists",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2963950/header.jpg",
    "source": {
      "name": "Final Weapon · 23/12",
      "url": "https://finalweapon.net/2026/12/23/persona-4-revival-surpasses-2-million-wishlists-and-reveals-new-costumes/"
    },
    "text": {
      "es": {
        "title": "Persona 4 Revival supera los dos millones de listas de deseos",
        "body": [
          "Atlus celebra la cifra con una ilustración de Margaret y un nuevo tráiler de vestimentas. No se trata de ventas, sino de registros de interés."
        ]
      },
      "en": {
        "title": "Persona 4 Revival surpasses two million wishlists",
        "body": [
          "Atlus celebrates the milestone with a Margaret illustration and a new costume trailer. The figure represents wishlists, not sales."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "jurassic-park-survival-development",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2208810/header.jpg",
    "source": {
      "name": "GamerBraves · 24/12",
      "url": "https://www.gamerbraves.com/saber-interactive-says-jurassic-park-survival-is-taking-so-long-because-it-has-to-blow-people-away/"
    },
    "text": {
      "es": {
        "title": "Jurassic Park: Survival sigue en desarrollo",
        "body": [
          "El responsable de Saber Interactive explica que el proyecto ha necesitado tiempo de experimentación y prototipos. La aventura sigue sin fecha de lanzamiento anunciada."
        ]
      },
      "en": {
        "title": "Jurassic Park: Survival remains in development",
        "body": [
          "Saber Interactive's CEO explains that the project has required considerable experimentation and prototyping. A release date has not been announced."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "spongebob-switch2-rumor",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1282150/header.jpg",
    "source": {
      "name": "Vandal / billbil-kun · 23/12",
      "url": "https://vandal.elespanol.com/noticia/2026357014/se-filtran-dos-juegos-de-bob-esponja-para-switch-2-llegaran-pronto-pero-el-formato-fisico-es-de-tarjetas-llave/"
    },
    "text": {
      "es": {
        "title": "Rumor: dos juegos de Bob Esponja llegarían a Switch 2",
        "body": [
          "Una filtración apunta a versiones nativas de Battle for Bikini Bottom – Rehydrated y The Cosmic Shake para 2027, posiblemente en tarjetas llave. THQ Nordic no lo ha confirmado."
        ]
      },
      "en": {
        "title": "Rumor: two SpongeBob games may come to Switch 2",
        "body": [
          "A leak suggests native versions of Battle for Bikini Bottom – Rehydrated and The Cosmic Shake in 2027, potentially on Game-Key Cards. THQ Nordic has not confirmed the report."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "raiden-dx-console-archives",
    "date": "2026-12-24",
    "image": "https://www.gematsu.com/wp-content/uploads/2026/12/Console-Archives-Raiden-DX_12-23-26-320x180.jpg",
    "source": {
      "name": "Gematsu / Hamster",
      "url": "https://www.gematsu.com/2026/12/console-archives-raiden-dx-launches-december-24"
    },
    "text": {
      "es": {
        "title": "Raiden DX regresa en PS5 y Switch 2",
        "body": [
          "Hamster fecha para hoy la recuperación del matamarcianos de 1997 mediante Console Archives. Incluye ajustes de pantalla y opciones de guardado."
        ]
      },
      "en": {
        "title": "Raiden DX returns on PS5 and Switch 2",
        "body": [
          "Hamster schedules the 1997 shooter for release today through Console Archives, with screen settings and save options."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "raiden-fighters-remix-pc",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/4942400/header.jpg",
    "source": {
      "name": "Steam / H2 Interactive",
      "url": "https://store.steampowered.com/app/4942400/RAIDEN_FIGHTERS_REMIX_COLLECTION/"
    },
    "text": {
      "es": {
        "title": "Raiden Fighters Remix Collection llega a PC",
        "body": [
          "La recopilación de tres clásicos arcade tiene previsto su estreno hoy en Steam, con música remezclada y opciones modernas de visualización."
        ]
      },
      "en": {
        "title": "Raiden Fighters Remix Collection comes to PC",
        "body": [
          "The collection of three arcade classics is scheduled to arrive on Steam today, with remixed music and modern display options."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "gaiapolis-arcade-archives",
    "date": "2026-12-24",
    "image": "https://www.gematsu.com/wp-content/uploads/2026/12/Arcade-Archives-Gaiapolis_12-23-6-320x180.jpg",
    "source": {
      "name": "Gematsu / Hamster",
      "url": "https://www.gematsu.com/2026/12/arcade-archives-gaiapolis-launches-december-24"
    },
    "text": {
      "es": {
        "title": "Gaiapolis vuelve a las consolas",
        "body": [
          "El clásico de acción de Konami de 1993 tiene previsto regresar hoy a PS5, Xbox Series, Switch 2, PS4 y Switch mediante Arcade Archives."
        ]
      },
      "en": {
        "title": "Gaiapolis returns to consoles",
        "body": [
          "Konami's 1993 action classic is scheduled to return today on PS5, Xbox Series, Switch 2, PS4 and Switch through Arcade Archives."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "die-in-the-dungeon-xbox",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2026820/header.jpg",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/18/next-week-on-xbox-new-games-for-december-21-to-25/"
    },
    "text": {
      "es": {
        "title": "Die in the Dungeon se estrena en Xbox",
        "body": [
          "El calendario de Xbox sitúa hoy el lanzamiento del roguelite de estrategia por turnos que sustituye las cartas por dados, con Xbox Play Anywhere."
        ]
      },
      "en": {
        "title": "Die in the Dungeon launches on Xbox",
        "body": [
          "Xbox's schedule lists today's release of the turn-based strategy roguelite that replaces cards with dice, with Xbox Play Anywhere."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "sword-flinger-switch",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/4474400/header.jpg",
    "source": {
      "name": "Games Press / TOM CREATE",
      "url": "https://www.gamespress.com/A-Weapon-Throwing-Roguelite-with-Chain-Attacks"
    },
    "text": {
      "es": {
        "title": "Sword Flinger llega a Nintendo Switch",
        "body": [
          "El roguelite de acción basado en lanzar armas y encadenar rebotes tiene previsto su estreno europeo hoy, acompañado de una demo gratuita."
        ]
      },
      "en": {
        "title": "Sword Flinger comes to Nintendo Switch",
        "body": [
          "The weapon-throwing action roguelite built around chained ricochets is scheduled to launch in Europe today alongside a free demo."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "little-recollector-pc",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3888480/header.jpg",
    "source": {
      "name": "Gematsu / Steam",
      "url": "https://www.gematsu.com/2026/11/little-re-collector-launches-december-24-for-pc-later-for-switch"
    },
    "text": {
      "es": {
        "title": "Little Re-collector prepara su estreno en PC",
        "body": [
          "La aventura de plataformas y búsqueda de tesoros tiene previsto llegar hoy a Steam. Hay una demo y una versión para Switch anunciada sin fecha."
        ]
      },
      "en": {
        "title": "Little Re-collector prepares for its PC debut",
        "body": [
          "The treasure-hunting platform adventure is scheduled to reach Steam today. A demo is available and a Switch version is planned without a release date."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "blood-axe-early-access",
    "date": "2026-12-24",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/5526900/header.jpg",
    "source": {
      "name": "Steam",
      "url": "https://store.steampowered.com/app/5526900/Blood_Axe/"
    },
    "text": {
      "es": {
        "title": "Blood Axe prepara su acceso anticipado",
        "body": [
          "Steam fecha para hoy el acceso anticipado de este RPG de acción en tercera persona inspirado en la mitología nórdica. El anuncio japonés indica el 25 de diciembre por diferencia horaria."
        ]
      },
      "en": {
        "title": "Blood Axe prepares for early access",
        "body": [
          "Steam lists today's early access release of this third-person action RPG inspired by Norse mythology. The Japanese announcement lists December 25 due to the time difference."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "silksong-steelslayer",
    "date": "2026-12-23",
    "image": "https://i.ytimg.com/vi/CEJm5_Rj8VY/hqdefault.jpg",
    "source": {
      "name": "Team Cherry · 22/12",
      "url": "https://www.youtube.com/watch?v=CEJm5_Rj8VY"
    },
    "text": {
      "es": {
        "title": "Silksong anuncia su segunda expansión gratuita",
        "body": [
          "Team Cherry prepara Steelslayer para 2027, con nuevos jefes, herramientas y música. Será gratuita para todos los jugadores."
        ]
      },
      "en": {
        "title": "Silksong announces its second free expansion",
        "body": [
          "Team Cherry is preparing Steelslayer for 2027, with new bosses, tools and music. It will be free for all players."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "lords-three-million",
    "date": "2026-12-23",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1501750/header.jpg",
    "source": {
      "name": "Noisy Pixel · 22/12",
      "url": "https://noisypixel.net/lords-of-the-fallen-three-million-sales-nine-million-players/"
    },
    "text": {
      "es": {
        "title": "Lords of the Fallen supera los tres millones de copias",
        "body": [
          "CI Games anunció el 22 de diciembre más de tres millones de ventas y nueve millones de jugadores. La secuela está prevista para el 29 de abril de 2027."
        ]
      },
      "en": {
        "title": "Lords of the Fallen surpasses three million sales",
        "body": [
          "CI Games announced over three million sales and nine million players on December 22. The sequel is scheduled for April 29, 2027."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "requiem-echoes-steam",
    "date": "2026-12-23",
    "image": "https://i.ytimg.com/vi/vaRgPK7ZuRs/hqdefault.jpg",
    "source": {
      "name": "Steam / Capcom",
      "url": "https://store.steampowered.com/app/5857750/Resident_Evil_Requiem_Echoes_of_Spencer/"
    },
    "text": {
      "es": {
        "title": "Resident Evil Requiem: Echoes of Spencer abre reservas en Steam",
        "body": [
          "La ficha estadounidense muestra un precio de 9,99 dólares. Capcom anuncia el 19 de marzo de 2027 en su tráiler, mientras Steam muestra el día 18. El precio español no se ha comprobado."
        ]
      },
      "en": {
        "title": "Resident Evil Requiem: Echoes of Spencer preorders on Steam",
        "body": [
          "The US listing shows a $9.99 price. Capcom announces March 19, 2027 in its trailer, while Steam displays March 18. Spanish pricing has not been verified."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "nintendo-playstation-files",
    "date": "2026-12-23",
    "image": "",
    "source": {
      "name": "Notebookcheck · 23/12",
      "url": "https://www.notebookcheck.net/The-Nintendo-PlayStation-s-SDK-and-BIOS-may-finally-be-preserved-after-a-surprise-hard-drive-discovery.1486888.0.html"
    },
    "text": {
      "es": {
        "title": "Posible hallazgo histórico de archivos de Nintendo PlayStation",
        "body": [
          "Josh Fairhurst afirma que unas copias de seguridad contienen una BIOS, un SDK y código de juegos del prototipo. Notebookcheck advierte que todavía falta autenticar los archivos de forma independiente."
        ]
      },
      "en": {
        "title": "Potential historic Nintendo PlayStation files discovery",
        "body": [
          "Josh Fairhurst claims backups contain a BIOS, SDK and game code for the prototype. Notebookcheck notes that independent authentication is still pending."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "13z-january-release",
    "date": "2026-12-23",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2348250/header.jpg",
    "source": {
      "name": "JF Games PR / Steam",
      "url": "https://store.steampowered.com/app/2348250/13Z_The_Zodiac_Trials/"
    },
    "text": {
      "es": {
        "title": "13Z: The Zodiac Trials llegará el 14 de enero",
        "body": [
          "El comunicado recibido por CriticGaming confirma el lanzamiento del roguelike de acción el 14 de enero de 2027. Ofrece cooperativo en línea para cuatro jugadores y demo en Steam y PS5."
        ]
      },
      "en": {
        "title": "13Z: The Zodiac Trials launches January 14",
        "body": [
          "A press release received by CriticGaming confirms the action roguelike launches January 14, 2027. It offers four-player online co-op and demos on Steam and PS5."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "warhounds-xbox",
    "date": "2026-12-23",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3929470/header.jpg",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/18/next-week-on-xbox-new-games-for-december-21-to-25/"
    },
    "text": {
      "es": {
        "title": "Warhounds llega a Xbox Series y Microsoft Store",
        "body": [
          "Xbox Wire fecha el estreno para el 23 de diciembre. El título táctico por turnos ya estaba disponible en Steam desde agosto de 2026."
        ]
      },
      "en": {
        "title": "Warhounds arrives on Xbox Series and Microsoft Store",
        "body": [
          "Xbox Wire lists December 23 as the release date. The turn-based tactics game has been available on Steam since August 2026."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "infernal-reaper-xbox",
    "date": "2026-12-23",
    "image": "",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/18/next-week-on-xbox-new-games-for-december-21-to-25/"
    },
    "text": {
      "es": {
        "title": "Infernal Reaper se estrena en Xbox y Windows",
        "body": [
          "El calendario oficial de Xbox sitúa hoy el lanzamiento de este plataformas de acción pixel art con combates de guadaña y mazmorras."
        ]
      },
      "en": {
        "title": "Infernal Reaper launches on Xbox and Windows",
        "body": [
          "The official Xbox schedule lists today's launch of this pixel-art action platformer featuring scythe combat and dungeons."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "merge-match-march-xbox",
    "date": "2026-12-23",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3764410/header.jpg",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/18/next-week-on-xbox-new-games-for-december-21-to-25/"
    },
    "text": {
      "es": {
        "title": "Merge Match March amplía su disponibilidad a Xbox",
        "body": [
          "El RPG de puzles y estrategia llega hoy a Xbox y Windows mediante Xbox Play Anywhere. Ya estaba disponible en Steam y Switch desde octubre de 2025."
        ]
      },
      "en": {
        "title": "Merge Match March expands to Xbox",
        "body": [
          "The puzzle strategy RPG arrives today on Xbox and Windows via Xbox Play Anywhere. It was already available on Steam and Switch since October 2025."
        ]
      }
    },
    "editionSize": 8
  },
  {
    "id": "gta-vi-ken-levine-immersion",
    "date": "2026-12-21",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121717144422_1.jpg",
    "source": {
      "name": "Destructoid — entrevista de IGN",
      "url": "https://www.destructoid.com/ken-levine-says-gta-6-is-innovative-but-says-most-studios-lack-money-to-innovate/"
    },
    "text": {
      "es": {
        "title": "Ken Levine elogia la inmersión de GTA VI",
        "body": [
          "En una entrevista con IGN recogida el 20 de diciembre, el creador de BioShock y Judas destaca la inmersión de GTA VI y considera que transmite un auténtico salto generacional. También subraya la importancia de asumir riesgos creativos. No es un anuncio de Rockstar sobre nuevos contenidos."
        ]
      },
      "en": {
        "title": "Ken Levine praises GTA VI's immersion",
        "body": [
          "In an IGN interview covered on December 20, the creator of BioShock and Judas praised GTA VI's immersion and said it feels like a genuine generational leap. He also stressed the importance of creative risks. This is not a Rockstar announcement about new content."
        ]
      }
    },
    "editionSize": 10
  },
  {
    "id": "007-first-light-sequel-film-independence",
    "date": "2026-12-21",
    "image": "https://i.ytimg.com/vi/jfRZRwu4aEc/hqdefault.jpg",
    "source": {
      "name": "Variety — entrevista con IO Interactive",
      "url": "https://tech.yahoo.com/gaming/articles/007-first-light-sequel-announced-150215821.html"
    },
    "text": {
      "es": {
        "title": "La secuela de 007 First Light mantendrá su propio universo",
        "body": [
          "En una entrevista publicada el 18 de diciembre, Hakan Abrak explica que la nueva aventura de IO Interactive tendrá una historia independiente de la próxima película de James Bond. La secuela está confirmada, pero todavía no tiene fecha de lanzamiento anunciada."
        ]
      },
      "en": {
        "title": "007 First Light sequel will retain its own universe",
        "body": [
          "In an interview published on December 18, Hakan Abrak explained that IO Interactive's new adventure will feature a storyline separate from the next James Bond film. The sequel is confirmed, but no release date has been announced."
        ]
      }
    }
  },
  {
    "id": "xbox-elite-series-3-faceplates",
    "date": "2026-12-21",
    "image": "https://static.tweaktown.com/news/1/1/113926_1_xbox-elite-controller-series-3-specs-leak-via-the-official-design-lab_full.jpg",
    "source": {
      "name": "The Verge — filtración",
      "url": "https://www.theverge.com/tech/1060167/microsoft-xbox-elite-3-controller-gamepad-leak-customizable-faceplate"
    },
    "text": {
      "es": {
        "title": "Nuevas filtraciones del Xbox Elite Controller Series 3",
        "body": [
          "Las imágenes difundidas el 21 de diciembre apuntan a placas frontales intercambiables y distintas opciones de personalización. Microsoft no ha presentado oficialmente el mando; las imágenes y características filtradas pueden cambiar."
        ]
      },
      "en": {
        "title": "New Xbox Elite Controller Series 3 leaks",
        "body": [
          "Images reported on December 21 suggest interchangeable faceplates and multiple customization options. Microsoft has not officially unveiled the controller, and the leaked designs and features may change."
        ]
      }
    }
  },
  {
    "id": "epic-games-ai-training-terms",
    "date": "2026-12-21",
    "image": "https://cdn1.epicgames.com/offer/fn/FNBR_40-40_C7S2_Venison_EGS_Launcher_Blade_1200x1600_1200x1600-858fcbb83fb34b6ea6cb558a07fa4b7c",
    "source": {
      "name": "AOF.gg — información sobre las nuevas condiciones",
      "url": "https://www.aof.gg/news/119913"
    },
    "text": {
      "es": {
        "title": "Epic Games restringirá el uso de sus juegos para entrenar IA",
        "body": [
          "Según la información publicada el 20 de diciembre sobre las nuevas condiciones de servicio, Epic restringirá el uso de código y contenido extraído de sus productos para entrenar IA generativa. La actualización está prevista para el 21 de enero de 2027."
        ]
      },
      "en": {
        "title": "Epic Games to restrict use of its games for AI training",
        "body": [
          "According to reporting on December 20 about the updated terms of service, Epic will restrict using code and content extracted from its products to train generative AI. The update is scheduled for January 21, 2027."
        ]
      }
    }
  },
  {
    "id": "destiny-rising-end-of-service",
    "date": "2026-12-21",
    "image": "https://r.res.easebar.com/pic/20250828/77f70085-5af7-40ed-8337-440c04c713b9.jpeg",
    "source": {
      "name": "Forbes — información de NetEase",
      "url": "https://tech.yahoo.com/gaming/articles/destiny-rising-dead-don-t-135312576.html"
    },
    "text": {
      "es": {
        "title": "Destiny: Rising anuncia el cierre de sus servidores",
        "body": [
          "NetEase ha anunciado el fin del servicio del shooter para móviles. Los servidores cerrarán el 21 de febrero de 2027 a las 23:00 hora del Pacífico (22 de febrero a las 08:00 en España peninsular). Los nuevos registros y las compras internas se han desactivado."
        ]
      },
      "en": {
        "title": "Destiny: Rising announces server shutdown",
        "body": [
          "NetEase has announced the end of service for its mobile shooter. Servers will close on February 21, 2027 at 11 pm Pacific time (February 22 at 07:00 UTC). New registrations and in-game purchases have been disabled."
        ]
      }
    }
  },
  {
    "id": "hooded-horse-strategy-collaboration",
    "date": "2026-12-21",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1363080/header.jpg",
    "source": {
      "name": "AUTOMATON WEST — entrevista",
      "url": "https://automaton-media.com/en/interviews/how-has-hooded-horse-found-success-on-steam-we-talk-to-the-publisher-of-million-sellers-like-against-the-storm-and-manor-lords/"
    },
    "text": {
      "es": {
        "title": "Hooded Horse defiende la colaboración entre estudios de estrategia",
        "body": [
          "En una entrevista publicada el 19 de diciembre, los responsables de la editora de Manor Lords explican que el éxito de otros juegos de estrategia puede atraer a nuevos jugadores al género y beneficiar al conjunto de estudios. La entrevista se realizó durante el Tokyo Game Show."
        ]
      },
      "en": {
        "title": "Hooded Horse champions collaboration across strategy games",
        "body": [
          "In an interview published on December 19, the Manor Lords publisher's executives explained that successful strategy games can bring new players into the genre and benefit other studios. The interview took place during Tokyo Game Show."
        ]
      }
    }
  },
  {
    "id": "cliff-bleszinski-ai-debate",
    "date": "2026-12-21",
    "image": "https://xboxwire.thesourcemediaassets.com/sites/5/GearsofWarEDay_KeyArt_Horizontal_1920x1080-a758ce2e49f25afea60b-1900x1080.jpg",
    "source": {
      "name": "Vandal — declaraciones en X",
      "url": "https://vandal.elespanol.com/noticia/2026352006/el-creador-de-gears-of-war-cree-que-a-los-jugadores-les-dara-igual-que-se-use-ia-si-el-juego-es-bueno/"
    },
    "text": {
      "es": {
        "title": "El creador de Gears of War reabre el debate sobre la IA",
        "body": [
          "Cliff Bleszinski considera que el éxito de Defilade podría reflejar un cambio de actitud de los jugadores hacia la IA. Sus declaraciones del 16 de diciembre fueron recogidas por Vandal el día 18. Se trata de una valoración personal, no de un consenso de la industria."
        ]
      },
      "en": {
        "title": "Gears of War creator reignites the AI debate",
        "body": [
          "Cliff Bleszinski suggests Defilade's success may reflect changing attitudes toward AI among players. His December 16 comments were covered by Vandal on December 18. This is his personal assessment, not an industry consensus."
        ]
      }
    }
  },
  {
    "id": "europa-universalis-history-edition",
    "date": "2026-12-21",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3450310/header.jpg",
    "source": {
      "name": "Relic Runners / Paradox — comunicado",
      "url": "https://www.gamespress.com/de/Relic-Runners-and-Paradox-Interactive-announce-Europa-Universalis-Hist"
    },
    "text": {
      "es": {
        "title": "Europa Universalis presenta una colección de 249 euros sin el juego",
        "body": [
          "Relic Runners y Paradox anunciaron el 17 de diciembre la History Edition para celebrar los 25 años de la franquicia. El conjunto de artículos de coleccionismo está disponible en reserva por 249 euros y no incluye el videojuego. Imagen ilustrativa de Europa Universalis V."
        ]
      },
      "en": {
        "title": "Europa Universalis unveils a €249 collector's set without the game",
        "body": [
          "Relic Runners and Paradox announced the History Edition on December 17 to celebrate the franchise's 25th anniversary. The merchandise set is available to preorder for €249 and does not include the game. Illustrative image from Europa Universalis V."
        ]
      }
    }
  },
  {
    "id": "spgp-rozz-games-ai-clone",
    "date": "2026-12-21",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2459860/header.jpg",
    "source": {
      "name": "Unboxholics — declaraciones de Rozz Games",
      "url": "https://unboxholics.com/en/news/gaming/141079-game-dev-quits-after-chatgpt-clones-5-year-project-in-20-mins"
    },
    "text": {
      "es": {
        "title": "Rincón Indie: un desarrollador anuncia su retirada tras un presunto clon con IA",
        "body": [
          "Rozz Games anunció el 18 de diciembre que planea abandonar el desarrollo de videojuegos en febrero de 2027, tras completar SPGP Super Polygon Grand Prix. El creador vincula su decisión a la aparición de un supuesto clon generado con IA. Prevé mantener el soporte del juego."
        ]
      },
      "en": {
        "title": "Indie Corner: developer announces departure after alleged AI clone",
        "body": [
          "Rozz Games announced on December 18 that he plans to leave game development in February 2027 after finishing SPGP Super Polygon Grand Prix. The developer links his decision to an alleged AI-generated clone and expects to continue supporting the game."
        ]
      }
    }
  },
  {
    "id": "epic-demonic-mahjong-december-21",
    "date": "2026-12-21",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3444020/header.jpg",
    "source": {
      "name": "GameDeals — promoción comunicada por usuarios",
      "url": "https://www.reddit.com/r/GameDeals/comments/1yqacub/epic_games_demonic_mahjong_100_off_free/"
    },
    "text": {
      "es": {
        "title": "Rincón Indie: Epic Games ofrece Demonic Mahjong gratis",
        "body": [
          "Usuarios de la Epic Games Store informan de que el roguelike de estrategia inspirado en el mahjong es el regalo navideño del 21 de diciembre, disponible durante 24 horas. Consulta la tienda oficial antes de reclamarlo: https://store.epicgames.com/free-games. La disponibilidad puede variar según la región."
        ]
      },
      "en": {
        "title": "Indie Corner: Epic Games offers Demonic Mahjong for free",
        "body": [
          "Epic Games Store users report that the mahjong-inspired strategy roguelike is the December 21 holiday giveaway, available for 24 hours. Check the official store before claiming: https://store.epicgames.com/free-games. Availability may vary by region."
        ]
      }
    }
  },
  {
    "id": "gta-vi-online-crossplay-rumor",
    "date": "2026-12-21",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121717144422_1.jpg",
    "source": {
      "name": "VICE — rumor no confirmado",
      "url": "https://www.vice.com/en/article/gta-6-online-crossplay-ps5-xbox-datamine/"
    },
    "text": {
      "es": {
        "title": "GTA VI Online: surgen rumores sobre el juego cruzado",
        "body": [
          "Una supuesta extracción de datos de Xbox difundida el 20 de diciembre apunta a posibles funciones de juego cruzado entre PS5 y Xbox Series. Rockstar no ha confirmado esta información ni anunciado una fecha para el multijugador. Las referencias en archivos no garantizan que la función llegue al producto final."
        ]
      },
      "en": {
        "title": "GTA VI Online: crossplay rumors surface",
        "body": [
          "An alleged Xbox datamine shared on December 20 points to possible crossplay between PS5 and Xbox Series consoles. Rockstar has not confirmed the claim or announced a multiplayer release date. References in game files do not guarantee a feature will ship."
        ]
      }
    }
  },
  {
    "id": "armatus-launch-trailer-january-2027",
    "date": "2026-12-21",
    "image": "https://i.ytimg.com/vi/harPcXOrScc/hqdefault.jpg",
    "source": {
      "name": "Counterplay Games / Fictions — comunicado",
      "url": "https://www.gamespress.com/uk-UA/Fight-Perish-and-Prevail-in-Armatus-Launch-Trailer"
    },
    "text": {
      "es": {
        "title": "Armatus muestra su tráiler de lanzamiento antes de llegar en enero",
        "body": [
          "Counterplay Games y Fictions presentaron el 16 de diciembre el tráiler de su shooter roguelite en tercera persona. Llegará el 7 de enero de 2027 a PC, PS5, Xbox Series y Nintendo Switch 2, también disponible desde el primer día en Xbox Game Pass."
        ]
      },
      "en": {
        "title": "Armatus unveils its launch trailer ahead of January release",
        "body": [
          "Counterplay Games and Fictions released the launch trailer for their third-person roguelite shooter on December 16. It launches January 7, 2027 for PC, PS5, Xbox Series and Nintendo Switch 2, with day-one Xbox Game Pass availability."
        ]
      }
    }
  },
  {
    "id": "modern-warfare-4-free-trial-final-day",
    "date": "2026-12-21",
    "image": "https://i.ytimg.com/vi/HvL6mwhTRGY/hqdefault.jpg",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/17/free-play-days-12-16-2026/"
    },
    "text": {
      "es": {
        "title": "Último día para probar gratis Call of Duty: Modern Warfare 4",
        "body": [
          "La prueba gratuita iniciada el 18 de diciembre termina hoy. Ofrece una selección de modos multijugador, DMZ y las primeras misiones de campaña. Xbox sitúa el final a las 19:00 en España peninsular."
        ]
      },
      "en": {
        "title": "Last day to try Call of Duty: Modern Warfare 4 for free",
        "body": [
          "The free trial that began December 18 ends today. It includes a selection of multiplayer modes, DMZ and the opening campaign missions. Xbox lists the end time as 10 am PT (18:00 UTC)."
        ]
      }
    }
  },
  {
    "id": "dragon-ball-xenoverse-3-late-2027",
    "date": "2026-12-21",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1857810/header.jpg",
    "source": {
      "name": "Bandai Namco — web oficial",
      "url": "https://www.bandainamcoent.com/games/dragon-ball-xenoverse-3"
    },
    "text": {
      "es": {
        "title": "Dragon Ball Xenoverse 3 llegará a finales de 2027",
        "body": [
          "Bandai Namco concreta la ventana de lanzamiento de la nueva entrega de Xenoverse para finales de 2027. El título está anunciado para PS5, Xbox Series X|S y PC. Todavía no dispone de un día de lanzamiento concreto."
        ]
      },
      "en": {
        "title": "Dragon Ball Xenoverse 3 is coming in late 2027",
        "body": [
          "Bandai Namco has narrowed the next Xenoverse game's release window to late 2027. It is announced for PS5, Xbox Series X|S and PC, with no specific launch day yet."
        ]
      }
    }
  },
  {
    "id": "bioshock-remake-ken-levine-role",
    "date": "2026-12-21",
    "image": "https://img.youtube.com/vi/pu-ofqVOFwU/maxresdefault.jpg",
    "source": {
      "name": "PC Gamer — entrevista de IGN",
      "url": "https://www.pcgamer.com/games/fps/ken-levine-says-hes-not-meaningfully-involved-with-the-bioshock-remake-but-im-psyched-to-check-it-out/"
    },
    "text": {
      "es": {
        "title": "Ken Levine aclara su participación en el remake de BioShock",
        "body": [
          "En declaraciones recogidas hoy por PC Gamer, el creador del BioShock original explica que su participación se limitó a una breve conversación con representantes de 2K acerca de posibles mejoras.",
          "Levine no forma parte activa del desarrollo del remake, aunque ha expresado su interés en probarlo. El proyecto está a cargo de Lightkeeper y Certain Affinity."
        ]
      },
      "en": {
        "title": "Ken Levine clarifies his involvement in the BioShock remake",
        "body": [
          "In comments covered today by PC Gamer, the original BioShock creator explains that his involvement was limited to a brief conversation with 2K representatives about possible improvements.",
          "Levine is not actively developing the remake, although he is interested in playing it. Lightkeeper and Certain Affinity are developing the project."
        ]
      }
    }
  },
  {
    "id": "raft-the-deep-expansion",
    "date": "2026-12-21",
    "image": "https://i.ytimg.com/vi/v_J1i9PC65k/hqdefault.jpg",
    "source": {
      "name": "Redbeet Interactive — anuncio oficial",
      "url": "https://store.steampowered.com/news/app/648800/view/618845604788830830"
    },
    "text": {
      "es": {
        "title": "Raft anuncia The Deep, su primera expansión",
        "body": [
          "Redbeet Interactive anunció el 18 de diciembre la primera expansión de Raft. The Deep llevará la supervivencia oceánica a las profundidades marinas y tiene previsto estrenarse a principios de 2027."
        ]
      },
      "en": {
        "title": "Raft announces The Deep, its first expansion",
        "body": [
          "Redbeet Interactive announced Raft's first expansion on December 18. The Deep takes the ocean survival experience beneath the waves and is scheduled for early 2027."
        ]
      }
    }
  },
  {
    "id": "epic-graveyard-keeper-december-20",
    "date": "2026-12-21",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/599140/header.jpg",
    "source": {
      "name": "Epic Games Store",
      "url": "https://store.epicgames.com/p/graveyard-keeper-fa5116"
    },
    "text": {
      "es": {
        "title": "Epic Games regala Graveyard Keeper hasta el lunes",
        "body": [
          "La tienda de Epic ha activado a las 17:00 de este domingo su siguiente regalo navideño: Graveyard Keeper, el simulador de gestión de cementerios de Lazy Bear Games publicado por tinyBuild.",
          "La ficha oficial confirma que se puede conseguir gratis para PC hasta el 21 de diciembre a las 17:00 en España peninsular (16:00 UTC). La promoción corresponde al juego base."
        ]
      },
      "en": {
        "title": "Epic Games offers Graveyard Keeper for free until Monday",
        "body": [
          "Epic activated its next holiday giveaway at 16:00 UTC on Sunday: Graveyard Keeper, the cemetery management simulation from Lazy Bear Games, published by tinyBuild.",
          "The official listing confirms that the base game is free to claim on PC until December 21 at 16:00 UTC."
        ]
      }
    }
  },
  {
    "id": "clutch-series-s-performance",
    "date": "2026-12-21",
    "image": "https://media.vandal.net/i/240x135/12-2026/16/202612161205674_1.jpg",
    "source": {
      "name": "Vandal — entrevista con Mike Brown",
      "url": "https://vandal.elespanol.com/noticia/2026353011/clutch-del-director-de-forza-horizon-5-no-funcionara-a-60-fps-en-xbox-series-s/"
    },
    "text": {
      "es": {
        "title": "Clutch apostará por los 30 FPS en Xbox Series S",
        "body": [
          "Maverick Games prioriza la calidad visual en Series S, mientras que PS5 y Xbox Series X tienen como objetivo 60 FPS. El juego de conducción está previsto para el 8 de marzo de 2027."
        ]
      },
      "en": {
        "title": "Clutch targets 30 FPS on Xbox Series S",
        "body": [
          "Maverick Games prioritises visual quality on Series S, while PS5 and Xbox Series X target 60 FPS. The driving game is scheduled for March 8, 2027."
        ]
      }
    }
  },
  {
    "id": "palworld-epic-fortnite-collaboration-cancelled",
    "date": "2026-12-21",
    "image": "https://cdn.getshifter.co/4cf51f4bd2c52300046e22057221adc8e88f21a9/uploads/2026/12/Palworld1.1_KV-1024x576.png",
    "source": {
      "name": "PC Gamer — comunicado de Epic Games Store",
      "url": "https://www.pcgamer.com/software/platforms/we-messed-something-up-epic-says-as-it-removes-palworld-from-its-store-just-3-days-after-launch-and-cancels-a-planned-fortnite-crossover/"
    },
    "text": {
      "es": {
        "title": "Epic retira temporalmente Palworld y cancela su colaboración con Fortnite",
        "body": [
          "Epic comunicó el 18 de diciembre que no podía entregar los objetos cosméticos prometidos para Fortnite. Los compradores afectados recibirán el reembolso y conservarán Palworld sin coste. Epic afirma que el título regresará a su tienda, pero no ha explicado el motivo concreto del problema."
        ]
      },
      "en": {
        "title": "Epic temporarily pulls Palworld and cancels its Fortnite crossover",
        "body": [
          "Epic said on December 18 that it could not deliver the promised Fortnite cosmetics. Affected buyers will receive a refund and keep Palworld at no cost. Epic says the game will return to its store but has not explained the specific cause."
        ]
      }
    }
  },
  {
    "id": "gta-vi-whiplash-reported-legal-notices",
    "date": "2026-12-21",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121717144422_1.jpg",
    "source": {
      "name": "Notebookcheck — información no confirmada oficialmente",
      "url": "https://www.notebookcheck.net/GTA-6-PC-port-devs-receive-cease-and-desist-as-Take-Two-escalates-legal-demands.1483345.0.html"
    },
    "text": {
      "es": {
        "title": "Take-Two habría enviado requerimientos legales a desarrolladores de un port no oficial de GTA VI",
        "body": [
          "Según informaciones publicadas el 19 de diciembre, dos colaboradores de Project Whiplash habrían abandonado el proyecto tras recibir requerimientos legales atribuidos a Take-Two. La noticia se basa en comunicaciones del equipo recogidas por medios especializados.",
          "Por el momento, no consta una confirmación pública de Rockstar o Take-Two sobre estos requerimientos. Project Whiplash no es una versión oficial de GTA VI para PC."
        ]
      },
      "en": {
        "title": "Take-Two reportedly sends legal notices to unofficial GTA VI port developers",
        "body": [
          "According to reports published on December 19, two Project Whiplash contributors reportedly left the project after receiving legal notices attributed to Take-Two. The reports are based on communications from the team.",
          "There is no public confirmation of the notices from Rockstar or Take-Two at this time. Project Whiplash is not an official PC version of GTA VI."
        ]
      }
    }
  },
  {
    "id": "gta-vi-iran-distribution-ban",
    "date": "2026-12-20",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121717144422_1.jpg",
    "source": {
      "name": "MeriStation / Times of India",
      "url": "https://as.com/meristation/noticias/este-pais-prohibe-gta-6-por-incluir-drogas-desnudos-y-relaciones-no-convencionales-f202612-n/"
    },
    "text": {
      "es": {
        "title": "Irán prohíbe la distribución de GTA VI",
        "body": [
          "Medios internacionales informan este 20 de diciembre de que las autoridades iraníes han prohibido la venta y distribución del juego de Rockstar por su contenido adulto.",
          "La medida afecta al mercado iraní. No modifica la disponibilidad del juego en España ni supone un anuncio sobre su versión de PC."
        ]
      },
      "en": {
        "title": "Iran bans distribution of GTA VI",
        "body": [
          "International outlets report on December 20 that Iranian authorities have prohibited the sale and distribution of Rockstar's game over its adult content.",
          "The measure concerns the Iranian market. It does not change availability in Spain or announce a PC version."
        ]
      }
    }
  },
  {
    "id": "helldivers-2-stratagem-hellpod-rework",
    "date": "2026-12-20",
    "image": "https://cdn.mos.cms.futurecdn.net/Ezff6eq7GdhApmB5Dax2Zi.jpg",
    "source": {
      "name": "Arrowhead — blog de desarrollo en Steam",
      "url": "https://store.steampowered.com/news/app/553850/view/435323919973482938?l=english"
    },
    "text": {
      "es": {
        "title": "Helldivers 2 prepara cambios en las estratagemas y cápsulas de descenso",
        "body": [
          "Arrowhead ha explicado que los sistemas destinados a evitar aterrizajes problemáticos terminaron creando restricciones excesivas a medida que crecían los escenarios. PC Gamer recoge hoy los detalles de su blog de desarrollo.",
          "El estudio trabaja en mejorar la precisión de las estratagemas y el control de las cápsulas. Si una estratagema falla, el jugador recibirá una explicación y podrá volver a intentarlo sin esperar su recarga. Los cambios se esperan para febrero de 2027, no están disponibles todavía."
        ]
      },
      "en": {
        "title": "Helldivers 2 prepares stratagem and hellpod improvements",
        "body": [
          "Arrowhead explained that safeguards against problematic landings became excessively restrictive as maps grew. PC Gamer covered the developer blog today.",
          "The studio is improving stratagem accuracy and hellpod steering. Failed stratagems will explain the reason and reset their cooldown. The changes are expected in February 2027 and are not live yet."
        ]
      }
    }
  },
  {
    "id": "nxnative-switch2-mac-december-20",
    "date": "2026-12-20",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3159330/header.jpg",
    "source": {
      "name": "NxNative — seguimiento no oficial",
      "url": "https://nxnative.net/news/eight-games-assassins-creed-shadows-and-mario-galaxy-2"
    },
    "text": {
      "es": {
        "title": "NxNative amplía sus pruebas de Switch 2 en Mac con Assassin’s Creed Shadows y Super Mario Galaxy 2",
        "body": [
          "El seguimiento comunitario del proyecto informa hoy de ocho nuevas pruebas de juegos, dos de Switch 2. Super Mario Galaxy 2 alcanza 60 FPS a 1080p en las secuencias iniciales probadas.",
          "Assassin’s Creed Shadows consigue iniciar su secuencia de Kioto, pero se sitúa aproximadamente entre 8 y 16 FPS en esa sección en un Mac con M6. Se trata de resultados parciales de un proyecto no oficial, no de versiones comerciales de Mac ni de una garantía de compatibilidad completa."
        ]
      },
      "en": {
        "title": "NxNative expands Switch 2 testing on Mac with Assassin’s Creed Shadows and Super Mario Galaxy 2",
        "body": [
          "The community project tracker reports eight additional game tests today, including two Switch 2 titles. Super Mario Galaxy 2 reaches 60 FPS at 1080p in the opening sections tested.",
          "Assassin’s Creed Shadows reaches its Kyoto opening sequence, but runs at around 8–16 FPS there on an M6 Mac. These are partial results from an unofficial project, not commercial Mac releases or a guarantee of full compatibility."
        ]
      }
    }
  },
  {
    "id": "firestorm-totem-arts-launch",
    "date": "2026-12-20",
    "image": "https://cdn.mos.cms.futurecdn.net/UDvzxaYfosU5XZWqWJs2cR.png",
    "source": {
      "name": "PC Gamer / Totem Arts",
      "url": "https://www.pcgamer.com/games/fps/the-creators-of-command-and-conquer-renegade-x-just-released-a-free-follow-up-inspired-by-tiberian-sun-and-it-looks-spectacularly-ambitious/"
    },
    "text": {
      "es": {
        "title": "Firestorm, el sucesor gratuito de Renegade X, combina estrategia y acción",
        "body": [
          "Totem Arts lanzó el viernes 18 Firestorm, un proyecto de aficionados inspirado en Command & Conquer: Tiberian Sun, del que PC Gamer informa hoy.",
          "El juego combina combates en primera persona para 48 jugadores con construcción de bases, gestión de recursos y vehículos. Es gratuito y no cuenta con el respaldo oficial de Electronic Arts."
        ]
      },
      "en": {
        "title": "Firestorm, the free Renegade X follow-up, blends strategy and action",
        "body": [
          "Totem Arts released Firestorm on Friday, December 18, a fan project inspired by Command & Conquer: Tiberian Sun, covered by PC Gamer today.",
          "It combines 48-player first-person combat with base building, resource management and vehicles. It is free and is not officially endorsed by Electronic Arts."
        ]
      }
    }
  },
  {
    "id": "league-of-legends-aram-mayhem-stats",
    "date": "2026-12-20",
    "image": "https://cdn.mos.cms.futurecdn.net/ygEMii2HYzPDsGsg4s4tG6.jpg",
    "source": {
      "name": "PC Gamer / YearIn.LoL (estadísticas de terceros)",
      "url": "https://www.pcgamer.com/games/moba/dang-league-of-legends-players-sure-do-love-aram-mayehm/"
    },
    "text": {
      "es": {
        "title": "ARAM Mayhem supera los 496 millones de partidas según datos de terceros",
        "body": [
          "El recopilatorio anual de YearIn.LoL, recogido hoy por PC Gamer, contabiliza más de 496 millones de partidas de ARAM Mayhem en League of Legends, frente a unos 48,5 millones de ARAM convencional.",
          "Son cifras de una plataforma independiente y no estadísticas oficiales de Riot Games. El dato refleja la popularidad del modo dentro del conjunto analizado."
        ]
      },
      "en": {
        "title": "ARAM Mayhem surpasses 496 million matches according to third-party data",
        "body": [
          "The YearIn.LoL annual roundup, covered by PC Gamer today, counts more than 496 million ARAM Mayhem matches in League of Legends versus around 48.5 million regular ARAM matches.",
          "These are figures from an independent platform, not official Riot Games statistics. They reflect the mode's popularity within the dataset."
        ]
      }
    }
  },
  {
    "id": "megabonk-danidev-reveal",
    "date": "2026-12-20",
    "image": "https://cdn.mos.cms.futurecdn.net/48BpkAiiiMwcokqnQauHvN.jpg",
    "source": {
      "name": "Dani — vídeo original del 18 de diciembre",
      "url": "https://www.youtube.com/watch?v=-sGBeJfB8MU"
    },
    "text": {
      "es": {
        "title": "DaniDev confirma que es el creador de Megabonk",
        "body": [
          "El desarrollador ha revelado en un vídeo publicado el 18 de diciembre que estaba detrás del alias Vedinad, con el que lanzó Megabonk. PC Gamer y otros medios recogen hoy la historia.",
          "Su objetivo era comprobar si podía lograr un éxito sin aprovechar la audiencia que había acumulado como creador de contenido. Megabonk combina el formato de los roguelites de acción con escenarios tridimensionales."
        ]
      },
      "en": {
        "title": "DaniDev confirms he created Megabonk",
        "body": [
          "The developer revealed in a December 18 video that he was behind the Vedinad alias used to release Megabonk. PC Gamer and other outlets covered the story today.",
          "His goal was to see whether he could make a successful game without relying on his established audience. Megabonk combines action roguelite gameplay with three-dimensional environments."
        ]
      }
    }
  },
  {
    "id": "humble-handheld-verified-december-20",
    "date": "2026-12-20",
    "image": "https://www.notebookcheck.net/fileadmin/Notebooks/News/_nc5/Steam-Deck-OLED-sitting-on-a-table.jpg",
    "source": {
      "name": "Notebookcheck / Humble Bundle",
      "url": "https://www.notebookcheck.net/Humble-Bundle-offers-145-worth-of-Steam-Deck-friendly-games-for-15.1483875.0.html"
    },
    "text": {
      "es": {
        "title": "Humble Bundle ofrece siete juegos verificados para Steam Deck",
        "body": [
          "La nueva Handheld Verified Collection reúne siete títulos compatibles con Steam Deck, según la información publicada hoy. Incluye Legacy of Kain: Soul Reaver 1 & 2 Remastered, Little Rocket Lab y Shardpunk, entre otros.",
          "El paquete completo se anuncia por 14,99 dólares hasta el 9 de enero de 2027; el precio final puede variar según la región. Imagen ilustrativa de Steam Deck: Georgiy Lyamin (Unsplash)."
        ]
      },
      "en": {
        "title": "Humble Bundle offers seven Steam Deck Verified games",
        "body": [
          "The new Handheld Verified Collection includes seven Steam Deck-compatible titles, according to today's report. It includes Legacy of Kain: Soul Reaver 1 & 2 Remastered, Little Rocket Lab and Shardpunk, among others.",
          "The complete bundle is advertised at US$14.99 until January 9, 2027; regional pricing may vary. Illustrative Steam Deck image: Georgiy Lyamin (Unsplash)."
        ]
      }
    }
  },
  {
    "id": "vampire-party-free-last-day",
    "date": "2026-12-20",
    "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5711280/621a051d00730c1833ef5745e105aeb2fa2803b2/header.jpg?t=1797637102",
    "source": {
      "name": "Steam / poncle",
      "url": "https://store.steampowered.com/app/5711280/"
    },
    "text": {
      "es": {
        "title": "Último día para conseguir Vampire Party gratis en Steam",
        "body": [
          "Poncle, el estudio responsable de Vampire Survivors, lanzó el 18 de diciembre Vampire Party, un juego de acción de estética retro con partidas de hasta cuatro jugadores, tanto locales como en línea.",
          "La promoción de lanzamiento termina hoy, 20 de diciembre, a las 17:00 (hora peninsular española). Comprueba que el precio sea cero antes de añadirlo a tu cuenta."
        ]
      },
      "en": {
        "title": "Last day to claim Vampire Party for free on Steam",
        "body": [
          "Poncle, the studio behind Vampire Survivors, released Vampire Party on December 18. The retro-style action game supports up to four players in local or online matches.",
          "The launch giveaway ends today, December 20, at 16:00 UTC. Check that the price is zero before adding it to your account."
        ]
      }
    }
  },
  {
    "id": "epic-1000xresist-december-19",
    "date": "2026-12-20",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1675830/header.jpg",
    "source": {
      "name": "Epic Games Store",
      "url": "https://store.epicgames.com/p/1000xresist-fd0537?lang=pt"
    },
    "text": {
      "es": {
        "title": "Últimas horas para conseguir 1000xRESIST gratis en Epic Games Store",
        "body": [
          "La aventura narrativa de ciencia ficción es el regalo navideño de Epic Games Store desde el 19 de diciembre. La promoción finaliza hoy, 20 de diciembre, a las 17:00 (hora peninsular española).",
          "A esa hora se dará paso al siguiente juego misterioso. Comprueba el precio de la ficha antes de añadir el título a tu biblioteca."
        ]
      },
      "en": {
        "title": "Last chance to claim 1000xRESIST for free on Epic Games Store",
        "body": [
          "The narrative sci-fi adventure has been Epic Games Store's holiday giveaway since December 19. The promotion ends today, December 20, at 16:00 UTC.",
          "The next mystery game will be revealed at that time. Check the listing price before claiming the title."
        ]
      }
    }
  },
  {
    "id": "kotor-remake-story-faithful",
    "date": "2026-12-19",
    "image": "https://lumiere-a.akamaihd.net/v1/images/star-wars-knights-of-the-old-republic-remake-announceme_8a09ce07.jpeg?region=0%2C0%2C1600%2C900",
    "source": {
      "name": "Vandal — declaraciones del director",
      "url": "https://vandal.elespanol.com/noticia/2026353010/alivio-para-los-fans-de-star-wars-el-director-del-remake-de-kotor-asegura-que-la-historia-sera-fiel-al-original/"
    },
    "text": {
      "es": {
        "title": "KOTOR Remake mantendrá la esencia de la historia original",
        "body": [
          "Ivan Zorkic ha señalado que el nuevo Star Wars conservará la base narrativa del RPG clásico. El combate cambiará y todavía no hay una fecha de estreno confirmada."
        ]
      },
      "en": {
        "title": "KOTOR Remake will retain the original story’s essence",
        "body": [
          "Ivan Zorkic says the new Star Wars game will retain the classic RPG’s narrative foundations. Combat will change, and there is no confirmed release date yet."
        ]
      }
    }
  },
  {
    "id": "witcher-4-lady-gaga-character",
    "date": "2026-12-19",
    "image": "https://i.ytimg.com/vi/9m71sMCwWFU/hqdefault.jpg",
    "source": {
      "name": "Vandal — declaraciones de Philipp Weber",
      "url": "https://vandal.elespanol.com/noticia/2026353007/cd-projekt-responde-sobre-lady-gaga-en-the-witcher-4-el-personaje-siempre-es-lo-primero/"
    },
    "text": {
      "es": {
        "title": "CD Projekt explica la elección de Lady Gaga para The Witcher 4",
        "body": [
          "El director narrativo Philipp Weber afirma que Aurelia ya estaba definida antes de elegir a la cantante para interpretarla. El RPG mantiene su ventana prevista de 2028."
        ]
      },
      "en": {
        "title": "CD Projekt explains Lady Gaga’s casting in The Witcher 4",
        "body": [
          "Narrative director Philipp Weber says Aurelia was already defined before the singer was cast. The RPG remains targeted for 2028."
        ]
      }
    }
  },
  {
    "id": "gta-vi-filming-secrecy",
    "date": "2026-12-19",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121717144422_1.jpg",
    "source": {
      "name": "Vandal — declaraciones de Rafi Silver",
      "url": "https://vandal.elespanol.com/noticia/2026353002/nadie-dijo-que-era-un-gta-durante-el-rodaje-actor-de-gta-6-habla-del-secretismo-alrededor-del-juego/"
    },
    "text": {
      "es": {
        "title": "Un actor de GTA VI revela el secretismo del rodaje",
        "body": [
          "Rafi Silver, intérprete de Karim, ha explicado cómo Rockstar mantuvo en secreto la identidad del proyecto durante la producción. Sus declaraciones no constituyen un anuncio de nuevo contenido."
        ]
      },
      "en": {
        "title": "GTA VI actor describes the secrecy surrounding filming",
        "body": [
          "Rafi Silver, who plays Karim, has discussed how Rockstar kept the project’s identity secret during production. His comments do not announce any new content."
        ]
      }
    }
  },
  {
    "id": "rules-of-engagement-grey-state",
    "date": "2026-12-19",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3978820/header.jpg",
    "source": {
      "name": "Vandal / ficha de Steam",
      "url": "https://vandal.elespanol.com/noticia/2026353008/es-un-nuevo-shooter-de-extraccion-gratuito-y-promete-un-universo-de-pesadillas-asi-es-rules-of-engagement/"
    },
    "text": {
      "es": {
        "title": "Rules of Engagement prepara un shooter de extracción gratuito",
        "body": [
          "The Grey State combina extracción y terror con distintas clases de personajes. El equipo prepara pruebas para la comunidad; todavía no está disponible en Steam."
        ]
      },
      "en": {
        "title": "Rules of Engagement prepares a free-to-play extraction shooter",
        "body": [
          "The Grey State combines extraction gameplay and horror with different character classes. Community tests are planned; the game is not yet available on Steam."
        ]
      }
    }
  },
  {
    "id": "kingdom-come-2-castle-fan-mod",
    "date": "2026-12-19",
    "image": "https://media.vandal.net/i/240x135/12-2026/15/2026121517122886_1.jpg",
    "source": {
      "name": "Vandal — información sobre el mod",
      "url": "https://vandal.elespanol.com/noticia/2026353006/kingdom-come-deliverance-2-expande-mas-todavia-su-campana-principal-con-una-nueva-historia-hecha-por-fans/"
    },
    "text": {
      "es": {
        "title": "Kingdom Come: Deliverance II amplía su aventura con un mod",
        "body": [
          "Un proyecto de aficionados permite gestionar un castillo y conseguir nuevos títulos para Henry. Es contenido gratuito para PC, no una expansión oficial de Warhorse."
        ]
      },
      "en": {
        "title": "Kingdom Come: Deliverance II expands its adventure with a fan mod",
        "body": [
          "A fan project lets Henry manage a castle and earn new titles. It is free PC content, not an official Warhorse expansion."
        ]
      }
    }
  },
  {
    "id": "cyberpunk-reflex-2-community-mod",
    "date": "2026-12-19",
    "image": "https://media.vandal.net/i/240x135/12-2026/15/202612151722149_1.jpg",
    "source": {
      "name": "Vandal — información sobre el mod",
      "url": "https://vandal.elespanol.com/noticia/2026353005/cyberpunk-2077-sigue-rompiendo-techos-en-pc-ya-puedes-instalar-un-mod-que-anade-nvidia-reflex-2/"
    },
    "text": {
      "es": {
        "title": "Cyberpunk 2077 recibe una implementación no oficial de Reflex 2",
        "body": [
          "Un mod basado en ReShade busca reducir la latencia mediante NVIDIA Reflex 2. No es una actualización oficial y los resultados dependen del equipo y la configuración."
        ]
      },
      "en": {
        "title": "Cyberpunk 2077 receives unofficial Reflex 2 implementation",
        "body": [
          "A ReShade-based mod aims to reduce latency using NVIDIA Reflex 2. It is not an official update, and results depend on hardware and settings."
        ]
      }
    }
  },
  {
    "id": "elden-ring-path-tracing-community-mod",
    "date": "2026-12-19",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121712192095_1.jpg",
    "source": {
      "name": "Vandal — información sobre el mod",
      "url": "https://vandal.elespanol.com/noticia/2026353003/elden-ring-se-ve-ahora-mejor-que-nunca-ya-tiene-un-espectacular-mod-de-path-tracing-completo-en-tiempo-real/"
    },
    "text": {
      "es": {
        "title": "Elden Ring estrena un mod de path tracing",
        "body": [
          "El proyecto comunitario modifica la iluminación, los reflejos y las sombras de la versión de PC. Su uso debe limitarse al modo sin conexión; no es una mejora oficial de FromSoftware."
        ]
      },
      "en": {
        "title": "Elden Ring receives a community path tracing mod",
        "body": [
          "The community project changes lighting, reflections and shadows on PC. It should only be used offline; it is not an official FromSoftware upgrade."
        ]
      }
    }
  },
  {
    "id": "fallout-unity-fan-remake",
    "date": "2026-12-19",
    "image": "https://media.vandal.net/i/240x135/12-2026/17/2026121713854_1.jpg",
    "source": {
      "name": "Vandal — información sobre el proyecto",
      "url": "https://vandal.elespanol.com/noticia/2026353004/el-sueno-de-los-fans-fallout-unity-rehace-el-fallout-original-en-primera-persona-y-con-combate-en-tiempo-real/"
    },
    "text": {
      "es": {
        "title": "Fallout Unity reimagina el clásico en primera persona",
        "body": [
          "Un aficionado trabaja en una reinterpretación del Fallout de 1997 con Unity y combate en tiempo real. El proyecto no tiene fecha de lanzamiento ni es un remake oficial de Bethesda."
        ]
      },
      "en": {
        "title": "Fallout Unity reimagines the classic in first person",
        "body": [
          "A fan is working on a Unity reinterpretation of 1997’s Fallout with real-time combat. The project has no release date and is not an official Bethesda remake."
        ]
      }
    }
  },
  {
    "id": "onimusha-future-capcom",
    "date": "2026-12-18",
    "image": "https://cdn.mos.cms.futurecdn.net/P8znnaYBxpqbrs6dAgmAgH.jpg",
    "source": {
      "name": "GamesRadar+ — entrevista a Capcom",
      "url": "https://www.gamesradar.com/games/action/capcom-wanted-another-core-pillar-for-its-gaming-franchises-and-its-found-one-in-onimusha-way-of-the-sword-having-more-regular-releases-would-be-fantastic/"
    },
    "text": {
      "es": {
        "title": "Capcom quiere dar continuidad a Onimusha tras su éxito",
        "body": [
          "El director Satoru Nihei y el productor Akihito Kadowaki expresaron su interés en publicar nuevas entregas con mayor regularidad tras superar los dos millones de copias de Way of the Sword. No hay secuela anunciada."
        ]
      },
      "en": {
        "title": "Capcom hopes to continue Onimusha after its success",
        "body": [
          "Director Satoru Nihei and producer Akihito Kadowaki expressed interest in more regular releases after Way of the Sword surpassed two million copies. No sequel has been announced."
        ]
      }
    }
  },
  {
    "id": "playstation-2027-upcoming-games",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/A9yziN4Oxic/hqdefault.jpg",
    "source": {
      "name": "PlayStation — tráiler oficial",
      "url": "https://www.youtube.com/watch?v=A9yziN4Oxic"
    },
    "text": {
      "es": {
        "title": "PlayStation muestra sus grandes juegos de 2027",
        "body": [
          "Sony repasa próximos lanzamientos de PS5 en un nuevo vídeo, entre ellos God of War Laufey, Final Fantasy VII Revelation, Kingdom Hearts IV y Until Dawn 2."
        ]
      },
      "en": {
        "title": "PlayStation showcases its major 2027 games",
        "body": [
          "Sony highlights upcoming PS5 releases in a new video, including God of War Laufey, Final Fantasy VII Revelation, Kingdom Hearts IV and Until Dawn 2."
        ]
      }
    }
  },
  {
    "id": "xbox-halo-warcraft-skydance",
    "date": "2026-12-18",
    "image": "https://xboxwire.thesourcemediaassets.com/sites/2/2027/12/XBOX_SKYDANCE_BW_1920x1080_12_18_2026-ed84a57ed3b4cb590a6c-1600x900.jpg",
    "source": {
      "name": "Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/18/expanding-the-worlds-of-halo-and-warcraft-with-skydance/"
    },
    "text": {
      "es": {
        "title": "Xbox anuncia una película de Halo y una serie de Warcraft",
        "body": [
          "Microsoft amplía su colaboración con Skydance para desarrollar un largometraje de Halo y una serie de televisión de Warcraft. Esta última contará con Jonathan Nolan, Lisa Joy y Athena Wickham como productores ejecutivos. No se han anunciado fechas de estreno."
        ]
      },
      "en": {
        "title": "Xbox announces a Halo film and Warcraft series",
        "body": [
          "Microsoft is expanding its Skydance partnership to develop a Halo feature film and a Warcraft television series. Jonathan Nolan, Lisa Joy and Athena Wickham will executive produce the series. Release dates have not been announced."
        ]
      }
    }
  },
  {
    "id": "geforce-now-hdr10-plus",
    "date": "2026-12-18",
    "image": "https://img.global.news.samsung.com/global/wp-content/uploads/2026/12/17170300/Samsung-TVs-and-Displays-HDR10-ADVANCED-NVIDIA-GeForce-NOW_Main1.jpg",
    "source": {
      "name": "Samsung Newsroom",
      "url": "https://news.samsung.com/global/samsung-and-nvidia-collaborate-to-bring-hdr10-gaming-to-nvidia-geforce-now"
    },
    "text": {
      "es": {
        "title": "Samsung y NVIDIA llevarán HDR10+ a GeForce NOW",
        "body": [
          "Las compañías planean incorporar HDR10+ Gaming y HDR10+ Adaptive al servicio de juego en la nube durante el primer semestre de 2027. Será necesario disponer de juegos y dispositivos compatibles."
        ]
      },
      "en": {
        "title": "Samsung and NVIDIA to bring HDR10+ to GeForce NOW",
        "body": [
          "The companies plan to introduce HDR10+ Gaming and HDR10+ Adaptive to the cloud gaming service in the first half of 2027. Compatible games and devices will be required."
        ]
      }
    }
  },
  {
    "id": "konami-style-security-breach",
    "date": "2026-12-17",
    "image": "https://automaton-media.com/en/wp-content/uploads/2025/01/20250131-43586-header.webp",
    "source": {
      "name": "Konami — comunicado oficial",
      "url": "https://www.konami.com/games/corporate/ja/news/notice/20261217/"
    },
    "text": {
      "es": {
        "title": "Konami investiga una brecha de seguridad en su tienda japonesa",
        "body": [
          "La compañía advierte de una posible exposición de datos personales de unos 2,24 millones de cuentas de Konami Style. La tienda permanece cerrada mientras se investiga el incidente. La cifra corresponde a cuentas potencialmente afectadas."
        ]
      },
      "en": {
        "title": "Konami investigates a security breach at its Japanese store",
        "body": [
          "The company warns that personal information from approximately 2.24 million Konami Style accounts may have been exposed. The store remains closed during the investigation. The figure represents potentially affected accounts."
        ]
      }
    }
  },
  {
    "id": "bethesda-six-dlc-game-pass",
    "date": "2026-12-17",
    "image": "https://xboxwire.thesourcemediaassets.com/sites/2/2024/08/Starfield-Shattered-Space-Hero-9e0b7ed5175e67a52190.jpg",
    "source": {
      "name": "Xbox Wire / Bethesda",
      "url": "https://news.xbox.com/en-us/2026/12/17/bethesda-dlc-xbox-game-pass/"
    },
    "text": {
      "es": {
        "title": "Game Pass incorpora seis paquetes de contenido de Bethesda",
        "body": [
          "Xbox incorpora contenido adicional como Shattered Space de Starfield y The Ancient Gods de DOOM Eternal. La disponibilidad depende del plan y la plataforma; se requiere el juego base correspondiente."
        ]
      },
      "en": {
        "title": "Game Pass adds six Bethesda DLC packs",
        "body": [
          "Xbox adds downloadable content including Starfield: Shattered Space and DOOM Eternal: The Ancient Gods. Availability varies by plan and platform; the relevant base game is required."
        ]
      }
    }
  },
  {
    "id": "destiny-restoration-projects-stop",
    "date": "2026-12-18",
    "image": "https://cdn.mos.cms.futurecdn.net/bV3F7nx2W39gwhYQHBNvCi.jpg",
    "source": {
      "name": "PC Gamer — declaraciones de los proyectos",
      "url": "https://www.pcgamer.com/games/fps/destiny-2-restoration-projects-cease-development-after-meeting-with-bungie-to-discuss-the-games-future-this-is-something-we-have-chosen-to-do-out-of-our-own-volition/"
    },
    "text": {
      "es": {
        "title": "Tres proyectos de aficionados de Destiny detienen su desarrollo",
        "body": [
          "Golden Age, Sunrise y Dawn han comunicado su decisión de dejar de trabajar en sus proyectos tras reunirse con Bungie. Según sus responsables, fue una decisión voluntaria. La información publicada el 18 de diciembre no supone un anuncio oficial de lanzamiento de Destiny para PC."
        ]
      },
      "en": {
        "title": "Three Destiny fan projects halt development",
        "body": [
          "Golden Age, Sunrise and Dawn have announced that they are ending development after meeting with Bungie. Their teams describe the decision as voluntary. The December 18 report is not an official Destiny PC release announcement."
        ]
      }
    }
  },
  {
    "id": "echoes-aincrad-december-fixes",
    "date": "2026-12-18",
    "image": "https://p325k7wa.twic.pics/high/sword-art-online/echoes-of-aincrad/00-page-setup/EOA-separator.png",
    "source": {
      "name": "Bandai Namco Europe",
      "url": "https://en.bandainamcoent.eu/sword-art-online/news/echoes-of-aincrad-regarding-confirmed-game-issues"
    },
    "text": {
      "es": {
        "title": "Bandai Namco prepara más correcciones para Echoes of Aincrad",
        "body": [
          "Tras el estreno de Genesis Maidens y la actualización gratuita 1.1.1, Bandai Namco investiga problemas detectados en el juego y prevé publicar otro parche antes de que termine 2026."
        ]
      },
      "en": {
        "title": "Bandai Namco prepares further Echoes of Aincrad fixes",
        "body": [
          "Following the launch of Genesis Maidens and free update 1.1.1, Bandai Namco is investigating reported issues and plans another patch before the end of 2026."
        ]
      }
    }
  },
  {
    "id": "paradox-generative-ai-policy",
    "date": "2026-12-17",
    "image": "https://cdn.mos.cms.futurecdn.net/Pqk6BtPGwLE966WgdENbad.jpg",
    "source": {
      "name": "PC Gamer / Vertical Slice — información y respuesta de Paradox",
      "url": "https://www.pcgamer.com/software/ai/paradox-employees-told-to-embrace-ai-or-else-be-ready-to-show-where-ai-is-part-of-your-work-and-to-explain-where-it-is-not/"
    },
    "text": {
      "es": {
        "title": "Polémica en Paradox por su política de inteligencia artificial",
        "body": [
          "Según una investigación de Vertical Slice recogida por PC Gamer, la compañía exige que sus empleados exploren el uso de IA generativa. Paradox reconoció que parte del tono de la presentación interna fue innecesariamente agresivo y defendió que los equipos tienen flexibilidad para aplicar estas herramientas."
        ]
      },
      "en": {
        "title": "Paradox faces controversy over its AI policy",
        "body": [
          "According to a Vertical Slice investigation reported by PC Gamer, the company expects employees to explore generative AI. Paradox acknowledged that part of its internal presentation was unnecessarily aggressive and said teams have flexibility in applying the tools."
        ]
      }
    }
  },
  {
    "id": "gta-vi-sideshow-collectibles",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/98CN4h3awvo/hqdefault.jpg",
    "source": {
      "name": "Sideshow Collectibles",
      "url": "https://www.sideshow.com/blog/rockstar-product-partnership-gta-vi"
    },
    "text": {
      "es": {
        "title": "Rockstar y Sideshow anuncian coleccionables oficiales de GTA VI",
        "body": [
          "La colaboración prepara productos a escala 1:6 inspirados en Grand Theft Auto VI. Sideshow permite registrarse para recibir novedades, pero todavía no ha anunciado personajes concretos, precios ni fecha de lanzamiento."
        ]
      },
      "en": {
        "title": "Rockstar and Sideshow announce official GTA VI collectibles",
        "body": [
          "The partnership is preparing sixth-scale collectibles inspired by Grand Theft Auto VI. Sideshow offers a notification signup, but specific characters, pricing and release dates have not been announced."
        ]
      }
    }
  },
  {
    "id": "007-first-light-sequel",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/jfRZRwu4aEc/hqdefault.jpg",
    "source": {
      "name": "IO Interactive / The Guardian",
      "url": "https://www.theguardian.com/games/2026/dec/18/we-found-an-amazing-bond-a-sequel-to-007-first-light-is-in-development"
    },
    "text": {
      "es": {
        "title": "Confirmada la secuela de 007 First Light",
        "body": [
          "IO Interactive y Amazon MGM Studios confirman que una nueva aventura de James Bond está en desarrollo. Patrick Gibson volverá como 007; todavía no se ha anunciado título ni fecha de lanzamiento."
        ]
      },
      "en": {
        "title": "007 First Light sequel confirmed",
        "body": [
          "IO Interactive and Amazon MGM Studios confirm that a new James Bond adventure is in development. Patrick Gibson will return as 007; no title or release date has been announced."
        ]
      }
    }
  },
  {
    "id": "zelda-movie-direct-december-22",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/vCSXGgZgC1g/hqdefault.jpg",
    "source": {
      "name": "Nintendo",
      "url": "https://www.youtube.com/watch?v=vCSXGgZgC1g"
    },
    "text": {
      "es": {
        "title": "Nintendo anuncia un Direct dedicado a la película de Zelda",
        "body": [
          "Nintendo emitirá una presentación dedicada a la película de imagen real el 22 de diciembre a las 15:00, hora peninsular española. Mostrará un primer vistazo al mundo de la adaptación cinematográfica."
        ]
      },
      "en": {
        "title": "Nintendo announces a Direct for the Zelda movie",
        "body": [
          "Nintendo will stream a presentation dedicated to the live-action movie on December 22 at 6 a.m. Pacific, offering a first look at its world."
        ]
      }
    }
  },
  {
    "id": "epic-plateup-december-18",
    "date": "2026-12-18",
    "image": "https://clan.fastly.steamstatic.com/images/40419839/12773f93843510221139922a2e83eb4d72cb9f1a.jpg",
    "source": {
      "name": "Epic Games Store / GameDeals",
      "url": "https://www.reddit.com/r/GameDeals/comments/1ynyyv4/epic_games_plateup_100_off_free/"
    },
    "text": {
      "es": {
        "title": "PlateUp! es el nuevo regalo navideño de Epic Games Store",
        "body": [
          "La promoción diaria de Epic del 18 de diciembre ofrece el juego de gestión de restaurantes y cocina cooperativa para PC, según los avisos de la comunidad. Consulta la tienda para confirmar la oferta, prevista hasta las 17:00 del 19 de diciembre."
        ]
      },
      "en": {
        "title": "PlateUp! is the latest Epic Games Store holiday giveaway",
        "body": [
          "The December 18 daily giveaway features the cooperative restaurant management game, according to community reports. Check the store to confirm availability; the promotion is scheduled to end December 19 at 4 p.m. UTC."
        ]
      }
    }
  },
  {
    "id": "moonblade-indie-spotlight",
    "date": "2026-12-18",
    "source": {
      "name": "DivertissezVous / Alchymic",
      "url": "https://www.divertissez-vous.com/jeu/moonblade-the-goddess-of-the-abyss/"
    },
    "text": {
      "es": {
        "title": "Moonblade: The Goddess of the Abyss, un metroidvania 3D a seguir",
        "body": [
          "El proyecto de Alchymic propone explorar un mundo subterráneo con templos mecánicos, criaturas y combate con alabarda y pistola. La ficha consultada se actualizó el 8 de diciembre; no se ha verificado un anuncio nuevo hoy ni una fecha de estreno."
        ]
      },
      "en": {
        "title": "Moonblade: The Goddess of the Abyss, a 3D metroidvania to watch",
        "body": [
          "Alchymic's project features an underground world with mechanical temples, strange creatures, and halberd and pistol combat. The listing consulted was updated December 8; a new announcement today and a release date have not been verified."
        ]
      }
    }
  },
  {
    "id": "romancing-saga-3-destinies-details",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/ltcuGGKR8aU/hqdefault.jpg",
    "source": {
      "name": "Square Enix",
      "url": "https://www.square-enix.com/saga/en-us/games/romancing-saga-3-destinies-united/"
    },
    "text": {
      "es": {
        "title": "Romancing SaGa 3: Destinies United repasa su aventura y sus protagonistas",
        "body": [
          "El remake de Square Enix permite elegir entre ocho protagonistas y explorar una historia amenazada por los Cuatro Sinistrals. El lanzamiento está previsto para el 4 de febrero de 2027. La información oficial consultada no permite fechar hoy los detalles adicionales del modo de guerra."
        ]
      },
      "en": {
        "title": "Romancing SaGa 3: Destinies United revisits its adventure and heroes",
        "body": [
          "Square Enix's remake features eight protagonists and a world threatened by the Four Sinistrals. Release is scheduled for February 4, 2027. The official material consulted does not establish a date for the additional War Mode details."
        ]
      }
    }
  },
  {
    "id": "dispatch-switch-uncensored",
    "date": "2026-12-18",
    "image": "https://images.nintendolife.com/screenshots/161591/large.jpg",
    "source": {
      "name": "AdHoc Studio / Nintendo Everything",
      "url": "https://nintendoeverything.com/dispatch-dev-announces-switch-2-and-switch-versions-going-fully-uncensored-after-nintendo-reaches-out/"
    },
    "text": {
      "es": {
        "title": "Dispatch prepara una versión sin censura en Switch y Switch 2",
        "body": [
          "AdHoc Studio anunció el 17 de diciembre que Nintendo ha autorizado llevar la versión sin censura a América, Europa, Australia y Nueva Zelanda. La actualización permitirá disfrutar del contenido íntegro en los territorios indicados."
        ]
      },
      "en": {
        "title": "Dispatch prepares an uncensored version for Switch and Switch 2",
        "body": [
          "On December 17, AdHoc Studio said Nintendo had approved bringing the uncensored version to the Americas, Europe, Australia and New Zealand."
        ]
      }
    }
  },
  {
    "id": "bioshock-remake-million-wishlists",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/pu-ofqVOFwU/hqdefault.jpg",
    "source": {
      "name": "2K España — comunicado recibido por CriticGaming",
      "url": "https://newsroom-es.2k.com/materiales/bioshock-1-million-wishlists"
    },
    "text": {
      "es": {
        "title": "El remake de BioShock supera el millón de listas de deseados",
        "body": [
          "2K y Lightkeeper han comunicado a CriticGaming que el remake de BioShock, previsto para 2028, ha superado el millón de registros en listas de deseados menos de una semana después de su presentación en The Game Awards."
        ]
      },
      "en": {
        "title": "BioShock remake surpasses one million wishlists",
        "body": [
          "In a press release sent to CriticGaming, 2K and Lightkeeper confirm that the BioShock remake, scheduled for 2028, surpassed one million wishlists less than a week after its Game Awards reveal."
        ]
      }
    }
  },
  {
    "id": "ace-combat-8-demo",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/0r_tnVK6aCg/hqdefault.jpg",
    "source": {
      "name": "Bandai Namco / Gematsu",
      "url": "https://www.gematsu.com/2026/12/ace-combat-8-wings-of-theve-demo-now-available"
    },
    "text": {
      "es": {
        "title": "Ace Combat 8 estrena una demo gratuita",
        "body": [
          "La demo de Wings of Theve ya está disponible para PS5, Xbox Series y PC. Incluye la campaña hasta la misión 4 y permite transferir el progreso al juego completo. No incluye el modo en línea."
        ]
      },
      "en": {
        "title": "Ace Combat 8 launches a free demo",
        "body": [
          "The Wings of Theve demo is now available on PS5, Xbox Series and PC. It includes the campaign through Mission 4 and supports progress transfer to the full game. Online play is unavailable."
        ]
      }
    }
  },
  {
    "id": "lords-of-the-fallen-ii-aggression",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/ZQCi0ekM3Tc/hqdefault.jpg",
    "source": {
      "name": "CI Games / PLAION",
      "url": "https://press.plaion.com/es/Lords-of-the-Fallen-II-Reveals-New-Aggression-System---the-Driving-For"
    },
    "text": {
      "es": {
        "title": "Lords of the Fallen II muestra su nuevo sistema de agresividad",
        "body": [
          "CI Games presentó el 17 de diciembre un sistema que convierte la agresividad en un recurso de combate y recompensa la iniciativa ofensiva. Un nuevo vídeo muestra su funcionamiento."
        ]
      },
      "en": {
        "title": "Lords of the Fallen II reveals its aggression system",
        "body": [
          "On December 17, CI Games revealed a system that turns aggression into a combat resource and rewards offensive initiative. A new video showcases its mechanics."
        ]
      }
    }
  },
  {
    "id": "teyon-20-anniversary",
    "date": "2026-12-18",
    "image": "https://www.gamereactor.eu/media/34/worlddarknessexpand_4853493b.jpg",
    "source": {
      "name": "TEYON — comunicado recibido por CriticGaming",
      "url": "https://teyon.com/news/blog-20-years-of-teyon/"
    },
    "text": {
      "es": {
        "title": "TEYON celebra 20 años y trabaja en dos proyectos",
        "body": [
          "El estudio de RoboCop: Rogue City celebra dos décadas de trayectoria. Su blog de aniversario confirma que sus dos equipos desarrollan Hunter: The Reckoning – Deathwish, un RPG de acción en primera persona, y otro título aún sin anunciar. Su responsable de comunicación ha compartido el aniversario con CriticGaming."
        ]
      },
      "en": {
        "title": "TEYON celebrates 20 years and works on two projects",
        "body": [
          "The studio behind RoboCop: Rogue City celebrates two decades. Its anniversary blog confirms that its teams are working on Hunter: The Reckoning – Deathwish, a first-person action RPG, and another unannounced game. Its communications manager shared the anniversary with CriticGaming."
        ]
      }
    }
  },
  {
    "id": "steam-winter-sale-2026",
    "date": "2026-12-18",
    "image": "https://i0.wp.com/gamebeacon.co/wp-content/uploads/2026/12/steam-winter-sale-2026-official-art-valve.jpg?fit=1080%2C590&ssl=1",
    "source": {
      "name": "Valve / Steamworks",
      "url": "https://partner.steamgames.com/doc/marketing/upcoming_events/2026_winter_sale"
    },
    "text": {
      "es": {
        "title": "Ya están disponibles las rebajas de invierno de Steam",
        "body": [
          "La campaña de Valve comenzó el 17 de diciembre y estará activa hasta el 4 de enero de 2027 a las 19:00 (hora peninsular española). Los jugadores pueden consultar los descuentos directamente en Steam."
        ]
      },
      "en": {
        "title": "Steam Winter Sale is now live",
        "body": [
          "Valve's sale began December 17 and runs until January 4, 2027 at 10 a.m. Pacific. Players can browse the discounts directly on Steam."
        ]
      }
    }
  },
  {
    "id": "epic-sandrock-december-18",
    "date": "2026-12-18",
    "image": "https://www.nintendo.com/eu/media/images/10_share_images/games_15/nintendo_switch_4/2x1_NSwitch_MyTimeAtSandrock.jpg",
    "source": {
      "name": "Epic Games Store / Vandal",
      "url": "https://vandal.elespanol.com/noticia-amp/2026351037/ya-disponible-gratis-el-nuevo-juego-misterioso-de-epic-games-store-que-inaugura-los-juegos-gratuitos-diarios/"
    },
    "text": {
      "es": {
        "title": "My Time at Sandrock, gratis en Epic Games Store hasta las 17:00",
        "body": [
          "La promoción del RPG de construcción y exploración comenzó el 17 de diciembre. Puede reclamarse para PC hasta las 17:00 del 18 de diciembre, hora peninsular española. Después se activará el siguiente regalo navideño."
        ]
      },
      "en": {
        "title": "My Time at Sandrock is free on Epic Games Store until 4 p.m. UTC",
        "body": [
          "The building and exploration RPG became free to claim on December 17. PC players have until 4 p.m. UTC on December 18, when the next holiday giveaway begins."
        ]
      }
    }
  },
  {
    "id": "company-of-heroes-definitive-date",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/7YjvPhj-YOY/hqdefault.jpg",
    "source": {
      "name": "Relic Entertainment / Steam",
      "url": "https://store.steampowered.com/news/app/4691270/view/693154906269286932"
    },
    "text": {
      "es": {
        "title": "Company of Heroes: Definitive Edition llegará el 11 de febrero de 2027",
        "body": [
          "Relic anunció el 17 de diciembre que la edición mejorada del clásico de estrategia incluirá las expansiones Opposing Fronts y Tales of Valor, mejoras visuales, controles modernizados y soporte de 64 bits."
        ]
      },
      "en": {
        "title": "Company of Heroes: Definitive Edition launches February 11, 2027",
        "body": [
          "On December 17, Relic confirmed the enhanced strategy classic will include Opposing Fronts and Tales of Valor, upgraded visuals, modernized controls and 64-bit support."
        ]
      }
    }
  },
  {
    "id": "stranger-than-heaven-prologue-demo",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/9ER340WZoxY/hqdefault.jpg",
    "source": {
      "name": "SEGA / Xbox Wire",
      "url": "https://news.xbox.com/en-us/2026/12/17/stranger-than-heaven-special-show-recap/"
    },
    "text": {
      "es": {
        "title": "Stranger Than Heaven ya tiene una demo gratuita",
        "body": [
          "SEGA y RGG Studio publicaron el 17 de diciembre el prólogo jugable en PS5 y Xbox Series X|S. El progreso podrá trasladarse al juego completo, previsto para el 15 de enero de 2027. La demo para PC llegará coincidiendo con el lanzamiento."
        ]
      },
      "en": {
        "title": "Stranger Than Heaven gets a free playable prologue",
        "body": [
          "SEGA and RGG Studio released a playable prologue for PS5 and Xbox Series X|S on December 17. Progress can carry over to the full game, scheduled for January 15, 2027. The PC demo is due at launch."
        ]
      }
    }
  },
  {
    "id": "conscript-directors-cut-console",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/r9Byg6VbGQY/hqdefault.jpg",
    "source": {
      "name": "Team17",
      "url": "https://www.team17.com/news/the-free-conscript-directors-cut-update"
    },
    "text": {
      "es": {
        "title": "CONSCRIPT: Director’s Cut se amplía a consolas y más tiendas de PC",
        "body": [
          "La actualización gratuita llegó el 17 de diciembre a consolas, GOG y Epic Games Store. La edición Director’s Cut ya estaba disponible en Steam, donde también se publica la versión 2.2."
        ]
      },
      "en": {
        "title": "CONSCRIPT: Director’s Cut expands to consoles and more PC stores",
        "body": [
          "The free update arrived on consoles, GOG and Epic Games Store on December 17. The Director’s Cut was already available on Steam, which also receives version 2.2."
        ]
      }
    }
  },
  {
    "id": "falcom-trails-horizon-ii-remakes",
    "date": "2026-12-18",
    "image": "https://www.gematsu.com/wp-content/uploads/2026/12/Trails-Beyond-Horizon-2-Ann_12-17-26-320x180.jpg",
    "source": {
      "name": "Falcom / Gematsu",
      "url": "https://www.gematsu.com/2026/12/the-legend-of-heroes-trails-beyond-the-horizon-ii-announced-for-ps5-switch-2-and-pc"
    },
    "text": {
      "es": {
        "title": "Falcom anuncia Trails beyond the Horizon II",
        "body": [
          "Anunciado el 17 de diciembre, el nuevo JRPG cerrará el arco de Calvard y llegará a Japón en 2027 para PS5, Nintendo Switch 2 y PC. Falcom también ha anunciado remakes de Trails in the Sky the 3rd y Trails from Zero."
        ]
      },
      "en": {
        "title": "Falcom announces Trails beyond the Horizon II",
        "body": [
          "Announced December 17, the new JRPG concludes the Calvard arc and is scheduled for Japan in 2027 on PS5, Nintendo Switch 2 and PC. Falcom also announced remakes of Trails in the Sky the 3rd and Trails from Zero."
        ]
      }
    }
  },
  {
    "id": "toxic-crusaders-release-date",
    "date": "2026-12-18",
    "image": "https://i.ytimg.com/vi/ejHpC3BkkvI/hqdefault.jpg",
    "source": {
      "name": "Retroware / Games Press",
      "url": "https://www.gamespress.com/Toxic-Crusaders-Finally-Irradiates-Consoles-and-Steam-in-April"
    },
    "text": {
      "es": {
        "title": "Toxic Crusaders confirma su lanzamiento para el 1 de abril de 2027",
        "body": [
          "Retroware anunció el 17 de diciembre la fecha de su juego de lucha cooperativo para cuatro jugadores. Llegará a PS4, PS5, Xbox One, Xbox Series, Switch, Switch 2 y Steam."
        ]
      },
      "en": {
        "title": "Toxic Crusaders confirms April 1, 2027 release",
        "body": [
          "On December 17, Retroware announced the release date for its four-player cooperative beat ’em up, coming to PS4, PS5, Xbox One, Xbox Series, Switch, Switch 2 and Steam."
        ]
      }
    }
  },
  {
    "id": "nintendo-eshop-christmas-2026",
    "date": "2026-12-18",
    "image": "https://assets.nintendo.com/image/upload/c_fill%2Cw_1200/q_auto%3Abest/f_auto/dpr_2.0/store/software/switch2/70010000095417/1474ec0ae203ee7a392f89ad9cf9d630b7f2d13b1300c65d27e435a607c0bda5",
    "source": {
      "name": "Nintendo / HobbyConsolas",
      "url": "https://www.hobbyconsolas.com/videojuegos/nintendo-lanza-las-ofertas-navidad-eshop-con-descuentos-como-resident-evil-requiem-50-ea-fc-27-ultimate-mitad-precio-ffvii-remake-por-10-euros_7074996_0.html"
    },
    "text": {
      "es": {
        "title": "Nintendo activa sus ofertas navideñas en la eShop",
        "body": [
          "Las ofertas iniciadas el 17 de diciembre incluyen juegos de Nintendo Switch y Switch 2. Hogwarts Legacy para Switch 2 figura a 17,99 € en España, un descuento del 70 %. Consulta los precios y fechas de cada promoción en la eShop."
        ]
      },
      "en": {
        "title": "Nintendo launches its holiday eShop sale",
        "body": [
          "The sale that started December 17 includes Nintendo Switch and Switch 2 games. Hogwarts Legacy for Switch 2 is listed at €17.99 in Spain, a 70% discount. Check the eShop for individual prices and end dates."
        ]
      }
    }
  },
  {
    "id": "gungrave-blood-heat-release",
    "date": "2026-12-18",
    "image": "https://image.gamebase.com.tw/gb_img/3/004/479/4479343.jpg",
    "source": {
      "name": "IGGYMOB / Gematsu",
      "url": "https://www.gematsu.com/2026/12/gungrave-gore-blood-heat-launches-march-25-2027"
    },
    "text": {
      "es": {
        "title": "Gungrave G.O.R.E: Blood Heat confirma su fecha de lanzamiento",
        "body": [
          "El juego de acción reconstruido llegará el 25 de marzo de 2027 a PS5, Xbox Series X|S y PC. El anuncio del 17 de diciembre estuvo acompañado de un nuevo tráiler."
        ]
      },
      "en": {
        "title": "Gungrave G.O.R.E: Blood Heat confirms its release date",
        "body": [
          "The rebuilt action game arrives March 25, 2027 on PS5, Xbox Series X|S and PC. The December 17 announcement was accompanied by a new trailer."
        ]
      }
    }
  },
  {
    "id": "gamergy-madrid-2026-start",
    "date": "2026-12-18",
    "image": "https://www.ifema.es/gamergy/img/m/nos-vemos-2026---gamergy/mos-vemos-gamergy.webp",
    "source": {
      "name": "IFEMA Madrid",
      "url": "https://www.ifema.es/gamergy"
    },
    "text": {
      "es": {
        "title": "GAMERGY 2026 abre sus puertas en Madrid",
        "body": [
          "Del 18 al 20 de diciembre, el pabellón 6 de IFEMA MADRID acoge torneos, competiciones de esports, actividades de videojuegos y encuentros con creadores de contenido."
        ]
      },
      "en": {
        "title": "GAMERGY 2026 opens in Madrid",
        "body": [
          "From December 18 to 20, IFEMA MADRID's Hall 6 hosts tournaments, esports competitions, gaming activities and creator meetups."
        ]
      }
    }
  },
  {
    "id": "where-winds-meet-ray-tracing-december",
    "date": "2026-12-17",
    "image": "https://www.nvidia.com/content/dam/en-zz/nvidiaweb/geforce/news/where-winds-meet-ray-tracing-geforce-now-spark-dlss-ray-reconstruction/where-winds-meet-ray-tracing-dlss-ray-reconstruction-geforce-rtx-screenshot-001.jpg",
    "source": {
      "name": "NVIDIA",
      "url": "https://www.nvidia.com/en-us/geforce/news/where-winds-meet-ray-tracing-geforce-now-spark-dlss-ray-reconstruction/"
    },
    "text": {
      "es": {
        "title": "Where Winds Meet recibirá ray tracing el 25 de diciembre",
        "body": [
          "NVIDIA ha confirmado una actualización gratuita que añade iluminación, sombras y reflejos con trazado de rayos, además de DLSS Ray Reconstruction en equipos compatibles."
        ]
      },
      "en": {
        "title": "Where Winds Meet gets ray tracing on December 25",
        "body": [
          "NVIDIA confirms a free update adding ray-traced lighting, shadows and reflections, alongside DLSS Ray Reconstruction on compatible hardware."
        ]
      }
    }
  },
  {
    "id": "control-resonant-demo-update-15",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/db4jhb1W9cg/hqdefault.jpg",
    "source": {
      "name": "NVIDIA / Remedy",
      "url": "https://www.nvidia.com/en-us/geforce/news/where-winds-meet-ray-tracing-geforce-now-spark-dlss-ray-reconstruction/"
    },
    "text": {
      "es": {
        "title": "NVIDIA destaca la demo gratuita y la actualización 1.5 de Control Resonant",
        "body": [
          "El repaso de NVIDIA del 17 de diciembre destaca la demo de Steam y sus opciones de path tracing y DLSS. La actualización 1.5 añade modo fotografía, dificultad historia y mejoras de rendimiento. La demo y el parche ya se habían anunciado anteriormente."
        ]
      },
      "en": {
        "title": "NVIDIA highlights the free CONTROL Resonant demo and Update 1.5",
        "body": [
          "NVIDIA's December 17 roundup highlights the Steam demo with path tracing and DLSS. Update 1.5 adds Photo Mode, Story difficulty and performance improvements. Both the demo and update were previously announced."
        ]
      }
    }
  },
  {
    "id": "scream-operator-release-date",
    "date": "2026-12-17",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4480080/d5b104a7428b253b7797bc25c1e92e1bc2dcaebb/header.jpg?t=1797351393",
    "source": {
      "name": "JF Games PR (comunicado recibido por CriticGaming) / Steam",
      "url": "https://store.steampowered.com/app/4480080/Scream_Operator_Haunted_House_Manager/"
    },
    "text": {
      "es": {
        "title": "Scream Operator llegará a Steam el 26 de enero",
        "body": [
          "Japhet Interactive y Level Up Gaming anuncian en un comunicado remitido a CriticGaming que su simulador de una casa encantada llegará a Windows y macOS el 26 de enero de 2027. Tendremos que gestionar visitantes, energía, sustos y mejoras de la atracción. Ya hay una demo gratuita."
        ]
      },
      "en": {
        "title": "Scream Operator launches on Steam on January 26",
        "body": [
          "In a press release sent to CriticGaming, Japhet Interactive and Level Up Gaming confirm their haunted attraction management game will launch on Windows and macOS on January 26, 2027. Players manage visitors, power, scares and ride upgrades. A free demo is available."
        ]
      }
    }
  },
  {
    "id": "the-precinct-switch-2-launch",
    "date": "2026-12-17",
    "image": "https://www.gematsu.com/wp-content/uploads/2026/12/Precinct-Switch-2_12-08-26-320x180.jpg",
    "source": {
      "name": "Kwalee / Games Press",
      "url": "https://www.gamespress.com/es/Patrol-the-Streets-of-Averno-City-on-Nintendo-Switch-2-The-Precinct-Ar"
    },
    "text": {
      "es": {
        "title": "The Precinct llega a Nintendo Switch 2",
        "body": [
          "El juego policial de Fallen Tree Games y Kwalee se estrena hoy en Switch 2. Su ciudad de inspiración ochentera propone patrullas, persecuciones e investigación de delitos en un entorno abierto."
        ]
      },
      "en": {
        "title": "The Precinct arrives on Nintendo Switch 2",
        "body": [
          "Fallen Tree Games and Kwalee's police action game launches on Switch 2 today, featuring patrols, pursuits and crime investigations in an open, 1980s-inspired city."
        ]
      }
    }
  },
  {
    "id": "ridge-racer-2-arcade-archives",
    "date": "2026-12-17",
    "image": "https://www.gematsu.com/wp-content/uploads/2026/12/Arcade-Archives-RR2_12-16-26-320x180.jpg",
    "source": {
      "name": "HAMSTER",
      "url": "https://www.hamster.co.jp/en/release/10002/"
    },
    "text": {
      "es": {
        "title": "Ridge Racer 2 regresa a consolas y PC",
        "body": [
          "El arcade de Namco de 1994 llega el 17 de diciembre a Switch, Switch 2, PS4, PS5, Xbox Series y Windows mediante Arcade Archives y Arcade Archives 2."
        ]
      },
      "en": {
        "title": "Ridge Racer 2 returns to consoles and PC",
        "body": [
          "Namco's 1994 arcade racer arrives December 17 on Switch, Switch 2, PS4, PS5, Xbox Series and Windows via Arcade Archives and Arcade Archives 2."
        ]
      }
    }
  },
  {
    "id": "ark-dragontopia-expansion",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/OSDfokjc-DA/hqdefault.jpg",
    "source": {
      "name": "Studio Wildcard / Steam",
      "url": "https://store.steampowered.com/news/app/2399830/view/712293936786309803"
    },
    "text": {
      "es": {
        "title": "ARK amplía su universo con Dragontopia",
        "body": [
          "La expansión, disponible desde la semana pasada y destacada hoy por NVIDIA, incorpora islas flotantes, doce dragones y aeronaves personalizables. ARK: Survival Ascended también ofrece tecnologías DLSS en equipos compatibles."
        ]
      },
      "en": {
        "title": "ARK expands its universe with Dragontopia",
        "body": [
          "The expansion, released last week and highlighted by NVIDIA today, introduces floating islands, twelve dragons and customizable airships. ARK: Survival Ascended also supports DLSS technologies on compatible hardware."
        ]
      }
    }
  },
  {
    "id": "magical-girl-witch-trials-localization-delay",
    "date": "2026-12-17",
    "image": "https://automaton-media.com/en/wp-content/uploads/2026/12/20261217-76833-header.jpg",
    "source": {
      "name": "Acacia / Automaton West",
      "url": "https://automaton-media.com/en/news/magical-girl-witch-trials-localization-delayed-to-sometime-between-january-and-march-2027-as-developers-work-on-final-touches/"
    },
    "text": {
      "es": {
        "title": "Magical Girl Witch Trials retrasa su traducción al español",
        "body": [
          "Acacia ha aplazado las traducciones al español, inglés, francés y coreano hasta el primer trimestre de 2027. Llegarán mediante una actualización gratuita para Steam y Nintendo Switch."
        ]
      },
      "en": {
        "title": "Magical Girl Witch Trials delays its localization",
        "body": [
          "Acacia has postponed the Spanish, English, French and Korean localizations to the first quarter of 2027. They will be delivered as a free update for Steam and Nintendo Switch."
        ]
      }
    }
  },
  {
    "id": "dokev-gameplay-december-2026",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/wFZ0w9mhCec/hqdefault.jpg",
    "source": {
      "name": "Pearl Abyss / Games Press",
      "url": "https://www.gamespress.com/Pearl-Abyss-Reveals-DokeV-Gameplay-in-a-new-2026-Development-Update-Vi"
    },
    "text": {
      "es": {
        "title": "DokeV muestra nuevo gameplay y apunta a 2028",
        "body": [
          "Pearl Abyss publicó el 16 de diciembre un vídeo de desarrollo de su aventura de mundo abierto. Muestra escenarios inspirados en Corea, combates con criaturas Dokebi y actividades de exploración. El estudio prevé el lanzamiento en 2028."
        ]
      },
      "en": {
        "title": "DokeV showcases new gameplay and targets 2028",
        "body": [
          "Pearl Abyss released a development video on December 16 showing Korean-inspired environments, combat alongside Dokebi creatures and open-world activities. The studio is targeting a 2028 release."
        ]
      }
    }
  },
  {
    "id": "soulframe-thawtide-2026",
    "date": "2026-12-17",
    "image": "https://imgeucdn.gamespress.com/cdn/files/Games%20Press/2026/12/161410-b94b2ceb/SF_Thawtide2026Items_GlamourShot_1920x1080.png?bgcolor=transparent&format=png&mode=max&otf=y&quality=90&sky=fc90e5b8bac6f7b2779ec627e6718d7f7df6afa7fb15a93f8f5c419cbc6d5beb&w=533",
    "source": {
      "name": "Digital Extremes / Games Press",
      "url": "https://www.gamespress.com/Digital-Extremes-Launches-Free-Festive-Update-on-PC-for-Soulframe"
    },
    "text": {
      "es": {
        "title": "Soulframe recibe una actualización navideña gratuita",
        "body": [
          "Digital Extremes ha presentado A Thawtide Most Fowl para Soulframe Open Preludes en PC. La actualización incorpora actividades de temporada, recompensas, cosméticos y una aventura para rescatar aves atrapadas."
        ]
      },
      "en": {
        "title": "Soulframe receives a free festive update",
        "body": [
          "Digital Extremes has released A Thawtide Most Fowl for Soulframe Open Preludes on PC, adding seasonal activities, rewards, cosmetics and an adventure to rescue trapped birds."
        ]
      }
    }
  },
  {
    "id": "aliens-fireteam-elite-2-switch-2",
    "date": "2026-12-17",
    "image": "https://www.gematsu.com/wp-content/uploads/2026/12/Aliens-Fireteam-Elite-2_12-15-26-320x180.jpg",
    "source": {
      "name": "Gematsu / Daybreak Game Company",
      "url": "https://www.gematsu.com/2026/12/aliens-fireteam-elite-2-for-switch-2-launches-march-9-2027-alongside-physical-editions"
    },
    "text": {
      "es": {
        "title": "Aliens: Fireteam Elite 2 ya tiene fecha en Switch 2",
        "body": [
          "Daybreak y Cold Iron Studios anunciaron el 15 de diciembre que la versión de Switch 2 llegará el 9 de marzo de 2027. Ese día también se publicarán las ediciones físicas para PS5, Xbox Series y Switch 2, esta última en tarjeta llave."
        ]
      },
      "en": {
        "title": "Aliens: Fireteam Elite 2 gets a Switch 2 release date",
        "body": [
          "Daybreak and Cold Iron Studios announced on December 15 that the Switch 2 version arrives on March 9, 2027, alongside physical editions for PS5, Xbox Series and Switch 2, the latter on a Game-Key Card."
        ]
      }
    }
  },
  {
    "id": "roblox-reality-preview",
    "date": "2026-12-17",
    "image": "https://cms-media.roblox.com/assets/f0e38c8a-f5a0-488f-bc98-2e10a893aafd.webp",
    "source": {
      "name": "Roblox",
      "url": "https://about.roblox.com/newsroom/2026/12/inside-roblox-realitys-first-player-preview"
    },
    "text": {
      "es": {
        "title": "Roblox prueba gráficos realistas mediante IA",
        "body": [
          "Roblox presentó el 16 de diciembre una prueba limitada de su tecnología Reality para algunos suscriptores Plus de Estados Unidos. Un modelo de vídeo transforma la apariencia de las imágenes mientras el motor mantiene la lógica, física y multijugador. No es un lanzamiento general."
        ]
      },
      "en": {
        "title": "Roblox tests AI-powered photorealistic visuals",
        "body": [
          "On December 16, Roblox introduced a limited research preview of Reality for selected US Plus subscribers. A video model changes the visual presentation while the engine retains game logic, physics and multiplayer. This is not a general release."
        ]
      }
    }
  },
  {
    "id": "palworld-side-by-side-1-1",
    "date": "2026-12-17",
    "image": "https://cdn.getshifter.co/4cf51f4bd2c52300046e22057221adc8e88f21a9/uploads/2026/12/Palworld1.1_KV-1024x576.png",
    "source": {
      "name": "Pocketpair",
      "url": "https://pocketpair.jp/en/game-news/palworld-side-by-side-is-out-now/"
    },
    "text": {
      "es": {
        "title": "Palworld estrena su gran actualización 1.1",
        "body": [
          "Disponible desde el 15 de diciembre, Side by Side añade misiones para reclutar jefes de torre, 22 aspectos para los Pals y una dificultad extrema para determinados jefes, junto a mejoras de gestión de bases y exploración."
        ]
      },
      "en": {
        "title": "Palworld launches its major 1.1 update",
        "body": [
          "Available since December 15, Side by Side adds missions to recruit tower bosses, 22 Pal skins and an Extreme difficulty for selected bosses, alongside base management and exploration improvements."
        ]
      }
    }
  },
  {
    "id": "fatal-fury-reina-dlc",
    "date": "2026-12-17",
    "image": "https://i.ytimg.com/vi/DsKLICAsKfY/hqdefault.jpg",
    "source": {
      "name": "SNK",
      "url": "https://www.snk-corp.co.jp/us/press/2026/tekken-8-newcomer-reina-the-mysterious-purple-lightning-electrifies-in-fatal-fury-city-of-the-wolves-character-trailer-out-now/"
    },
    "text": {
      "es": {
        "title": "Reina de Tekken 8 llega hoy a Fatal Fury",
        "body": [
          "El personaje invitado se incorpora el 17 de diciembre a Fatal Fury: City of the Wolves como último luchador descargable del tercer pase de temporada. Incluye historias propias en Arcade y Episodes of South Town."
        ]
      },
      "en": {
        "title": "Tekken 8's Reina joins Fatal Fury today",
        "body": [
          "The guest fighter joins Fatal Fury: City of the Wolves on December 17 as the final DLC character in Season Pass 3, with dedicated Arcade and Episodes of South Town stories."
        ]
      }
    }
  },
  {
    "id": "nightholme-closed-playtest",
    "date": "2026-12-17",
    "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4108680/43a12c07b5af9fe75d499fb6624f5803b3c1678a/header.jpg?t=1797439875",
    "source": {
      "name": "Studio Ellipsis / Games Press",
      "url": "https://www.gamespress.com/STUDIO-ELLIPSIS-ANNOUNCES-NIGHTHOLMES-FIRST-CLOSED-PLAYTEST-DECEMBER-1"
    },
    "text": {
      "es": {
        "title": "Nightholme inicia hoy su primera prueba cerrada en PC",
        "body": [
          "El juego de terror y extracción para 12 participantes comienza su prueba en Steam a las 20:00 del 17 de diciembre en España peninsular. Finalizará el lunes 21 a las 08:59. Es necesario solicitar acceso y el registro no garantiza una plaza."
        ]
      },
      "en": {
        "title": "Nightholme begins its first closed PC playtest today",
        "body": [
          "The 12-player extraction horror game begins its Steam playtest on December 17 at 11 a.m. Pacific, ending December 20 at 11:59 p.m. Pacific. Players must request access and registration does not guarantee entry."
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
  }
];
