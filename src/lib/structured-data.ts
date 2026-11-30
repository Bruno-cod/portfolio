import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/profile";

/**
 * Dados estruturados (schema.org, JSON-LD) para buscadores:
 * Person + WebSite + ItemList dos projetos, ligados por @id.
 */
export function buildStructuredData() {
  const { url } = siteConfig;
  const personId = `${url}/#person`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url,
    image: `${url}/opengraph-image`,
    email: `mailto:${siteConfig.contact.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Recife",
      addressRegion: "PE",
      addressCountry: "BR",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "CESAR School",
        description: "Análise e Desenvolvimento de Sistemas (2024 – atual)",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Universidade Federal de Pernambuco (UFPE)",
        description: "Bacharelado em Hotelaria (2017 – 2024)",
      },
    ],
    knowsLanguage: ["pt-BR", "en"],
    knowsAbout: skillGroups.flatMap((g) => g.items),
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name: siteConfig.name,
    inLanguage: "pt-BR",
    author: { "@id": personId },
  };

  // SoftwareSourceCode é um subtipo de CreativeWork que aceita codeRepository.
  const projectList = {
    "@type": "ItemList",
    "@id": `${url}/#projetos`,
    name: "Projetos — estudos de caso",
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": ["CreativeWork", "SoftwareSourceCode"],
        name: p.title,
        description: p.subtitle,
        url: `${url}/#projetos/${p.slug}`,
        codeRepository: p.repoUrl,
        ...(p.liveUrl && { sameAs: p.liveUrl }),
        keywords: p.stack.map((s) => s.name).join(", "),
        temporalCoverage: `${p.period.start}/${p.period.end ?? ".."}`,
        inLanguage: "pt-BR",
        creator: { "@id": personId },
        ...(p.course && { educationalUse: p.course }),
        sourceOrganization: { "@type": "Organization", name: p.context },
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, projectList],
  };
}

/**
 * Serializa para um <script type="application/ld+json"> com segurança:
 * escapar "<" impede que um "</script>" dentro dos dados feche a tag.
 */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
