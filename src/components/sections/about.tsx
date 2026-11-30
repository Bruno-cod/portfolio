import {
  BrainCircuit,
  Briefcase,
  Database,
  GraduationCap,
  Languages,
  Monitor,
  Server,
  type LucideIcon,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { languages, skillGroups, timeline, type SkillGroupId } from "@/data/profile";
import { cn } from "@/lib/utils";

const skillIcons: Record<SkillGroupId, LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  data: Database,
  ai: BrainCircuit,
};

function CardTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2.5 text-lg">
      <span className="flex size-8 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform duration-200 group-hover:-translate-y-1">

        <Icon className="size-4" aria-hidden="true" />
      </span>
      {children}
    </h3>
  );
}

export function About() {
  return (
    <SectionWrapper
      id="sobre"
      eyebrow="Fase 03 · Sobre"
      title="Da gestão de operações ao código"
      description="Uma carreira construída lidando com pessoas, prazos e operação — agora aplicada à engenharia de software."
    >
      {/* Narrativa + idiomas | Linha do tempo */}
      <StaggerGroup className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-5">
          <StaggerItem className="surface-card p-6 sm:p-8">
            <div className="flex flex-col gap-4 text-[1.0625rem]">
              <p>
                Minha trajetória começou na hospitalidade. Me formei em Hotelaria pela UFPE e, há
                6 anos, trabalho com gestão de operações em restaurantes, cuidando de equipe,
                escalas, estoque, fornecedores e do atendimento a clientes do Brasil e de fora.
              </p>
              <p>
                No dia a dia da operação, percebi quanto a tecnologia resolve problemas reais de
                negócio. Foi isso que me levou, em 2024, ao curso de Análise e Desenvolvimento de Sistemas na{" "}
                <strong className="font-semibold text-foreground">CESAR School</strong>, onde venho
                construindo minha base full-stack.
              </p>
              <p>
                Hoje combino essa base técnica com o que a gestão me ensinou:{" "}
                <span className="text-foreground">
                  entender o problema antes da solução, comunicar com clareza e entregar no prazo
                </span>
                .
              </p>
            </div>
          </StaggerItem>

          <StaggerItem className="surface-card p-6 sm:p-8">
            <CardTitle icon={Languages}>Idiomas</CardTitle>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {languages.map((lang) => (
                <li
                  key={lang.name}
                  className="rounded-2xl border border-border bg-surface-raised/60 px-4 py-3"
                >
                  <p className="font-medium text-foreground">{lang.name}</p>
                  <p className="font-mono text-xs text-mint">{lang.level}</p>
                  {lang.note && <p className="mt-1 text-xs text-muted">{lang.note}</p>}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </div>

        <StaggerItem className="surface-card p-6 sm:p-8">
          <CardTitle icon={Briefcase}>Trajetória</CardTitle>
          <ol className="relative mt-6 flex flex-col gap-7 border-l border-border pl-6">
            {timeline.map((item) => {
              const Icon = item.kind === "education" ? GraduationCap : Briefcase;
              return (
                <li key={`${item.org}-${item.period}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0.5 -left-[2.4rem] flex size-7 items-center justify-center rounded-xl border",
                      item.current
                        ? "border-mint/40 bg-mint-soft text-mint"
                        : "border-border bg-surface-raised text-muted",
                    )}
                  >
                    <Icon className="size-3.5" />
                  </span>
                  <p className="font-mono text-xs text-muted">
                    {item.period}
                    {item.current && <span className="ml-2 text-mint">● atual</span>}
                  </p>
                  <p className="mt-1 font-medium text-foreground">{item.title}</p>
                  <p className="text-sm text-muted">
                    {item.org} · {item.location}
                  </p>
                  {item.description && <p className="mt-2 text-sm">{item.description}</p>}
                </li>
              );
            })}
          </ol>
        </StaggerItem>
      </StaggerGroup>

      {/* Habilidades técnicas */}
      <h3 className="label-pixel mt-16 mb-6 text-muted">
        Habilidades técnicas
      </h3>
      <StaggerGroup stagger={0.08} className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <StaggerItem
            key={group.id}
            className="group surface-card reticle p-6 hover:border-border-strong hover:shadow-tactile-hover"
          >
            <CardTitle icon={skillIcons[group.id]}>{group.title}</CardTitle>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </SectionWrapper>
  );
}
