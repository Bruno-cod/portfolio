import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { OffCodePanel } from "@/components/layout/off-code-panel";

const socials = [
  { label: "GitHub", href: siteConfig.links.github, Icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.links.linkedin, Icon: LinkedinIcon },
  { label: "E-mail", href: `mailto:${siteConfig.contact.email}`, Icon: Mail },
];

/** Footer minimalista: assinatura + redes à esquerda, "Fora do Código" no canto. */
export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          <ul className="flex items-center gap-2">
            {socials.map(({ label, href, Icon }) => {
              const external = href.startsWith("http");
              return (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="inline-flex size-10 items-center justify-center rounded-2xl border border-border text-muted transition-all hover:-translate-y-0.5 hover:border-border-strong hover:text-accent active:scale-[0.98]"
                  >
                    <Icon size={18} className="size-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="font-mono text-xs text-muted">
            {/* Ano fixo: evita dado dinâmico no layout (Cache Components) */}
            © 2026 {siteConfig.name} · feito com Next.js, Tailwind e Framer Motion
          </p>
        </div>

        <OffCodePanel />
      </div>
    </footer>
  );
}
