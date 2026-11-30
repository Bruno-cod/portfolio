"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { projects, projectSlugs } from "@/data/projects";
import { useProjectHash, PROJECT_HASH_PREFIX } from "@/hooks/use-project-hash";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { FeaturedProjectCard, ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";

const noopSubscribe = () => () => {};
/** true só no navegador (após hidratação) — necessário para o portal. */
const useIsClient = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

/**
 * Grade de cases + modal. O case aberto vive no hash da URL
 * (#projetos/<slug>), então é compartilhável e o Voltar fecha o modal.
 */
export function ProjectsShowcase() {
  const { slug, open, close } = useProjectHash(projectSlugs);
  const isClient = useIsClient();

  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => p !== featured);

  const index = slug ? projects.findIndex((p) => p.slug === slug) : -1;
  const active = index >= 0 ? projects[index] : null;
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // Acesso direto via URL com hash: posiciona a página na seção Projetos
  useEffect(() => {
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      document.getElementById("projetos")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  // Guarda o último case visto para devolver o foco ao card dele ao fechar.
  const lastSlug = useRef<string | null>(null);
  useEffect(() => {
    if (slug) lastSlug.current = slug;
  }, [slug]);

  // Roda só depois que a animação de saída termina — assim o foco não é
  // perdido pela navegação de hash (Voltar) nem pela remoção do modal.
  const restoreFocus = () => {
    if (!lastSlug.current) return;
    document
      .querySelector<HTMLElement>(`[data-project-trigger="${lastSlug.current}"]`)
      ?.focus({ preventScroll: true });
    lastSlug.current = null;
  };

  return (
    <>
      <StaggerGroup stagger={0.1} className="flex flex-col gap-5">
        {featured && (
          <StaggerItem>
            <FeaturedProjectCard project={featured} onOpen={open} />
          </StaggerItem>
        )}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 [&>*]:min-w-0">
          {others.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} onOpen={open} />
            </StaggerItem>
          ))}
        </div>
      </StaggerGroup>

      {/* Portal no <body>: as seções têm transform/clip-path, que quebrariam o position: fixed */}
      {isClient &&
        createPortal(
          <AnimatePresence onExitComplete={restoreFocus}>
            {active && (
              <ProjectModal
                key="project-modal"
                project={active}
                prev={prev}
                next={next}
                onClose={close}
                onNavigate={open}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
