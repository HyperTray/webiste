import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { load } from "cheerio";
import rehypeParse from "rehype-parse";
import rehypeRemark from "rehype-remark";
import remarkGfm from "remark-gfm";
import remarkStringify from "remark-stringify";
import { unified } from "unified";
import { parse } from "yaml";
import { agentCatalogPath, llmsPath, markdownPath, searchIndexPath, searchPagePath, skillsIndexPath } from "../src/lib/agent-paths.ts";
import type { SearchPage } from "../src/lib/site-search.ts";
import { DEMO_WATCH_URL, REPO_URL } from "../src/lib/links.ts";

const output = new URL("../dist/client/", import.meta.url);
const file = (path: string) => new URL(path.slice(1), output);
const toMarkdown = unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypeRemark)
  .use(remarkGfm)
  .use(remarkStringify, { bullet: "-", fences: true });

const sitemap = load(readFileSync(file("/sitemap.xml"), "utf8"), { xml: true });
const canonicalUrls = sitemap("url > loc").map((_, element) => new URL(sitemap(element).text())).get();
const home = canonicalUrls[0];
if (!home || !home.pathname.endsWith("/")) throw new Error("Missing homepage in sitemap");

const pages = canonicalUrls.map((canonical) => {
  if (canonical.origin !== home.origin || !canonical.pathname.startsWith(home.pathname)) {
    throw new Error(`Unexpected sitemap URL: ${canonical.href}`);
  }
  const path = `/${canonical.pathname.slice(home.pathname.length)}`;
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path)) throw new Error(`Invalid page path: ${path}`);

  const $ = load(readFileSync(file(`${path}index.html`), "utf8"));
  const body = $("main");
  const heading = body.find("h1").first();
  const title = heading.text().trim();
  const description = $('meta[name="description"]').attr("content")?.trim();
  const alternate = new URL(markdownPath(path).slice(1), home).href;
  if (body.length !== 1 || !title || !description ||
      $('link[rel="canonical"]').attr("href") !== canonical.href ||
      $('link[rel="alternate"][type="text/markdown"]').attr("href") !== alternate) {
    throw new Error(`Missing metadata or canonical content: ${canonical.href}`);
  }

  heading.remove();
  body.find("nav, button, script, style, svg, iframe, [hidden], [aria-hidden=true], [data-agent-ignore]").remove();
  for (const [selector, attribute] of [["a[href]", "href"], ["img[src]", "src"]]) {
    body.find(selector).each((_, node) => {
      const element = $(node);
      element.attr(attribute, new URL(element.attr(attribute)!, canonical).href);
    });
  }

  const cleanHtml = (body.html() ?? "").replace(/<!--[\s\S]*?-->/g, "");
  const markdown = `# ${title}\n\nSource: ${canonical.href}\n\n${String(toMarkdown.processSync(cleanHtml)).trim()}\n`;
  writeFileSync(file(markdownPath(path)), markdown);
  const search: SearchPage = { url: canonical.href, markdownUrl: alternate, title, description, text: markdown };
  return { path, title, description, alternate, markdown, search };
});

const entry = ({ title, alternate, description }: typeof pages[number]) =>
  `- [${title.replace(/[\[\]\\]/g, "\\$&")}](${alternate}): ${description.replace(/\s+/g, " ")}`;
const onSite = (path: string) => new URL(path.slice(1), home).href;
const full = onSite("/llms-full.txt");
const skillName = "hypertray-script-monitor";
const skillPath = `/.well-known/agent-skills/${skillName}/SKILL.md`;
const skill = readFileSync(new URL(`../skills/${skillName}/SKILL.md`, import.meta.url));
const frontMatter = /^---\r?\n([\s\S]+?)\r?\n---/.exec(skill.toString("utf8"));
const metadata = frontMatter && parse(frontMatter[1]);
if (metadata?.name !== skillName || typeof metadata.description !== "string" || !metadata.description.trim()) {
  throw new Error(`Invalid front matter for ${skillName}`);
}

function writeJson(path: string, value: unknown) {
  writeFileSync(file(path), JSON.stringify(value, null, 2) + "\n");
}

mkdirSync(new URL(".", file(skillPath)), { recursive: true });
writeFileSync(file(skillPath), skill);
writeJson(skillsIndexPath, {
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: [{
    name: skillName,
    type: "skill-md",
    description: metadata.description,
    url: onSite(skillPath),
    digest: `sha256:${createHash("sha256").update(skill).digest("hex")}`,
  }],
});
writeJson(searchIndexPath, pages.map(({ search }) => search));
writeJson(agentCatalogPath, {
  specVersion: "1.0",
  host: { displayName: "HyperTray", identifier: home.href },
  entries: [
    {
      identifier: `urn:air:${home.hostname}:${skillName}:skill`,
      displayName: "HyperTray Script Monitor Skill",
      type: "text/markdown",
      url: onSite(skillPath),
      representativeQueries: ["build a HyperTray script monitor", "fix invalid JSON from a HyperTray script"],
    },
    {
      identifier: `urn:air:${home.hostname}:documentation-search:index`,
      displayName: "HyperTray Documentation Search Index",
      type: "application/json",
      url: onSite(searchIndexPath),
      representativeQueries: ["find the HyperTray Script API", "find HyperTray Mac menu bar tutorials"],
    },
  ],
});
const guidePages = pages.filter(({ path }) => path.startsWith("/guides/") && path !== "/guides/");
const corePages = pages.filter((page) => !guidePages.includes(page));
const index = [
  "# HyperTray",
  "> HyperTray is a free, open-source app for Apple silicon Macs running macOS 13 or later. Intel Macs are unsupported. It monitors USB connections, website availability, ping latency, and local script output in the Mac menu bar.",
  "HyperTray is maintained by Alik Khilazhev. The Markdown pages below include links to their canonical HTML sources.",
  ["## Product and documentation", ...corePages.map(entry)].join("\n"),
  ...(guidePages.length ? [["## Guides", ...guidePages.map(entry)].join("\n")] : []),
  [
    "## Optional",
    `- [Documentation search](${onSite(searchPagePath)}): Search the published site in a browser.`,
    `- [Search index](${onSite(searchIndexPath)}): Search published titles, descriptions, and page text locally.`,
    `- [Script monitor skill](${onSite(skillPath)}): Build and troubleshoot a HyperTray script monitor.`,
    `- [Complete Markdown corpus](${full}): All published pages in one file for bulk reading.`,
    `- [App source and releases](${REPO_URL}): Swift source, MIT license, and stable downloads.`,
    `- [HyperTray demo video](${DEMO_WATCH_URL}): A walkthrough of the Mac app.`,
  ].join("\n"),
].join("\n\n");

writeFileSync(file(llmsPath), `${index}\n`);
writeFileSync(file("/llms-full.txt"), pages.map(({ markdown }) => markdown.trim()).join("\n\n---\n\n") + "\n");
console.log(`Generated llms.txt, llms-full.txt and ${pages.length} Markdown pages.`);
