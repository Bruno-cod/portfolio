import { FolderGit2 } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { StaggerItem } from "@/components/motion/stagger";

/**
 * PROVISÓRIO — na Etapa 3 vira a grade de cards lida de src/data/projects.ts,
 * com o case completo abrindo em modal/drawer (AnimatePresence).
 */
export function Projects() {
  return (
    <SectionWrapper
      id="projetos"
      eyebrow="Fase 02 · Projetos"
      title="Estudos de caso"
      description="Projetos full-stack com contexto, decisões de arquitetura, desafios e resultados."
    >
      <StaggerItem className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border-strong p-8 text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <FolderGit2 className="size-5" aria-hidden="true" />
        </span>
        <p className="max-w-sm text-sm text-muted">Os estudos de caso chegam em breve.</p>
      </StaggerItem>
    </SectionWrapper>
  );
}
