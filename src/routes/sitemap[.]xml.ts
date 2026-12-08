import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { guides } from "@/lib/guides";
import { guidePath, sitePages, sitePageLastModified } from "@/lib/site-pages";
import { siteUrl } from "@/lib/site-url";

function entry(path: string, lastmod?: string) {
  const url = siteUrl(path).replaceAll("&", "&amp;");
  return [
    "  <url>",
    `    <loc>${url}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    "  </url>",
  ].join("\n");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...Object.values(sitePages).map((path) => entry(path, sitePageLastModified[path])),
          ...guides.filter((guide) => guide.status === "published").map((guide) => entry(guidePath(guide.slug), guide.updatedAt ?? guide.publishedAt)),
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
