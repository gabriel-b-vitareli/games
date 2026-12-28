const $ = s => document.querySelector(s);
const link = j => j.link || `https://store.steampowered.com/app/${j.id}/`;
const steam = (j, arquivo) => j.id && `https://cdn.cloudflare.steamstatic.com/steam/apps/${j.id}/${arquivo}`;

// Tenta cada endereço até um carregar
function imagem(img, fontes) {
  const fila = fontes.filter(Boolean);
  img.onerror = () => fila.length ? img.src = fila.shift() : img.onerror = null;
  img.src = fila.shift();
}
const capas = j => [j.capa && `media/${j.capa}`, steam(j, "header.jpg")];

function card(j) {
  const a = document.createElement("a");
  a.className = "card"; a.href = link(j); a.target = "_blank"; a.rel = "noopener";
  a.innerHTML = `<div><img loading="lazy" alt=""></div><span>${j.nome}</span>`;
  imagem(a.querySelector("img"), capas(j));
  return a;
}

function lista(secao, jogos, vazio) {
  const grade = $(`#${secao} .grade`);
  grade.replaceChildren(...jogos.map(card));
  if (!jogos.length) grade.innerHTML = `<p class="vazio">${vazio}</p>`;
}

const favoritos = JOGOS.filter(j => j.favorito).sort((a, b) => a.favorito - b.favorito);
function escolher(j, botao) {
  $("#palco").href = link(j);
  $("#titulo").textContent = j.nome;
  $("#posicao").textContent = `#${j.favorito}`;
  $("#arte").alt = `Arte de ${j.nome}`;
  imagem($("#arte"), [steam(j, "library_hero.jpg"), ...capas(j)]);
  document.querySelectorAll("#seletor button").forEach(b => b.setAttribute("aria-pressed", b === botao));
}
favoritos.forEach(j => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", j.nome);
  b.innerHTML = '<img alt="">';
  imagem(b.firstChild, capas(j));
  b.onclick = () => escolher(j, b);
  $("#seletor").append(b);
});
escolher(favoritos[0], $("#seletor button"));

const platinados = JOGOS.filter(j => j.platinado);
const zerados = JOGOS.filter(j => j.zerado);
const quero = JOGOS.filter(j => j.quero);
[["platinados", platinados], ["zerados", zerados], ["quero", quero]]
  .forEach(([id, l]) => $(`#${id} small`).textContent = l.length || "");

lista("platinados", platinados, "Nenhum platinado ainda.");
lista("zerados", zerados, "Adicione jogos com zerado: true no games.js.");
lista("quero", quero, "Adicione jogos com quero: true no games.js.");

$("#busca").oninput = e => lista("zerados",
  zerados.filter(j => j.nome.toLowerCase().includes(e.target.value.toLowerCase())),
  "Nenhum jogo encontrado.");

$("#sortear").disabled = !quero.length;
$("#sortear").onclick = () =>
  $("#sorteado").textContent = `O próximo é ${quero[Math.floor(Math.random() * quero.length)].nome}.`;