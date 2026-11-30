# Etapa 4 — Guia de publicação (Vercel + domínio próprio)

> Pré-requisito: o código já está no GitHub (branch `main`). O site é 100% estático, então o plano gratuito (Hobby) da Vercel atende.

## 1. Deploy na Vercel
1. Acesse **vercel.com**, clique em **Sign Up / Log in** e entre **com o GitHub**.
2. Clique em **Add New… → Project** e escolha o repositório do portfólio em **Import**. Se ele não aparecer, use **Adjust GitHub App Permissions** e libere o repositório.
3. Na tela de configuração:
   - **Framework Preset:** Next.js (detectado sozinho).
   - **Build Command / Output:** deixe o padrão (`next build`).
   - **Environment Variables:** por enquanto, deixe em branco ou veja a seção 3.
4. Clique em **Deploy**. Em cerca de 1 minuto o site fica no ar em `https://<projeto>.vercel.app`.
5. A partir daqui, **cada `git push` na `main` publica sozinho**, e os pushes em outras branches geram URLs de preview.

## 2. Domínio próprio (Registro.br → Vercel)

### 2.1 Na Vercel
1. Abra o projeto e vá em **Settings → Domains**.
2. Adicione `brunocastilho.com.br`. A Vercel oferece adicionar também o `www`: aceite com a opção **"Redirect www to brunocastilho.com.br"**.
   - Se ela não oferecer, adicione `www.brunocastilho.com.br` manualmente e, em **Edit**, escolha **Redirect to → brunocastilho.com.br (308)**.
3. Os dois domínios aparecem como **"Invalid Configuration"**, com os registros DNS que devem ser criados. **Use os valores exatos que a Vercel mostrar.** Os valores costumam ser estes:

| Tipo | Nome (host) | Valor |
|---|---|---|
| `A` | `@` (domínio raiz, deixe vazio no Registro.br) | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com.` |

> Em contas mais novas, a Vercel pode mostrar um IP diferente para o `A` ou um CNAME específico do projeto. Vale sempre o que aparece no painel.

### 2.2 No Registro.br
1. Entre em **registro.br** e abra o domínio `brunocastilho.com.br`.
2. Em **DNS**, confirme que o domínio usa os **servidores DNS do Registro.br** (opção "Utilizar os DNS do Registro.br"). Depois clique em **Configurar zona DNS / Editar zona** (modo avançado).
3. Crie os dois registros da tabela acima. Se já houver um registro `A` ou `CNAME` antigo para `@` ou `www`, remova-o.
4. Salve. A ativação da zona costuma levar **de alguns minutos a algumas horas**.

**Alternativa:** em vez de criar registros, troque os servidores DNS do domínio no Registro.br para `ns1.vercel-dns.com` e `ns2.vercel-dns.com`. A partir daí a Vercel gerencia o DNS inteiro. É mais simples, mas qualquer outro registro (e-mail, por exemplo) passa a ser configurado na Vercel.

### 2.3 Validar o HTTPS
1. Volte em **Settings → Domains** na Vercel. Quando o DNS propagar, os dois domínios ficam **"Valid Configuration"** com um selo verde.
2. A Vercel emite o certificado **Let's Encrypt automaticamente**, sem nenhuma ação sua.
3. Teste:
   - `https://brunocastilho.com.br` deve abrir com o cadeado.
   - `https://www.brunocastilho.com.br` deve redirecionar (308) para o domínio raiz.
   - `http://brunocastilho.com.br` deve redirecionar para `https://`.
4. Para conferir a propagação do DNS, rode no PowerShell:
   ```powershell
   Resolve-DnsName brunocastilho.com.br
   ```
   ```powershell
   Resolve-DnsName www.brunocastilho.com.br
   ```

## 3. `NEXT_PUBLIC_SITE_URL` e `siteConfig.url`
`siteConfig.url` (em `src/config/site.ts`) usa `NEXT_PUBLIC_SITE_URL` e, sem ela, cai em `https://brunocastilho.com.br`. Essa URL alimenta o canonical, o Open Graph, o `robots.txt`, o `sitemap.xml` e o JSON-LD.

| Momento | O que fazer |
|---|---|
| **Antes do domínio ficar ativo** (testes em `*.vercel.app`) | Em **Settings → Environment Variables**, crie `NEXT_PUBLIC_SITE_URL` = `https://<projeto>.vercel.app` (ambiente *Production*) e faça **Redeploy**. |
| **Domínio ativo** | Troque o valor para `https://brunocastilho.com.br`, ou apague a variável (o padrão já é esse domínio), e faça **Redeploy**. |
| **Domínio diferente** | Atualize o valor da variável **e** o padrão em `src/config/site.ts`. |

> Por começar com `NEXT_PUBLIC_`, o valor é gravado **no build**. Depois de alterar, sempre use **Deployments → ⋯ → Redeploy**.

## 4. Conferência pós-deploy
- [ ] `https://brunocastilho.com.br/robots.txt` e `/sitemap.xml` mostram o domínio certo.
- [ ] **Preview de compartilhamento:** cole a URL no [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) e no WhatsApp; deve aparecer a imagem OG.
- [ ] **Headers:** confira em [securityheaders.com](https://securityheaders.com), com nota esperada A.
- [ ] **Lighthouse** (Chrome → DevTools → aba **Lighthouse** → modo *Navigation*, em *Mobile* e *Desktop*), em uma **janela anônima**, sem extensões: Performance, Accessibility, Best Practices, SEO.
- [ ] **Dados estruturados:** valide no [Rich Results Test](https://search.google.com/test/rich-results) ou no [Schema Validator](https://validator.schema.org/).
- [ ] **Google Search Console:** adicione a propriedade do domínio (verificação por registro TXT no Registro.br) e envie o `sitemap.xml`.
- [ ] **HSTS:** depois de algumas semanas estável em HTTPS, se quiser, inclua `; preload` no header (em `next.config.ts`) e cadastre o domínio em hstspreload.org. É difícil de desfazer, então só faça com certeza.
