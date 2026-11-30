import type { ProjectCase } from "@/types/project";

export const amentoria: ProjectCase = {
  slug: "amentoria",
  title: "AMentorIA",
  subtitle:
    "Tutor socrático com IA para o ENEM: guia o estudante com dicas progressivas em vez de entregar a resposta pronta.",
  period: { start: "2025-08", end: "2026-06" },
  context: "CESAR School",
  role: "Desenvolvedor Full-Stack (equipe de 5 integrantes)",
  stack: [
    { name: "Next.js", category: "frontend" },
    { name: "FastAPI", category: "backend" },
    { name: "PostgreSQL", category: "database" },
    { name: "OpenAI GPT-4o-mini", category: "other" },
    { name: "TypeScript", category: "frontend" },
    { name: "React", category: "frontend" },
    { name: "Tailwind CSS", category: "frontend" },
    { name: "Zustand", category: "frontend" },
    { name: "Python", category: "backend" },
    { name: "SQLAlchemy", category: "backend" },
    { name: "Pydantic", category: "backend" },
    { name: "JWT", category: "backend" },
    { name: "OpenAI Vision API", category: "other" },
    { name: "Docker", category: "devops" },
    { name: "Vercel", category: "devops" },
    { name: "Render", category: "devops" },
    { name: "Neon", category: "devops" },
  ],
  repoUrl: "https://github.com/phabp/AMentoriaProject",
  featured: true,
  order: 1,

  problem:
    "Ferramentas de IA generativa viraram o atalho preferido de muitos estudantes: basta colar a questão para receber a resposta pronta. Para quem se prepara para o ENEM, isso resolve a dúvida do momento, mas não constrói o raciocínio que a prova exige. Além disso, o professor perde a visibilidade de como o aluno está aprendendo. Queríamos uma IA que ajudasse a aprender em vez de terceirizar o pensamento, e que fosse viável de manter em produção, com controle de uso e de custo.",
  solution:
    "Em uma equipe de 5 pessoas, construímos o AMentorIA, um tutor que age como um professor que não entrega a resposta de imediato. O aluno envia a dúvida em texto ou como foto da questão; a IA identifica o tema (Matemática, Humanas etc.) e conduz o raciocínio com dicas progressivas. A resolução completa só aparece quando é realmente necessária e, ao final, o sistema gera uma questão inédita para fixação. Os professores têm acesso ao histórico dos alunos. Atuei como desenvolvedor full-stack: participei da engenharia de prompt do tutor, refinada em mais de 15 iterações, da autenticação JWT de ponta a ponta, do rate limiting diário e do deploy em produção.",
  architecture: {
    overview:
      "Arquitetura cliente-servidor em 3 camadas, com cada componente independente e comunicando por protocolos bem definidos. O frontend em Next.js consome a API FastAPI via HTTP/REST com JSON; o backend acessa o PostgreSQL por TCP com o SQLAlchemy ORM e um pool de conexões; e a OpenAI entra como um serviço externo desacoplado, chamado por HTTPS pelo SDK oficial. O frontend nunca fala direto com a OpenAI: toda chamada passa pela API, que autentica, verifica o limite diário e controla o tamanho do contexto antes de consultar o modelo. A separação também permite escalar cada camada de forma independente.",
    components: [
      {
        name: "Frontend (Next.js + TypeScript)",
        responsibility:
          "Interface de alunos e professores, com estado global em Zustand. O hook useAuth centraliza a sessão, o ProtectedRoute protege as páginas e o usuário é avisado antes de o token expirar.",
      },
      {
        name: "API (FastAPI + Python)",
        responsibility:
          "API REST com a lógica de negócio: autenticação JWT, controle do limite de interações, persistência do histórico e orquestração das chamadas à IA. Endpoints assíncronos (async/await).",
      },
      {
        name: "Banco (PostgreSQL + SQLAlchemy)",
        responsibility:
          "Usuários, histórico e uso diário. O pool de conexões do SQLAlchemy reaproveita conexões entre requisições concorrentes, e o pool_pre_ping descarta conexões inativas antes do uso.",
      },
      {
        name: "Serviço de IA (OpenAI)",
        responsibility:
          "GPT-4o-mini com system prompt socrático para gerar as dicas e a Vision API para interpretar fotos de questões.",
      },
      {
        name: "Infraestrutura",
        responsibility:
          "Frontend na Vercel, API no Render e PostgreSQL no Neon em produção; Docker para subir o banco no ambiente local.",
      },
    ],
  },
  challenges: [
    {
      title: "Ensinar sem entregar a resposta",
      description:
        "Modelos de linguagem são treinados para ser úteis, e para eles ser útil costuma significar responder. Nas primeiras versões, bastava o aluno insistir para o tutor pular as dicas e entregar o gabarito.",
      resolution:
        "Tratamos o system prompt como código e o refinamos em mais de 15 iterações, testando cada versão com tentativas reais de “quebrar” o tutor. O fluxo ficou explícito: identificar o tema, dar dicas graduais, liberar a resolução completa só quando necessário e fechar com uma nova questão de fixação.",
    },
    {
      title: "Não travar o servidor esperando a IA",
      description:
        "A função que chama a OpenAI é síncrona e pode levar vários segundos. Executada direto dentro de um endpoint async, ela bloquearia o event loop do FastAPI, e nenhum outro aluno seria atendido enquanto isso.",
      resolution:
        "Delegamos a chamada ao thread pool com run_in_threadpool, do Starlette. O event loop fica livre para atender outras requisições enquanto a resposta da IA não chega, e os demais endpoints seguem como corrotinas async.",
    },
    {
      title: "Controlar custo e tamanho do contexto",
      description:
        "Cada chamada à OpenAI custa por token, e o histórico da conversa cresce a cada mensagem. Sem controle, o custo por requisição e o tempo de resposta só aumentariam.",
      resolution:
        "Criamos duas barreiras antes de qualquer chamada. A função de truncamento corta mensagens acima de 1.500 caracteres, mantém só as 10 últimas e remove as mais antigas se a estimativa passar de ~3.000 tokens. Já o rate limiting diário (50 interações por aluno, com reset à meia-noite no PostgreSQL) responde localmente quando o limite é atingido, sem chamar a API.",
    },
    {
      title: "Sessão segura sem atrapalhar o estudo",
      description:
        "Um token expirado no meio de uma conversa derrubava o aluno sem aviso, e ele perdia o fio do raciocínio.",
      resolution:
        "Centralizamos a sessão no hook useAuth e protegemos as rotas com ProtectedRoute. O frontend acompanha a validade do JWT e avisa o usuário antes da expiração.",
    },
  ],
  results: [
    {
      metric: "15+",
      description: "iterações de engenharia de prompt até o tutor manter o método socrático",
    },
    {
      metric: "50/dia",
      description: "interações por aluno, verificadas antes de qualquer chamada à OpenAI",
    },
    {
      metric: "~3k",
      description: "tokens no máximo por contexto, com histórico limitado às 10 últimas mensagens",
    },
    {
      description:
        "Fluxo completo de tutoria: tema identificado, dicas progressivas, resolução sob demanda e questão inédita de fixação.",
    },
    {
      description: "Suporte multimodal: o aluno envia a foto da questão e a Vision API a interpreta.",
    },
    {
      description: "Visão do professor, com o histórico dos alunos ordenável na interface.",
    },
  ],
  highlights: [
    "Aplicação full-stack levada até produção (Vercel, Render e Neon)",
    "Concorrência no backend: async/await, thread pool e pool de conexões",
    "Autenticação JWT com useAuth, ProtectedRoute e aviso de expiração",
    "Otimizações no frontend com useMemo e useCallback",
  ],
  nextSteps: [
    "Streaming da resposta da IA, para exibir o texto palavra por palavra e reduzir a espera percebida.",
    "Cache de respostas para perguntas frequentes (ex.: Redis com TTL).",
    "Índices no banco para as consultas por aluno e data no uso diário e no histórico.",
    "Compressão das imagens no frontend antes do envio, diminuindo o payload em base64.",
  ],
};
