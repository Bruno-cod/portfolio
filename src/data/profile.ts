/**
 * Dados do perfil exibidos na seção Sobre.
 * Componentes só apresentam; o conteúdo vive aqui.
 */

export type Language = { name: string; level: string; note?: string };

export const languages: Language[] = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Fluente", note: "Curso Técnico — SENAC" },
];

export type TimelineItem = {
  /** Ano de início — usado para ordenar (mais recente primeiro). */
  start: number;
  period: string;
  title: string;
  org: string;
  location: string;
  kind: "education" | "work";
  current?: boolean;
  description?: string;
};

const timelineItems: TimelineItem[] = [
  {
    start: 2024,
    period: "2024 – Presente",
    title: "Análise e Desenvolvimento de Sistemas",
    org: "CESAR School",
    location: "Recife, PE",
    kind: "education",
    current: true,
  },
  {
    start: 2021,
    period: "2021 – Presente",
    title: "Gerente",
    org: "Restaurante Cantinho da Sé",
    location: "Olinda, PE",
    kind: "work",
    current: true,
    description:
      "Gestão de equipe e escalas, controle de estoque e fornecedores, atendimento a clientes internacionais e gestão de redes sociais.",
  },
  {
    start: 2017,
    period: "2017 – 2024",
    title: "Bacharelado em Hotelaria",
    org: "UFPE",
    location: "Recife, PE",
    kind: "education",
  },
  {
    start: 2019,
    period: "2019 – 2020",
    title: "Estagiário",
    org: "Restaurante Skillus",
    location: "Recife, PE",
    kind: "work",
    description: "Rotação entre operação, atendimento e administrativo.",
  },
];

/** Linha do tempo ordenada pelo início, do mais recente ao mais antigo. */
export const timeline = [...timelineItems].sort((a, b) => b.start - a.start);

export type SkillGroupId = "frontend" | "backend" | "data" | "ai";

export type SkillGroup = { id: SkillGroupId; title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: [
      "Next.js",
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Zustand",
    ],
  },
  {
    id: "backend",
    title: "Backend & Linguagens",
    items: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Java",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "C",
      "Prisma ORM",
    ],
  },
  {
    id: "data",
    title: "Banco de Dados & Infra",
    items: [
      "PostgreSQL",
      "MySQL",
      "Docker",
      "AWS EC2",
      "Git / GitHub",
      "Vercel",
      "Render",
      "Netlify",
    ],
  },
  {
    id: "ai",
    title: "IA & Segurança",
    items: [
      "OpenAI API (GPT-4o-mini / Vision)",
      "Engenharia de Prompt",
      "Autenticação JWT",
    ],
  },
];
