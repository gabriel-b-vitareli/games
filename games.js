// Um jogo por linha: nome, ID da Steam e marcações (capa só para jogo fora da Steam).
// favorito: posição no top | platinado, zerado, quero: true
const JOGOS = [

  // ------------------------------ FAVORITOS: ---------------------------------
  { nome: "Helldivers 2", id: 553850, favorito: 1, platinado: true },
  { nome: "The Walking Dead", id: 1449690, favorito: 2, platinado: true, zerado: true },
  { nome: "Hollow Knight", id: 367520, favorito: 3, zerado: true },
  { nome: "Red Dead Redemption 2", id: 1174180, favorito: 4, zerado: true },
  { nome: "Hollow Knight: Silksong", id: 1030300, favorito: 5, zerado: true },
  { nome: "Batman: Arkham Knight", id: 208650, zerado: true, favorito: 6 },

  // ------------------------------ PLATINADOS: ---------------------------------
  { nome: "The WereCleaner", id: 2795000, platinado: true, zerado: true },
  { nome: "People Playground", id: 1118200, platinado: true, zerado: true },
  { nome: "Buckshot Roulette", id: 2835570, platinado: true, zerado: true },
  { nome: "LIMBO", id: 48000, platinado: true, zerado: true },
  { nome: "Papers, Please", id: 239030, platinado: true, zerado: true },
  { nome: "Dispatch", id: 2592160, platinado: true, zerado: true },
  { nome: "Detroit: Become Human", id: 1222140, platinado: true, zerado: true },
  { nome: "Unpacking", id: 1135690, platinado: true, zerado: true },
  { nome: "Slice Zombies for Kinect", capa: "slice-zombies.png", link: "https://www.xbox.com/pt-BR/games/store/slice-zombies-for-kinect/bt54q80snldq", platinado: true, zerado: true },
  { nome: "LEGO Batman: The Videogame", id: 21000, platinado: true, zerado: true },
  { nome: "Coffee Talk", id: 914800, platinado: true, zerado: true },
  { nome: "Star Wars Jedi: Fallen Order", id: 1172380, platinado: true, zerado: true },
  { nome: "Goat Simulator", id: 265930, platinado: true, zerado: true },
  { nome: "Max: The Curse of Brotherhood", id: 255390, platinado: true, zerado: true },
  { nome: "Fractured Minds", id: 688740, platinado: true, zerado: true },
  { nome: "KIKI", id: 2142680, platinado: true, zerado: true },
  { nome: "Mushroom Cats", id: 1071120, platinado: true, zerado: true },
  { nome: "100 Hidden Frogs", id: 1806840, platinado: true, zerado: true },
  
  // ------------------------------ ZERADOS: ---------------------------------
  { nome: "STAR WARS Battlefront II", id: 1237950, zerado: true },
  { nome: "Titanfall 2", id: 1237970, zerado: true },
  { nome: "Warhammer 40,000: Space Marine 2", id: 2183900, zerado: true },
  { nome: "Need for Speed Heat", id: 1222680, zerado: true },
  { nome: "Need for Speed Payback", id: 1262580, zerado: true },
  { nome: "Plants vs. Zombies: Garden Warfare 2", id: 1922560, zerado: true },
  { nome: "Watch Dogs 2", id: 447040, zerado: true },
  { nome: "The Crew 2", id: 646910, zerado: true },
  { nome: "Call of Duty: Advanced Warfare", id: 209650, zerado: true },
  { nome: "DEATH STRANDING", id: 1850570, zerado: true },
  { nome: "LEGO Star Wars: A Saga Skywalker", id: 920210, zerado: true },
  { nome: "Coffee Talk: Episode 2 - Hibiscus & Butterfly", id: 1663220, zerado: true },
  { nome: "911 Operator", id: 503560, zerado: true },
  { nome: "Wednesdays", id: 2747770, zerado: true },

  // ------------------------------ QUERO: ---------------------------------
  { nome: "Red Dead Redemption", id: 2668510, quero: true },
  { nome: "STAR WARS Jedi: Survivor", id: 1774580, quero: true },
  { nome: "The Last of Us Part I", id: 1888930, quero: true },
  { nome: "The Last of Us Part II Remastered", id: 2531310, quero: true },
  { nome: "Cuphead", id: 268910, quero: true },
  { nome: "Cult of the Lamb", id: 1313140, quero: true },


  // Exemplos (apague as duas barras para usar):
  // { nome: "Nome do jogo", id: 000, zerado: true },
  // { nome: "Outro jogo", id: 000, quero: true },
];