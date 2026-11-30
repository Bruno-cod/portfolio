import type { MotionProps } from "framer-motion";

/**
 * Micro-interação tátil padrão do Soft Arcade: sobe 1px no hover e
 * "afunda" (scale 0.98) ao clicar, como um botão físico.
 * Uso: <motion.button {...tactile}>
 */
export const tactile = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.98, y: 0 },
  transition: { type: "spring", stiffness: 500, damping: 30 },
} satisfies MotionProps;
