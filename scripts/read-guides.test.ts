import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { readGuides } from "./read-guides.ts";

function fixtures(t: import("node:test").TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "hypertray-guides-"));
  t.after(() => rmSync(dir, { recursive: true }));
  const directory = pathToFileURL(dir + "/");
  for (const [slug, status, date] of [
    ["second", "draft", "2027-01-02"],
    ["first", "draft", "2027-01-01"],
    ["winter", "published", "2027-01-03"],
    ["summer", "published", "2027-07-01"],
    ["older", "published", "2026-10-01"],
    ["newer", "published", "2026-11-01"],
  ]) {
    writeFileSync(join(dir, slug + ".md"), [
      "---", "slug: " + slug, "status: " + status, "publishedAt: " + date,
      "author: Author", "description: Guide description", "---", "# Title", "", "Body",
    ].join("\n"));
  }
  return directory;
}

test("preview shows drafts and upcoming guides in date order before live guides", (t) => {
  const directory = fixtures(t);
  const now = new Date("2026-12-01T12:00:00Z");
  assert.deepEqual(readGuides(directory, false, now).map(g => g.slug), ["newer", "older"]);
  assert.deepEqual(readGuides(directory, true, now).map(g => [g.slug, g.status]), [
    ["first", "draft"], ["second", "draft"], ["winter", "scheduled"], ["summer", "scheduled"],
    ["newer", "published"], ["older", "published"],
  ]);
});

test("Madrid midnight releases approved guides in winter and summer, but never drafts", (t) => {
  const directory = fixtures(t);
  const live = (instant: string) => readGuides(directory, false, new Date(instant)).map(g => g.slug);
  assert.deepEqual(live("2027-01-02T22:59:59Z"), ["newer", "older"]);
  assert.deepEqual(live("2027-01-02T23:00:00Z"), ["winter", "newer", "older"]);
  assert.deepEqual(live("2027-06-30T21:59:59Z"), ["winter", "newer", "older"]);
  assert.deepEqual(live("2027-06-30T22:00:00Z"), ["summer", "winter", "newer", "older"]);
});
