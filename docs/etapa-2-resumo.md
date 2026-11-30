# Portfólio — Resumo da Etapa 2 (conteúdo real + toques arcade)

> Continuação de `docs/etapa-1-resumo.md`. A estrutura, o design system Soft Arcade e a navegação one-page da Etapa 1 continuam valendo; aqui está só o que mudou.

## Objetivo da etapa
- Trocar os dados provisórios pelos dados reais.
- Construir o conteúdo definitivo de **Início (Hero)**, **Sobre** e **Contato**.
- Manter **Projetos** como espaço provisório até a Etapa 3.
- Reforçar a identidade "arcade" sem perder o tom profissional.

## 1. Configuração (`src/config/site.ts`)
| Campo | Valor |
|---|---|
| `name` / `shortName` | Bruno Castilho / Bruno (o curto aparece na navbar) |
| `title` | Desenvolvedor Full-Stack Jr. \| ADS — CESAR School |
| `role` | Desenvolvedor Full-Stack Jr. |
| `location` | Paulista / Recife, PE |
| `contact.email` | brunokami1209@gmail.com |
| `contact.phoneDisplay` / `whatsappUrl` | (81) 99753-3823 / https://wa.me/5581997533823 |
| `links.github` | https://github.com/Bruno-cod |
| `links.linkedin` | https://linkedin.com/in/bruno-castilho-7b1a2426b |
| `url` | https://brunocastilho.com.br (provisório, confirmar na Etapa 4) |

- `contact` (canais diretos) ficou separado de `links` (perfis). O footer também foi atualizado.
- **Metadata:** o título da aba é `Bruno Castilho — Desenvolvedor Full-Stack Jr. | ADS — CESAR School`, com `authors` preenchido.

## 2. Organização
```
src/
├── app/page.tsx                 → só compõe <Hero/> <Projects/> <About/> <Contact/>
├── components/sections/
│   ├── hero.tsx                 #inicio  (variant="plain")
│   ├── projects.tsx             #projetos (provisório)
│   ├── about.tsx                #sobre
│   └── contact.tsx              #contato (recede={false})
├── components/ui/
│   ├── copy-button.tsx          (novo) copiar com feedback "Copiado!"
│   └── brand-icons.tsx          (+ WhatsappIcon)
└── data/profile.ts              (novo) idiomas, trajetória e habilidades
```
Os componentes só apresentam. O conteúdo da seção Sobre fica todo em `data/profile.ts`.

## 3. Seções

### Hero (`#inicio`)
- **Badge em mono e menta**, com um ponto pulsando: "Disponível para estágio & vagas Jr. · Recife, PE".
- **`<h1>`:** "Bruno Castilho" e, logo abaixo, "Desenvolvedor Full-Stack Jr." em pervinca, no mesmo título (bom para SEO).
- **Texto:** em formação em ADS na CESAR School, com **6 anos de experiência em gestão de operações e equipes** trazendo visão de negócio, organização, escuta ativa e foco em resolver problemas reais.
- **Botões:** "Ver Projetos" (`#projetos`, principal) e "Entrar em Contato" (`#contato`, secundário). Sem "Baixar CV".
- **Linha de destaques com ícones:** ADS · CESAR School | 6 anos em gestão | PT · EN fluente.
- **Cartão de código decorativo** (`bruno.ts`), só em telas `lg` e oculto para leitores de tela. Mostra os campos foco, stack (Next.js, FastAPI, PostgreSQL), bagagem e status.

### Projetos (`#projetos`)
- Espaço provisório com borda tracejada e o texto "Os estudos de caso chegam em breve". Vira a grade de cards na Etapa 3.

### Sobre (`#sobre`), "Da gestão de operações ao código"
- **Narrativa em 3 parágrafos:**
  1. Hotelaria na UFPE e 6 anos em gestão de operações de restaurantes (equipe, escalas, estoque, fornecedores, clientes nacionais e internacionais).
  2. A percepção de que a tecnologia resolve problemas de negócio levou ao curso de ADS na CESAR School, em 2024.
  3. A base técnica combinada com o que a gestão ensinou: entender o problema antes da solução, comunicar com clareza e entregar no prazo.
- **Idiomas:** Português (Nativo) e Inglês (Fluente — Curso Técnico SENAC).
- **Trajetória:** cada item tem um campo `start` e a lista é **ordenada automaticamente** do mais recente para o mais antigo. Os ícones distinguem formação de trabalho, e os itens atuais aparecem em menta com "● atual".
  1. 2024 – Presente · Análise e Desenvolvimento de Sistemas · CESAR School (Recife, PE)
  2. 2021 – Presente · Gerente · Restaurante Cantinho da Sé (Olinda, PE): equipe e escalas, estoque e fornecedores, clientes internacionais, redes sociais
  3. 2019 – 2020 · Estagiário · Restaurante Skillus (Recife, PE): rotação entre operação, atendimento e administrativo
  4. 2017 – 2024 · Bacharelado em Hotelaria · UFPE (Recife, PE)
