const MAX_URL_LENGTH = 2048;
const FILES = new Set(["/robots.txt", "/sitemap.xml"]);

/**
 * Recusa, antes de renderizar, o que o site nunca atende: varreduras (.env, wp-login.php),
 * arquivos inexistentes e o endpoint de server functions, que não é usado.
 * Economiza a CPU do plano grátis e tira o desserializador do alcance de quem está de fora.
 */
export function rejectRequest(request: Request): Response | undefined {
  if (request.url.length > MAX_URL_LENGTH) return plain(414, "URI Too Long");
  const path = new URL(request.url).pathname;
  if (FILES.has(path)) return undefined;
  let decoded: string;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return plain(400, "Bad Request");
  }
  if (/[.\\]|\/\/|^\/(_serverFn|wp-|cgi-bin)/i.test(decoded)) return plain(404, "Not Found");
  return undefined;
}

export function plain(status: number, text: string, headers?: Record<string, string>): Response {
  return new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", ...headers } });
}
