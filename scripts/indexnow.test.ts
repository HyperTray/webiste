import assert from "node:assert/strict";
import { test } from "node:test";
import { changes } from "./indexnow.ts";

test("submit only new or updated guides and their index", () => {
  const index = "https://hypertray.app/guides/";
  const xml = ["a/", "b/", "c/"].map(slug =>
    `<url><loc>${index}${slug}</loc><lastmod>2026-12-08</lastmod></url>`).join("\n")
    + `<url><loc>${index}</loc></url><url><loc>https://hypertray.app/docs/</loc></url>`;
  const { dates, urls } = changes(xml, { [index + "a/"]: "2026-12-08", [index + "b/"]: "2026-12-07" });
  assert.deepEqual(urls, [index + "b/", index + "c/", index]);
  assert.deepEqual(changes(xml, dates).urls, []);
});
