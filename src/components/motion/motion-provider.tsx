"use client";

import { MotionConfig } from "framer-motion";

/**
 * Configuração global do Framer Motion.
 * reducedMotion="user": respeita "reduzir movimento" do sistema operacional
 * (animações de transform viram instantâneas; opacidade é mantida).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
