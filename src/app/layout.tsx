import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Pixelify_Sans, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteConfig } from "@/config/site";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// Fonte pixel — só para micro-rótulos HUD (FASE 02, LV, status)
const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const pageTitle = `${siteConfig.name} — ${siteConfig.title}`;

// A imagem OG e os ícones vêm dos arquivos opengraph-image.tsx, icon.tsx e
// apple-icon.tsx (o Next injeta as <meta>/<link> automaticamente).
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: pageTitle,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.links.github }],
  creator: siteConfig.name,
  keywords: [
    "Bruno Castilho",
    "Desenvolvedor Full-Stack",
    "Desenvolvedor Full-Stack Jr.",
    "Estágio em desenvolvimento",
    "CESAR School",
    "Análise e Desenvolvimento de Sistemas",
    "Next.js",
    "React",
    "TypeScript",
    "FastAPI",
    "Recife",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: pageTitle,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#131522",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      // motion-safe: rolagem suave só se o usuário não pediu "reduzir movimento"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${pixelify.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background">
        <MotionProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-2xl focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
            Pular para o conteúdo
          </a>
          <Navbar />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
