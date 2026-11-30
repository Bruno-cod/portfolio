import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ProjectsShowcase } from "@/components/projects/projects-showcase";

export function Projects() {
  return (
    <SectionWrapper
      id="projetos"
      eyebrow="Fase 02 · Projetos"
      title="Estudos de caso"
      description="Projetos full-stack com contexto, decisões de arquitetura, desafios e resultados. Abra um case para ler a história completa."
    >
      <ProjectsShowcase />
    </SectionWrapper>
  );
}
