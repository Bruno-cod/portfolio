# Portfólio — Resumo da Etapa 3 (cases dos projetos + modal)

> Continuação de `docs/etapa-1-resumo.md` e `docs/etapa-2-resumo.md`. Aqui está só o que mudou nesta etapa.

## Objetivo da etapa
- Preencher os **5 projetos reais** no formato `ProjectCase`, com narrativa autoral em 1ª pessoa (requisito CESAR School: "cases estruturados com narrativa própria").
- Construir a **grade de cards** na seção `#projetos`.
- Criar o **modal/drawer de case completo**, sem sair da página, acessível e sincronizado com a URL.

## 1. Ajustes de coerência
- **Habilidades** (`src/data/profile.ts`), para bater com as tecnologias citadas nos cases:
  - Frontend: + React Native, Expo, Zustand
  - Backend & Linguagens: + Java, Spring Boot, SQLAlchemy
  - Banco de Dados & Infra: + AWS EC2
- **`ProjectCase`** (`src/types/project.ts`) ganhou dois campos opcionais:
  - `course?: string`: a disciplina (ex.: "Programação Orientada a Objetos"), exibida nos cards e no modal.
  - `nextSteps?: string[]`: as "Próximas evoluções" do projeto, para mostrar visão crítica.

## 2. Dados: um arquivo por case
```
src/data/projects/
├── index.ts               → junta e ordena por `order`; exporta `projects` e `projectSlugs`
├── amentoria.ts
├── gomes-cachacaria.ts
├── pet-routine.ts
├── dei-tilti.ts
└── avoid-game.ts
```
Cada case preenche **todos** os campos: identificação, stack com categoria, `problem`, `solution`, `architecture` (`overview` + `components`), `challenges` (com `resolution`), `results` (com `metric` opcional) e `highlights`.

| # | Projeto | Contexto | Período | Papel | Destaques da narrativa |
|---|---|---|---|---|---|
| 1 ⭐ | **AMentorIA**: tutor socrático com IA para o ENEM | CESAR School | ago 2025 – jun 2026 | Full-Stack (equipe de 5) | Dicas progressivas → resolução só quando necessária → questão de fixação; 15+ iterações de prompt; JWT (useAuth, ProtectedRoute, aviso de expiração); rate limit de 50/dia com reset à meia-noite; Vision API; concorrência no backend (async/await, `run_in_threadpool`, pool do SQLAlchemy); truncamento do contexto (1.500 caracteres por mensagem, 10 mensagens, ~3k tokens); visão do professor; deploy Vercel + Render + Neon; **Próximas evoluções** (streaming, cache, índices, compressão de imagens) |
| 2 | **Gomes Cachaçaria e Artesanato**: e-commerce | CESAR School · POO | ago – nov 2025 | Full-Stack (equipe de 4) | Front-office e back-office; Spring Boot + JPA/Hibernate + PostgreSQL + React; arquitetura em camadas; histórias de usuário + BDD; 4 entregas incrementais com testes de sistema; Figma/Trello |
| 3 | **Pet Routine**: app mobile + backend em cloud | CESAR School · Desenvolvimento Mobile | ago – nov 2026 | Mobile & Cloud/DevOps (individual) | Expo SDK 57 + Expo Router + TypeScript estrito; Auth Guard; Zustand, AsyncStorage e expo-sqlite; câmera, GPS e notificações; fallbacks no Expo Go (React.lazy + Error Boundaries); **backend da disciplina publicado** em AWS EC2 com Docker Compose, Caddy + Let's Encrypt via sslip.io; EAS (3 perfis) + OTA; design system Street Pet |
| 4 | **Dei Tilti**: saúde mental no trabalho | CESAR School · Projetos 2 | fev – jun 2025 | Frontend (equipe de 4) | Fórum anônimo, chat com psicólogos, área educativa, autoavaliação; 3 sprints no Trello; Programação em Par; Figma (baixa fidelidade) e Canva (alta fidelidade); publicado na Netlify (`liveUrl`) |
| 5 | **(A)void Game**: jogo em terminal | CESAR School · Programação Imperativa e Funcional | fev – jun 2025 | Desenvolvedor C (equipe de 4) | C puro, sem engine; structs (Personagem, Obstáculos, Tiro, Pontuação); colisão em tempo real; 5 fases com chefão (10 de vida); +100 por acerto; ranking Top 20 persistente |

