# bronodev.github.io

Portfólio de Bruno Bruneli de Souza (BronoDev), em https://bronodev.github.io

Um console portátil em pixel art: cada projeto é um cartucho. Clique num cartucho, use o direcional ou as setas do teclado para trocar o que aparece na tela.

## Adicionar ou atualizar um projeto

O site lê os projetos de **`dados.js`**. Para incluir um projeto novo:

1. Copie um bloco de `projetos` em `dados.js` e troque os textos.
2. Coloque as imagens em `img/` (ícone `.png`, banner 1024×500 e telas em `.webp`).
3. A ordem da lista é a ordem no site; o primeiro aparece no console ao abrir.

Campos que podem ficar vazios: `icone`, `banner`, `telas`, `links`, `repo`. Sem imagem, o site desenha a capa com as iniciais e a cor do projeto.

O mapa de fases vem de `jornada`, também em `dados.js`. A última fase com `futuro: true` aparece como "?".

Cada projeto tem um link direto pelo `id`: `https://bronodev.github.io/?p=cozy`. O botão LINK na janela do projeto copia esse endereço.

Sem build: é HTML, CSS e JavaScript puros, servidos pelo GitHub Pages.
