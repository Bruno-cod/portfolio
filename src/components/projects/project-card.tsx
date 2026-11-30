"use client";

import { ArrowRight, Check } from "lucide-react";
import type { ProjectCase } from "@/types/project";
import { Button } from "@/components/ui/button";
import { formatPeriod } from "@/lib/format";

const MAX_TAGS = 5;

function StackTags({ stack }: { stack: ProjectCase["stack"] }) {
  const visible = stack.slice(0, MAX_TAGS);
  const hidden = stack.length - visible.length;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Principais tecnologias">
      {visible.map((s) => (
        <li key={s.name} className="tag">
          {s.name}
        </li>
      ))}
      {hidden > 0 && (
        <li className="tag text-muted!" aria-label={`e mais ${hidden} tecnologias`}>
          +{hidden}
        </li>
      )}
    </ul>
  );
}

function Meta({ project }: { project: ProjectCase }) {
  return (
    <p className="font-mono text-xs text-muted">
      {project.context}
      {project.course && <> · {project.course}</>}
      <span className="mx-1.5 text-border-strong" aria-hidden="true">
        |
      </span>
      {formatPeriod(project.period)}
    </p>
  );
}

/**
 * CTA "Ler Case Completo". O clique é tratado no <article> (card inteiro
 * clicável); o botão é o controle acessível por teclado/leitor de tela — o
 * evento de clique dele sobe até o card.
 */
function OpenCaseButton({ project }: { project: ProjectCase }) {
  return (
    <Button
      variant="secondary"
      size="sm"
      data-project-trigger={project.slug}
      aria-haspopup="dialog"
      aria-label={`Ler case completo: ${project.title}`}
    >
      Ler Case Completo
      <ArrowRight className="size-4" aria-hidden="true" />
    </Button>
  );
}

type ProjectCardProps = {
  project: ProjectCase;
  onOpen: (slug: string) => void;
};

/** Card de destaque (largura total) — usado no projeto `featured`. */
export function FeaturedProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article
      onClick={() => onOpen(project.slug)}
      className="group surface-card reticle grid cursor-pointer gap-8 p-6 hover:border-border-strong hover:shadow-tactile-hover sm:p-8 lg:grid-cols-[1.35fr_1fr]"
    >
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label-pixel inline-flex items-center gap-2 rounded-xl bg-mint-soft px-2.5 py-1 text-mint">
            <span aria-hidden="true" className="size-2 bg-mint" />
            Destaque
          </span>
          <Meta project={project} />
        </div>
        <h3 className="mt-5 text-3xl sm:text-4xl">{project.title}</h3>
        <p className="mt-3 text-lg">{project.subtitle}</p>
        <div className="mt-6">
          <StackTags stack={project.stack} />
        </div>
        <div className="mt-8">
          <OpenCaseButton project={project} />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface-raised/50 p-5 sm:p-6">
        <p className="label-pixel text-muted">Destaques</p>
        <ul className="mt-4 flex flex-col gap-3">
          {project.highlights.slice(0, 4).map((h) => (
            <li key={h} className="flex gap-3 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article
      onClick={() => onOpen(project.slug)}
      className="group surface-card reticle flex h-full cursor-pointer flex-col p-6 hover:border-border-strong hover:shadow-tactile-hover"
    >
      <Meta project={project} />
      <h3 className="mt-4 text-xl sm:text-2xl">{project.title}</h3>
      <p className="mt-2 text-[0.95rem] text-muted">{project.subtitle}</p>
      <div className="mt-5">
        <StackTags stack={project.stack} />
      </div>
      <div className="mt-auto pt-7">
        <OpenCaseButton project={project} />
      </div>
    </article>
  );
}
