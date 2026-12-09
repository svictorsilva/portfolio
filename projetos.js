/* ======================================================================
   SEUS PROJETOS
   Para adicionar um projeto novo:
   1. Copie o modelo abaixo (de { até },)
   2. Cole logo depois de "const PROJETOS = [" (o mais novo fica primeiro)
   3. Troque os textos e salve

   MODELO PARA COPIAR:
   {
     titulo: "Nome do projeto",
     ano: 2026,
     tags: ["React", "Node.js"],
     cor: "#2b3ae8",
     imagem: "",
     link: "",
     pt: {
       cliente: "Para quem foi feito",
       resumo: "Uma frase sobre o projeto.",
       descricao: "Um parágrafo contando o que você fez.",
     },
     en: {
       cliente: "Who it was made for",
       resumo: "One sentence about the project.",
       descricao: "A paragraph about what you did.",
     },
   },

   O que é cada campo:
   - tags:    tecnologias usadas; viram os filtros do site automaticamente
   - cor:     cor da capa, usada quando não houver imagem
   - imagem:  caminho da imagem na pasta img, ex. "img/meu-projeto.jpg" (opcional)
   - link:    site do projeto no ar (opcional). Vira o botão "Abrir projeto".
   - pt / en: textos em português e em inglês. Se deixar o "en" sem
              preencher, o site mostra o texto em português no lugar.
   Atenção: todo texto fica entre aspas "" e cada linha termina com vírgula.

   CAMPOS EXTRAS (todos opcionais; veja o projeto Gio logo abaixo como exemplo):
   - codigo:    link do repositório no GitHub. Vira o botão "Ver código".
   - video:     vídeo .mp4 do projeto funcionando. Aparece no topo da janela
                de detalhes, no lugar da capa, e toca sozinho sem som.
   - poster:    imagem mostrada enquanto o vídeo carrega.
   - galeria:   lista de prints, ex. ["img/.../tela1.webp", "img/.../tela2.webp"].
                Aparece na janela de detalhes; clicar abre o print em tamanho maior.
   - formato:   "celular" quando os prints são verticais (app mobile), para a
                galeria e o vídeo ficarem com proporção de celular.
                Deixe sem preencher para prints de computador (horizontais).
   - destaques: dentro de pt e en, uma lista de tópicos curtos, ex.
                destaques: ["Funciona offline", "Sem frameworks"],
   ====================================================================== */

/* ======================================================================
   TUTORIAL: COMO O PROJETO GIO FOI INCLUÍDO
   Use estes passos como receita para os próximos projetos.

   1. MÍDIAS
      - Rodei o app num celular simulado (390×844, o tamanho de um iPhone)
        e tirei um print de cada tela: abertura, início, agenda, quadros,
        rotina e jogo.
      - Gravei um vídeo de ~40 s usando o app e fiz uma capa 16:9 com três
        telas em mockup de celular sobre o azul do portfólio.
      - Otimizei tudo para a web antes de colocar no site:
          prints → .webp com 540 px de largura (~25 KB cada)
          capa   → .webp 1600×900 (~50 KB)
          vídeo  → .mp4 H.264, 540 px, sem áudio (~250 KB)
        Com ffmpeg, o vídeo fica assim:
          ffmpeg -i gravacao.webm -vf scale=540:-2 -c:v libx264 -crf 26
                 -pix_fmt yuv420p -movflags +faststart -an demo.mp4
        "+faststart" faz o vídeo começar a tocar antes de baixar inteiro.
        Para os prints, dá para usar o site squoosh.app e exportar em WebP.

   2. PASTA
      - Criei uma pasta só para o projeto: img/projetos/gio/
        Cada projeto novo ganha a sua (ex. img/projetos/agenda-facil/),
        assim a pasta img não vira bagunça.
      - Nomes de arquivo sem espaço, sem acento e em minúsculas
        (a Vercel diferencia maiúsculas de minúsculas: Capa.webp ≠ capa.webp).

   3. CADASTRO
      - Copiei o MODELO lá de cima, colei como primeiro item da lista
        PROJETOS (o mais novo aparece primeiro) e preenchi os campos.
      - Usei os campos extras: video, poster, galeria, formato "celular",
        codigo e destaques.

   4. JANELA DE DETALHES (script.js e style.css)
      - O modelo original só mostrava capa e texto. Para o Gio, a janela
        passou a mostrar vídeo, galeria de prints, destaques e o botão
        "Ver código". Os trechos novos estão marcados com
        "NOVO (projeto Gio)" no script.js e no style.css.
      - Projetos que não usam esses campos continuam iguais.

   5. TESTE E PUBLICAÇÃO
      - Abri o index.html com o Live Server, testei em português e inglês,
        no tema claro e escuro e na largura de celular (F12 → ícone de celular).
      - Commit e push:
          git add .
          git commit -m "Adiciona projeto Gio ao portfólio"
          git push
        A Vercel publica sozinha em devsilva.vercel.app depois do push.
   ====================================================================== */

