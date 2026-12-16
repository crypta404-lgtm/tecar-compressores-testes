/**
 * Valida um deploy da TecAr contra a URL informada.
 * Uso: bun scripts/smoke.ts https://tecar-compressores.<conta>.workers.dev
 * Rode logo após publicar, antes e depois de ligar o domínio.
 */
const base = (process.argv[2] ?? "").replace(/\/+$/, "");
if (!base) {
  console.error("Uso: bun scripts/smoke.ts <url-base>");
  process.exit(2);
}

let fail = 0;
const check = (pass: boolean, label: string) => {
  console.log(`${pass ? "  ok  " : "FALHOU"} ${label}`);
  if (!pass) fail++;
};
const get = (path: string, redirect: RequestRedirect = "manual") => fetch(base + path, { redirect });

const sitemap = await (await get("/sitemap.xml")).text();
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname || "/");
check(routes.length >= 15, `sitemap lista ${routes.length} rotas`);

for (const path of routes) {
  const r = await get(path);
  check(r.status === 200, `200 ${path}`);
  check(!!r.headers.get("content-security-policy"), `CSP  ${path}`);
  check(r.headers.get("x-frame-options") === "DENY", `XFO  ${path}`);
}

check((await get("/a-empresa")).status === 301, "/a-empresa -> 301");
check((await get("/blog-list")).status === 301, "/blog-list -> 301");
check((await get("/servicos/")).status >= 300, "/servicos/ remove a barra");

for (const path of ["/nao-existe", "/.env", "/.git/config", "/wp-login.php", "/_serverFn/x"]) {
  check((await get(path)).status === 404, `404 ${path}`);
}

check((await (await get("/robots.txt")).text()).includes("Sitemap:"), "robots.txt aponta o sitemap");
check(sitemap.includes("tecarcompressores.com.br"), "sitemap usa o domínio oficial");
check((await get("/.well-known/security.txt")).status === 200, "security.txt publicado");

const hsts = (await get("/")).headers.get("strict-transport-security");
check(!!hsts && hsts.includes("max-age="), "HSTS presente");

console.log(fail ? `\n${fail} verificações falharam` : "\nTudo verde — pode seguir");
process.exit(fail ? 1 : 0);