**Revisão com as fontes:** os cases do **AMentorIA** e do **Pet Routine** foram reescritos a partir dos READMEs oficiais dos repositórios. Isso corrigiu três pontos:
- o AMentorIA é um projeto de **equipe** (5 pessoas);
- o tutor **libera a resolução sob demanda**, em vez de nunca entregá-la;
- no Pet Routine, o **backend foi fornecido pela disciplina**: o mérito é o app e o deploy em nuvem.

Os outros três cases foram escritos a partir dos fatos fornecidos.

## 3. Grade de cards (`src/components/projects/project-card.tsx`)
- **Card de destaque** (AMentorIA, `featured: true`): largura total, selo pixel **DESTAQUE** em menta e um painel lateral com os 4 primeiros destaques.
- **Demais cards:** grade `grid-cols-1 md:grid-cols-2`.
- **Cada card mostra:** contexto · disciplina | período formatado ("ago 2025 – jun 2026"), título, subtítulo, até **5 tags** + contador **`+N`**, e o botão de fliperama **"Ler Case Completo →"**.
- **Visual:** `surface-card`, mira de seleção (`reticle`) e entrada em cascata (`StaggerGroup`/`StaggerItem`).
- **Área de clique:** o card inteiro abre o case (`onClick` no `<article>`). O botão é o controle acessível para teclado e leitor de tela, e o clique dele sobe até o card.
  - A primeira versão usava um pseudo-elemento esticado no botão. Ela foi descartada porque o `transform` do hover do Framer Motion transforma o botão no ponto de referência do `::after` e encolheria a área de clique.

## 4. Modal do case (`src/components/projects/project-modal.tsx`)
**Estrutura**
1. **Barra superior fixa:** contexto · disciplina · período em `label-pixel` (a disciplina some no mobile) e o botão fechar (X).
2. **Cabeçalho:** título, subtítulo, papel e os botões de fliperama **Repositório GitHub** e **Acessar Site** (este só quando existe `liveUrl`).
3. **Stack** agrupada por categoria: Frontend, Backend, Banco de dados, Infra & Deploy, Ferramentas e Integrações & Outros.
4. **01 · O problema e a solução:** dois blocos lado a lado, sendo o da solução em tom menta.
5. **02 · Arquitetura:** `overview` + cards com nome e responsabilidade de cada componente.
6. **03 · Desafios e como resolvi:** desafio numerado, seguido de "Como resolvi" com borda menta.
7. **04 · Resultados e destaques:** cards de métrica (número grande em pervinca) + lista de resultados e destaques.
8. **05 · Próximas evoluções:** só aparece quando existe `nextSteps`.
9. **Rodapé fixo:** "← Projeto anterior / Próximo projeto →", com navegação **circular**. Ao trocar de case, o conteúdo anima e a rolagem volta ao topo.

**Layout:** modal centralizado (`max-w-3xl`, `rounded-3xl`, rolagem interna) no desktop e **gaveta que sobe da base** (`rounded-t-3xl`, 92svh) no mobile. Ele é renderizado num **portal no `<body>`**, porque as seções têm `transform`/`clip-path`, e isso quebraria o `position: fixed`.

