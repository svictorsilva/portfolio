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
   - link:    site do projeto ou repositório no GitHub (opcional)
   - pt / en: textos em português e em inglês. Se deixar o "en" sem
              preencher, o site mostra o texto em português no lugar.
   Atenção: todo texto fica entre aspas "" e cada linha termina com vírgula.
   ====================================================================== */

const PROJETOS = [
  {
    titulo: "Agenda Fácil",
    ano: 2026,
    tags: ["Next.js", "TypeScript", "MySQL"],
    cor: "#0e9f6e",
    imagem: "",
    link: "",
    pt: {
      cliente: "Sistema de agendamento para salões",
      resumo: "Clientes marcam horário pelo celular e o salão vê a agenda do dia.",
      descricao:
        "Desenvolvi o front-end em Next.js e a API com banco MySQL. O sistema evita horários duplicados, envia lembretes e mostra a agenda de cada profissional.",
    },
    en: {
      cliente: "Booking system for salons",
      resumo: "Clients book from their phone and the salon sees the day's schedule.",
      descricao:
        "I built the front-end in Next.js and the API with a MySQL database. The system prevents double bookings, sends reminders and shows each professional's schedule.",
    },
  },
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