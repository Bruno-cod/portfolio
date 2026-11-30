/**
 * Modelo de um estudo de caso (case study) de projeto.
 *
 * A narrativa segue a estrutura Problema → Solução → Arquitetura →
 * Desafios → Resultados, pensada para recrutadores e para o requisito de
 * "Portfólio Profissional" da CESAR School (cases estruturados + narrativa própria).
 */

/** Contexto em que o projeto foi desenvolvido. */
export type ProjectContext =
  | "CESAR School"
  | "Pessoal"
  | "Freelance"
  | "Hackathon"
  | "Estágio"
  | (string & {}); // permite outros valores mantendo o autocomplete

/** Período do projeto. Datas no formato "AAAA-MM" para ordenar e formatar. */
export interface ProjectPeriod {
  start: string; // ex.: "2025-03"
  end?: string; // ausente = em andamento
}

/** Tecnologia usada, opcionalmente agrupada por camada. */
export interface StackItem {
  name: string; // ex.: "Next.js"
  category?: "frontend" | "backend" | "database" | "devops" | "testing" | "tooling" | "other";
}

/** Um desafio técnico e como foi resolvido — o trecho mais "sênior" do case. */
export interface ProjectChallenge {
  title: string;
  description: string; // o problema em si
  resolution: string; // como foi resolvido / o que foi aprendido
}

/** Resultado do projeto; `metric` permite destacar números ("-40% tempo de build"). */
export interface ProjectResult {
  description: string;
  metric?: string;
}

/** Bloco de arquitetura: visão geral + componentes principais + diagrama opcional. */
export interface ProjectArchitecture {
  overview: string;
  components?: Array<{ name: string; responsibility: string }>;
  diagram?: ProjectImage;
}

export interface ProjectImage {
  src: string; // caminho em /public ou URL remota
  alt: string;
  caption?: string;
}

export interface ProjectCase {
  // --- Identificação ----------------------------------------------------
  /** Identificador usado na URL: /projetos/[slug] */
  slug: string;
  title: string;
  /** Frase curta de impacto exibida em cards e no topo do case. */
  subtitle: string;
  period: ProjectPeriod;
  context: ProjectContext;
  /** Disciplina/curso dentro do contexto (ex.: "Programação Orientada a Objetos"). */
  course?: string;
  /** Seu papel no projeto (ex.: "Desenvolvedor Full-Stack — equipe de 5"). */
  role: string;
  stack: StackItem[];
  repoUrl: string;
  liveUrl?: string;
  /** Exibir na home como destaque. */
  featured: boolean;

  // --- Narrativa estruturada --------------------------------------------
  /** Qual dor/necessidade o projeto resolve e para quem. */
  problem: string;
  /** O que foi construído e as decisões principais. */
  solution: string;
  architecture: ProjectArchitecture;
  challenges: ProjectChallenge[];
  results: ProjectResult[];
  /** Pontos fortes em bullets curtos (para cards e resumo do case). */
  highlights: string[];
  /** Evoluções planejadas / o que melhoraria a seguir (mostra visão crítica). */
  nextSteps?: string[];

  // --- Opcionais de apresentação ----------------------------------------
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  /** Ordem manual na listagem (menor = primeiro). */
  order?: number;
}
