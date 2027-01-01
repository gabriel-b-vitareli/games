// Monta a página a partir do PLATINA (no HTML) e do games.js
(() => {
  const jogo = JOGOS.find(j => slug(j) === document.body.dataset.jogo);
  const main = $("main");
  const voltar = '<a class="voltar" href="../platinados.html">← Platinados</a>';
  if (!jogo) {
    main.innerHTML = `<div class="corpo">${voltar}<p>Jogo não encontrado no games.js.</p></div>`;
    return;
  }
  const p = PLATINA;
  const pasta = `../media/platinas/${slug(jogo)}/`;
  const dados = [["Nota", jogo.nota], ["Plataforma", p.plataforma], ["Tempo jogado", p.tempo],
    ["Início", p.inicio], ["Platina", p.platinadoEm], ["Vezes zerado", p.vezesZerado]];

  main.innerHTML = `
    <section class="topo"><img alt="">
      <div>${voltar}<h1>${jogo.nome}</h1><a href="${loja(jogo)}" target="_blank" rel="noopener">Ver na loja ↗</a></div>
    </section>
    <div class="corpo platina">
      <dl>${dados.map(([r, v]) => `<div><dt>${r}</dt><dd>${v === 0 || v ? v : "—"}</dd></div>`).join("")}</dl>
      <h2>Avaliação</h2><div id="avaliacao"></div>
      <h2>O print que marcou</h2><figure id="print"></figure>
      <section id="galeria" hidden><h2>Galeria</h2><div class="galeria"></div></section>
      <section id="clipes" hidden><h2>Clipes</h2><div class="clipes"></div></section>
      <div id="extras"></div>
    </div>`;

  imagem($(".topo img"), [steam(jogo, "library_hero.jpg"), ...capas(jogo)]);

  const paragrafos = p.avaliacao.split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
  $("#avaliacao").append(...(paragrafos.length ? paragrafos : ["Ainda vou escrever."]).map(t => {
    const el = document.createElement("p");
    el.textContent = t;
    return el;
  }));

  if (p.print) {
    $("#print").innerHTML = '<img alt=""><figcaption></figcaption>';
    $("#print img").src = pasta + p.print;
    $("#print img").alt = p.legenda || `Print de ${jogo.nome}`;
    $("#print figcaption").textContent = p.legenda;
  } else {
    $("#print").textContent = "Print em breve.";
  }

  // Galeria: aceita "foto.jpg" ou { arquivo: "foto.jpg", legenda: "..." }
  const fotos = (p.galeria || []).map(f => typeof f === "string" ? { arquivo: f } : f);
  $("#galeria").hidden = !fotos.length;
  $(".galeria").append(...fotos.map(f => {
    const figura = document.createElement("figure");
    const a = document.createElement("a"); // clicar abre a foto inteira
    const img = document.createElement("img");
    a.href = img.src = pasta + f.arquivo;
    a.target = "_blank";
    img.loading = "lazy";
    img.alt = f.legenda || `Foto de ${jogo.nome}`;
    a.append(img);
    figura.append(a);
    if (f.legenda) {
      const legenda = document.createElement("figcaption");
      legenda.textContent = f.legenda;
      figura.append(legenda);
    }
    return figura;
  }));

  // Clipes: aceita "clipe.mp4" ou { arquivo: "clipe.mp4", legenda: "..." }
  const clipes = (p.clipes || []).map(c => typeof c === "string" ? { arquivo: c } : c);
  $("#clipes").hidden = !clipes.length;
  $(".clipes").append(...clipes.map(c => {
    const figura = document.createElement("figure");
    const video = Object.assign(document.createElement("video"),
      { src: pasta + c.arquivo, controls: true, preload: "metadata", playsInline: true });
    figura.append(video);
    if (c.legenda) figura.append(Object.assign(document.createElement("figcaption"), { textContent: c.legenda }));
    return figura;
  }));

  // Playlist: aceita "faixa.mp3" ou { arquivo: "faixa.mp3", nome: "Nome" }.
  // O formato antigo (musica / nomeMusica) continua valendo.
  const faixas = (p.musicas?.length ? p.musicas
      : p.musica ? [{ arquivo: p.musica, nome: p.nomeMusica }] : [])
    .map(f => typeof f === "string" ? { arquivo: f } : f);
  if (faixas.length) criarPlayer(faixas);

  function criarPlayer(faixas) {
    document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="player.css">');
    const player = document.createElement("div");
    player.id = "player";
    player.innerHTML = `<button data-a="voltar" aria-label="Música anterior">⏮</button>
      <button data-a="tocar"></button>
      <button data-a="pular" aria-label="Próxima música">⏭</button>
      <span title="Clique duas vezes…"></span>`;
    document.body.append(player);

    const audio = new Audio();
    audio.volume = 0.4;
    const tocar = player.querySelector('[data-a="tocar"]');
    const titulo = player.querySelector("span");
    let atual = 0;

    const atualizar = () => {
      tocar.textContent = audio.paused ? "▶" : "❚❚";
      tocar.setAttribute("aria-label", audio.paused ? "Tocar" : "Pausar");
      const f = faixas[atual];
      titulo.textContent = `${audio.loop ? "🔁 " : ""}${f.nome || f.arquivo} (${atual + 1}/${faixas.length})`;
    };
    const play = () => audio.play().catch(() => {}); // pode exigir um clique antes
    // Dá a volta na lista nas duas pontas; trocar de faixa desliga o loop
    const carregar = i => {
      atual = (i + faixas.length) % faixas.length;
      audio.src = pasta + faixas[atual].arquivo;
      audio.loop = false;
      atualizar();
    };
    const mudar = passo => { carregar(atual + passo); play(); };

    audio.onplay = audio.onpause = atualizar;
    audio.onended = () => mudar(1);
    tocar.onclick = () => audio.paused ? play() : audio.pause();
    player.querySelector('[data-a="voltar"]').onclick = () => mudar(-1);
    player.querySelector('[data-a="pular"]').onclick = () => mudar(1);
    // Easter egg: dois cliques no nome repetem a música atual
    titulo.ondblclick = () => { audio.loop = !audio.loop; atualizar(); };

    // A música pausa enquanto um clipe toca e volta depois
    let retomar = false;
    const tocando = () => [...document.querySelectorAll("video")].some(v => !v.paused);
    document.addEventListener("play", e => {
      if (e.target.tagName !== "VIDEO") return;
      retomar ||= !audio.paused;
      audio.pause();
      document.querySelectorAll("video").forEach(v => v !== e.target && v.pause());
    }, true);
    const voltarMusica = () => setTimeout(() => {
      if (retomar && !tocando()) { retomar = false; play(); }
    }, 100);
    document.addEventListener("pause", e => e.target.tagName === "VIDEO" && voltarMusica(), true);

    carregar(0); // começa sempre pausada
  }

  // Temas: cada um mora em temas/<nome-do-jogo>/ (tema.css e tema.js)
  const TEMAS = ["helldivers-2", "the-walking-dead"];
  if (TEMAS.includes(slug(jogo))) {
    const base = `temas/${slug(jogo)}/tema`;
    document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="${base}.css?v=16">`);
    document.body.append(Object.assign(document.createElement("script"), { src: `${base}.js?v=16` }));
  }
})();
