# WDTL — site de documentação

Site em **Next.js 14 (App Router) + React + TypeScript**, exportado como HTML estático,
inspirado na estrutura do [nextjs.org](https://nextjs.org), para a linguagem **WDTL (Wave
Data Transformation Language)** — mascote polvo (Octo) incluído. O compilador WDTL é
distribuído em binário (uso liberado), sem o código-fonte ser aberto ao público.

## Rodando localmente

Requer Node.js 18.18+.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Gerando o site estático (HTML puro)

O projeto já está configurado com `output: "export"` no `next.config.mjs`. Isso gera um
site 100% estático — só HTML, CSS e JS, sem servidor Node necessário para rodar.

```bash
npm install
npm run build
```

Os arquivos finais ficam na pasta `out/`. Você pode:

- Subir a pasta `out/` inteira em **qualquer hospedagem estática**: Vercel, Netlify, GitHub
  Pages, Cloudflare Pages, S3, ou até um servidor Apache/Nginx simples.
- Testar localmente antes de publicar:
  ```bash
  npm run serve
  ```
  (usa o pacote `serve` para servir a pasta `out/` em `http://localhost:3000`)

> **Nota:** com export estático, `next/image` não faz otimização automática de imagens
> em tempo real (já está configurado com `unoptimized: true`). As imagens do mascote
> continuam funcionando normalmente, só não passam por redimensionamento sob demanda.


## Estrutura

```
src/
  app/
    page.tsx              → landing page (hero, features, exemplo de código, CTA)
    docs/
      layout.tsx           → shell com sidebar de navegação
      page.tsx             → introdução
      installation/page.tsx
      syntax/page.tsx
      pipes/page.tsx
      examples/page.tsx
    download/page.tsx      → tabela de versões por plataforma
  components/
    Navbar.tsx, Footer.tsx, WavePath.tsx (assinatura visual), CodeBlock.tsx, DocsSidebar.tsx
  css/
    globals.css              → tokens de design (cores, fontes, utilitários globais: .btn, .card, .section...)
    Navbar.module.css        → CSS Module de components/Navbar.tsx
    Footer.module.css        → CSS Module de components/Footer.tsx
    CodeBlock.module.css     → CSS Module de components/CodeBlock.tsx
    DocsSidebar.module.css   → CSS Module de components/DocsSidebar.tsx
    DocsLayout.module.css    → CSS Module de app/docs/layout.tsx
    Home.module.css          → CSS Module de app/page.tsx
    Download.module.css      → CSS Module de app/download/page.tsx
public/
  octo-hero.png, octo-logo.png, octo-trio.png  → mascote (imagens enviadas)
```

Cada componente/página importa seu próprio arquivo `.module.css` (ex:{" "}
`import styles from "@/css/Navbar.module.css"`). Classes utilitárias compartilhadas
(`.btn`, `.card`, `.section`, `.pill`, `.eyebrow`, `.container`) continuam em
`globals.css` e são usadas como strings normais (`className="btn btn-primary"`), já que
fazem sentido em várias páginas ao mesmo tempo.

## O que trocar antes de publicar

- **Conteúdo dos docs** (`src/app/docs/**/page.tsx`): sintaxe, exemplos e instruções de
  instalação refletem o README real do projeto que você enviou — ajuste conforme a
  linguagem evoluir.
- **Links de download** (`src/app/download/page.tsx`): os `href="/downloads/arquivo.pkg"`
  apontam para arquivos que ainda não existem. Suba os binários reais em
  `public/downloads/` (ou em um CDN/servidor de releases privado) e atualize os links.
- **Link de suporte** no `src/components/Footer.tsx` está com `mailto:suporte@wdtl.dev` de exemplo —
  troque pelo e-mail ou canal de suporte real.
- **Metadata** em `src/app/layout.tsx` (título, descrição, e é recomendável adicionar um
  `og:image` para compartilhamento em redes sociais).

## Deploy

Como o site agora é exportado como HTML estático (`npm run build` → pasta `out/`), funciona
em praticamente qualquer lugar:

- **Vercel / Netlify / Cloudflare Pages**: conecte o repositório, configure o comando de
  build como `npm run build` e a pasta de saída como `out`.
- **GitHub Pages / S3 / qualquer servidor estático**: basta fazer upload do conteúdo da
  pasta `out/` depois do build.
- Não é necessário Node.js rodando em produção — os arquivos gerados já são HTML/CSS/JS puros.
