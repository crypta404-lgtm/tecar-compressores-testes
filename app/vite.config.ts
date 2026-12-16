import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    // As páginas são geradas no build e servidas como arquivos estáticos.
    tanstackStart({
      server: { entry: "server" },
      prerender: { enabled: true, crawlLinks: true },
    }),
    react(),
    tailwindcss(),
  ],
});
