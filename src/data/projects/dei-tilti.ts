import type { ProjectCase } from "@/types/project";

export const deiTilti: ProjectCase = {
  slug: "dei-tilti",
  title: "Dei Tilti",
  subtitle: "Plataforma web de prevenção ao burnout e promoção da saúde mental no trabalho.",
  period: { start: "2025-02", end: "2025-06" },
  context: "CESAR School",
  course: "Projetos 2",
  role: "Desenvolvedor Frontend (equipe de 4 integrantes)",
  stack: [
    { name: "React", category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "HTML / CSS", category: "frontend" },
    { name: "Netlify", category: "devops" },
    { name: "Figma", category: "tooling" },
    { name: "Canva", category: "tooling" },
    { name: "Trello", category: "tooling" },
  ],
  repoUrl: "https://github.com/aline-henriques/PROJETO-2",
  liveUrl: "https://dei-tilti.netlify.app/",
  featured: false,
  order: 4,

  problem:
    "O burnout e o adoecimento mental no trabalho são cada vez mais comuns, mas muita gente não reconhece os sinais a tempo ou não se sente à vontade para falar sobre o assunto no próprio ambiente profissional. Na disciplina Projetos 2, nossa equipe quis criar um espaço acessível e seguro para prevenção e acolhimento.",
  solution:
    "Desenvolvemos o Dei Tilti, uma plataforma web que reúne um fórum anônimo para troca de experiências, um chat de suporte com psicólogos cadastrados, uma área educativa com dicas, notícias e um checklist de limites saudáveis, e questionários de autoavaliação. Atuei no frontend em uma equipe de 4 pessoas, praticando Programação em Par e transformando os protótipos em interfaces React.",
  architecture: {
    overview:
      "Aplicação frontend em React com JavaScript, HTML e CSS, organizada em componentes por área da plataforma e publicada na Netlify. O design passou por protótipos de baixa fidelidade no Figma e de alta fidelidade no Canva antes da implementação.",
    components: [
      {
        name: "Fórum anônimo",
        responsibility: "Espaço para relatos e troca de experiências sem exposição da identidade.",
      },
      {
        name: "Chat de suporte",
        responsibility: "Canal de conversa com psicólogos cadastrados na plataforma.",
      },
      {
        name: "Área educativa",
        responsibility: "Dicas, notícias e checklist de limites saudáveis no trabalho.",
      },
      {
        name: "Autoavaliação",
        responsibility:
          "Questionários que ajudam a pessoa a refletir sobre sinais de esgotamento.",
      },
    ],
  },
  challenges: [
    {
      title: "Tratar um tema sensível com cuidado",
      description:
        "Saúde mental exige uma interface acolhedora: linguagem, cores e fluxo não podem gerar mais ansiedade nem parecer um formulário frio.",
      resolution:
        "Validamos o tom e a navegação ainda nos protótipos de baixa fidelidade no Figma, refinamos a identidade visual na alta fidelidade no Canva e só então partimos para o código.",
    },
    {
      title: "Coordenar 4 pessoas em 3 sprints",
      description:
        "Com prazo curto e muitas funcionalidades, o risco era cada integrante seguir em uma direção.",
      resolution:
        "Organizamos o trabalho em 3 sprints no Trello, com tarefas pequenas e visíveis para todos, e adotamos Programação em Par para espalhar o conhecimento e reduzir retrabalho.",
    },
  ],
  results: [
    { metric: "3", description: "sprints ágeis planejadas e acompanhadas no Trello" },
    {
      metric: "4",
      description:
        "frentes de cuidado integradas: fórum anônimo, chat com psicólogos, área educativa e autoavaliação",
    },
    { description: "Plataforma publicada e acessível online na Netlify." },
  ],
  highlights: [
    "Interface React construída a partir de protótipos validados",
    "Programação em Par em equipe de 4",
    "Processo ágil com sprints no Trello",
    "Prototipação em baixa (Figma) e alta fidelidade (Canva)",
  ],
};
