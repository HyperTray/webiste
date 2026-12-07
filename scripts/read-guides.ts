import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import type { Guide } from "../src/lib/guides.ts";

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function readGuides(directory: URL, includeDrafts = false, now = new Date()): Guide[] {
  // Compare calendar dates in Madrid, including daylight saving transitions.
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
  const guides: Guide[] = [];
  const slugs = new Set<string>();

  for (const file of readdirSync(directory).filter((name) => name.endsWith(".md"))) {
    const source = readFileSync(new URL(file, directory), "utf8").replace(/\r\n/g, "\n");
    const frontMatter = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
    if (!frontMatter) throw new Error(`${file}: expected YAML front matter`);

    const metadata = parse(frontMatter[1]);
    if (metadata?.status === "draft" && !includeDrafts) continue;
    if (metadata?.status !== "published" && metadata?.status !== "draft") throw new Error(`${file}: expected draft or published status`);

    const { slug, description, author, publishedAt, updatedAt } = metadata;
    const heading = /^# ([^\n]+)\n+([\s\S]+)$/.exec(frontMatter[2].trim());
    if (
      typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      typeof description !== "string" || !description.trim() ||
      typeof author !== "string" || !author.trim() ||
      !isDate(publishedAt) ||
      (updatedAt !== undefined && (!isDate(updatedAt) || updatedAt < publishedAt)) ||
      !heading || !heading[1].trim() || !heading[2].trim()
    ) {
      throw new Error(`${file}: guides need a slug, description, author, publication date, H1, and body`);
    }
    if (slugs.has(slug)) throw new Error(`${file}: duplicate guide slug ${slug}`);
    slugs.add(slug);

    const status = metadata.status === "draft" ? "draft" : publishedAt > today ? "scheduled" : "published";
    if (!includeDrafts && status !== "published") continue;
    guides.push({ status, slug, description, author, publishedAt, updatedAt, title: heading[1].trim(), body: heading[2].trim() });
  }

  return guides.sort((a, b) => {
    const aLive = a.status === "published";
    const bLive = b.status === "published";
    if (aLive !== bLive) return aLive ? 1 : -1;
    const byDate = a.publishedAt.localeCompare(b.publishedAt);
    return (aLive ? -byDate : byDate) || a.slug.localeCompare(b.slug);
  });
}
