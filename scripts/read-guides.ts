import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import type { Guide } from "../src/lib/guides.ts";

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function readGuides(directory: URL): Guide[] {
  const guides: Guide[] = [];
  const slugs = new Set<string>();

  for (const file of readdirSync(directory).filter((name) => name.endsWith(".md"))) {
    const source = readFileSync(new URL(file, directory), "utf8").replace(/\r\n/g, "\n");
    const frontMatter = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
    if (!frontMatter) throw new Error(`${file}: expected YAML front matter`);

    const metadata = parse(frontMatter[1]);
    if (metadata?.status === "draft") continue;
    if (metadata?.status !== "published") throw new Error(`${file}: expected draft or published status`);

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
      throw new Error(`${file}: published guides need a slug, description, author, publication date, H1, and body`);
    }
    if (slugs.has(slug)) throw new Error(`${file}: duplicate guide slug ${slug}`);
    slugs.add(slug);

    guides.push({ slug, description, author, publishedAt, updatedAt, title: heading[1].trim(), body: heading[2].trim() });
  }

  return guides.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}
