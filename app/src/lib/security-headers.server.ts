/**
 * Fonte única da política de segurança do site.
 * - Páginas estáticas: `scripts/gerar-headers.ts` grava estes valores em `dist/client/_headers`.
 * - Respostas do Worker (404, sitemap, redirects): `applySecurityHeaders`.
 */

/** `scriptSrc` recebe só o que a página precisa; nunca use 'unsafe-inline' aqui. */
export function buildCsp(scriptSrc: string): string {
  return [
    "default-src 'none'",
    `script-src ${scriptSrc}`,
    "script-src-attr 'none'",
    // O React escreve atributos style="" no HTML; folhas <style> embutidas continuam proibidas.
    "style-src 'self' 'unsafe-inline'",
    "style-src-elem 'self'",
    "style-src-attr 'unsafe-inline'",
    "font-src 'self'",
    // Remover assets.zyrosite.com quando as imagens antigas forem trazidas para o projeto.
    "img-src 'self' data: https://assets.zyrosite.com",
    "media-src 'self' blob:",
    "connect-src 'self'",
    "manifest-src 'self'",
    "frame-src https://www.youtube-nocookie.com",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  // Sem includeSubDomains/preload até inventariar os subdomínios (webmail etc.): ver DEPLOY_TECAR.md.
  "Strict-Transport-Security": "max-age=63072000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), browsing-topics=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), hid=(), magnetometer=(), microphone=(), midi=(), payment=(), publickey-credentials-get=(), screen-wake-lock=(), serial=(), usb=(), xr-spatial-tracking=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Origin-Agent-Cluster": "?1",
  "X-Permitted-Cross-Domain-Policies": "none",
  "X-XSS-Protection": "0",
};

/** O HTML do Worker é só 404/erro e funciona sem JavaScript: por isso, script-src 'none'. */
export function applySecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  // No `vite dev` o Worker renderiza todas as páginas e o HMR usa script inline.
  if (!import.meta.env?.DEV) headers.set("Content-Security-Policy", buildCsp("'none'"));
  if (response.status >= 400) headers.set("Cache-Control", "no-store");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
