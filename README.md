# Bruno Castilho — Portfólio Profissional

Portfólio pessoal de **Bruno Castilho**, Desenvolvedor Full-Stack Jr. É uma aplicação **one-page estática** em Next.js (App Router) e TypeScript que reúne apresentação, trajetória, habilidades e **estudos de caso completos** de projetos full-stack, mobile e de sistemas, em um design system próprio inspirado em jogos indie: o **Soft Arcade**.

🔗 **Online:** [brunocastilho.com.br](https://brunocastilho.com.br)

---

## ✨ Destaques e funcionalidades

### Arquitetura one-page sem recarregamento
- Página única com as seções `#inicio`, `#projetos`, `#sobre` e `#contato`.
- **Rolagem suave** nativa por âncoras (`scroll-smooth`, desligada com *reduzir movimento*), com offset para a navbar fixa.
- **Scroll spy** (`useScrollSpy`): a navbar destaca a seção visível com uma pílula animada (`layoutId`). Ao clicar, o destaque vai direto ao destino, sem passar pelas seções intermediárias.
- Transição **"Profundidade + revelação"** ligada ao scroll: a seção que sai recua (escala, opacidade e blur) e a próxima se abre por um `clip-path` arredondado.
- Build **100% estático** (`○`), incluindo a página, a imagem Open Graph, os ícones, o `robots.txt` e o `sitemap.xml`.

### Design System *Soft Arcade*
- **Tema dark por padrão + light**, alternados na navbar. Um script inline no `<head>` aplica o tema salvo **antes do primeiro paint**, sem *flash*.
- **Tokens de cor** em CSS variables, consumidos pelo Tailwind (`bg-surface`, `text-accent`, `text-mint`…) e com contraste **WCAG AA validado** nos dois temas.
- **Tipografia:** Space Grotesk (títulos), Inter (texto), JetBrains Mono (tags e trechos técnicos) e Pixelify Sans (micro-rótulos de "HUD").
- **Interações táteis:**
  - botões de fliperama com "degrau" 3D que afunda no clique e `whileTap` (scale 0.98);
  - mira de seleção nos cards;
  - entradas em cascata (*stagger*) com `whileInView`.
- **Barra de XP:** progresso de rolagem sob a navbar, mais o indicador **LV 01–04** da seção atual.

### Estudos de caso em modal acessível
- Grade de cards com projeto em destaque. Cada case abre um **modal** (no desktop) ou uma **gaveta que sobe da base** (no mobile), animados com `AnimatePresence` e renderizados via portal.
- **Estrutura narrativa:** stack por categoria → problema e solução → arquitetura → desafios e como foram resolvidos → resultados → próximas evoluções.
- **Sincronização com a URL** (`#projetos/<slug>`, via `useSyncExternalStore`):
  - o link de um case aberto é compartilhável;
  - o botão **Voltar** do navegador fecha o modal;
  - a navegação **anterior/próximo** é circular.

### Acessibilidade, SEO e segurança
- **Acessibilidade:**
  - *focus trap*, fechamento por `Esc` e por clique fora, e foco devolvido ao card de origem;
  - rolagem do fundo bloqueada com `scrollbar-gutter`;
  - `prefers-reduced-motion` respeitado no CSS e no Framer Motion;
  - link "Pular para o conteúdo", `aria-*` semânticos e nenhum overflow horizontal em 375px.
- **SEO:**
  - metadata completa: canonical, Open Graph, Twitter Card, `robots.txt` e `sitemap.xml`;
  - **imagem OG e ícones gerados no build** com `next/og`;
  - **JSON-LD** com `Person`, `WebSite` e `ItemList` dos projetos, serializado com escape de `<`.
- **Segurança:** headers configurados em `next.config.ts`:
  - **Content-Security-Policy**, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e COOP;
  - `poweredByHeader` desativado;
  - `rel="noopener noreferrer"` em todos os links externos.

---

## 🗂️ Projetos apresentados

| Projeto | Resumo | Stack principal |
|---|---|---|
| **AMentorIA** ⭐ | Tutor socrático com IA para o ENEM: guia o estudante com dicas progressivas em vez de entregar a resposta pronta. | Next.js, FastAPI, PostgreSQL, OpenAI GPT-4o-mini |
| **Gomes Cachaçaria e Artesanato** | E-commerce full-stack de cachaças artesanais, do catálogo ao controle de estoque. | Java, Spring Boot, JPA/Hibernate, React, PostgreSQL |
| **Pet Routine** | App mobile para tutores organizarem a rotina de passeios dos pets, com backend em produção na AWS. | React Native, Expo Router, TypeScript, AWS EC2, Docker |
| **Dei Tilti** | Plataforma web de prevenção ao burnout e promoção da saúde mental no trabalho. | React, JavaScript, HTML/CSS, Netlify |
| **(A)void Game** | Jogo de aventura e combate em terminal, escrito em C, com chefão final e ranking persistente. | C, GCC |

> Os dados de cada case ficam em `src/data/projects/`, um arquivo por projeto, tipados pela interface `ProjectCase`.

---

## 🧱 Stack tecnológica

| Tecnologia | Versão | Uso |
|---|---|---|
| [Next.js](https://nextjs.org) (App Router, Turbopack) | 16.4.6 | Framework, geração estática, metadata e `next/og` |
| [React](https://react.dev) / React DOM | 19.3.0 | UI |
| [TypeScript](https://www.typescriptlang.org) | ^5 | Tipagem estrita |
| [Tailwind CSS](https://tailwindcss.com) | 4.3.3 | Estilos e tokens do design system (`tailwind.config.ts` via `@config`) |
| [Framer Motion](https://motion.dev) | ^14.14.0 | Animações, scroll-linked, `AnimatePresence`, `layoutId` |
| [Lucide React](https://lucide.dev) | ^1.84.0 | Ícones (marcas como GitHub e LinkedIn são SVGs próprios) |
| `next/font` (Google Fonts) | — | Space Grotesk, Inter, JetBrains Mono, Pixelify Sans (servidas pelo próprio domínio) |
| `@fontsource/space-grotesk`, `@fontsource/jetbrains-mono` | ^5.3.0 | Fontes da imagem OG e dos ícones gerados no build |
| ESLint + `eslint-config-next` | ^9 / 16.4.6 | Lint |

Deploy recomendado: **Vercel**.

---

## 📁 Estrutura de pastas

```text
src/
├── app/
│   ├── layout.tsx            # Layout global, fontes, metadata e script de tema
│   ├── page.tsx              # One-page + JSON-LD
│   ├── globals.css           # Tokens Soft Arcade (dark/light) e utilitários
│   ├── opengraph-image.tsx   # Imagem OG 1200x630 (gerada no build)
│   ├── icon.tsx              # Favicon "BC"
│   ├── apple-icon.tsx        # Ícone iOS
│   ├── robots.ts             # robots.txt
│   └── sitemap.ts            # sitemap.xml
├── components/
│   ├── layout/               # navbar, footer, section-wrapper, off-code-panel
│   ├── sections/             # hero, projects, about, contact
│   ├── projects/             # project-card, project-modal, projects-showcase
│   ├── motion/               # variants, stagger, tactile, motion-provider
│   └── ui/                   # button, copy-button, theme-toggle, brand-icons
├── config/
│   └── site.ts               # Nome, URL, contatos, redes e seções
├── data/
│   ├── profile.ts            # Idiomas, trajetória e habilidades
│   └── projects/             # Um arquivo por case + index.ts
├── hooks/
│   ├── use-scroll-spy.ts     # Seção ativa na navbar
│   └── use-project-hash.ts   # Modal ↔ hash #projetos/<slug>
├── lib/
│   ├── theme.ts              # Script anti-flash e helpers de tema
│   ├── format.ts             # Período e agrupamento da stack
│   ├── structured-data.ts    # JSON-LD
│   ├── og.tsx                # Cores, fontes e monograma das imagens geradas
│   └── utils.ts
└── types/
    └── project.ts            # Interface ProjectCase
```

Na raiz ficam `next.config.ts` (headers de segurança e CSP), `tailwind.config.ts`, `.env.example` e `docs/` (resumos das etapas e guia de deploy).

---

## 🚀 Como rodar localmente

### Pré-requisitos
- **Node.js 20.9 ou superior** (exigido pelo Next.js 16)
- **npm**
- **Git**

### Passo a passo
```bash
git clone https://github.com/Bruno-cod/portfolio.git
cd portfolio
npm install
npm run dev
```
Acesse **http://localhost:3000**.

### Variáveis de ambiente (opcional)
Nenhuma variável é obrigatória. A URL pública (canonical, Open Graph, `robots.txt`, `sitemap.xml` e JSON-LD) é resolvida nesta ordem: `NEXT_PUBLIC_SITE_URL` (opcional, ver `.env.example`) → `VERCEL_PROJECT_PRODUCTION_URL` (injetada pela Vercel) → `https://brunocastilho.com.br`. Valores inválidos são ignorados com um aviso no build.

### Scripts disponíveis
| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (Turbopack) |
| `npm run build` | Build de produção (saída estática) |
| `npm run start` | Serve o build de produção |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Checagem de tipos |

> Se o CSS parecer desatualizado no `npm run dev`, apague a pasta `.next` e rode de novo.

---

## 📬 Contato

- **GitHub:** [github.com/Bruno-cod](https://github.com/Bruno-cod)
- **LinkedIn:** [linkedin.com/in/bruno-castilho-7b1a2426b](https://linkedin.com/in/bruno-castilho-7b1a2426b)
- **E-mail:** [brunokami1209@gmail.com](mailto:brunokami1209@gmail.com)

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](./LICENSE).
