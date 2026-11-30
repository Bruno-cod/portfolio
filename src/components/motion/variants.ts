import type { Variants } from "framer-motion";

/** Item que surge com fade + leve subida. */
export const revealItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Container que revela os filhos em sequência (stagger). */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Configuração padrão de viewport: dispara uma vez, com 15% visível. */
export const revealViewport = { once: true, amount: 0.15 } as const;
