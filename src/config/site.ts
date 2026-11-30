const DEFAULT_SITE_URL = "https://brunocastilho.com.br";

/** Normaliza para a origem (https://host), aceitando valor sem protocolo. */
function toOrigin(raw: string) {
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return new URL(withProtocol).origin; // lança erro se for inválida
}

/**
 * URL pública do site, em ordem de prioridade:
 * 1. NEXT_PUBLIC_SITE_URL — override manual (opcional);
 * 2. VERCEL_PROJECT_PRODUCTION_URL — fornecida pela Vercel no build: é o
 *    domínio de produção (o próprio, quando conectado; senão *.vercel.app);
 * 3. DEFAULT_SITE_URL.
 * Um valor inválido não quebra o build: gera um aviso e cai no próximo.
 */
function resolveSiteUrl() {
  const candidates = [
    ["NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL],
    ["VERCEL_PROJECT_PRODUCTION_URL", process.env.VERCEL_PROJECT_PRODUCTION_URL],
  ] as const;

  for (const [name, value] of candidates) {
    const raw = value?.trim();
    if (!raw) continue;
    try {
      return toOrigin(raw);
    } catch {
      // Aviso só no build/servidor (siteConfig também é importado no cliente)
      if (typeof window === "undefined") {
        console.warn(`[site] ${name} inválida ("${raw}") — ignorada.`);
      }
    }
  }
  return DEFAULT_SITE_URL;
}

/**
 * Configuração central do site. Edite aqui nome, contatos e redes —
 * Navbar, seções, Footer e metadata leem deste arquivo.
 */
export const siteConfig = {
  name: "Bruno Castilho",
  /** Nome curto exibido na Navbar. */
  shortName: "Bruno",
  title: "Desenvolvedor Full-Stack Jr. | ADS — CESAR School",
  role: "Desenvolvedor Full-Stack Jr.",
  location: "Paulista / Recife, PE",
  description:
    "Portfólio de Bruno Castilho, Desenvolvedor Full-Stack Jr. em formação em Análise e Desenvolvimento de Sistemas na CESAR School, com 6 anos de experiência em gestão de operações e equipes.",
  /** URL pública do site, sem barra no final (ver resolveSiteUrl). */
  url: resolveSiteUrl(),
  locale: "pt_BR",
  contact: {
    email: "brunokami1209@gmail.com",
    phoneDisplay: "(81) 99753-3823",
    whatsappUrl: "https://wa.me/5581997533823",
  },
  links: {
    github: "https://github.com/Bruno-cod",
    linkedin: "https://linkedin.com/in/bruno-castilho-7b1a2426b",
  },
} as const;

/** IDs das seções da one-page. A ordem aqui = ordem no menu e na página. */
export const sectionIds = ["inicio", "projetos", "sobre", "contato"] as const;
export type SectionId = (typeof sectionIds)[number];

export type NavItem = { id: SectionId; label: string };

export const navItems: NavItem[] = [
  { id: "inicio", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
];
