import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { brand, loadBrandFonts } from "@/lib/og";

// Gerada no build (estática). Usada pelo LinkedIn, WhatsApp, X etc.
export const alt = `${siteConfig.name} — Desenvolvedor Full-Stack Jr. · ADS CESAR School`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const fonts = loadBrandFonts();
  const host = siteConfig.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: brand.background,
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(237,240,250,0.06) 1px, transparent 0)`,
          backgroundSize: "28px 28px",
          fontFamily: "Space Grotesk",
          color: brand.foreground,
        }}
      >
        {/* Topo: status + monograma */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 18px",
              borderRadius: 14,
              border: `1px solid ${brand.border}`,
              background: brand.surface,
              fontFamily: "JetBrains Mono",
              fontSize: 22,
              color: brand.mint,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: brand.mint }} />
            Disponível para estágio &amp; vagas Jr. · Recife, PE
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 96,
              height: 96,
              borderRadius: 26,
              background: brand.accent,
              boxShadow: `inset 0 -8px 0 ${brand.accentDepth}`,
              color: brand.background,
              fontSize: 46,
              fontWeight: 700,
              transform: "rotate(-6deg)",
            }}
          >
            BC
          </div>
        </div>

        {/* Centro: nome e posicionamento */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {siteConfig.name}
          </div>
          <div style={{ marginTop: 20, fontSize: 48, color: brand.accent, letterSpacing: -1 }}>
            Desenvolvedor Full-Stack Jr.
          </div>
          <div style={{ marginTop: 12, fontSize: 34, color: brand.muted }}>
            Análise e Desenvolvimento de Sistemas · CESAR School
          </div>
        </div>

        {/* Base: barra de XP + domínio */}
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flex: 1,
              height: 10,
              borderRadius: 999,
              background: brand.border,
            }}
          >
            <div
              style={{
                width: "72%",
                height: "100%",
                borderRadius: 999,
                backgroundImage: `linear-gradient(90deg, ${brand.accent}, ${brand.mint})`,
              }}
            />
          </div>
          <div style={{ fontFamily: "JetBrains Mono", fontSize: 26, color: brand.muted }}>
            {host}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
