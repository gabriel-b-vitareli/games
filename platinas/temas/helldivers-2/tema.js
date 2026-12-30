(() => {
  document.body.classList.add("hd2");
  const BASE = "../media/platinas/helldivers-2/";
  const img = (arq, classe = "") => `<img class="${classe}" src="${BASE}tema/${arq}" alt="" onerror="this.remove()">`;
  const foto = arq => `style="background-image:url('${BASE}tema/${arq}'),linear-gradient(160deg,#3a2a14,#0d1418)"`;
  const som = nome => {
    const a = new Audio(`${BASE}sons/${nome}.mp3`);
    a.volume = 0.5;
    a.play().catch(() => {});
  };

  // Ícone da aba só nesta página: usa o primeiro arquivo que existir
  const icones = [`${BASE}tema/favicon.ico`, `${BASE}tema/favicon.png`, `${BASE}tema/favicon.ico.ico`,
    `${BASE}favicon.ico`, "../favicon.ico"];
  const teste = new Image();
  teste.onload = () => {
    document.querySelectorAll('link[rel~="icon"]').forEach(l => l.remove());
    document.head.append(Object.assign(document.createElement("link"), { rel: "icon", href: `${teste.src}?v=${Date.now()}` }));
  };
  teste.onerror = () => icones.length ? teste.src = icones.shift()
    : console.warn("Ícone não encontrado: coloque em media/platinas/helldivers-2/tema/favicon.ico");
  teste.onerror();

  // Céu (cápsulas e brasas), águia cruzando e camada de efeitos
  const particulas = (tag, n, t) => Array.from({ length: n }, (_, i) =>
    `<${tag} style="left:${(i * 37) % 100}%;animation-delay:-${(i * 1.3) % t}s;animation-duration:${t + i % 4}s"></${tag}>`).join("");
  document.body.insertAdjacentHTML("beforeend",
    `<div class="ceu" aria-hidden="true">${particulas("i", 7, 5)}${particulas("b", 30, 8)}</div>
     <div id="efeito" aria-hidden="true"></div>`);

  $(".topo div").insertAdjacentHTML("afterbegin", img("emblema.png", "emblema"));
  $(".topo h1").insertAdjacentHTML("afterend", '<p class="selo">Liberdade assegurada · Platina</p>');
  $(".topo").insertAdjacentHTML("afterend",
    `<div class="faixa" aria-hidden="true"><span>${"PELA SUPER TERRA ★ DEMOCRACIA GERENCIADA ★ ".repeat(6)}</span></div>`);

  const titulos = document.querySelectorAll(".platina h2");
  ["Relatório de missão", "Evidência de campo", "Arquivos do front"]
    .forEach((t, i) => titulos[i] && (titulos[i].textContent = t));

  // Suas operações: escreva em "relato" o que você fez e lembra de cada uma
  const operacoes = [
    { nome: "Cyberstan", quando: "Fevereiro de 2026 · Operation Valid Pretext", foto: "op-cyberstan.jpg", status: "Planeta não libertado",
      fato: "Invasão do mundo dos Ciborgues, com megafábricas e a capital Transcendence. A meta de 700 milhões de Autômatos foi batida, mas a libertação falhou.", relato: "" },
    { nome: "O Void", quando: "Agosto de 2026 · Operation Void Piercer", foto: "op-void.jpg", status: "Void dissolvido",
      fato: "Com Seasse assegurado, a equipe do Ministério da Ciência dissolveu o Void e os mundos afetados voltaram ao mapa.", relato: "" },
    { nome: "TCS+", quando: "A partir de junho de 2026 · Operation Celestial Fence", foto: "op-tcs.jpg", status: "Barreira em disputa",
      fato: "Rede de torres que espalha Termicide 2.0 contra os Terminídeos, erguida em planetas como Fronteria, Turing e Achird III, e depois alvo de sabotagem.", relato: "" }
  ];
  // Minha nave: troque nomes, siglas, cores e coloque os PNGs em tema/tripulacao/
  const tripulacao = [
    { nome: "Mandalorian1910", sigla: "M2", cor: "#ff8c08", foto: "m2.png" },
    { nome: "CømbineElite#818", sigla: "C3", cor: "#FF0096FF", foto: "c3.png" },
    { nome: "GuiWilliam25", sigla: "G1", cor: "#8be05a", foto: "g1.png" },
    { nome: "Pietro", sigla: "P2", cor: "#6c9cff", foto: "p2.png" }
  ];
  const frentes = [["Terminídeos", "terminideos", "Espalhe a democracia. E o inseticida."],
    ["Autômatos", "automatos", "Máquinas não votam."],
    ["Iluminados", "iluminados", "Eles voltaram. Nós também."]];
  // [nome, código, efeito, ícone, cor]
  const codigos = [["Reinforce", "↑↓→←↑", "pod", "reinforce", "#d9c56a"], ["Resupply", "↓↓↑→", "pod", "resupply", "#d9c56a"],
    ["Eagle Rearm", "↑↑←↑→", "", "eagle-rearm", "#d9c56a"], ["Eagle Cluster Bomb", "↑→↓↓→", "explosao", "cluster-bomb", "#e0524a"],
    ["Eagle 500KG Bomb", "↑←↓↓↓", "explosao", "bomba-500kg", "#e0524a"], ["Machine Gun Sentry", "↓↑→→↑", "pod", "mg-sentry", "#67a75a"],
    ["Recoilless Rifle", "↓←→→←", "pod", "recoilless", "#58b7d6"], ["Orbital Gatling Barrage", "→↓←↑↑", "explosao", "gatling-barrage", "#e0524a"]];
  const setas = c => [...c].map(d => `<i class="seta" data-d="${d}"></i>`).join("");

  $("#extras").innerHTML = `
    <h2>Super Terra</h2>
    <div class="terra">
      <div class="orbita"><span>super-terra.png</span><div class="globo-real">${img("super-terra.png")}</div>${img("destroyer.png", "destroyer")}</div>
      <div class="ficha-terra"><small>Setor Sol · Metrópole</small><h3>Super Terra</h3><p>Planeta natal da humanidade e capital da Federação da Super Terra, governada pela Democracia Gerenciada.</p></div>
    </div>
    <h2>Minha nave</h2>
    <div class="nave">
      <div class="casco">${img("destroyer.png")}<h3>N.S.T Cavaleira da Superterra</h3></div>
      <div class="tripulacao">${tripulacao.map(t => `<article style="--c:${t.cor}"><div>${img("tripulacao/" + t.foto)}</div><b>${t.sigla}</b><span>${t.nome}</span></article>`).join("")}</div>
    </div>
    <h2>Operações em que lutei</h2>
    <div class="ops">${operacoes.map(o => `<article><div class="cartaz">${img(o.foto, "borrado")}${img(o.foto)}<b>${o.status}</b></div>
      <h3>${o.nome}</h3><small>${o.quando}</small><p>${o.fato}</p>${o.relato ? `<blockquote>${o.relato}</blockquote>` : ""}</article>`).join("")}</div>
    <h2>Paisagens do front</h2>
    <div class="paisagens">${[1, 2, 3].map(i => `<div class="cena" ${foto(`paisagem-${i}.jpg`)}></div>`).join("")}</div>
    <h2>Momentos em movimento</h2>
    <div class="gifs">${[1, 2, 3, 4].map(i => img(`momento-${i}.gif`)).join("")}</div>
    <h2>Frentes de guerra</h2>
    <div class="frentes">${frentes.map(([n, f, t]) => `<button class="faccao" data-f="${f}">${img(f + ".png")}<h3>${n}</h3><p>${t}</p></button>`).join("")}</div>
    <h2>Terminal de estratagemas</h2>
    <div id="terminal">
      <div class="titulo-t"><span>◎ STRATAGEMS</span><output aria-live="polite"></output></div>
      <ul>${codigos.map(([n, c, , ic, cor]) => `<li style="--cor:${cor}"><span class="icone">${img(`icones/${ic}.png`)}</span><div><strong>${n}</strong><p>${setas(c)}</p></div></li>`).join("")}</ul>
      <div class="dpad">${[..."↑←↓→"].map(d => `<button data-s="${d}" aria-label="${d}"><i class="seta" data-d="${d}"></i></button>`).join("")}</div>
    </div>`;

  let digitado = "", visivel = false;
  const ocupados = new Set();
  const saida = $("#terminal output");
  const linhas = [...document.querySelectorAll("#terminal li")];
  const casa = i => !ocupados.has(i) && codigos[i][1].startsWith(digitado);
  const pintar = () => linhas.forEach((li, i) => {
    if (ocupados.has(i)) return;
    li.classList.toggle("fora", !!digitado && !casa(i));
    li.querySelectorAll(".seta").forEach((k, n) => k.classList.toggle("on", casa(i) && n < digitado.length));
  });

  function efeito(tipo) {
    const alvo = $("#efeito"), main = $("main");
    alvo.className = ""; main.classList.remove("tremer");
    void alvo.offsetWidth; // reinicia a animação
    alvo.className = tipo;
    if (tipo === "explosao") main.classList.add("tremer");
  }

  // Contagem regressiva na própria linha, como no jogo
  function contar(li, rotulo, s, fim) {
    li.querySelector("p").textContent = `${rotulo} 00:0${s}`;
    setTimeout(() => s > 1 ? contar(li, rotulo, s - 1, fim) : fim(), 1000);
  }
  function chamar(i) {
    const li = linhas[i], [, codigo, tipo] = codigos[i];
    ocupados.add(i);
    som("chamada");
    li.className = "vindo";
    contar(li, "INBOUND", 3, () => {
      efeito(tipo);
      li.className = "espera";
      contar(li, "Cooldown T-", 6, () => {
        li.className = "";
        li.querySelector("p").innerHTML = setas(codigo);
        ocupados.delete(i);
        pintar();
      });
    });
  }

  function entrar(seta) {
    digitado += seta;
    const vale = codigos.some((_, i) => casa(i));
    saida.textContent = vale ? "" : "Código inválido";
    if (vale) som("tecla"); else digitado = "";
    const achado = codigos.findIndex((c, i) => !ocupados.has(i) && c[1] === digitado);
    if (achado >= 0) { digitado = ""; chamar(achado); }
    pintar();
  }

  const teclas = { arrowup: "↑", arrowdown: "↓", arrowleft: "←", arrowright: "→", w: "↑", s: "↓", a: "←", d: "→" };
  new IntersectionObserver(([e]) => visivel = e.isIntersecting).observe($("#terminal"));
  document.addEventListener("keydown", e => {
    const seta = teclas[e.key.toLowerCase()];
    if (!seta || !visivel || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    if (!e.repeat) entrar(seta);
  });
  document.querySelectorAll(".dpad button").forEach(b => b.onclick = () => entrar(b.dataset.s));

  // Minério de platina, logo abaixo da ficha
  $(".platina dl").insertAdjacentHTML("afterend",
    `<button class="minerio"><span>${img("minerio-platina.png")}</span><b>Platina extraída</b><small>100% das conquistas. Amostra assegurada.</small></button>`);
  $(".minerio").onclick = e => {
    e.currentTarget.classList.remove("coletado");
    void e.currentTarget.offsetWidth;
    e.currentTarget.classList.add("coletado");
    som("sucesso");
  };

  // Facções: alerta, som, cor do tema e invasão por alguns segundos
  const invasoes = {
    terminideos: { cor: "#ff8a1f", aviso: "Brecha de insetos detectada", inimigo: "inimigo-terminideo.png" },
    automatos: { cor: "#ff3b30", aviso: "Nave de desembarque autômata detectada", inimigo: "inimigo-automato.png" },
    iluminados: { cor: "#b47cff", aviso: "Nave Iluminada detectada", inimigo: "inimigo-iluminado.png" }
  };
  let invadindo = false;
  document.querySelectorAll(".faccao").forEach(b => b.onclick = () => {
    if (invadindo) return;
    invadindo = true;
    const id = b.dataset.f, { cor, aviso, inimigo } = invasoes[id], main = $("main");
    som(id);
    main.style.setProperty("--am", cor);
    const cena = document.createElement("div");
    cena.className = `invasao ${id}`;
    cena.style.setProperty("--cor", cor);
    cena.innerHTML = `<p role="status">⚠ ${aviso}</p>` + Array.from({ length: 8 }, (_, i) =>
      `<span style="left:${4 + i * 12}%;animation-delay:${(i * 3 % 8) / 8}s"><img src="${BASE}tema/${inimigo}" alt=""></span><i style="top:${10 + i * 11}%;animation-delay:${i / 6}s"></i>`).join("");
    // Sem a imagem do inimigo, usa o logo da facção
    cena.querySelectorAll("img").forEach(im => im.onerror = () => { im.onerror = () => im.remove(); im.src = `${BASE}tema/${id}.png`; });
    document.body.append(cena);
    main.classList.add("tremer");
    setTimeout(() => {
      cena.remove();
      main.style.removeProperty("--am");
      main.classList.remove("tremer");
      invadindo = false;
    }, 5000);
  });

  // Este jogo não se "zera": tira a caixa da ficha
  document.querySelectorAll(".platina dl div").forEach(d => d.querySelector("dt").textContent === "Vezes zerado" && d.remove());

  // Seções surgem ao rolar a página
  const surgir = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("visto")));
  document.querySelectorAll(".platina h2, .terra, .nave, .ops, .paisagens, .frentes, #terminal")
    .forEach(el => { el.classList.add("surge"); surgir.observe(el); });
})();
