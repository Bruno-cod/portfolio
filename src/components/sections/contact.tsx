import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { CopyButton } from "@/components/ui/copy-button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const { contact, links } = siteConfig;

type Channel = {
  label: string;
  value: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
  tone: "accent" | "mint";
};

const channels: Channel[] = [
  {
    label: "LinkedIn",
    value: "in/bruno-castilho",
    href: links.linkedin,
    Icon: LinkedinIcon,
    tone: "accent",
  },
  {
    label: "GitHub",
    value: "@Bruno-cod",
    href: links.github,
    Icon: GithubIcon,
    tone: "accent",
  },
  {
    label: "WhatsApp",
    value: contact.phoneDisplay,
    href: contact.whatsappUrl,
    Icon: WhatsappIcon,
    tone: "mint",
  },
];

const iconBox = (tone: Channel["tone"]) =>
  cn(
    "flex size-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:-translate-y-1",
    tone === "mint" ? "bg-mint-soft text-mint" : "bg-accent-soft text-accent",
  );

export function Contact() {
  return (
    <SectionWrapper
      id="contato"
      recede={false}
      eyebrow="Fase 04 · Contato"
      title="Vamos conversar?"
      description="Estou aberto a oportunidades de estágio, vagas Full-Stack Jr. e também a trocar ideias sobre projetos. Escolha o canal que preferir."
    >
      {/* [&>*]:min-w-0 — itens do grid podem encolher abaixo do conteúdo (e-mail longo no mobile) */}
      <StaggerGroup stagger={0.08} className="grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
        {/* E-mail — destaque, ocupa a largura toda */}
        <StaggerItem className="surface-card reticle flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:col-span-2 sm:p-8">
          <a
            href={`mailto:${contact.email}`}
            className="group flex min-w-0 items-center gap-4"
          >
            <span className={iconBox("accent")}>
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">E-mail</span>
              <span className="block font-display text-base font-medium [overflow-wrap:anywhere] text-foreground transition-colors group-hover:text-accent sm:text-xl">
                {contact.email}
              </span>
            </span>
          </a>
          <div className="flex shrink-0 gap-2">
            <CopyButton value={contact.email} label="Copiar e-mail" />
            <a
              href={`mailto:${contact.email}`}
              className="arcade-press inline-flex h-9 items-center gap-1.5 rounded-2xl bg-accent px-3.5 text-sm font-medium text-accent-foreground [--press-color:var(--accent-depth)] [--press-depth:3px] hover:bg-accent-hover"
            >
              Enviar
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </StaggerItem>

        {channels.map(({ label, value, href, Icon, tone }) => (
          <StaggerItem key={label} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-card reticle flex h-full items-center gap-4 p-6 hover:border-border-strong hover:shadow-tactile-hover"
            >
              <span className={iconBox(tone)}>
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-muted">{label}</span>
                <span className="block truncate font-medium text-foreground">{value}</span>
              </span>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </StaggerItem>
        ))}

        {/* Localização */}
        <StaggerItem className="flex items-center gap-3 rounded-3xl border border-dashed border-border-strong px-6 py-5 text-sm text-muted">
          <MapPin className="size-5 shrink-0 text-mint" aria-hidden="true" />
          <span>
            Baseado em <span className="text-foreground">{siteConfig.location}</span>
          </span>
        </StaggerItem>
      </StaggerGroup>
    </SectionWrapper>
  );
}