const PROJETOS = [
  {
    titulo: "Gio",
    ano: 2026,
    tags: ["JavaScript", "PWA", "HTML/CSS"],
    cor: "#7b2fe0",
    imagem: "img/projetos/gio/capa.webp",
    link: "https://app-gio.netlify.app/",
    codigo: "https://github.com/svictorsilva/Projeto-GIO",
    video: "img/projetos/gio/demo.mp4",
    poster: "img/projetos/gio/demo-poster.webp",
    formato: "celular",
    galeria: [
      "img/projetos/gio/abertura.webp",
      "img/projetos/gio/inicio.webp",
      "img/projetos/gio/agenda.webp",
      "img/projetos/gio/quadros.webp",
      "img/projetos/gio/rotina.webp",
      "img/projetos/gio/jogo.webp",
    ],
    pt: {
      cliente: "Organizador pessoal (PWA)",
      resumo:
        "App instalável com agenda, quadro de tarefas, rotina e jogo da memória, feito com JavaScript puro.",
      descricao:
        "Desenvolvi o Gio para a minha namorada, Giovana, que queria um único app para cuidar da agenda, dos estudos e da rotina, com um momento de pausa no meio do dia. É um PWA: pode ser instalado na tela inicial do celular e funciona como app nativo, com ícone, tela cheia e uma abertura animada com uma capivara em SVG. Construí tudo sem frameworks, só com HTML, CSS e JavaScript, para dominar os fundamentos: cada tela é redesenhada a partir dos dados, os eventos são tratados por delegação e tudo fica salvo no próprio aparelho.",
      destaques: [
        "Agenda com calendário mensal gerado dinamicamente",
        "Quadro Kanban: A fazer, Fazendo e Feito",
        "Rotina com checklist e filtros por categoria",
        "Jogo da memória com embaralhamento Fisher-Yates",
        "PWA instalável, com Service Worker e cache offline",
        "Dados salvos no aparelho com localStorage",
        "Texto digitado escapado contra XSS",
      ],
    },
    en: {
      cliente: "Personal organizer (PWA)",
      resumo:
        "An installable app with a calendar, task board, routine and memory game, built with vanilla JavaScript.",
      descricao:
        "I built Gio for my girlfriend, Giovana, who wanted a single app to manage her schedule, studies and routine, plus a little break during the day. It's a PWA: it can be installed on a phone's home screen and behaves like a native app, with its own icon, full-screen mode and an animated splash screen featuring an SVG capybara. I built it with no frameworks, only HTML, CSS and JavaScript, to master the fundamentals: each screen is re-rendered from data, events are handled through delegation and everything is saved on the device.",
      destaques: [
        "Calendar with a dynamically generated monthly view",
        "Kanban board: To do, Doing and Done",
        "Routine checklist with category filters",
        "Memory game shuffled with Fisher-Yates",
        "Installable PWA with a Service Worker and offline cache",
        "Data saved on the device with localStorage",
        "User input escaped against XSS",
      ],
    },
  },
  {
    titulo: "Central de Chamados",
    ano: 2026,
    tags: ["Next.js", "TypeScript", "MySQL"],
    cor: "#12505a",
    imagem: "img/projetos/central-de-chamados/capa.webp",
    link: "https://chamados-central.vercel.app",
    codigo: "https://github.com/svictorsilva/central-de-chamados",
    video: "img/projetos/central-de-chamados/demo.mp4",
    poster: "img/projetos/central-de-chamados/demo-poster.webp",
    galeria: [
      "img/projetos/central-de-chamados/fila.webp",
      "img/projetos/central-de-chamados/detalhe.webp",
      "img/projetos/central-de-chamados/novo-chamado.webp",
      "img/projetos/central-de-chamados/solicitante.webp",
      "img/projetos/central-de-chamados/login.webp",
    ],
    pt: {
      cliente: "Help desk para TI",
      resumo: "Sistema de chamados com fila por urgência, prazo de atendimento e histórico.",
      descricao:
        "Trabalho com suporte de TI, então quis fazer um sistema de chamados do jeito que eu gostaria de usar. Quem tem um problema abre o chamado e escolhe o impacto. A TI vê tudo numa fila ordenada pela urgência e pelo prazo, assume o atendimento e conversa com quem abriu. Fiz com Next.js e MySQL, e as regras de permissão ficam no servidor: o solicitante só enxerga os próprios chamados e nunca vê as notas internas da equipe.",
      destaques: [
        "Dois perfis: técnico e solicitante",
        "Prazo (SLA) calculado pela prioridade, com barra de tempo",
        "Aba só com os chamados atrasados",
        "Notas internas que o solicitante não vê",
        "Histórico de tudo que mudou no chamado",
        "Login com senha em bcrypt e sessão em cookie",
        "Banco MySQL na nuvem (TiDB) e site na Vercel",
      ],
    },
    en: {
      cliente: "IT help desk",
      resumo: "A ticket system with an urgency-based queue, response deadlines and full history.",
      descricao:
        "I work in IT support, so I wanted to build a ticket system the way I'd like to use one. Whoever has a problem opens a ticket and picks the impact. IT sees everything in a queue sorted by urgency and deadline, takes the ticket and talks to the person who opened it. I built it with Next.js and MySQL, and the permission rules live on the server: requesters only see their own tickets and never see the team's internal notes.",
      destaques: [
        "Two roles: technician and requester",
        "Deadline (SLA) based on priority, with a progress bar",
        "A tab with only the overdue tickets",
        "Internal notes hidden from the requester",
        "History of every change on the ticket",
        "Passwords hashed with bcrypt and a cookie session",
        "MySQL database in the cloud (TiDB) and hosted on Vercel",
      ],
    },
  },
];

