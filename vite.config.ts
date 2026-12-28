import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type UserConfig } from "vite";
import { searchPagePath } from "./src/lib/agent-paths.ts";
import { guideAssets } from "./scripts/guide-assets.ts";
import { readGuides } from "./scripts/read-guides.ts";
import { guidePath, sitePages } from "./src/lib/site-pages.ts";
import { fetchPlugins, summarizeCatalog } from "./scripts/plugin-catalog.ts";
import { fetchLatestRelease } from "./src/lib/github-release.ts";

const site = new URL(process.env.SITE_URL || "https://hypertray.app/");
if (!site.pathname.endsWith("/")) site.pathname += "/";

export default defineConfig(async ({ command, mode }): Promise<UserConfig> => {
  const directory = new URL("./content/guides/", import.meta.url);
  const previewDrafts = command === "serve" && mode === "drafts";
  const guides = readGuides(directory, previewDrafts);
  const catalog = process.env.HYPERTRAY_PLUGIN_CATALOG;
  const [release, plugins] = await Promise.all([
    fetchLatestRelease(process.env.GITHUB_TOKEN),
    catalog ? summarizeCatalog(JSON.parse(readFileSync(catalog, "utf8"))) : fetchPlugins(),
  ]);
  return {
    base: command === "build" ? site.pathname : "/",
    define: {
      __PLUGINS__: JSON.stringify(plugins),
      __SITE_URL__: JSON.stringify(site.href),
      __GUIDES__: JSON.stringify(guides),
      __HYPERTRAY_RELEASE__: JSON.stringify(release),
    },
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    plugins: [
      await guideAssets(directory, guides),
      tanstackStart({
        prerender: {
          enabled: true,
          autoStaticPathsDiscovery: false,
          crawlLinks: false,
          failOnError: true,
        },
        pages: [
          ...Object.values(sitePages).map((path) => ({ path })),
          { path: searchPagePath },
          ...guides.map(({ slug }) => ({ path: guidePath(slug) })),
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
          const robots = readFileSync(new URL("./src/robots.txt", import.meta.url), "utf8");
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: robots.replaceAll("https://hypertray.app/", site.href),
          });
        },
      },
    ],
  };
});
