"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Lightbulb,
  Target,
  UserRound,
  X,
} from "lucide-react";
import type { ProjectCase } from "@/types/project";
import { GithubIcon } from "@/components/ui/brand-icons";
import { buttonClasses } from "@/components/ui/button";
import { tactile } from "@/components/motion/tactile";
import { formatPeriod, groupStack } from "@/lib/format";
import { cn } from "@/lib/utils";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

type ProjectModalProps = {
  project: ProjectCase;
  prev: ProjectCase;
  next: ProjectCase;
  onClose: () => void;
  onNavigate: (slug: string) => void;
};

/* ------------------------------------------------------------------ */
/* Blocos de conteúdo                                                  */
/* ------------------------------------------------------------------ */

function Block({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border pt-8">
      <p className="label-pixel flex items-center gap-2 text-mint">
        <span aria-hidden="true" className="size-2 bg-mint" />
        {step}
      </p>
      <h3 className="mt-2 text-xl sm:text-2xl">{title}</h3>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CaseContent({ project }: { project: ProjectCase }) {
  const stackGroups = groupStack(project.stack);
  const metrics = project.results.filter((r) => r.metric);
  const outcomes = project.results.filter((r) => !r.metric);

  return (
    <div className="flex flex-col gap-10 px-5 pb-10 sm:px-8">
      {/* Cabeçalho do case */}
      <header className="pt-2">
        <h2 id="project-modal-title" className="text-3xl sm:text-4xl">
          {project.title}
        </h2>
        <p className="mt-3 text-lg">{project.subtitle}</p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <UserRound className="size-4 shrink-0 text-accent" aria-hidden="true" />
          <span>
            <span className="sr-only">Meu papel: </span>
            {project.role}
          </span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <motion.a
            {...tactile}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("secondary", "sm")}
          >
            <GithubIcon size={16} className="size-4" />
            Repositório GitHub
            <span className="sr-only">(abre em nova aba)</span>
          </motion.a>
          {project.liveUrl && (
            <motion.a
              {...tactile}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary", "sm")}
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Acessar Site
              <span className="sr-only">(abre em nova aba)</span>
            </motion.a>
          )}
        </div>
      </header>

      {/* Stack */}
      <Block step="Stack" title="Tecnologias utilizadas">
        <dl className="grid gap-4 sm:grid-cols-2">
          {stackGroups.map((group) => (
            <div key={group.category}>
              <dt className="text-sm text-muted">{group.label}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span key={s.name} className="tag">
                    {s.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Block>

      {/* Problema & Solução */}
      <Block step="01 · Contexto" title="O problema e a solução">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-raised/50 p-5">
            <p className="flex items-center gap-2 font-medium text-foreground">
              <Target className="size-4 text-accent" aria-hidden="true" />O problema
            </p>
            <p className="mt-3 text-[0.95rem]">{project.problem}</p>
          </div>
          <div className="rounded-2xl border border-mint/30 bg-mint-soft p-5">
            <p className="flex items-center gap-2 font-medium text-foreground">
              <Lightbulb className="size-4 text-mint" aria-hidden="true" />A solução
            </p>
            <p className="mt-3 text-[0.95rem]">{project.solution}</p>
          </div>
        </div>
      </Block>

      {/* Arquitetura */}
      <Block step="02 · Arquitetura" title="Arquitetura e decisões técnicas">
        <p>{project.architecture.overview}</p>
        {project.architecture.components && (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.architecture.components.map((c) => (
              <li key={c.name} className="rounded-2xl border border-border p-4">
                <p className="font-mono text-sm font-medium text-accent">{c.name}</p>
                <p className="mt-1.5 text-sm">{c.responsibility}</p>
              </li>
            ))}
          </ul>
        )}
      </Block>

      {/* Desafios */}
      <Block step="03 · Desafios" title="Desafios e como resolvi">
        <ol className="flex flex-col gap-4">
          {project.challenges.map((ch, i) => (
            <li key={ch.title} className="rounded-2xl border border-border p-5">
              <p className="flex items-baseline gap-3 font-medium text-foreground">
                <span className="label-pixel text-muted">{String(i + 1).padStart(2, "0")}</span>
                {ch.title}
              </p>
              <p className="mt-2 text-[0.95rem]">{ch.description}</p>
              <div className="mt-4 border-l-2 border-mint pl-4">
                <p className="text-sm font-medium text-mint">Como resolvi</p>
                <p className="mt-1 text-[0.95rem]">{ch.resolution}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      {/* Resultados & destaques */}
      <Block step="04 · Resultados" title="Resultados e destaques">
        {metrics.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-3">
            {metrics.map((r) => (
              <li
                key={r.description}
                className="rounded-2xl border border-border bg-surface-raised/50 p-4"
              >
                <p className="font-display text-3xl font-semibold text-accent">{r.metric}</p>
                <p className="mt-1 text-sm">{r.description}</p>
              </li>
            ))}
          </ul>
        )}
        <ul className={cn("flex flex-col gap-3", metrics.length > 0 && "mt-6")}>
          {[...outcomes.map((r) => r.description), ...project.highlights].map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-1 size-4 shrink-0 text-mint" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Block>

      {/* Próximas evoluções (opcional) */}
      {project.nextSteps && project.nextSteps.length > 0 && (
        <Block step="05 · Próximos passos" title="Próximas evoluções">
          <ul className="flex flex-col gap-3">
            {project.nextSteps.map((step) => (
              <li key={step} className="flex gap-3">
                <ArrowRight className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Modal                                                               */
/* ------------------------------------------------------------------ */

export function ProjectModal({ project, prev, next, onClose, onNavigate }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Bloqueia o scroll da página por trás (scrollbar-gutter evita "pulo")
  useEffect(() => {
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, []);

  // Foco inicial no botão fechar
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  // Ao trocar de case, volta ao topo do conteúdo
  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  // Esc fecha
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Focus trap: Tab/Shift+Tab circulam só dentro do painel
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null,
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-100 flex items-end justify-center sm:items-center sm:p-6"
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      {/* Backdrop */}
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-background/75 backdrop-blur-sm"
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
        transition={{ duration: 0.25 }}
      />

      {/* Painel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onKeyDown={handleKeyDown}
        variants={{
          hidden: { opacity: 0, y: 48, scale: 0.98 },
          visible: { opacity: 1, y: 0, scale: 1 },
        }}
        transition={{ type: "spring", stiffness: 380, damping: 36 }}
        className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:max-h-[88svh] sm:rounded-3xl"
      >
        {/* Barra superior fixa */}
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 sm:px-8">
          <p className="label-pixel min-w-0 truncate text-muted">
            {project.context}
            {project.course && <span className="hidden sm:inline"> · {project.course}</span>} ·{" "}
            {formatPeriod(project.period)}
          </p>
          <motion.button
            {...tactile}
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar case"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <X className="size-[18px]" aria-hidden="true" />
          </motion.button>
        </div>

        {/* Conteúdo com rolagem interna */}
        <div ref={scrollerRef} className="flex-1 overflow-y-auto overscroll-contain pt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <CaseContent project={project} />
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Rodapé: navegação entre cases */}
        <nav
          aria-label="Navegar entre cases"
          className="grid grid-cols-2 gap-3 border-t border-border px-5 py-3 sm:px-8"
        >
          <button
            type="button"
            onClick={() => onNavigate(prev.slug)}
            className="group flex min-w-0 items-center gap-2 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-surface-raised"
          >
            <ArrowLeft
              className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block text-xs text-muted">Projeto anterior</span>
              <span className="block truncate text-sm font-medium text-foreground">
                {prev.title}
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(next.slug)}
            className="group flex min-w-0 items-center justify-end gap-2 rounded-2xl px-2 py-2 text-right transition-colors hover:bg-surface-raised"
          >
            <span className="min-w-0">
              <span className="block text-xs text-muted">Próximo projeto</span>
              <span className="block truncate text-sm font-medium text-foreground">
                {next.title}
              </span>
            </span>
            <ArrowRight
              className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </nav>
      </motion.div>
    </motion.div>
  );
}