/* Projetos que ainda vão ser publicados. Ficam fora do site até irem para
   o ar: quando um ficar pronto, mova ele para a lista PROJETOS acima. */
const EM_BREVE = [
  {
    titulo: "Painel de Estoque",
    ano: 2025,
    tags: ["React", "Node.js", "Docker"],
    cor: "#2b3ae8",
    imagem: "",
    link: "",
    pt: {
      cliente: "Loja de materiais de construção",
      resumo: "Controle de estoque com alertas de produtos acabando.",
      descricao:
        "Painel em React com API em Node.js, rodando em containers Docker. Mostra entradas e saídas, gera relatórios e avisa quando um produto chega no estoque mínimo.",
    },
    en: {
      cliente: "Building supply store",
      resumo: "Inventory control with low-stock alerts.",
      descricao:
        "React dashboard with a Node.js API, running in Docker containers. It tracks stock in and out, generates reports and warns when a product hits minimum stock.",
    },
  },
  {
    titulo: "Automação de Relatórios",
    ano: 2025,
    tags: ["Python", "MySQL"],
    cor: "#1d2a44",
    imagem: "",
    link: "",
    pt: {
      cliente: "Projeto interno de TI",
      resumo: "Scripts que montam relatórios semanais sem trabalho manual.",
      descricao:
        "Scripts em Python que buscam dados no MySQL, montam planilhas e enviam por e-mail toda semana, poupando horas de trabalho repetitivo da equipe.",
    },
    en: {
      cliente: "Internal IT project",
      resumo: "Scripts that build weekly reports with no manual work.",
      descricao:
        "Python scripts that pull data from MySQL, build spreadsheets and email them every week, saving the team hours of repetitive work.",
    },
  },
  {
    titulo: "Portal do Aluno",
    ano: 2024,
    tags: ["C#", "JavaScript", "MySQL"],
    cor: "#b03ad6",
    imagem: "",
    link: "",
    pt: {
      cliente: "Escola de cursos livres",
      resumo: "Área do aluno com notas, frequência e materiais das aulas.",
      descricao:
        "Back-end em C# com banco MySQL e front-end em JavaScript. Os alunos acessam notas, frequência e materiais, e os professores lançam tudo por um painel simples.",
    },
    en: {
      cliente: "Short-course school",
      resumo: "Student area with grades, attendance and class materials.",
      descricao:
        "C# back-end with a MySQL database and a JavaScript front-end. Students check grades, attendance and materials, and teachers post everything from a simple dashboard.",
    },
  },
];

/* ======================================================================
   SUAS HABILIDADES
   Aparecem na seção "Sobre" e na faixa verde que fica rolando.
   Para adicionar, escreva entre aspas e separe com vírgula.
   ====================================================================== */
const SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "C#",
  "MySQL",
  "Docker",
];