/**
 * Configuração central do site. Edite aqui nome, links e redes sociais —
 * Navbar, Footer e metadata leem deste arquivo.
 */
export const siteConfig = {
  name: "Bruno",
  role: "Desenvolvedor Full-Stack",
  description:
    "Portfólio profissional — estudos de caso de projetos full-stack desenvolvidos na CESAR School e em projetos pessoais.",
  // TODO(etapa de deploy): trocar pelo domínio próprio
  url: "https://example.com",
  locale: "pt_BR",
  links: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    email: "mailto:contato@example.com",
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
