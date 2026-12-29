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

const poster = j => [steam(j, "library_600x900.jpg"), ...capas(j)];

// Capa em pé; se só existir a deitada, ela aparece inteira
function capa(j) {
  const div = document.createElement("div");
  div.className = "capa";
  div.innerHTML = '<img loading="lazy" alt="">';
  const img = div.firstChild;
  img.onload = () => img.classList.toggle("larga", img.naturalWidth > img.naturalHeight);
  imagem(img, poster(j));
  return div;
}

function card(j) {
  const a = document.createElement("a");
  a.className = "card"; a.href = link(j); a.target = "_blank"; a.rel = "noopener";
  a.innerHTML = `<span>${j.nome}</span>`;
  a.prepend(capa(j));
  return a;
}

const listas = {
  platinados: JOGOS.filter(j => j.platinado),
  zerados: JOGOS.filter(j => j.zerado),
  quero: JOGOS.filter(j => j.quero)
};
const nomes = { platinados: "Platinados", zerados: "Zerados", quero: "Quero jogar" };
const pagina = document.body.dataset.pagina;

$("header").innerHTML = `<a class="marca" href="index.html">Gabriel Braga Vitareli</a><nav>${
  Object.entries({ inicio: "Início", ...nomes }).map(([id, n]) =>
    `<a href="${id === "inicio" ? "index" : id}.html"${id === pagina ? ' aria-current="page"' : ""}>${n}</a>`).join("")
}<a href="https://github.com/gabriel-b-vitareli">GitHub</a></nav>`;

if (pagina === "inicio") {
  const favoritos = JOGOS.filter(j => j.favorito).sort((a, b) => a.favorito - b.favorito);
  const escolher = (j, botao) => {
    $("#abrir").href = link(j);
    $("#titulo").textContent = j.nome;
    $("#posicao").textContent = `Favorito #${j.favorito}`;
    imagem($("#arte"), [steam(j, "library_hero.jpg"), ...capas(j)]);
    document.querySelectorAll("#seletor button").forEach(b => b.setAttribute("aria-pressed", b === botao));
  };
  favoritos.forEach(j => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", j.nome);
    b.innerHTML = '<img alt="">';
    imagem(b.firstChild, capas(j));
    b.onclick = () => escolher(j, b);
    $("#seletor").append(b);
  });
  escolher(favoritos[0], $("#seletor button"));

  for (const [id, jogos] of Object.entries(listas)) {
    const a = document.createElement("a");
    a.className = "colecao"; a.href = `${id}.html`;
    a.innerHTML = `<b>${jogos.length}</b>${nomes[id]}<div class="leque"></div>`;
    a.querySelector(".leque").append(...jogos.slice(-3).map(capa));
    $("#colecoes").append(a);
  }
} else {
  const jogos = listas[pagina];
  let filtro = "todos";
  const mostrar = () => {
    const termo = $("#busca").value.toLowerCase();
    const visiveis = jogos.filter(j => j.nome.toLowerCase().includes(termo) &&
      (filtro === "todos" || (filtro === "platina") === !!j.platinado));
    $(".grade").replaceChildren(...visiveis.map(card));
    if (!visiveis.length) $(".grade").innerHTML = '<p class="vazio">Nenhum jogo encontrado.</p>';
  };
  $("#total").textContent = jogos.length;
  $("#busca").oninput = mostrar;
  document.querySelectorAll(".filtro").forEach(b => b.onclick = () => {
    filtro = b.dataset.f;
    document.querySelectorAll(".filtro").forEach(o => o.setAttribute("aria-pressed", o === b));
    mostrar();
  });
  mostrar();
  if (pagina === "quero") {
    $("#sortear").disabled = !jogos.length;
    $("#sortear").onclick = () => {
      $("#busca").value = ""; mostrar();
      const i = Math.floor(Math.random() * jogos.length);
      const escolhido = $(".grade").children[i];
      escolhido.classList.add("sorteada");
      escolhido.scrollIntoView({ block: "center", behavior: "smooth" });
      $("#sorteado").textContent = `O próximo é ${jogos[i].nome}.`;
    };
  }
}
