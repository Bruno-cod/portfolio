import type { Config } from "tailwindcss";

/**
 * Soft Arcade — tokens do Tailwind.
 *
 * Tailwind v4 lê este arquivo via `@config` em src/app/globals.css.
 * Os valores apontam para CSS variables (definidas em globals.css), assim a
 * paleta tem uma única fonte da verdade e fica disponível também em CSS puro.
 *
 * Uso: bg-background, bg-surface, text-foreground, text-muted, text-accent,
 *      text-mint, border-border, shadow-tactile, font-display, font-mono...
 */
const config = {
  theme: {
    extend: {
      colors: {
        background: "var(--background)", // #131522 indigo noturno
        section: "var(--section)", // painel das seções
        surface: {
          DEFAULT: "var(--surface)", // #1C1F33 cards
          raised: "var(--surface-raised)", // hover / blocos internos
        },
        foreground: {
          DEFAULT: "var(--foreground)", // #EDF0FA gelo (títulos)
          body: "var(--foreground-body)", // texto corrido
        },
        muted: "var(--muted)", // #8E9AA8 texto secundário
        border: {
          DEFAULT: "var(--border)",
          strong: "var(--border-strong)",
        },
        accent: {
          DEFAULT: "var(--accent)", // #9BA8F2 pervinca (ação)
          hover: "var(--accent-hover)",
          soft: "var(--accent-soft)",
          foreground: "var(--accent-foreground)",
        },
        mint: {
          DEFAULT: "var(--mint)", // #85E0C4 destaque secundário
          soft: "var(--mint-soft)",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        pixel: ["var(--font-pixelify)", "var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        tactile: "var(--shadow-tactile)",
        "tactile-hover": "var(--shadow-tactile-hover)",
      },
      maxWidth: {
        page: "68rem",
      },
    },
  },
} satisfies Config;

export default config;
