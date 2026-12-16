# Publicação oficial da TecAr

Domínio canônico: https://www.tecarcompressores.com.br

## Sequência de publicação (ordem dos cliques)

1. Criar a conta Cloudflare com um e-mail da TecAr e ativar 2FA.
2. `npx wrangler login` (ou gerar um token restrito a este Worker).
3. Em Workers & Pages → Workers Builds, conectar o repositório no branch `cloudflare`, diretório raiz `app`, build `bun run build`, deploy `npx wrangler deploy`.
4. Publicar e abrir a URL `*.workers.dev`.
5. Validar: `bun scripts/smoke.ts https://<a-url-workers.dev>` (precisa estar tudo verde).
6. Só então promover: `cloudflare` vira o `main` e o Workers Builds passa a servir o `main`.
7. Pedir à agência a exportação do DNS e o acesso ao Registro.br (mensagem pronta no documento de contexto).
8. Recriar na Cloudflare todos os registros, com atenção a MX, SPF, DKIM e DMARC, e conferir um a um contra a exportação.
9. Trocar os nameservers no Registro.br e esperar propagar.
10. Ligar os domínios no Worker (www principal, sem-www redirecionando), pôr `"workers_dev": false`, e rodar o smoke de novo contra o domínio oficial.
11. Conferir e-mail enviando e recebendo, HTTPS, sitemap, robots e os redirects.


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
Os cabeçalhos de segurança são gerados no build por `scripts/gerar-headers.ts` (não edite `_headers` à mão).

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
  - /blog-list -> /blog
- Enviar o sitemap ao Google Search Console.

## Segurança

### No código
- Política única em `src/lib/security-headers.server.ts`. O build calcula o hash de cada script inline e grava uma CSP por página. Script sem hash não executa.
- Para usar um serviço externo novo (Analytics, Pixel, mapa), libere a origem exata nesse arquivo. Nunca use `unsafe-inline` em `script-src`.
- `src/lib/request-guard.server.ts` recusa varreduras e o endpoint de server functions. Se o site passar a usar server functions, libere-o ali e reveja CSRF e validação.
- `public/.well-known/security.txt` vence em 01/12/2027: renovar a data.

### No painel da Cloudflare
1. SSL/TLS: modo Full (strict), Always Use HTTPS, TLS mínimo 1.2, TLS 1.3 ligado.
2. Security: ligar Cloudflare Managed Ruleset e Bot Fight Mode.
3. **Deixar desligados** Rocket Loader e Email Address Obfuscation: alteram o HTML e quebram os hashes ou a hidratação.
4. Redirect Rule: domínio sem www -> `https://www.tecarcompressores.com.br` (301).
5. DNSSEC: ligar só depois da troca dos servidores de nome, copiando o registro DS para o Registro.br.
6. CAA: restringir às autoridades certificadoras que a Cloudflare usa.
7. E-mail: manter SPF e DKIM e publicar DMARC em `p=none`; subir para `quarantine` e `reject` depois de ler os relatórios.
8. Com o domínio oficial no ar, pôr `"workers_dev": false` e `"preview_urls": false` no `wrangler.jsonc`.

### Contas
- 2FA (chave física ou app, não SMS) em Cloudflare, GitHub, Registro.br e no e-mail que recupera essas contas.
- Token de deploy da Cloudflare restrito a este Worker, sem usar a Global API Key.

### HSTS
Está em 2 anos, só para o endereço acessado. `includeSubDomains` e `preload` foram retirados de propósito: se algum subdomínio
(webmail, por exemplo) não tiver HTTPS válido, o navegador o bloqueia, e sair do preload leva meses.
Ligar só depois de conferir todos os subdomínios na exportação do DNS.
