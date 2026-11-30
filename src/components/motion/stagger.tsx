"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { revealItem, revealViewport, staggerContainer } from "./variants";

type StaggerGroupProps = HTMLMotionProps<"div"> & {
  /** Intervalo entre cada filho, em segundos. */
  stagger?: number;
  /**
   * true (padrão): anima ao entrar na viewport.
   * false: herda o estado do pai (ex.: dentro de um SectionWrapper).
   */
  standalone?: boolean;
};

/**
 * Grupo que revela os <StaggerItem> filhos em cascata.
 * Ex.: grid de cards de projetos.
 */
export function StaggerGroup({
  stagger = 0.1,
  standalone = true,
  children,
  ...props
}: StaggerGroupProps) {
  return (
    <motion.div
      variants={staggerContainer(stagger)}
      {...(standalone && {
        initial: "hidden",
        whileInView: "visible",
        viewport: revealViewport,
      })}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={revealItem} {...props}>
      {children}
    </motion.div>
  );
}
