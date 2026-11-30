"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "framer-motion";
import type { SectionId } from "@/config/site";
import { revealItem, revealViewport, staggerContainer } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  /** Âncora da seção — também usada pelo scroll spy da Navbar. */
  id: SectionId;
  /**
   * "panel" (padrão): seção vira um painel arredondado revelado por uma
   *   "janela" que se abre ao entrar e recua em profundidade ao sair.
   * "plain": sem painel (ex.: hero) — só o recuo em profundidade ao sair.
   */
  variant?: "panel" | "plain";
  /** Recuar em profundidade ao sair. Desligue na última seção (o footer a "empurra"). */
  recede?: boolean;
  /** Rótulo curto em mono acima do título (ex.: "02 · projetos"). */
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Classes do painel (padding, altura mínima...). */
  className?: string;
  /** Classes do container interno (largura). */
  containerClassName?: string;
  children?: React.ReactNode;
};

/*
 * Transição "Profundidade + revelação" — ligada à posição do scroll
 * (não a um tempo fixo), então acompanha o ritmo de quem está rolando.
 *
 *  ENTRADA  (topo da seção vai do fim da tela até 25% da altura):
 *           clip-path abre de uma janela inset 12%/6% com cantos 64px
 *           até o painel inteiro com cantos 40px.
 *  SAÍDA    (fim da seção vai do fim da tela até o topo):
 *           scale 1 → 0.94, opacity 1 → 0.35, blur 0 → 3px.
 */
const PANEL_RADIUS = 40; // = rounded-[2.5rem]

export function SectionWrapper({
  id,
  variant = "panel",
  recede = true,
  eyebrow,
  title,
  description,
  className,
  containerClassName,
  children,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isPanel = variant === "panel";

  const { scrollYProgress: enter } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });
  const { scrollYProgress: exit } = useScroll({
    target: ref,
    offset: ["end end", "end start"],
  });

  const clipPath = useTransform(enter, (v) => {
    const t = 1 - v;
    return `inset(${t * 12}% ${t * 6}% 0% ${t * 6}% round ${PANEL_RADIUS + t * 24}px)`;
  });
  const scale = useTransform(exit, [0, 1], [1, 0.94]);
  const opacity = useTransform(exit, [0, 1], [1, 0.35]);
  const filter = useTransform(exit, [0, 1], ["blur(0px)", "blur(3px)"]);

  const style: MotionStyle = reduceMotion
    ? {}
    : {
        ...(recede && { scale, opacity, filter, transformOrigin: "50% 100%" }),
        ...(isPanel && { clipPath }),
      };

  const hasHeader = eyebrow || title || description;

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={cn("relative", isPanel && "px-2 py-2 sm:px-4 sm:py-3")}
    >
      <motion.div
        style={style}
        className={cn(
          "will-change-transform",
          isPanel
            ? "rounded-[2.5rem] border border-border bg-section py-24 sm:py-32"
            : "py-24 sm:py-32",
          className,
        )}
      >
        <motion.div
          className={cn("container-page", containerClassName)}
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {hasHeader && (
            <header className="mb-12 max-w-2xl">
              {eyebrow && (
                <motion.p
                  variants={revealItem}
                  className="label-pixel inline-flex items-center gap-2 text-mint"
                >
                  <span aria-hidden="true" className="size-2 bg-mint" />
                  {eyebrow}
                </motion.p>
              )}
              {title && (
                <motion.h2
                  variants={revealItem}
                  id={`${id}-title`}
                  className="mt-4 text-3xl sm:text-4xl"
                >
                  {title}
                </motion.h2>
              )}
              {description && (
                <motion.p variants={revealItem} className="mt-4 text-lg text-muted">
                  {description}
                </motion.p>
              )}
            </header>
          )}
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}
