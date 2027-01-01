const $ = s => document.querySelector(s);
// Caminho até a raiz do site ("../" dentro de platinas/)
const raiz = document.body.dataset.raiz || "";

const slug = j => j.slug || j.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const loja = j => j.link || `https://store.steampowered.com/app/${j.id}/`;
// Platinado abre a própria página; os outros abrem a loja
const link = j => j.platinado ? `${raiz}platinas/${slug(j)}.html` : loja(j);
const abrirEm = (a, j) => { a.href = link(j); a.target = j.platinado ? "_self" : "_blank"; };
const steam = (j, arquivo) => j.id && `https://cdn.cloudflare.steamstatic.com/steam/apps/${j.id}/${arquivo}`;

// Tenta cada endereço até um carregar
function imagem(img, fontes) {
  const fila = fontes.filter(Boolean);
  img.onerror = () => fila.length ? img.src = fila.shift() : img.onerror = null;
  img.src = fila.shift();
}
const capas = j => [j.capa && `${raiz}media/${j.capa}`, steam(j, "header.jpg")];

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
  a.className = "card"; a.rel = "noopener"; abrirEm(a, j);
  a.innerHTML = `<span>${j.nome}</span><small>${detalhes(j)}</small>`;
  a.prepend(capa(j));
  return a;
}

// Junta seus dados com os da Steam; o que você escreveu tem prioridade
const extra = typeof STEAM === "undefined" ? {} : STEAM;
JOGOS.forEach(j => {
  for (const [k, v] of Object.entries(extra[j.id] || {})) j[k] ??= v;
});

const reais = v => v === 0 ? "Grátis" : v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function detalhes(j) {
  return [
    j.nota != null && `★ ${j.nota}`,
    j.lancamento?.slice(0, 4),
    j.metacritic && `Metacritic ${j.metacritic}`,
    j.quero && (j.tenho ? "Na conta" : j.preco != null && reais(j.preco))
  ].filter(Boolean).join(" · ");
}

// [rótulo, valor do jogo, começa do maior?]
const ordens = {
  padrao: ["Ordem padrão"],
  nome: ["Ordem alfabética", j => j.nome, false],
  nota: ["Minha nota", j => j.nota, true],
  metacritic: ["Metacritic", j => j.metacritic, true],
  lancamento: ["Data de lançamento", j => j.lancamento, true],
  preco: ["Preço", j => j.tenho ? null : j.preco, false]
};
// Jogos sem o dado ficam sempre no fim
function ordenar(jogos, chave, inverter) {
  const [, valor, maior] = ordens[chave];
  if (!valor) return inverter ? [...jogos].reverse() : jogos;
  const sinal = (maior ? -1 : 1) * (inverter ? -1 : 1);
  return [...jogos].sort((a, b) => {
    const x = valor(a), y = valor(b);
    if (x == null || y == null) return (x == null) - (y == null);
    return sinal * (typeof x === "string" ? x.localeCompare(y, "pt-BR") : x - y);
  });
}

const listas = {
  jogando: JOGOS.filter(j => j.jogando),
  platinados: JOGOS.filter(j => j.platinado),
  zerados: JOGOS.filter(j => j.zerado),
  quero: JOGOS.filter(j => j.quero)
};
const nomes = { jogando: "Jogando agora", platinados: "Platinados", zerados: "Zerados", quero: "Quero jogar" };
const pagina = document.body.dataset.pagina;

$("header").innerHTML = `<a class="marca" href="${raiz}index.html">Gabriel Braga Vitareli</a><nav>${
  Object.entries({ inicio: "Início", ...nomes }).map(([id, n]) =>
    `<a href="${raiz}${id === "inicio" ? "index" : id}.html"${id === pagina ? ' aria-current="page"' : ""}>${n}</a>`).join("")
}<a href="https://github.com/gabriel-b-vitareli">GitHub</a></nav>`;