**Acessibilidade e UX**
| Requisito | Implementação |
|---|---|
| Fechar com Esc e clique no fundo | Listener de `keydown` + `onClick` no backdrop; também pelo X |
| Focus trap | Tab/Shift+Tab circulam só entre os elementos focáveis do painel; foco inicial no "Fechar" |
| Restauração do foco | Volta ao botão do card do **último case visto**, no `onExitComplete` do `AnimatePresence` (depois da animação). Restaurar antes falhava, porque a navegação de hash do Next tirava o foco do lugar |
| Bloqueio de scroll | `overflow: hidden` no `<html>` enquanto o modal está aberto; `scrollbar-gutter: stable` evita o "pulo" da página |
| Semântica | `role="dialog"`, `aria-modal`, `aria-labelledby`; botões com `aria-haspopup="dialog"` e rótulos descritivos; links externos avisam "(abre em nova aba)" |

**Sincronização com a URL** (`src/hooks/use-project-hash.ts`)
- **Leitura:** o case aberto é derivado do hash `#projetos/<slug>`, lido com `useSyncExternalStore`, que escuta `hashchange`, `popstate` e um evento próprio.
- **Abrir:** um `pushState` muda a URL sem recarregar. O **Voltar do navegador fecha o modal**, e foi conferido que a página não recarrega.
- **Anterior/Próximo:** um `replaceState`, para não poluir o histórico.
- **Fechar:** volta pelo histórico se fomos nós que empilhamos a entrada. Caso contrário, troca o hash por `#projetos`.
- **Acesso direto** pela URL com hash: abre o case e posiciona a página na seção Projetos.
- **Slug desconhecido:** é ignorado, e o modal não abre.

## 5. Qualidade
- **Sem dependências novas**: tudo com Framer Motion, React e Lucide.
- `tsc --noEmit`, `eslint` e `next build` passam. A página continua **estática** (`○ /`).
- **Sem overflow horizontal em 375px**, na página e dentro do modal. Os textos usam os mesmos tokens de cor já validados como **AA** nos dois temas.

## 6. Validado no navegador
- Desktop (1280px) e mobile (375px), nos temas dark e light.
- **Abrir:** clique no card e Enter no botão pelo teclado.
- **Navegar:** Anterior/Próximo, com a volta circular do último case para o primeiro.
- **Fechar:** Esc, clique no backdrop, botão X e Voltar do navegador (sem recarregar).
- **Foco:** o trap funciona com Shift+Tab, e o foco volta ao card ao fechar.
- **Scroll:** travado com o modal aberto e liberado ao fechar.
- **URL:** acesso direto com `#projetos/dei-tilti`; o hash é atualizado ao abrir e ao navegar.
- **Links:** "Acessar Site" aparece só no Dei Tilti; o repositório de cada case foi conferido.

## 7. Pontos de atenção
- **AMentorIA:** o README cita PostgreSQL em Docker e o status "em desenvolvimento". O case usa Vercel + Render + Neon em produção, conforme as instruções do autor, e menciona o Docker para o ambiente local.
- **(A)void Game:** `repoUrl` aponta para o perfil do GitHub, e não para um repositório específico.
- **Gomes, Dei Tilti e (A)void:** detalhes de arquitetura e desafios foram redigidos a partir dos fatos fornecidos. Podem ser refinados com os READMEs dos repositórios.
- Nada foi commitado nesta etapa até o momento deste resumo.

## 8. Próxima etapa: Etapa 4 (SEO e deploy)
- **Metadata completa:** Open Graph e Twitter card com imagem OG, `canonical`, `robots.ts`, `sitemap.ts` e favicon/ícones próprios.
- **Dados estruturados:** JSON-LD (`Person` + `CreativeWork` para os projetos).
- **Performance e acessibilidade:** avaliação com Lighthouse.
- **Deploy:** Vercel com **domínio próprio** (requisito CESAR School), com HTTPS e redirecionamento de `www`. Confirmar o `siteConfig.url`.
- **Cases e SEO:** como os cases ficam no hash (`#projetos/<slug>`), eles não são páginas indexáveis separadas. Avaliar se vale gerar rotas estáticas por case (`/projetos/[slug]`) para SEO e compartilhamento com preview.
