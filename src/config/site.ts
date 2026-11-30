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
  /**
   * URL pública do site (sem barra no final). Defina NEXT_PUBLIC_SITE_URL na
   * Vercel para testar em outro endereço; sem ela, usa o domínio próprio.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://brunocastilho.com.br").replace(/\/+$/, ""),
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
