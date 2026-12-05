/*
  Dados do portfólio. As 5 versões do site leem este arquivo.

  Para adicionar um projeto: copie um bloco de "projetos", troque os textos
  e coloque as imagens em img/. A ordem da lista é a ordem no site.

  status: "loja"  publicado (Google Play, releases, extensão)
          "teste" em teste fechado
          "breve" pronto, aguardando lançamento
          "dev"   em desenvolvimento
          "case"  estudo de caso de UX
*/
window.PORTFOLIO = {
  dev: {
    nome: "Bruno Bruneli de Souza",
    apelido: "BronoDev",
    papel: "Desenvolvedor front-end e mobile · Product Designer (UX/UI)",
    resumo: "Projeto a interface e escrevo o código dela, da pesquisa e do fluxo até o componente funcionando em produção. Levo projetos de ponta a ponta: modelo o domínio, defino o fluxo, desenho a tela e implemento.",
    sobre: [
      "Sou do Rio Grande do Sul, formado em Análise e Desenvolvimento de Sistemas (UniRitter) e pós-graduado em Design de Produtos Digitais, UX/UI (Anhanguera).",
      "Desde 2023 atuo como freelancer em UX/UI, com foco em aplicativos do setor de saúde, onde o usuário chega ansioso e a interface precisa reduzir fricção em vez de criar.",
      "Em 2026 abri o Azuki & Pixel, meu estúdio de apps e jogos para Android, e publico tudo sozinho: código, arte, som, ficha da loja e testes."
    ],
    local: "Rio Grande do Sul, Brasil",
    disponivel: "Aberto a oportunidades e freelas em front-end, mobile e UX/UI.",
    email: "brunobrunelli1995@gmail.com",
    github: "https://github.com/BronoDev",
    linkedin: "https://www.linkedin.com/in/brono/",
    estudio: { nome: "Azuki & Pixel", url: "https://azukipixel.github.io/" }
  },

  formacao: [
    { titulo: "Pós-graduação em Design de Produtos Digitais (UX/UI)", lugar: "Anhanguera" },
    { titulo: "Análise e Desenvolvimento de Sistemas", lugar: "UniRitter" }
  ],

  processo: [
    { etapa: "Descoberta", sai: "Problema mapeado, jornada do usuário e hipóteses" },
    { etapa: "Definição", sai: "Fluxos, arquitetura de informação e wireframes" },
    { etapa: "Design", sai: "Protótipo navegável e componentes reutilizáveis" },
    { etapa: "Entrega", sai: "Código em produção, não um handoff jogado por cima do muro" }
  ],

  habilidades: [
    { area: "Front-end", itens: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite"] },
    { area: "Android", itens: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "Glance (widgets)", "Capacitor"] },
    { area: "Jogos", itens: ["Phaser", "PlayCanvas", "Canvas 2D", "Web Audio", "Pixel art procedural"] },
    { area: "Back-end e dados", itens: ["C# / .NET", "Node.js", "PHP", "PostgreSQL", "MySQL", "Redis"] },
    { area: "Google Play", itens: ["Play Console", "Play Billing", "Play Games Services", "AdMob", "Gradle Play Publisher"] },
    { area: "Design e ferramentas", itens: ["Figma", "UX Research", "Prototipagem", "Git", "Docker", "GitHub Actions"] }
  ],

  projetos: [
    {
      id: "cozy", nome: "Little Cozy World", tipo: "Jogo", plataforma: "Android", ano: 2026,
      status: "teste", statusTexto: "Teste fechado na Google Play · v0.4.2", cor: "#9b7fd1",
      resumo: "Bichinho virtual fofo com widget na tela inicial: 15 espécies, quarto decorável, minijogos e amigos por Bluetooth.",
      destaques: [
        "Toda a arte em pixel é gerada em código, com luz por pixel, rampas de 5 tons e pontilhado Bayer",
        "Widget 4×3 com o quarto e botões de comer, carinho e dormir",
        "Save na nuvem pelo Play Games e visitas entre amigos com Nearby Connections",
        "Simulação offline de até 48 h, com dia e noite pelo relógio do aparelho"
      ],
      tech: ["Kotlin", "Jetpack Compose", "Glance", "Play Games", "Nearby"],
      icone: "img/cozy-icon.png", banner: "img/cozy-banner.webp",
      telas: ["img/cozy-s1.webp", "img/cozy-s2.webp", "img/cozy-s3.webp"], pixel: true,
      links: [{ t: "Política de privacidade", u: "https://azukipixel.github.io/littlecozyworld/politica-de-privacidade.html" }]
    },
    {
      id: "restaurant", nome: "Restaurant Empire", tipo: "Jogo", plataforma: "Android", ano: 2026,
      status: "teste", statusTexto: "Teste fechado na Google Play · v1.2", cor: "#e07a3f",
      resumo: "Jogo idle de restaurante: comece numa lanchonete de esquina e chegue a uma franquia com café, pizzaria e sushi bar.",
      destaques: [
        "Simulação completa de clientes, garçons, chefs e caixa, com paciência e satisfação",
        "Arte isométrica e trilha lo-fi geradas em código, sem nenhum arquivo de mídia",
        "Ganhos offline, prestígio de franquia, decoração e conquistas",
        "Save versionado com migrações, hash de integridade e proteção contra volta do relógio"
      ],
      tech: ["TypeScript", "Phaser", "Capacitor", "AdMob", "Vite"],
      icone: "img/restaurant-icon.png", banner: "img/restaurant-banner.webp",
      telas: ["img/restaurant-s1.webp", "img/restaurant-s2.webp", "img/restaurant-s3.webp"],
      links: [{ t: "Página do jogo", u: "https://azukipixel.github.io/restaurantempire/" }]
    },
    {
      id: "idlehub", nome: "IdleHub", tipo: "Desktop", plataforma: "Windows", ano: 2026,
      status: "loja", statusTexto: "Publicado · v1.1.11", cor: "#3b82c4",
      resumo: "Navegador multi-contas para jogos idle, com instalador, versão portátil e atualização automática.",
      destaques: [
        "Várias contas do mesmo jogo abertas lado a lado, cada uma com sua sessão",
        "Atualiza sozinho quando sai uma versão nova",
        "Contas e configurações ficam separadas do programa e sobrevivem às atualizações"
      ],
      tech: ["Windows", "Auto-update", "GitHub Releases"],
      icone: "", banner: "", telas: [],
      links: [{ t: "Baixar", u: "https://github.com/BronoDev/idlehub-releases/releases/latest" }]
    },
    {
      id: "chatleve", nome: "Chat Leve", tipo: "Extensão", plataforma: "Chrome · Firefox · Opera GX", ano: 2026,
      status: "loja", statusTexto: "Código aberto", cor: "#a78bfa",
      resumo: "Extensão que organiza chats da Twitch e lives da Kick em abas leves e silenciosas, com fila, limites e checklist de bônus.",
      destaques: [
        "Abre só o popout oficial de chat da Twitch, numa aba inativa e sem som",
        "Painel com fila de canais, limites de consumo e leituras de pontos",
        "Pacotes para Chrome, Edge, Opera GX e Firefox, sem servidor próprio"
      ],
      tech: ["JavaScript", "WebExtensions", "Manifest V3"],
      icone: "", banner: "img/chatleve-s1.webp", telas: [],
      repo: "https://github.com/BronoDev/farm-pontos-twitch-kick", links: []
    },
    {
      id: "cofrinho", nome: "Cofrinho", tipo: "App", plataforma: "Android", ano: 2026,
      status: "breve", statusTexto: "Em breve na Google Play", cor: "#c8604f",
      resumo: "Finanças pessoais num cantinho aconchegante: gastos, orçamentos, metas, cartões e lembretes, tudo guardado só no celular.",
      destaques: [
        "Orçamentos por categoria com alertas em 80% e 100% e regra 50·30·20",
        "Relatórios com rosca por categoria, calendário de gastos e projeção do mês",
        "Contas fixas automáticas com notificações via WorkManager",
        "Bloqueio biométrico, 5 paletas, backup em JSON e exportação CSV"
      ],
      tech: ["Kotlin", "Jetpack Compose", "Room", "DataStore", "WorkManager"],
      icone: "img/cofrinho-icon.png", banner: "img/cofrinho-banner.webp",
      telas: ["img/cofrinho-s1.webp", "img/cofrinho-s2.webp", "img/cofrinho-s3.webp"],
      links: [{ t: "Página do app", u: "https://azukipixel.github.io/cofrinho/" }]
    },
    {
      id: "vendafacil", nome: "VendaFácil", tipo: "App", plataforma: "Android", ano: 2026,
      status: "loja", statusTexto: "Na Google Play", cor: "#2f9e5b",
      resumo: "O caderninho de vendas de quem empreende: vendas, estoque, fiado, Pix e painel do MEI no celular.",
      destaques: [
        "QR Code Pix gerado no aparelho, no padrão BR Code do Banco Central",
        "Painel do MEI com limite anual, projeção e lembrete do DAS",
        "Assinatura Pro pela Play Billing: importação de NF-e (XML), DRE e curva ABC",
        "Backup numa pasta privada do Google Drive e cobrança pelo WhatsApp"
      ],
      tech: ["Kotlin", "Jetpack Compose", "Room", "Play Billing", "Drive API"],
      icone: "img/vendafacil-icon.png", banner: "img/vendafacil-banner.webp",
      telas: ["img/vendafacil-s1.webp", "img/vendafacil-s2.webp", "img/vendafacil-s3.webp"],
      links: [
        { t: "Google Play", u: "https://play.google.com/store/apps/details?id=com.azukipixel.vendafacil" },
        { t: "Página do app", u: "https://azukipixel.github.io/vendafacil/" }
      ]
    },
    {
      id: "lista", nome: "Lista de Compras", tipo: "App", plataforma: "Android", ano: 2026,
      status: "dev", statusTexto: "Em desenvolvimento", cor: "#3f9a6b",
      resumo: "Lista de mercado por seção, com preços, total na hora, orçamento e histórico de gastos.",
      destaques: [
        "Itens se agrupam sozinhos pelas seções do mercado, na ordem do seu caminho",
        "Mais de 100 produtos prontos, ditado de vários itens de uma vez e leitor de código de barras",
        "Lembra o último preço pago e mostra quanto sobra do orçamento"
      ],
      tech: ["Kotlin", "Jetpack Compose", "Room"],
      icone: "img/lista-icon.png", banner: "img/lista-banner.webp",
      telas: ["img/lista-s1.webp", "img/lista-s2.webp", "img/lista-s3.webp"], links: []
    },
    {
      id: "pixelhorde", nome: "Pixel Horde", tipo: "Jogo", plataforma: "Android", ano: 2026,
      status: "breve", statusTexto: "Em breve na Google Play", cor: "#d94a64",
      resumo: "Sobrevivência em pixel art: escolha um herói, encare hordas de monstros e evolua suas armas.",
      destaques: [
        "Heróis com arma e habilidade únicas, armas que se combinam e evoluem",
        "Árvore de talentos, oito mapas e missões diárias",
        "Placar e conquistas no Google Play Games"
      ],
      tech: ["Android", "Play Games", "AdMob"],
      icone: "img/pixelhorde-icon.png", banner: "", telas: [], pixel: true,
      links: [{ t: "Página do jogo", u: "https://azukipixel.github.io/pixelhorde/" }]
    },
    {
      id: "mcpanel", nome: "mc-panel", tipo: "Web", plataforma: "Node.js", ano: 2026,
      status: "dev", statusTexto: "Código aberto", cor: "#5fa33b",
      resumo: "Painel web para criar e gerenciar servidores de Minecraft, com plugins e mods instalados direto do navegador.",
      destaques: [
        "Cria servidores de 8 softwares (Vanilla, Paper, Folia, Purpur, Fabric, Quilt, Forge, NeoForge) pelas APIs oficiais",
        "Instala plugins e mods do Modrinth, SpigotMC, Hangar e CurseForge",
        "Console ao vivo, arquivos, backups e jogadores pelo navegador"
      ],
      tech: ["Node.js", "JavaScript", "WebSocket"],
      icone: "", banner: "", telas: [],
      repo: "https://github.com/BronoDev/mc-panel", links: []
    },
    {
      id: "valdoria", nome: "Reinos de Valdoria", tipo: "Jogo", plataforma: "Navegador", ano: 2026,
      status: "dev", statusTexto: "Protótipo em desenvolvimento", cor: "#b8862e",
      resumo: "MMORPG isométrico para navegador com servidor autoritativo e cliente substituível: back-end .NET, clientes 2D e 3D e site institucional.",
      destaques: [
        "Uma interface, duas engines: os mesmos painéis em DOM puro servem o cliente Phaser 2D e o PlayCanvas 3D",
        "Servidor como única fonte de verdade, com pathfinding A* e dano calculados no back-end",
        "Mapas, skills, itens e missões em JSON: dá para balancear sem recompilar"
      ],
      tech: ["C#", ".NET 9", "TypeScript", "Phaser", "PlayCanvas", "PostgreSQL", "Redis", "Docker"],
      icone: "", banner: "", telas: [],
      repo: "https://github.com/BronoDev/MMO-RPG-REINOS-DE-VALDORIA", links: []
    },
    {
      id: "login", nome: "base-login-php-multi", tipo: "Web", plataforma: "PHP", ano: 2026,
      status: "loja", statusTexto: "Código aberto · v0.1", cor: "#7a6fb0",
      resumo: "Base de autenticação multiusuário em PHP puro, com login, perfil e painel administrativo prontos para reaproveitar.",
      destaques: [
        "Sessão que avisa 30 s antes de cair, com keepalive e renovação sem recarregar",
        "bcrypt custo 12, CSRF em todos os POSTs e rate limiting no login",
        "Painel admin com busca, filtro por perfil e histórico de IPs"
      ],
      tech: ["PHP 8", "PDO", "MySQL", "JavaScript"],
      icone: "", banner: "", telas: [],
      repo: "https://github.com/BronoDev/base-login-php-multi", links: []
    },
    {
      id: "triagem", nome: "Triagem e agendamento em saúde", tipo: "UX", plataforma: "Case de UX", ano: null,
      status: "case", statusTexto: "Estudo de caso", cor: "#2a9d8f",
      resumo: "Fluxo de triagem por sintomas com agendamento e lembretes, para reduzir encaminhamento errado e faltas em planos de saúde.",
      destaques: [
        "Pesquisa com usuários e mapa da jornada",
        "Fluxo de triagem que encaminha para a especialidade certa",
        "Protótipo navegável com agendamento e lembretes"
      ],
      tech: ["Figma", "UX Research", "Prototipagem"],
      icone: "", banner: "", telas: [], links: []
    }
  ]
};

/* Utilidades usadas pelas versões */
window.PF = {
  esc: s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
  iniciais: n => String(n).replace(/[^\p{L}\p{N} ]/gu, " ").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase(),
  todosLinks(p) {
    const l = [...(p.links || [])];
    if (p.repo) l.push({ t: "GitHub", u: p.repo });
    return l;
  },
  contagem() {
    const p = window.PORTFOLIO.projetos;
    return {
      total: p.length,
      android: p.filter(x => x.plataforma === "Android").length,
      jogos: p.filter(x => x.tipo === "Jogo").length,
      publicados: p.filter(x => x.status === "loja").length,
      teste: p.filter(x => x.status === "teste").length,
      tech: new Set(p.flatMap(x => x.tech)).size
    };
  }
};