if (pagina === "inicio") {
  const favoritos = JOGOS.filter(j => j.favorito).sort((a, b) => a.favorito - b.favorito);
  const escolher = (j, botao) => {
    abrirEm($("#abrir"), j);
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

  // Critério das 3 capas de cada coleção (a melhor fica no meio do leque)
  const destaque = { platinados: "nota", zerados: "metacritic", quero: "lancamento" };
  for (const [id, jogos] of Object.entries(listas)) {
    const a = document.createElement("a");
    a.className = "colecao"; a.href = `${id}.html`;
    a.innerHTML = `<b>${jogos.length}</b>${nomes[id]}<div class="leque"></div>`;
    const [um, dois, tres] = ordenar(jogos, destaque[id] || "padrao", false);
    a.querySelector(".leque").append(...[dois, um, tres].filter(Boolean).map(capa));
    $(id === "jogando" ? "#jogando-card" : "#colecoes").append(a);
  }
} else if (listas[pagina]) {
  const jogos = listas[pagina];
  let filtro = "todos", inverter = false, visiveis = [];

  if (pagina === "quero") {
    $("#sortear").insertAdjacentHTML("beforebegin", [["todos", "Todos"], ["tenho", "Já tenho"], ["comprar", "Preciso comprar"]]
      .map(([f, n]) => `<button class="filtro" data-f="${f}" aria-pressed="${f === "todos"}">${n}</button>`).join(""));
  }
  $(".barra").insertAdjacentHTML("beforeend",
    `<details id="ordem" class="menu"><summary aria-label="Ordenar por">Ordem padrão</summary><div>${Object.entries(ordens)
      .filter(([k]) => k !== "preco" || pagina === "quero")
      .map(([k, [n]]) => `<label><input type="radio" name="ordem" value="${k}"${k === "padrao" ? " checked" : ""}>${n}</label>`).join("")}</div></details>
     <button id="inverter" aria-pressed="false">⇅ Inverter</button>`);

  const passa = {
    todos: () => true,
    platina: j => j.platinado,
    sem: j => !j.platinado,
    tenho: j => j.tenho,
    comprar: j => !j.tenho
  };
  // Lembra busca, filtro e ordem ao voltar de uma página de platina
  const chave = `filtros-${pagina}`;
  try {
    const salvo = JSON.parse(sessionStorage.getItem(chave));
    if (salvo) {
      $("#busca").value = salvo.busca;
      filtro = salvo.filtro;
      inverter = salvo.inverter;
      const opcao = $(`#ordem input[value="${salvo.ordem}"]`);
      if (opcao) opcao.checked = true;
      $("#ordem summary").textContent = ordens[$("#ordem input:checked").value][0];
      $("#inverter").setAttribute("aria-pressed", inverter);
      document.querySelectorAll(".filtro").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === filtro));
    }
  } catch {}

  const mostrar = () => {
    try {
      sessionStorage.setItem(chave, JSON.stringify({
        busca: $("#busca").value, filtro, inverter, ordem: $("#ordem input:checked").value
      }));
    } catch {}
    const termo = $("#busca").value.toLowerCase();
    visiveis = ordenar(jogos.filter(j => j.nome.toLowerCase().includes(termo) && passa[filtro](j)),
      $("#ordem input:checked").value, inverter);
    $(".grade").replaceChildren(...visiveis.map(card));
    if (!visiveis.length) $(".grade").innerHTML = '<p class="vazio">Nenhum jogo encontrado.</p>';
    $("#sorteado").textContent = "";
    if (pagina === "quero") $("#sortear").disabled = !visiveis.length;
  };
  $("#total").textContent = jogos.length;
  $("#busca").oninput = mostrar;
  const menu = $("#ordem");
  menu.onchange = () => {
    menu.querySelector("summary").textContent = ordens[menu.querySelector(":checked").value][0];
    mostrar();
  };
  // Fecha ao escolher com o mouse, ao clicar fora ou com Esc/Enter
  document.addEventListener("click", e => {
    if (!menu.contains(e.target) || (e.target.matches("input") && e.detail)) menu.open = false;
  });
  menu.onkeydown = e => {
    if (e.key === "Escape" || (e.key === "Enter" && e.target.matches("input"))) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  };
  $("#inverter").onclick = e => {
    inverter = !inverter;
    e.currentTarget.setAttribute("aria-pressed", inverter);
    mostrar();
  };
  document.querySelectorAll(".filtro").forEach(b => b.onclick = () => {
    filtro = b.dataset.f;
    document.querySelectorAll(".filtro").forEach(o => o.setAttribute("aria-pressed", o === b));
    mostrar();
  });
  mostrar();

  if (pagina === "quero") {
    $("#sortear").onclick = () => {
      mostrar();
      const i = Math.floor(Math.random() * visiveis.length);
      const escolhido = $(".grade").children[i];
      escolhido.classList.add("sorteada");
      escolhido.scrollIntoView({ block: "center", behavior: "smooth" });
      $("#sorteado").textContent = `O próximo é ${visiveis[i].nome}.`;
    };
  }
}
