# Publicação oficial da TecAr

Domínio canônico: https://www.tecarcompressores.com.br

## Antes da troca de DNS
1. Salvar/exportar todos os registros DNS atuais.
2. Não remover MX, SPF, DKIM ou DMARC usados pelos e-mails da TecAr.
3. Publicar este projeto primeiro em um endereço temporário do Cloudflare Workers.
4. Testar todas as páginas, WhatsApp, vídeos, formulários e mobile.

## Build

    bun install --frozen-lockfile
    bun run build

## Primeiro deploy no Cloudflare
As páginas são pré-renderizadas no build e servidas como arquivos estáticos.
O Worker (`src/server.ts`) só atende robots.txt, sitemap.xml, redirects antigos e 404.
Os cabeçalhos de segurança das páginas estáticas ficam em `public/_headers`.

Autentique a conta corporativa no Wrangler (`npx wrangler login`) e use:

    bun run deploy

Ou conecte o repositório em Workers & Pages → Workers Builds:
- Diretório raiz: `app`
- Comando de build: `bun run build`
- Comando de deploy: `npx wrangler deploy`

## Troca do domínio
No Cloudflare Worker, adicionar os custom domains:
- www.tecarcompressores.com.br
- tecarcompressores.com.br

Escolher www como principal e redirecionar o domínio sem www para ele.

## Depois da troca
- Confirmar HTTPS.
- Confirmar que e-mail continua enviando e recebendo.
- Testar sitemap.xml e robots.txt.
- Testar os redirects antigos:
  - /a-empresa -> /empresa
  - /blog-list -> /conteudo
  - /blog -> /conteudo
  - artigo antigo de vazamentos -> /conteudo
- Enviar o sitemap ao Google Search Console.
