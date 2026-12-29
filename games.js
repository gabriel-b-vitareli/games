// SEUS dados. Data, Metacritic e preço vêm sozinhos da Steam (steam.js).
//   nota: sua nota de 0 a 10 (null = sem nota)
//   tenho: true se o jogo da fila já está na sua conta
//   Para corrigir ou completar um dado da Steam, escreva aqui (vale mais):
//   lancamento: "2018-10-26", metacritic: 97, preco: 299.90
const JOGOS = [

  // ------------------------------ FAVORITOS: ---------------------------------
  { nome: "Helldivers 2", id: 553850, favorito: 1, platinado: true, nota: null },
  { nome: "The Walking Dead", id: 1449690, favorito: 2, platinado: true, zerado: true, nota: null },
  { nome: "Hollow Knight", id: 367520, favorito: 3, zerado: true, nota: null },
  { nome: "Red Dead Redemption 2", id: 1174180, favorito: 4, zerado: true, nota: null },
  { nome: "Hollow Knight: Silksong", id: 1030300, favorito: 5, zerado: true, nota: null },
  { nome: "Batman: Arkham Knight", id: 208650, zerado: true, favorito: 6, nota: null },

  // ------------------------------ PLATINADOS: ---------------------------------
  { nome: "The WereCleaner", id: 2795000, platinado: true, zerado: true, nota: null },
  { nome: "People Playground", id: 1118200, platinado: true, zerado: true, nota: null },
  { nome: "Buckshot Roulette", id: 2835570, platinado: true, zerado: true, nota: null },
  { nome: "LIMBO", id: 48000, platinado: true, zerado: true, nota: null },
  { nome: "Papers, Please", id: 239030, platinado: true, zerado: true, nota: null },
  { nome: "Dispatch", id: 2592160, platinado: true, zerado: true, nota: null },
  { nome: "Detroit: Become Human", id: 1222140, platinado: true, zerado: true, nota: null },
  { nome: "Unpacking", id: 1135690, platinado: true, zerado: true, nota: null },
  { nome: "Slice Zombies for Kinect", capa: "slice-zombies.png", link: "https://www.xbox.com/pt-BR/games/store/slice-zombies-for-kinect/bt54q80snldq", platinado: true, zerado: true, nota: null },
  { nome: "LEGO Batman: The Videogame", id: 21000, platinado: true, zerado: true, nota: null },
  { nome: "Coffee Talk", id: 914800, platinado: true, zerado: true, nota: null },
  { nome: "Star Wars Jedi: Fallen Order", id: 1172380, platinado: true, zerado: true, nota: null },
  { nome: "Goat Simulator", id: 265930, platinado: true, zerado: true, nota: null },
  { nome: "Max: The Curse of Brotherhood", id: 255390, platinado: true, zerado: true, nota: null },
  { nome: "Fractured Minds", id: 688740, platinado: true, zerado: true, nota: null },
  { nome: "KIKI", id: 2142680, platinado: true, zerado: true, nota: null },
  { nome: "Mushroom Cats", id: 1071120, platinado: true, zerado: true, nota: null },
  { nome: "100 Hidden Frogs", id: 1806840, platinado: true, zerado: true, nota: null },
  
  // ------------------------------ ZERADOS: ---------------------------------
  { nome: "STAR WARS Battlefront II", id: 1237950, zerado: true, nota: null },
  { nome: "Titanfall 2", id: 1237970, zerado: true, nota: null },
  { nome: "Warhammer 40,000: Space Marine 2", id: 2183900, zerado: true, nota: null },
  { nome: "Need for Speed Heat", id: 1222680, zerado: true, nota: null },
  { nome: "Need for Speed Payback", id: 1262580, zerado: true, nota: null },
  { nome: "Plants vs. Zombies: Garden Warfare 2", id: 1922560, zerado: true, nota: null },
  { nome: "Watch Dogs 2", id: 447040, zerado: true, nota: null },
  { nome: "The Crew 2", id: 646910, zerado: true, nota: null },
  { nome: "Call of Duty: Advanced Warfare", id: 209650, zerado: true, nota: null },
  { nome: "DEATH STRANDING", id: 1850570, zerado: true, nota: null },
  { nome: "LEGO Star Wars: A Saga Skywalker", id: 920210, zerado: true, nota: null },
  { nome: "Coffee Talk: Episode 2 - Hibiscus & Butterfly", id: 1663220, zerado: true, nota: null },
  { nome: "911 Operator", id: 503560, zerado: true, nota: null },
  { nome: "Wednesdays", id: 2747770, zerado: true, nota: null },

  // ------------------------------ QUERO: ---------------------------------
  { nome: "Red Dead Redemption", id: 2668510, quero: true, tenho: false },
  { nome: "STAR WARS Jedi: Survivor", id: 1774580, quero: true, tenho: false },
  { nome: "The Last of Us Part I", id: 1888930, quero: true, tenho: false },
  { nome: "The Last of Us Part II Remastered", id: 2531310, quero: true, tenho: false },
  { nome: "Cuphead", id: 268910, quero: true, tenho: false },
  { nome: "Cult of the Lamb", id: 1313140, quero: true, tenho: false },


];
