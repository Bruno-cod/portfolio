import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// One-page: os cases abrem por hash (#projetos/<slug>), que não é indexado
// como URL separada — por isso o sitemap tem uma única entrada.
// Data fixa (atualize ao publicar mudanças de conteúdo) mantém o build estático.
const LAST_UPDATED = "2026-11-30";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
