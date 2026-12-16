import { expect, test } from "bun:test";
import { rejectRequest } from "../src/lib/request-guard.server";
import { applySecurityHeaders, buildCsp } from "../src/lib/security-headers.server";

test("aplica os cabeçalhos de segurança e preserva a resposta", async () => {
  const response = applySecurityHeaders(new Response("ok", { status: 201 }));
  expect(response.status).toBe(201);
  expect(await response.text()).toBe("ok");
  expect(response.headers.get("content-security-policy")).toContain("script-src 'none'");
  expect(response.headers.get("x-content-type-options")).toBe("nosniff");
  expect(response.headers.get("strict-transport-security")).toContain("max-age=");
});

test("erros não ficam em cache", () => {
  const response = applySecurityHeaders(new Response("x", { status: 404, headers: { "Cache-Control": "public" } }));
  expect(response.headers.get("cache-control")).toBe("no-store");
});

test("a CSP nunca libera script inline nem eval", () => {
  const scripts = buildCsp("'self'").split("; ").filter((d) => d.startsWith("script-src"));
  expect(scripts.join(" ")).not.toContain("unsafe");
  expect(buildCsp("'self'")).toContain("default-src 'none'");
  expect(buildCsp("'self'")).toContain("frame-ancestors 'none'");
});

const status = (path: string) => rejectRequest(new Request("https://www.tecarcompressores.com.br" + path))?.status;

test("recusa varreduras antes de renderizar", () => {
  for (const path of ["/.env", "/.git/config", "/wp-login.php", "/wp-admin/", "/_serverFn/abc", "/a%2eb", "/x%5cy", "//evil.com"]) {
    expect(status(path)).toBe(404);
  }
  expect(status("/%E0%A4%A")).toBe(400);
  expect(status("/" + "a".repeat(3000))).toBe(414);
});

test("deixa passar as rotas do site", () => {
  for (const path of ["/", "/empresa", "/a-empresa", "/blog-list", "/robots.txt", "/sitemap.xml", "/empresa?utm_source=x.y"]) {
    expect(status(path)).toBeUndefined();
  }
});
