// Cada objeto de este array es una noticia. La página lo pinta sola.
// Vacío, la sección dice que todavía no hay. La más reciente sale primero.
const NEWS = [
  {
    id: "gta-vi-goty-2026",
    date: "2026-12-11",
    source: { name: "Reuters", url: "https://www.reuters.com/business/media-telecom/grand-theft-auto-vi-caps-record-breaking-run-with-top-game-awards-win-2026-12-11/" },
    text: {
      es: { title: "GTA VI gana el premio al juego del año", body: ["Grand Theft Auto VI se llevó el galardón principal en la gala celebrada en Los Ángeles. El reconocimiento cierra un año marcado por el lanzamiento de Rockstar."] },
      en: { title: "GTA VI wins Game of the Year", body: ["Grand Theft Auto VI received the top award at the ceremony in Los Angeles, capping a year shaped by Rockstar's release."] }
    }
  },
  {
    id: "duskbloods-fecha-2026",
    date: "2026-12-11",
    source: { name: "Nintendo", url: "https://www.youtube.com/watch?v=dwY1cC9ARJ8" },
    text: {
      es: { title: "The Duskbloods ya tiene fecha", body: ["El nuevo juego multijugador de FromSoftware llegará el 18 de marzo de 2027 en exclusiva a Switch 2. La fecha se anunció durante los Game Awards."] },
      en: { title: "The Duskbloods gets a release date", body: ["FromSoftware's multiplayer game is scheduled for March 18, 2027, exclusively on Switch 2. The date was announced at The Game Awards."] }
    }
  },
  {
    id: "bioshock-regresos-2026",
    date: "2026-12-11",
    source: { name: "PlayStation Blog", url: "https://blog.es.playstation.com/2026/12/11/lo-mas-destacado-de-los-the-game-awards-2026-26-juegos-que-llegaran-a-playstation/" },
    text: {
      es: { title: "BioShock prepara dos regresos", body: ["2K ha presentado BioShock Memento Mori, todavía sin fecha, y un remake del primer BioShock previsto para 2028."] },
      en: { title: "BioShock plans two returns", body: ["2K revealed BioShock Memento Mori, with no release date yet, alongside a remake of the original BioShock scheduled for 2028."] }
    }
  },
  {
    id: "ffvii-revelation-2026",
    date: "2026-12-11",
    source: { name: "PlayStation Blog", url: "https://blog.es.playstation.com/2026/12/11/lo-mas-destacado-de-los-the-game-awards-2026-26-juegos-que-llegaran-a-playstation/" },
    text: {
      es: { title: "Final Fantasy VII Revelation apunta a abril", body: ["Square Enix ha mostrado un nuevo tráiler de la tercera entrega de su proyecto de Final Fantasy VII. Su llegada a PS5 está prevista para el 8 de abril de 2027."] },
      en: { title: "Final Fantasy VII Revelation targets April", body: ["Square Enix showed a new trailer for the third entry in its Final Fantasy VII project. The PS5 release is scheduled for April 8, 2027."] }
    }
  },
  {
    id: "witcher-4-2028",
    date: "2026-12-11",
    source: { name: "The Guardian", url: "https://www.theguardian.com/games/2026/dec/11/bioshock-the-simpsons-and-lady-gaga-the-biggest-trailers-and-announcements-from-the-game-awards-2026" },
    text: {
      es: { title: "The Witcher 4 apunta a 2028", body: ["El nuevo tráiler presentado en The Game Awards sitúa el próximo juego de CD Projekt RED en 2028. El estudio ha mostrado también la participación de Lady Gaga."] },
      en: { title: "The Witcher 4 targets 2028", body: ["A new trailer at The Game Awards points to a 2028 release for CD Projekt RED's next game. The presentation also revealed Lady Gaga's involvement."] }
    }
  }
];
