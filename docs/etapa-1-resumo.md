# Portfólio — Resumo da Etapa 1 (estrutura e base)

## Contexto
Portfólio profissional com dois objetivos:
1. Vitrine para vagas de estágio / Desenvolvedor Full-Stack Jr.
2. Cumprir o requisito "Portfólio Profissional" (15h de Atividades Complementares) da CESAR School: site próprio, em domínio próprio, com cases de projetos estruturados e narrativa autoral.

A Etapa 1 cobre só a estrutura, o design system e a navegação. As seções têm conteúdo provisório; os textos reais e os cases entram nas próximas etapas.

## Stack (versões instaladas)
| Pacote | Versão | Observação |
|---|---|---|
| Next.js (App Router, Turbopack) | 16.4 | `cacheComponents` ligado por padrão; a página é gerada como estática (`○ /`) |
| React | 19.3 | |
| TypeScript | 5 | |
| Tailwind CSS | 4.3 | Configuração principal no CSS; o `tailwind.config.ts` é carregado via `@config` |
| framer-motion | 14.14 | |
| lucide-react | 1.84 | Não tem mais ícones de marca, então GitHub/LinkedIn são SVGs próprios |

Criação:
```bash
npx create-next-app@latest portfolio --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --turbopack
npm install framer-motion lucide-react
```

## Arquitetura de navegação: one-page sem recarregar
- Página única (`src/app/page.tsx`) com as seções `#inicio`, `#projetos`, `#sobre` e `#contato`.
- **Rolagem suave:** `motion-safe:scroll-smooth` no `<html>` (desligada com "reduzir movimento"). Os links são `<a href="#id">` nativos: a URL ganha o hash sem recarregar.
- **Offset da navbar fixa:** `scroll-margin-top: var(--header-height)` (64px) em `section[id]`.
- **Scroll spy** (`hooks/use-scroll-spy.ts`): a seção ativa é a última cujo topo passou de 35% da altura da tela. No fim da página, a ativa é sempre a última. Ao clicar no menu, o destaque é "travado" no destino até o evento `scrollend` (com fallback de 1,2s), para não passar pelas seções do meio.
- **Indicador do menu:** uma pílula com `layoutId` do Framer Motion que desliza entre os itens.
- **Cases (Etapa 3):** vão abrir num modal/drawer com `AnimatePresence`, na própria página.

## Design system: Soft Arcade
Visual de jogos indie modernos, adaptado de forma sóbria. Paleta fria: sem roxo, rosa ou cores quentes.

| Token | Dark (padrão) | Light |
|---|---|---|
| `background` | `#131522` | `#F2F4FA` |
| `section` (painel das seções) | `#171A2B` | `#F8F9FD` |
| `surface` (cards) | `#1C1F33` | `#FFFFFF` |
| `surface-raised` | `#242840` | `#E9ECF5` |
| `foreground` (títulos) | `#EDF0FA` | `#161927` |
| `foreground-body` (texto corrido) | `#D3D8E8` | `#33384D` |
| `muted` (texto secundário) | `#8E9AA8` | `#5E6B7A` |
| `accent` (ação, pervinca) | `#9BA8F2` | `#4E5FD0` |
| `mint` (destaque secundário) | `#85E0C4` | `#178A68` |

- Os tokens são variáveis CSS em `globals.css`. O `tailwind.config.ts` aponta para elas (`bg-surface`, `text-muted`, `text-accent`, `shadow-tactile`...), então cada cor é definida num lugar só.
- No light mode, os acentos são escurecidos para manter o contraste AA sobre fundo claro.
- **Tipografia** (via `next/font`): Space Grotesk nos títulos, Inter no corpo e JetBrains Mono em tags, badges e métricas.
- **Estilos prontos:** `surface-card` (rounded-3xl, borda fina, textura de pontos sutil, sombra discreta), `tag` (badge em mono), `container-page` (largura máxima de 68rem).
- **Formas:** botões `rounded-2xl`, cards `rounded-3xl`, painéis de seção `rounded-[2.5rem]`.

## Tema dark/light
- O site abre sempre no dark: não segue o tema do sistema.
- Um script inline no `<head>` aplica `data-theme` antes do primeiro paint, a partir do `localStorage`. Assim não há "flash" do tema errado.
- O `ThemeToggle` não guarda o tema em estado React: os dois ícones são renderizados e o CSS mostra o certo (`@custom-variant light`). Isso evita erro de hidratação.
- O toggle aparece na navbar no desktop e no mobile.

## Movimento (Framer Motion)
- **`MotionProvider`:** `MotionConfig reducedMotion="user"`, para respeitar "reduzir movimento".
- **Clique tátil** (`tactile.ts`): sobe 1px no hover e encolhe para `scale 0.98` no clique. Vale para botões, toggle, menu e o painel "Fora do Código".
- **Stagger** (`StaggerGroup` / `StaggerItem`): entrada em cascata com `whileInView`, como os cards de projeto.
- **Transição entre seções "Profundidade + revelação"** (`SectionWrapper`), ligada à posição do scroll (`useScroll` + `useTransform`):
  - **Entrada:** o painel se revela por um `clip-path: inset()` que vai de 12%/6% com cantos de 64px até 0 com cantos de 40px. Em seguida, eyebrow, título e descrição entram em sequência.
  - **Saída:** a seção encolhe de 1 para 0.94, a opacidade vai de 1 para 0.35 e ganha um blur de até 3px, como se recuasse para o fundo.
  - O hero (`variant="plain"`) só recua ao sair. Em Contato (`recede={false}`) o recuo fica desligado, porque é a última seção e o footer a empurraria.
  - Com "reduzir movimento", os painéis ficam estáticos.
  - O framer-motion 14 entrega a opacidade e o blur ao navegador (`ViewTimeline`), então os valores reais aparecem em Computed, não no `style` inline.

