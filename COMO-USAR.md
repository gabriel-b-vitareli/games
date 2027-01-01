# Como usar o site

## Arquivos

| Arquivo | Para que serve | Você edita? |
|---|---|---|
| `games.js` | Lista de jogos e suas notas | Sim |
| `steam.js` | Data, Metacritic e preço | Não, é automático |
| `platinas/nome-do-jogo.html` | Página de cada platina | Sim |
| `platinas/_modelo.html` | Base para novas platinas | Copie, não preencha |
| `platinas/platina.js` e `.css` | Montagem e estilo das platinas | Só para mudar o visual |

## Cadastrar um jogo (`games.js`)

```js
{ nome: "LIMBO", id: 48000, platinado: true, zerado: true, nota: 9 },
```

- `id`: número no endereço do jogo na Steam (`/app/48000/`).
- `favorito`: posição no top. `platinado`, `zerado`, `quero`: `true`.
- `jogando`: `true` nos jogos que você está jogando agora.
- `nota`: de 0 a 10, com ponto nos decimais (`8.5`), ou `null`.
- `tenho`: nos jogos da fila, `true` se já está na sua conta.
- Fora da Steam: use `capa: "arquivo.png"` (em `media/`) e `link: "https://..."`.
- `lancamento`, `metacritic`, `preco`: preencha só para corrigir a Steam.

## Dados da Steam

O Actions atualiza o `steam.js` quando o `games.js` muda e toda segunda-feira.
Depois que ele rodar, faça **pull** antes de continuar editando.

## Criar uma platina

1. No `games.js`, marque o jogo com `platinado: true`.
2. Se a página ainda não existir, copie `_modelo.html` com o nome do jogo em
   minúsculas, sem acentos e com hífens: `Papers, Please` → `papers-please.html`.
3. No arquivo novo, troque `nome-do-jogo` e `NOME DO JOGO`.
4. Preencha o bloco `PLATINA`.

## Fotos e música

Coloque tudo em `media/platinas/nome-do-jogo/`:

```
media/platinas/papers-please/
  print.jpg      ← o print que marcou (um só)
  foto1.jpg      ← galeria (quantas quiser)
  foto2.png
  faixa1.mp3     ← playlist (quantas quiser)
  faixa2.mp3
```

E escreva só os nomes no bloco:

```js
  print: "print.jpg",
  legenda: "O momento que me marcou",
  galeria: [
    "foto1.jpg",
    { arquivo: "foto2.png", legenda: "Com legenda" }
  ],
  musicas: [
    { arquivo: "faixa1.mp3", nome: "Nome da música" },
    "faixa2.mp3"
  ],
```

Separe os itens com vírgula. Sem `galeria` (ou com `[]`), a seção não aparece.
Páginas criadas antes da galeria não têm essa linha: é só acrescentá-la.

As músicas tocam na ordem da lista e recomeçam do início no fim. O player tem
voltar, tocar/pausar e pular. **Easter egg:** dois cliques no nome da música
repetem a faixa atual (🔁); mais dois cliques, ou trocar de faixa, desligam.
O formato antigo (`musica` e `nomeMusica`) continua funcionando.

A nota vem do `games.js`. A música pode precisar de um clique para começar.
O visual do player fica em `platinas/player.css`.

## Clipes

Coloque os `.mp4` em `media/platinas/nome-do-jogo/` e liste no bloco `PLATINA`:

```js
  clipes: ["clipe1.mp4", { arquivo: "clipe2.mp4", legenda: "Extração no limite" }],
```

Use vídeo MP4 em H.264. O GitHub recusa arquivos acima de 100 MB (25 MB pelo
envio no site), e o site publicado deve ficar abaixo de 1 GB. Prefira clipes curtos.

## Se algo não aparecer

- O nome do arquivo precisa ser idêntico: `Foto.JPG` é diferente de `foto.jpg`.
- Página só com o topo do site: provável erro de digitação no bloco (vírgula,
  aspas ou crase). Aperte **F12** e veja a aba *Console*.
- Mudança que não apareceu: faça push, espere a publicação e use **Ctrl+F5**.
