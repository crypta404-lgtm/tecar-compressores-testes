/** Página de erro sem script nem <style>, para caber na CSP mais restrita. */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>A página não carregou | TecAr</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
  </head>
  <body style="font:16px/1.5 system-ui,-apple-system,sans-serif;background:#fafafa;color:#22292f;display:grid;place-items:center;min-height:100vh;margin:0;padding:1.5rem;box-sizing:border-box">
    <main style="max-width:28rem;text-align:center">
      <h1 style="font-size:1.25rem;margin:0 0 .5rem">A página não carregou</h1>
      <p style="margin:0 0 1.5rem">Houve um erro do nosso lado. Atualize a página ou volte ao início.</p>
      <a href="/" style="display:inline-block;padding:.6rem 1.1rem;border-radius:.375rem;background:#b9131a;color:#fff;text-decoration:none">Voltar ao início</a>
    </main>
  </body>
</html>`;
}
