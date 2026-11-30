import { ArrowDown, FolderGit2, Mail, UserRound } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { ButtonLink } from "@/components/ui/button";

/*
 * ETAPA 1 — one-page com seções PLACEHOLDER, só para validar scroll suave,
 * scroll spy da Navbar e animações de entrada. Conteúdo real nas próximas etapas.
 */

const placeholderCases = ["case_01", "case_02", "case_03"];

function PlaceholderBlock({ icon: Icon, text }: { icon: typeof Mail; text: string }) {
  return (
    <StaggerItem className="surface-card flex min-h-72 flex-col items-center justify-center gap-3 border-dashed p-8 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <p className="max-w-sm text-sm text-muted">{text}</p>
    </StaggerItem>
  );
}

export default function HomePage() {
  return (
    <>
      {/* 01 · INÍCIO */}
      <SectionWrapper
        id="inicio"
        variant="plain"
        className="flex min-h-svh w-full items-center pt-[calc(var(--header-height)+2rem)]"
      >
        <div className="max-w-3xl">
          <StaggerItem>
            <p className="tag text-mint!">
              <span className="size-1.5 rounded-full bg-mint" aria-hidden="true" />
              disponível para estágio · full-stack jr.
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-6 text-5xl sm:text-7xl">
              Olá, eu sou o <span className="text-accent">Bruno</span>.
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl">
              Desenvolvedor Full-Stack em formação na CESAR School. {/* placeholder */}
              Texto final do hero será escrito na próxima etapa.
            </p>
          </StaggerItem>
          <StaggerItem className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#projetos">
              Ver projetos
              <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contato" variant="secondary">
              Entrar em contato
            </ButtonLink>
          </StaggerItem>
        </div>
      </SectionWrapper>

      {/* 02 · PROJETOS */}
      <SectionWrapper
        id="projetos"
        eyebrow="02 · projetos"
        title="Estudos de caso"
        description="Cada card abrirá o case completo em um modal animado, sem sair da página (Etapa 3)."
      >
        <StaggerGroup stagger={0.12} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {placeholderCases.map((label) => (
            <StaggerItem
              key={label}
              whileHover={{ y: -4 }}
              className="surface-card flex min-h-64 flex-col p-6 hover:border-border-strong hover:shadow-tactile-hover"
            >
              <div className="flex items-center justify-between">
                <span className="tag text-accent!">{label}</span>
                <FolderGit2 className="size-5 text-muted" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl">Projeto placeholder</h3>
              <p className="mt-2 text-sm text-muted">
                Título, resumo e stack virão de <code className="font-mono">ProjectCase</code>.
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {["Next.js", "TypeScript", "Node"].map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </SectionWrapper>

      {/* 03 · SOBRE */}
      <SectionWrapper
        id="sobre"
        eyebrow="03 · sobre"
        title="Sobre mim"
        description="Trajetória, formação e o que me motiva a construir software."
      >
        <PlaceholderBlock icon={UserRound} text="Conteúdo da seção Sobre — próxima etapa." />
      </SectionWrapper>

      {/* 04 · CONTATO */}
      <SectionWrapper
        id="contato"
        recede={false}
        eyebrow="04 · contato"
        title="Vamos conversar"
        description="Aberto a oportunidades de estágio e Desenvolvedor Full-Stack Jr."
      >
        <PlaceholderBlock icon={Mail} text="Formulário / links de contato — próxima etapa." />
      </SectionWrapper>
    </>
  );
}
