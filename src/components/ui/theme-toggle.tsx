"use client";

import { useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { tactile } from "@/components/motion/tactile";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  type Theme,
} from "@/lib/theme";

/**
 * Alterna dark (padrão) ↔ light. A fonte da verdade é o atributo data-theme
 * no <html>; os dois ícones são renderizados e o CSS mostra o certo — assim
 * não há mismatch de hidratação.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // Em dev, o Strict Mode remonta <html> e apaga o atributo do script inline.
  // Reaplicamos antes do paint (no-op em produção).
  useLayoutEffect(() => {
    applyTheme(getStoredTheme() ?? DEFAULT_THEME);
  }, []);

  function toggle() {
    const current = document.documentElement.getAttribute("data-theme");
    const next: Theme = current === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* sem armazenamento: o tema vale só para esta visita */
    }
  }

  return (
    <motion.button
      {...tactile}
      type="button"
      onClick={toggle}
      aria-label="Alternar tema claro/escuro"
      title="Alternar tema"
      className={`surface-card inline-flex size-10 items-center justify-center rounded-2xl! text-muted hover:border-border-strong hover:text-foreground ${className ?? ""}`}
    >
      {/* No dark mostra o sol (ir para claro); no light, a lua */}
      <Sun className="size-[18px] text-mint light:hidden" aria-hidden="true" />
      <Moon className="hidden size-[18px] text-accent light:block" aria-hidden="true" />
    </motion.button>
  );
}
