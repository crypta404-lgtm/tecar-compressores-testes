/**
 * Roda depois do `vite build`. Calcula o SHA-256 de cada script inline das páginas
 * pré-renderizadas e grava a CSP de cada rota em dist/client/_headers.
 * Interrompe o build se aparecer algo que a política bloquearia no navegador.
 */
import { createHash } from "node:crypto";
import { buildCsp, SECURITY_HEADERS } from "../src/lib/security-headers.server";

const DIST = "dist/client";
const MAX_LINE = 2000; // limites do arquivo _headers na Cloudflare
const MAX_RULES = 100;

const rule = (path: string, lines: string[]) => [path, ...lines.map((l) => `  ${l}`)].join("\n");
const rules = [
  // Sem CSP aqui: ela se somaria à da página, e o navegador aplica todas as que recebe.
  rule("/*", Object.entries(SECURITY_HEADERS).map(([k, v]) => `${k}: ${v}`)),
  rule("/assets/*", [
    "Cache-Control: public, max-age=31536000, immutable",
    "Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; media-src 'self'; frame-ancestors 'none'; sandbox",
  ]),
];

const files = [...new Bun.Glob("**/*.html").scanSync(DIST)].map((f) => f.replaceAll("\\", "/")).sort();
if (files.length === 0) throw new Error("Nenhuma página pré-renderizada em " + DIST);

for (const file of files) {
  const html = await Bun.file(`${DIST}/${file}`).text();
  const hashes = new Set<string>();
  let markup = "";
  let last = 0;
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    markup += html.slice(last, m.index);
    last = m.index + m[0].length;
    if (/\ssrc=/i.test(m[1]) || /type="application\/ld\+json"/i.test(m[1])) continue;
    // O TanStack grava bytes NUL no script; o navegador normaliza o texto antes de calcular o hash.
    const source = m[2].replace(/\r\n?/g, "\n").replaceAll("\0", "\uFFFD");
    hashes.add(`'sha256-${createHash("sha256").update(source).digest("base64")}'`);
  }
  markup += html.slice(last);
  if (/<style\b/i.test(markup)) throw new Error(`${file}: <style> embutido é bloqueado pela CSP`);
  if (/<[a-z][^>]*\son[a-z]+=/i.test(markup)) throw new Error(`${file}: atributo on*= é bloqueado pela CSP`);

  const path = "/" + file.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
  rules.push(rule(path, [`Content-Security-Policy: ${buildCsp(["'self'", ...hashes].join(" "))}`]));
}

const output = rules.join("\n\n") + "\n";
if (rules.length > MAX_RULES) throw new Error(`_headers com ${rules.length} regras (máximo ${MAX_RULES})`);
if (output.split("\n").some((l) => l.length > MAX_LINE)) throw new Error(`_headers com linha acima de ${MAX_LINE} caracteres`);
await Bun.write(`${DIST}/_headers`, output);
console.log(`_headers: CSP com hash em ${files.length} páginas`);
