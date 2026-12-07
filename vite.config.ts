import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const site = new URL(process.env.SITE_URL || "https://hypertray.app/");
if (!site.pathname.endsWith("/")) site.pathname += "/";

export default defineConfig(({ command }) => ({
  base: command === "build" ? site.pathname : "/",
  define: { __SITE_URL__: JSON.stringify(site.href) },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        failOnError: true,
      },
      pages: [
        { path: "/" },
        { path: "/docs/scripts" },
        { path: "/docs/claude-codex-usage" },
        { path: "/sitemap.xml", prerender: { autoSubfolderIndex: false } },
      ],
    }),
    react(),
    tailwindcss(),
    {
      name: "site-discovery-files",
      apply: "build",
      applyToEnvironment: (environment) => environment.name === "client",
      generateBundle() {
        for (const fileName of ["robots.txt", "llms.txt"]) {
          const template = readFileSync(new URL(`./src/${fileName}`, import.meta.url), "utf8");
          this.emitFile({
            type: "asset",
            fileName,
            source: template.replaceAll("https://hypertray.app/", site.href),
          });
        }
      },
    },
  ],
}));
