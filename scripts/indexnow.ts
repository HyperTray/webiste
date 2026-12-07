import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const origin = "https://hypertray.app";
const index = origin + "/guides/";
type Dates = Record<string, string>;

// Read only the guide entries emitted by our own sitemap route.
export function changes(xml: string, previous: Dates) {
  const dates: Dates = {};
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!url?.startsWith(index) || url === index) continue;
    const date = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (!date) throw new Error("Missing lastmod for " + url);
    dates[url] = date;
  }
  const urls = Object.keys(dates).filter(url => dates[url] !== previous[url]);
  if (urls.length) urls.push(index);
  return { dates, urls };
}

async function live(url: string) {
  const response = await fetch(url + "?deploy=" + process.env.SITEMAP_SHA, {
    signal: AbortSignal.timeout(15000), redirect: "error",
  });
  if (!response.ok) throw new Error(url + " returned " + response.status);
  return response.text();
}

async function notify() {
  const file = ".indexnow.json";
  const previous = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  const key = readdirSync("public").find(name => /^[a-f0-9]{32}\.txt$/.test(name))?.split(".")[0];
  if (!key || !process.env.SITEMAP_SHA) throw new Error("Missing key or sitemap digest");
  let result;
  for (let attempt = 1; ; attempt++) {
    try {
      const xml = await live(origin + "/sitemap.xml");
      if (createHash("sha256").update(xml).digest("hex") !== process.env.SITEMAP_SHA)
        throw new Error("Waiting for deployed sitemap");
      result = changes(xml, previous);
      if (result.urls.length) {
        if ((await live(origin + "/" + key + ".txt")).trim() !== key) throw new Error("Key mismatch");
        for (const url of result.urls) {
          if (!(await live(url)).includes('href="' + url + '"')) throw new Error("Missing canonical URL at " + url);
        }
      }
      break;
    } catch (error) {
      if (attempt >= 6) throw error;
      console.warn(error);
      await sleep(15000);
    }
  }
  if (result.urls.length) {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(origin).host, key, urlList: result.urls }),
      signal: AbortSignal.timeout(30000),
    });
    console.log("IndexNow", response.status, result.urls);
    if (![200, 202].includes(response.status)) throw new Error(await response.text());
  }
  writeFileSync(file, JSON.stringify(result.dates));
}

if (import.meta.main) await notify();
