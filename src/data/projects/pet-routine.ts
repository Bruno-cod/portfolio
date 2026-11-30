import type { ProjectCase } from "@/types/project";

export const petRoutine: ProjectCase = {
  slug: "pet-routine",
  title: "Pet Routine",
  subtitle:
    "App mobile para tutores organizarem a rotina de passeios dos pets, com backend em produção na AWS.",
  period: { start: "2026-08", end: "2026-11" },
  context: "CESAR School",
  course: "Desenvolvimento Mobile",
  role: "Desenvolvedor Mobile & Cloud/DevOps (projeto individual)",
  stack: [
    { name: "React Native", category: "frontend" },
    { name: "Expo Router", category: "frontend" },
    { name: "TypeScript", category: "frontend" },
    { name: "AWS EC2", category: "devops" },
    { name: "Docker Compose", category: "devops" },
    { name: "Expo SDK 57", category: "frontend" },
    { name: "Zustand", category: "frontend" },
    { name: "GlueStack UI", category: "frontend" },
    { name: "NativeWind", category: "frontend" },
    { name: "expo-sqlite", category: "database" },
    { name: "AsyncStorage", category: "database" },
    { name: "Express + SQLite + JWT", category: "backend" },
    { name: "Caddy + Let's Encrypt", category: "devops" },
    { name: "EAS Build / OTA", category: "devops" },
    { name: "expo-location", category: "other" },
    { name: "expo-image-picker", category: "other" },
    { name: "expo-notifications", category: "other" },
  ],
  repoUrl:
    "https://github.com/school-cesar/desenvolvimento-mobile-pet-routine-mini-projeto-bruno-cod",
  featured: false,
  order: 3,

  problem:
    "Quem cuida de vários pets precisa lembrar quem já passeou, quem ainda está pendente e onde foi o último passeio, informações que se perdem facilmente na correria. No mini-projeto da disciplina de Desenvolvimento Mobile, o desafio era construir um app completo para essa rotina, usando recursos nativos do celular (câmera, GPS, notificações, armazenamento local), e publicá-lo de forma real, com o backend acessível pela internet e não apenas na máquina local.",
  solution:
    "Desenvolvi sozinho o Pet Routine em Expo + React Native com TypeScript estrito. O tutor faz login (JWT) e gerencia sua “matilha” em uma lista agrupada por status do passeio, com busca, chips de filtro com contador e pull-to-refresh. O app também tem cadastro de pets com foto (galeria ou câmera), registro de passeio com GPS e foto, cronômetro com histórico salvo em SQLite e notificações locais de lembrete. Reformulei a interface com um design system próprio, o Street Pet, e publiquei o backend REST da disciplina (Express + SQLite + JWT) em uma instância AWS EC2 com HTTPS, conectando o app à API em produção.",
  architecture: {
    overview:
      "App em Expo Router com rotas por arquivo (abas, grupo de autenticação, rota dinâmica e modais) e um Auth Guard no layout raiz que só decide entre login e app depois de ler a sessão do disco, para a tela de login não “piscar”. O estado global fica em stores Zustand; a sessão e as preferências ficam no AsyncStorage e o histórico de passeios, no SQLite local. O app consome uma API REST com JWT, publicada com Docker Compose em uma EC2 com Elastic IP. O Caddy faz o proxy reverso com HTTPS via Let's Encrypt, e o banco SQLite do servidor fica em um volume persistente.",
    components: [
      {
        name: "Rotas (Expo Router)",
        responsibility:
          "Abas “Sua matilha” e “Painel”, grupo (auth), detalhe dinâmico /pet/[id], registro de passeio e modais de cadastro e foto.",
      },
      {
        name: "Estado e persistência",
        responsibility:
          "Stores Zustand (auth, pets, preferências), AsyncStorage para a sessão e o tema, e expo-sqlite para o histórico de passeios.",
      },
      {
        name: "Recursos nativos",
        responsibility:
          "Câmera e galeria com recorte 1:1, GPS com geocodificação reversa do local do passeio e notificações locais (lembrete de 5 s e diário às 18h).",
      },
      {
        name: "Design System Street Pet",
        responsibility:
          "GlueStack UI + NativeWind lendo os tokens do tema como variáveis CSS: trocar o tema repinta o app inteiro sem recriar a navegação.",
      },
      {
        name: "Infra na AWS",
        responsibility:
          "EC2 com Elastic IP, Docker Compose, Caddy como proxy reverso com HTTPS (Let's Encrypt via sslip.io) e SQLite em volume persistente.",
      },
      {
        name: "Build e OTA (EAS)",
        responsibility:
          "Perfis development, preview (.apk) e production, com atualizações over-the-air por canal.",
      },
    ],
  },
  challenges: [
    {
      title: "Módulos nativos derrubando o app no Expo Go",
      description:
        "O @expo/ui e o expo-updates exigem o módulo nativo já no import. No Expo Go, que não traz esses módulos, o @expo/ui chegou a derrubar o aplicativo inteiro.",
      resolution:
        "O Painel passou a detectar quando roda no Expo Go e usar versões em React Native com o mesmo comportamento. Na build nativa, os controles são carregados sob demanda com React.lazy. Cada card do Painel fica dentro de um Error Boundary próprio, então uma falha localizada não derruba a tela.",
    },
    {
      title: "Do localhost para a nuvem",
      description:
        "Com o backend rodando localmente, o app só funcionava no emulador ou na mesma rede Wi-Fi do computador.",
      resolution:
        "Publiquei a API em uma instância AWS EC2 com Docker Compose e Elastic IP, mantendo o SQLite em um volume persistente para os dados sobreviverem a reinícios do container. A URL da API virou variável de ambiente (EXPO_PUBLIC_API_URL), configurada por perfil de build.",
    },
    {
      title: "HTTPS sem domínio próprio",
      description:
        "Expor a API por IP com HTTP puro deixa o tráfego, inclusive o token JWT, sem criptografia, e plataformas mobile restringem conexões inseguras. Só que não havia um domínio registrado para emitir o certificado.",
      resolution:
        "Usei o sslip.io para obter um hostname a partir do Elastic IP e configurei o Caddy como proxy reverso, emitindo automaticamente o certificado Let's Encrypt. Um endpoint /health público permite verificar a API em produção.",
    },
    {
      title: "Status do passeio legível à primeira vista",
      description:
        "Na versão anterior, o status aparecia como texto solto no canto do card, e o roxo da marca tinha pouco contraste como texto no modo escuro.",
      resolution:
        "Reformulei a interface com o Street Pet (neo-brutalismo suave): badges semânticos de alto contraste por status e chips de filtro com contador. Também criei um token de cor só para texto (primariaTexto), separado do roxo usado nos botões.",
    },
  ],
  results: [
    {
      metric: "3",
      description: "perfis de build EAS (development, preview e production), com atualizações OTA",
    },
    {
      metric: "HTTPS",
      description: "API em produção na AWS EC2, com certificado Let's Encrypt e health check público",
    },
    {
      description:
        "App completo com câmera, GPS, notificações locais e SQLite, tratando separadamente permissão negada, permissão bloqueada e GPS desligado.",
    },
    {
      description:
        "Estados de interface cobertos: carregando, erro com “Tentar de novo”, busca sem resultado, filtro vazio e conta sem pets.",
    },
  ],
  highlights: [
    "Projeto individual, do app ao deploy em nuvem",
    "Expo Router com Auth Guard e sessão persistida",
    "Fallbacks para o Expo Go com React.lazy e Error Boundaries",
    "Design system próprio (Street Pet) com tema claro/escuro",
  ],
};
