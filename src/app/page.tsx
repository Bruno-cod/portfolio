import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { buildStructuredData, serializeJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      {/* JSON-LD: dados estáticos do próprio site, serializados com "<" escapado */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStructuredData()) }}
      />
      <Hero />
      <Projects />
      <About />
      <Contact />
    </>
  );
}
