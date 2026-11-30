import { ArrowDown, Briefcase, GraduationCap, Languages } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { StaggerItem } from "@/components/motion/stagger";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const facts = [
  { icon: GraduationCap, label: "ADS · CESAR School" },
  { icon: Briefcase, label: "6 anos em gestão" },
  { icon: Languages, label: "PT · EN fluente" },
];

/** Cartão decorativo em formato de código — só em telas grandes. */
function ProfileSnippet() {
  const key = "text-accent";
  const str = "text-mint";
  const punct = "text-muted";
  return (
    <div
      aria-hidden="true"
      className="surface-card hidden w-[26rem] rotate-1 p-6 font-mono text-[0.8rem] leading-7 transition-transform duration-500 hover:rotate-0 lg:block"
    >
      <div className="mb-4 flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="size-2.5 rounded-full bg-mint" />
        <span className="ml-3 text-xs text-muted">bruno.ts</span>
      </div>
      <p>
        <span className={punct}>const</span> <span className="text-foreground">bruno</span>{" "}
        <span className={punct}>= {"{"}</span>
      </p>
      <p className="pl-4">
        <span className={key}>foco</span>
        <span className={punct}>: </span>
        <span className={str}>&quot;Full-Stack&quot;</span>
        <span className={punct}>,</span>
      </p>
      <p className="pl-4">
        <span className={key}>stack</span>
        <span className={punct}>: [</span>
        <span className={str}>&quot;Next.js&quot;</span>
        <span className={punct}>, </span>
        <span className={str}>&quot;FastAPI&quot;</span>
        <span className={punct}>, </span>
        <span className={str}>&quot;PostgreSQL&quot;</span>
        <span className={punct}>],</span>
      </p>
      <p className="pl-4">
        <span className={key}>bagagem</span>
        <span className={punct}>: </span>
        <span className={str}>&quot;6 anos liderando operação&quot;</span>
        <span className={punct}>,</span>
      </p>
      <p className="pl-4">
        <span className={key}>status</span>
        <span className={punct}>: </span>
        <span className={str}>&quot;aberto a oportunidades&quot;</span>
        <span className={punct}>,</span>
      </p>
      <p>
        <span className={punct}>{"};"}</span>
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <SectionWrapper
      id="inicio"
      variant="plain"
      className="flex min-h-svh w-full items-center pt-[calc(var(--header-height)+2rem)]"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <StaggerItem>
            <p className="tag text-mint!">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-mint" />
              </span>
              Disponível para estágio &amp; vagas Jr. · Recife, PE
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl">
              {siteConfig.name}
              <span className="mt-3 block text-2xl font-medium tracking-tight text-accent sm:text-3xl">
                Desenvolvedor Full-Stack Jr.
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 text-lg sm:text-xl">
              Em formação em Análise e Desenvolvimento de Sistemas na CESAR School. Trago{" "}
              <strong className="font-semibold text-foreground">
                6 anos de experiência em gestão de operações e equipes
              </strong>{" "}
              para o desenvolvimento de software: visão de negócio, organização, escuta ativa e
              foco em resolver problemas reais.
            </p>
          </StaggerItem>

          <StaggerItem className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#projetos">
              Ver Projetos
              <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contato" variant="secondary">
              Entrar em Contato
            </ButtonLink>
          </StaggerItem>

          <StaggerItem>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              {facts.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </div>

        <StaggerItem>
          <ProfileSnippet />
        </StaggerItem>
      </div>
    </SectionWrapper>
  );
}
