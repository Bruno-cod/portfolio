import { readFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Utilitários das imagens geradas no build (OG e ícones via next/og).
 * O ImageResponse não lê CSS nem next/font, então cores e fontes vêm daqui.
 */

export const brand = {
  background: "#131522",
  surface: "#1C1F33",
  border: "#2A2E46",
  foreground: "#EDF0FA",
  muted: "#8E9AA8",
  accent: "#9BA8F2",
  accentDepth: "#5F6CC4",
  mint: "#85E0C4",
} as const;

// Leitura SÍNCRONA de propósito: com Cache Components, I/O de arquivo
// assíncrono interromperia o prerender e tornaria as imagens dinâmicas.
// Assim, OG e ícones são gerados uma vez no build (rotas estáticas).
const fontFile = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

/** Fontes da marca em .woff (formato aceito pelo ImageResponse). */
export function loadBrandFonts() {
  const display = fontFile("space-grotesk", "space-grotesk-latin-400-normal.woff");
  const displayBold = fontFile("space-grotesk", "space-grotesk-latin-700-normal.woff");
  const mono = fontFile("jetbrains-mono", "jetbrains-mono-latin-500-normal.woff");
  return [
    { name: "Space Grotesk", data: display, weight: 400 as const, style: "normal" as const },
    { name: "Space Grotesk", data: displayBold, weight: 700 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

/** Monograma "BC" usado no favicon e no apple-icon. */
export function Monogram({ size, radius }: { size: number; radius: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brand.accent,
        borderRadius: radius,
        // "degrau" de botão de fliperama
        boxShadow: `inset 0 -${Math.max(2, Math.round(size * 0.08))}px 0 ${brand.accentDepth}`,
        color: brand.background,
        fontFamily: "Space Grotesk",
        fontWeight: 700,
        fontSize: Math.round(size * 0.48),
        letterSpacing: -size * 0.02,
      }}
    >
      BC
    </div>
  );
}
