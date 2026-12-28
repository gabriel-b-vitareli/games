// Um jogo por linha: nome, ID da Steam e marcações (capa só para jogo fora da Steam).
// favorito: posição no top | platinado, zerado, quero: true
const JOGOS = [

  // ------------------------------ FAVORITOS: ---------------------------------
  { nome: "Helldivers 2", id: 553850, favorito: 1, platinado: true },
  { nome: "The Walking Dead", id: 1449690, favorito: 2, platinado: true },
  { nome: "Hollow Knight", id: 367520, favorito: 3 },
  { nome: "Red Dead Redemption 2", id: 1174180, favorito: 4 },
  { nome: "Hollow Knight: Silksong", id: 1030300, favorito: 5 },
  { nome: "Batman: Arkham Knight", id: 208650, favorito: 6 },

  // ------------------------------ PLATINADOS: ---------------------------------
  { nome: "The WereCleaner", id: 2795000, platinado: true },
  { nome: "People Playground", id: 1118200, platinado: true },
  { nome: "Buckshot Roulette", id: 2835570, platinado: true },
  { nome: "LIMBO", id: 48000, platinado: true },
  { nome: "Papers, Please", id: 239030, platinado: true },
  { nome: "Dispatch", id: 2592160, platinado: true },
  { nome: "Detroit: Become Human", id: 1222140, platinado: true },
  { nome: "Unpacking", id: 1135690, platinado: true },
  { nome: "Slice Zombies for Kinect", capa: "slice-zombies.png", link: "https://www.xbox.com/pt-BR/games/store/slice-zombies-for-kinect/bt54q80snldq", platinado: true },
  { nome: "LEGO Batman: The Videogame", id: 21000, platinado: true },
  { nome: "Coffee Talk", id: 914800, platinado: true },
  { nome: "Star Wars Jedi: Fallen Order", id: 1172380, platinado: true },
  { nome: "Goat Simulator", id: 265930, platinado: true },
  { nome: "Max: The Curse of Brotherhood", id: 255390, platinado: true },
  { nome: "Fractured Minds", id: 688740, platinado: true },
  { nome: "KIKI", id: 2142680, platinado: true },
  { nome: "Mushroom Cats", id: 1071120, platinado: true },
  { nome: "100 Hidden Frogs", id: 1806840, platinado: true },
  
  // ------------------------------ ZERADOS: ---------------------------------
  { nome: "Wednesdays", id: 2747770, zerado: true },

  
  // Exemplos (apague as duas barras para usar):
  // { nome: "Nome do jogo", id: 000, zerado: true },
  // { nome: "Outro jogo", id: 000, quero: true },
];