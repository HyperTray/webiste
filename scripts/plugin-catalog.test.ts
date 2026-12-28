import { test } from "node:test";
import assert from "node:assert/strict";
import { summarizeCatalog } from "./plugin-catalog.ts";

const monitor = {
  id: "disk", name: "Disk", description: "Free space", version: "1.0.0", interval: 60,
  parameters: [{ key: "HT_VOLUME", label: "Volume", value: "/" }],
  files: { "run.sh": "echo hello" },
};

test("publish settings and metadata without scripts or configuration values", () => {
  const result = summarizeCatalog({ schema: 1, plugins: [monitor, { ...monitor, id: "cpu", name: "CPU" }] });
  assert.deepEqual(result.map((p) => p.id), ["cpu", "disk"]);
  assert.deepEqual(result[1], {
    id: "disk", name: "Disk", description: "Free space", interval: 60, version: "1.0.0", settings: ["Volume"],
  });
});

test("reject unknown schemas, duplicate anchors and unsafe source paths", () => {
  assert.throws(() => summarizeCatalog({ schema: 2, plugins: [monitor] }));
  assert.throws(() => summarizeCatalog({ schema: 1, plugins: [monitor, monitor] }));
  assert.throws(() => summarizeCatalog({ schema: 1, plugins: [{ ...monitor, id: "../etc" }] }));
});