- **Habilidades técnicas:** 4 cards com as tags em JetBrains Mono.
  - Frontend: Next.js, React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS
  - Backend & Linguagens: Python, FastAPI, Node.js, Express.js, C, Prisma ORM
  - Banco de Dados & Infra: PostgreSQL, MySQL, Docker, Git / GitHub, Vercel, Render, Netlify
  - IA & Segurança: OpenAI API (GPT-4o-mini / Vision), Engenharia de Prompt, Autenticação JWT

### Contato (`#contato`), "Vamos conversar?"
- **Texto:** aberto a estágio, vagas Full-Stack Jr. e troca de ideias sobre projetos.
- **Card de e-mail, com a largura toda:** mostra o endereço completo, que quebra a linha no celular em vez de ser cortado.
  - **Copiar:** usa a Clipboard API, com uma alternativa para navegadores sem ela. O botão vira "Copiado!" por 2s, com animação e aviso a leitores de tela (`aria-live`).
  - **Enviar:** um link `mailto:`.
- **Cards de LinkedIn, GitHub e WhatsApp:** abrem em nova aba, com `rel="noopener noreferrer"` e aviso em `sr-only`.
- **Card de localização:** "Baseado em Paulista / Recife, PE".
- Sem "Baixar CV".

## 4. Toques arcade (identidade reforçada)
Os quatro foram aprovados e são sutis, mantendo o tom profissional.

| Toque | Implementação |
|---|---|
| **Botões de fliperama** | Estilo `arcade-press`: um degrau sólido (`box-shadow 0 4px 0`) que some ao clicar, com o botão descendo via a propriedade CSS `translate`. Como ela é separada de `transform`, convive com o `whileTap` do Framer Motion. A cor e a altura do degrau são configuráveis (`--press-color`, `--press-depth`). Cores novas: `--accent-depth` (dark `#5F6CC4`, light `#2F3C9E`). Aplicado aos botões principal e secundário, ao "Copiar" e ao "Enviar". |
| **Barra de XP + LV** | Barra de 3px embaixo da navbar, em degradê de pervinca para menta. Ela enche com `useScroll()` + `useSpring` conforme a página é rolada. Em telas `lg`, um contador **LV 01–04** mostra a seção atual (vindo do scroll spy), com o número animando ao trocar. |
| **Fonte pixel** | `Pixelify Sans` (via `next/font`, peso 500) só em rótulos pequenos, pelo estilo `label-pixel`: os rótulos das seções ("FASE 02 · PROJETOS", com um quadradinho menta), "Habilidades técnicas", o painel "Fora do Código" e o contador LV. Títulos e textos continuam em Space Grotesk e Inter. |
| **Mira de seleção** | Estilo `reticle`: um `::before` com 8 gradientes desenha cantos em L ao redor do card no hover ou foco, como o cursor de um menu de jogo. Puramente decorativo (`pointer-events: none`). O ícone do card sobe 4px no hover. Aplicado aos cards de habilidade, de e-mail e de canais. |

## 5. Acessibilidade e qualidade
- **Contraste WCAG AA** calculado com um script para todos os pares de texto e fundo, nos dois temas, com mínimo de 4,59 para 1.
  - Para isso, o menta do tema claro foi escurecido de `#178A68` para `#127556`. O tom anterior dava 4,2 sobre fundo claro.
- **Bug corrigido no mobile:** o e-mail longo empurrava a página para 413px de largura, porque itens de grid não encolhem abaixo do próprio conteúdo. A solução foi `[&>*]:min-w-0` no grid e `overflow-wrap:anywhere` no endereço. Agora nenhum elemento passa de 375px.
- **Leitores de tela:** os ícones decorativos têm `aria-hidden`, o cartão de código também, e o contador LV tem o rótulo "Seção" em `sr-only`.
- `tsc --noEmit`, `eslint` e `next build` passam. A página é gerada como estática (`○ /`).

## 6. Validado no navegador
- Desktop (1280px) e mobile (375px), nos temas dark e light.
- Hero, Sobre e Contato renderizados com os dados reais.
- A trajetória aparece na ordem correta.
- O "Copiar" mostra "Copiado!", e todos os links `mailto`, LinkedIn, GitHub e WhatsApp foram conferidos.
- O degrau dos botões, a barra de XP com o contador LV, a fonte pixel carregada e a mira no hover foram conferidos.

## 7. Pontos de atenção
- Os textos da narrativa e do Hero foram redigidos a partir dos dados fornecidos. Vale revisar se o tom representa bem o autor.
- Nas animações, o conteúdo começa com `opacity: 0` no HTML do servidor e aparece quando o JavaScript carrega. O texto continua no HTML para SEO.
- Nada foi commitado nesta etapa até o momento deste resumo.

## 8. Próxima etapa: Etapa 3 (cases e modal)
- Preencher `src/data/projects.ts` com objetos `ProjectCase`, cujo tipo foi definido na Etapa 1.
- Grade de cards de projeto na seção `#projetos`: entrada em cascata, mira de seleção, tags de stack, contexto e período.
- Case completo em **modal ou drawer animado** (`AnimatePresence`), sem sair da página, com as seções problema, solução, arquitetura, desafios, resultados e destaques.
- Detalhes a decidir no modal: fechar com Esc e clique fora, foco preso dentro do modal, bloqueio de rolagem da página por trás e, talvez, um link direto por hash (`#projetos/slug`).