## Componentes
| Arquivo | Função |
|---|---|
| `components/layout/navbar.tsx` | Navbar fixa com blur (mais forte depois de rolar), logo, menu com pílula ativa, toggle de tema e menu mobile flutuante (fecha com Esc ou ao escolher uma seção) |
| `components/layout/section-wrapper.tsx` | Seção com âncora, cabeçalho opcional (eyebrow/title/description), transição de profundidade e revelação |
| `components/layout/footer.tsx` | Footer minimalista: redes sociais e copyright à esquerda, painel "Fora do Código" no canto |
| `components/layout/off-code-panel.tsx` | Mini painel tátil "Fora do Código 🎮": "Ouvindo: Lo-fi Beats" (com equalizador animado em CSS) e "Jogando: Indie Games" |
| `components/ui/button.tsx` | `Button` / `ButtonLink` (primary, secondary, ghost) com clique tátil |
| `components/ui/theme-toggle.tsx` | Alternador dark/light |
| `components/ui/brand-icons.tsx` | SVGs do GitHub e LinkedIn |
| `components/motion/*` | `variants`, `stagger`, `tactile`, `motion-provider` |
| `config/site.ts` | Nome, links e redes, `sectionIds` e itens do menu |
| `lib/theme.ts` | Script de tema e funções auxiliares |

Também foi removido o botão "Baixar CV", a pedido.

## Estrutura de pastas
```
tailwind.config.ts
docs/
src/
├── app/            layout.tsx · page.tsx (one-page) · globals.css
├── components/
│   ├── layout/     navbar · section-wrapper · footer · off-code-panel
│   ├── motion/     variants · stagger · tactile · motion-provider
│   └── ui/         button · theme-toggle · brand-icons
├── config/site.ts
├── data/projects.ts     (array ProjectCase[], vazio)
├── hooks/use-scroll-spy.ts
├── lib/            theme.ts · utils.ts
└── types/project.ts
```

## Modelo de dados: `ProjectCase` (`src/types/project.ts`)
```ts
interface ProjectCase {
  // Identificação
  slug: string;
  title: string;
  subtitle: string;
  period: { start: string; end?: string };   // "AAAA-MM"; sem end = em andamento
  context: "CESAR School" | "Pessoal" | "Freelance" | "Hackathon" | "Estágio" | (string & {});
  role: string;
  stack: { name: string; category?: "frontend" | "backend" | "database" | "devops" | "testing" | "tooling" | "other" }[];
  repoUrl: string;
  liveUrl?: string;
  featured: boolean;

  // Narrativa
  problem: string;
  solution: string;
  architecture: {
    overview: string;
    components?: { name: string; responsibility: string }[];
    diagram?: ProjectImage;
  };
  challenges: { title: string; description: string; resolution: string }[];
  results: { description: string; metric?: string }[];
  highlights: string[];

  // Apresentação (opcionais)
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  order?: number;
}
// ProjectImage = { src: string; alt: string; caption?: string }
```
Mudanças em relação ao pedido original (campos mais ricos):
- `period` é um objeto, para ordenar os projetos e mostrar "em andamento".
- `stack` aceita uma categoria, para agrupar por camada.
- `challenges` traz o "como resolvi".
- `results` aceita uma métrica opcional.
- `architecture` tem visão geral, componentes e diagrama.

## Acessibilidade e qualidade
- `lang="pt-BR"` e link "Pular para o conteúdo".
- Contorno de foco visível no teclado, `aria-current` no item ativo do menu e `aria-label` nos botões de ícone.
- `prefers-reduced-motion` respeitado no CSS e no Framer Motion.
- Sem scroll horizontal em 375px.
- `tsc --noEmit` e `eslint` passam. O `next build` gera a página como estática.

## Validado no navegador
- Desktop (1280px) e mobile (375px).
- Tema: abre em dark, o toggle funciona e a escolha persiste ao recarregar, sem flash.
- Menu: rolagem suave sem recarregar, parando a 64px do topo (logo abaixo da navbar). O destaque vai direto ao destino e o scroll spy acompanha a rolagem manual.
- Transição entre seções nos dois sentidos. Contato não fica desfocado no fim da página.
- Menu mobile abre por cima do conteúdo e fecha ao navegar.

## Pendências e decisões em aberto
- Trocar os links reais (GitHub, LinkedIn, e-mail) e o `url` do domínio em `config/site.ts`.
- O conteúdo das seções é provisório.
- Nada foi commitado ainda (o repositório git existe).
- Nas animações do Framer Motion, o conteúdo começa com `opacity: 0` no HTML do servidor. Ele aparece quando o JavaScript carrega, mas o texto continua no HTML para SEO.

## Próximas etapas previstas
- **Etapa 2:** conteúdo real do Hero, Sobre e Contato.
- **Etapa 3:** dados dos projetos em `data/projects.ts`, cards de projeto e modal/drawer do case completo com `AnimatePresence`.
- **Depois:** SEO e Open Graph, deploy em domínio próprio.

## Como rodar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # deve mostrar "○ /" (página estática)
```
Se o CSS parecer desatualizado, pare o servidor, apague a pasta `.next` e rode de novo.
