import { readFileSync, writeFileSync } from "node:fs";
import { load } from "cheerio";
import rehypeParse from "rehype-parse";
import rehypeRemark from "rehype-remark";
import remarkGfm from "remark-gfm";
import remarkStringify from "remark-stringify";
import { unified } from "unified";
import { llmsPath, markdownPath } from "../src/lib/agent-paths.ts";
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
  return { path, title, description, alternate, markdown };
});

const entry = ({ title, alternate, description }: typeof pages[number]) =>
  `- [${title.replace(/[\[\]\\]/g, "\\$&")}](${alternate}): ${description.replace(/\s+/g, " ")}`;
const full = new URL("llms-full.txt", home).href;
const guidePages = pages.filter(({ path }) => path.startsWith("/guides/") && path !== "/guides/");
const corePages = pages.filter((page) => !guidePages.includes(page));
const index = [
  "# HyperTray",
  "> HyperTray is a free, open-source app for macOS 13 or later. It monitors USB connections, website availability, ping latency, and local script output in the Mac menu bar.",
  "HyperTray is maintained by Alik Khilazhev. The Markdown pages below include links to their canonical HTML sources.",
  ["## Product and documentation", ...corePages.map(entry)].join("\n"),
  ...(guidePages.length ? [["## Guides", ...guidePages.map(entry)].join("\n")] : []),
  [
    "## Optional",
    `- [Complete Markdown corpus](${full}): All published pages in one file for bulk reading.`,
    `- [App source and releases](${REPO_URL}): Swift source, MIT license, and stable downloads.`,
    `- [HyperTray demo video](${DEMO_WATCH_URL}): A walkthrough of the Mac app.`,
  ].join("\n"),
].join("\n\n");

writeFileSync(file(llmsPath), `${index}\n`);
writeFileSync(file("/llms-full.txt"), pages.map(({ markdown }) => markdown.trim()).join("\n\n---\n\n") + "\n");
console.log(`Generated llms.txt, llms-full.txt and ${pages.length} Markdown pages.`);
