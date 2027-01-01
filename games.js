// SEUS dados. Data, Metacritic e preço vêm sozinhos da Steam (steam.js).
//   nota: sua nota de 0 a 10 (null = sem nota)
//   tenho: true se o jogo da fila já está na sua conta
//   Para corrigir ou completar um dado da Steam, escreva aqui (vale mais):
//   lancamento: "2018-10-26", metacritic: 97, preco: 299.90
const JOGOS = [

  // ------------------------------ FAVORITOS: ---------------------------------
  { nome: "Helldivers 2", id: 553850, favorito: 1, platinado: true, nota: 8.8 },
  { nome: "The Walking Dead", id: 1449690, favorito: 2, platinado: true, zerado: true, nota: 9 },
  { nome: "Hollow Knight", id: 367520, favorito: 3, zerado: true, nota: 9.3 },
  { nome: "Red Dead Redemption 2", id: 1174180, favorito: 4, zerado: true, nota: 10 },
  { nome: "Hollow Knight: Silksong", id: 1030300, favorito: 5, zerado: true, nota: 9.7 },
  { nome: "Batman: Arkham Knight", id: 208650, zerado: true, favorito: 6, nota: 8.5 },

  // ------------------------------ PLATINADOS: ---------------------------------
  { nome: "The WereCleaner", id: 2795000, platinado: true, zerado: true, nota: 7.5 },
  { nome: "People Playground", id: 1118200, platinado: true, zerado: true, nota: 6.5 },
  { nome: "Buckshot Roulette", id: 2835570, platinado: true, zerado: true, nota: 7.5 },
  { nome: "LIMBO", id: 48000, platinado: true, zerado: true, nota: 7.8 },
  { nome: "Papers, Please", id: 239030, platinado: true, zerado: true, nota: 7.7 },
  { nome: "Dispatch", id: 2592160, platinado: true, zerado: true, nota: 8.0 },
  { nome: "Detroit: Become Human", id: 1222140, platinado: true, zerado: true, nota: 8.5 },
  { nome: "Unpacking", id: 1135690, platinado: true, zerado: true, nota: 7.2 },
  { nome: "Slice Zombies for Kinect", capa: "slice-zombies.png", link: "https://www.xbox.com/pt-BR/games/store/slice-zombies-for-kinect/bt54q80snldq", platinado: true, zerado: true, nota: 6.7 },
  { nome: "LEGO Batman: The Videogame", id: 21000, platinado: true, zerado: true, nota: 7.6 },
  { nome: "Coffee Talk", id: 914800, platinado: true, zerado: true, nota: 7.3 },
  { nome: "Star Wars Jedi: Fallen Order", id: 1172380, platinado: true, zerado: true, nota: 8.5 },
  { nome: "Goat Simulator", id: 265930, platinado: true, zerado: true, nota: 7.6 },
  { nome: "Max: The Curse of Brotherhood", id: 255390, platinado: true, zerado: true, nota: 7.8 },
  { nome: "Fractured Minds", id: 688740, platinado: true, zerado: true, nota: 5.5 },
  { nome: "KIKI", id: 2142680, platinado: true, zerado: true, nota: 5.0 },
  { nome: "Mushroom Cats", id: 1071120, platinado: true, zerado: true, nota: 0.0 },
  { nome: "100 Hidden Frogs", id: 1806840, platinado: true, zerado: true, nota: 0.0 },
  
  // ------------------------------ ZERADOS: ---------------------------------
  { nome: "STAR WARS Battlefront II", id: 1237950, zerado: true, nota: 8.2 },
  { nome: "Titanfall 2", id: 1237970, zerado: true, nota: 8.4 },
  { nome: "Warhammer 40,000: Space Marine 2", id: 2183900, zerado: true, nota: 8.3 },
  { nome: "Need for Speed Heat", id: 1222680, zerado: true, nota: 7.4 },
  { nome: "Need for Speed Payback", id: 1262580, zerado: true, nota: 7.7 },
  { nome: "Plants vs. Zombies: Garden Warfare 2", id: 1922560, zerado: true, nota: 7.9 },
  { nome: "Watch Dogs 2", id: 447040, zerado: true, nota: 8.1 },
  { nome: "The Crew 2", id: 646910, zerado: true, nota: 8.3 },
  { nome: "Call of Duty: Advanced Warfare", id: 209650, zerado: true, nota: 8.5 },
  { nome: "DEATH STRANDING", id: 1850570, zerado: true, nota: 8.7 },
  { nome: "LEGO Star Wars: A Saga Skywalker", id: 920210, zerado: true, nota: 7.4 },
  { nome: "Coffee Talk: Episode 2 - Hibiscus & Butterfly", id: 1663220, zerado: true, nota: 7.5 },
  { nome: "911 Operator", id: 503560, zerado: true, nota: 7.1 },
  { nome: "Wednesdays", id: 2747770, zerado: true, nota: 7.0 },

  // ------------------------------ QUERO: ---------------------------------
  { nome: "Red Dead Redemption", id: 2668510, quero: true, tenho: false },
  { nome: "STAR WARS Jedi: Survivor", id: 1774580, quero: true, tenho: false },
  { nome: "The Last of Us Part I", id: 1888930, quero: true, tenho: false },
  { nome: "The Last of Us Part II Remastered", id: 2531310, quero: true, tenho: false },
  { nome: "Cuphead", id: 268910, quero: true, tenho: false },
  { nome: "Cult of the Lamb", id: 1313140, quero: true, tenho: false },
  { nome: "Atomic Heart", id: 668580, quero: true, tenho: false },
  { nome: "Marvel's Spider-Man Remastered", id: 1817070, quero: true, tenho: false },
  { nome: "Marvel's Spider-Man 2", id: 2651280, quero: true, tenho: false },
  { nome: "Outer Wilds", id: 753640, quero: true, tenho: false },
  { nome: "Rise of the Tomb Raider", id: 391220, quero: true, tenho: true },
  { nome: "Shadow of the Tomb Raider", id: 750920, quero: true, tenho: true },
  { nome: "Tomb Raider Game of the Year", id: 203160, quero: true, tenho: true},


  // --------------------------- JOGANDO ATUALMENTE: ------------------------------
  { nome: "Red Dead Redemption 2", id: 1174180, jogando: true },
  { nome: "HELLDIVERS™ 2", id: 553850, jogando: true },
  { nome: "Need for Speed™ Rivals", id: 1262600, jogando: true },
  { nome: "Hollow Knight: Silksong", id: 1030300, jogando: true },
  { nome: "Hollow Knight", id: 367520, jogando: true },
  { nome: "Beyond: Two Souls", id: 960990, jogando: true },
  { nome: "Days Gone", id: 1259420, jogando: true },
  { nome: "Titanfall 2", id: 1237970, jogando: true },
  { nome: "Drunken Goddess Reflux", id: 4150720, jogando: true },
  { nome: "Half-Life 2", id: 220, jogando: true },
  { nome: "EA SPORTS FC™ 26", id: 3405690, jogando: true },
  { nome: "Garry's Mod", id: 4000, jogando: true },
  { nome: "Awaria", id: 3274300, jogando: true },
  { nome: "LEGO® Marvel™ Super Heroes", id: 249130, jogando: true },
  { nome: "Spaceflight Simulator", id: 1718870, jogando: true }


];
