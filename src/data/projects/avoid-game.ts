import type { ProjectCase } from "@/types/project";

export const avoidGame: ProjectCase = {
  slug: "avoid-game",
  title: "(A)void Game",
  subtitle:
    "Jogo de aventura e combate em terminal, escrito em C, com chefão final e ranking persistente.",
  period: { start: "2025-02", end: "2025-06" },
  context: "CESAR School",
  course: "Programação Imperativa e Funcional",
  role: "Desenvolvedor C (equipe de 4 integrantes)",
  stack: [
    { name: "C", category: "backend" },
    { name: "GCC", category: "tooling" },
    { name: "windows.h / time.h", category: "other" },
    { name: "screen.h / keyboard.h / timer.h", category: "other" },
  ],
  repoUrl: "https://github.com/Bruno-cod",
  featured: false,
  order: 5,

  problem:
    "Na disciplina de Programação Imperativa e Funcional, o desafio era construir um jogo completo em C rodando no terminal, sem engine nem biblioteca gráfica. Isso significa lidar diretamente com o que normalmente vem pronto: desenhar a tela, ler o teclado em tempo real, controlar o tempo do jogo e guardar dados entre execuções.",
  solution:
    "Desenvolvemos o (A)void Game, um jogo de aventura e combate com menu navegável pelo teclado, sprites em ASCII e movimentação em 4 direções. São 5 fases progressivas: as 4 primeiras com obstáculos em padrões direcionais variados e a Fase 5 com uma batalha contra o chefão final, com barra de vida de 10 pontos e troca de tiros. A pontuação combina o tempo de sobrevivência com 100 pontos por acerto no chefão, e um ranking Top 20 é mantido entre sessões.",
  architecture: {
    overview:
      "Programa modular em C, com o estado do jogo representado por structs (Personagem, Obstáculos, Tiro e Pontuação) e um laço principal que lê a entrada, atualiza a posição dos elementos, verifica colisões e redesenha a tela a cada ciclo. As bibliotecas customizadas screen.h, keyboard.h e timer.h abstraem terminal, teclado e tempo, apoiadas em windows.h e time.h.",
    components: [
      {
        name: "Game loop",
        responsibility:
          "Lê a entrada, atualiza o estado, verifica colisões e redesenha a tela a cada ciclo.",
      },
      {
        name: "Structs do domínio",
        responsibility:
          "Personagem, Obstáculos, Tiro e Pontuação concentram os dados de cada elemento do jogo.",
      },
      {
        name: "screen.h / keyboard.h / timer.h",
        responsibility:
          "Bibliotecas customizadas que abstraem o desenho no terminal, a leitura de teclas e o controle de tempo.",
      },
      {
        name: "Sistema de fases",
        responsibility: "5 fases progressivas, da esquiva de obstáculos à batalha contra o chefão.",
      },
      {
        name: "Ranking persistente",
        responsibility: "Pontuações mantidas entre sessões, preservando o Top 20.",
      },
    ],
  },
  challenges: [
    {
      title: "Colisão em tempo real no terminal",
      description:
        "Sem engine, cada movimento do personagem, dos obstáculos e dos tiros precisava ser conferido manualmente a cada ciclo do jogo.",
      resolution:
        "Representamos cada elemento com uma struct própria, com posição e estado, e centralizamos a detecção de colisão em funções reaproveitadas por todas as fases.",
    },
    {
      title: "Progressão de dificuldade",
      description:
        "Um jogo com a mesma mecânica do início ao fim perde o interesse rapidamente.",
      resolution:
        "Desenhamos 4 fases com padrões direcionais diferentes de obstáculos e fechamos com a Fase 5, que introduz uma mecânica nova: combate contra o chefão, com barra de vida e troca de tiros.",
    },
    {
      title: "Persistir o ranking em C",
      description:
        "Manter o ranking entre execuções exige ler, ordenar e regravar os dados sem perder o histórico.",
      resolution:
        "Implementamos a leitura e a gravação do ranking com ordenação por pontuação, mantendo apenas as 20 melhores entradas a cada nova partida.",
    },
  ],
  results: [
    { metric: "5", description: "fases progressivas, com chefão final de 10 pontos de vida" },
    { metric: "Top 20", description: "ranking persistente entre sessões" },
    {
      metric: "+100",
      description: "pontos por acerto no chefão, somados ao tempo de sobrevivência",
    },
  ],
  highlights: [
    "Jogo completo em C, sem engine",
    "Arquitetura modular com structs e bibliotecas próprias",
    "Detecção de colisão em tempo real",
    "Ranking persistente Top 20",
  ],
};
