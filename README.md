# bronodev.github.io

Portfólio de Bruno Bruneli de Souza (BronoDev), em https://bronodev.github.io

O mesmo conteúdo em cinco estilos:

| Versão | Estilo |
| --- | --- |
| [`/v1/`](https://bronodev.github.io/v1/) | Editor de código: projetos como arquivos e abas |
| [`/v2/`](https://bronodev.github.io/v2/) | Quadro suíço de partidas |
| [`/v3/`](https://bronodev.github.io/v3/) | Vitrine de celulares com as telas reais |
| [`/v4/`](https://bronodev.github.io/v4/) | Console de pixel art: cada projeto é um cartucho |
| [`/v5/`](https://bronodev.github.io/v5/) | Primeira página de jornal |

A página inicial mostra as cinco lado a lado.

## Adicionar ou atualizar um projeto

Todas as versões leem **`dados.js`**. Para incluir um projeto novo:

1. Copie um bloco de `projetos` em `dados.js` e troque os textos.
2. Coloque as imagens em `img/` (ícone `.png`, banner 1024×500 e telas em `.webp`).
3. A ordem da lista é a ordem no site; o primeiro vira o destaque.

Campos que podem ficar vazios: `icone`, `banner`, `telas`, `links`, `repo`. Sem imagem, o site desenha a capa com as iniciais e a cor do projeto.

Sem build: é HTML, CSS e JavaScript puros, servidos pelo GitHub Pages.
