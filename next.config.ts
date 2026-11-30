import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/*
 * Content-Security-Policy — variante "sem nonce" da documentação do Next.
 * Nonces exigiriam renderização dinâmica em toda requisição; aqui o site é
 * 100% estático, então mantemos 'unsafe-inline' em script-src porque o Next
 * injeta scripts inline (payload RSC) e o script de tema roda inline no
 * <head>. Ainda assim a política bloqueia scripts/estilos/fontes/frames de
 * qualquer origem externa, plugins (object-src) e troca de <base>.
 * style-src precisa de 'unsafe-inline' para os estilos inline do Framer Motion.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'", // next/font serve as fontes do próprio domínio
  "connect-src 'self'", // em dev cobre também o WebSocket do HMR (mesma origem)
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  // HSTS: 2 anos. Sem "preload" de propósito (é difícil de desfazer); avalie
  // depois que o domínio próprio estiver estável em HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false, // não anuncia "X-Powered-By: Next.js"
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
