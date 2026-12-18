const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.join(__dirname, "..");
const out = (p) => path.join(root, "out", p);
test("Wellows is named with the same positioning on every public surface", () => {
  if (!existsSync(out("index.html"))) return;
  const read = (p) => readFileSync(p, "utf8");
  const wellows = read(out("work/wellows/index.html"));
  assert.match(wellows, /<h1[^>]*>\s*Wellows/);
  assert.match(wellows, /AI Search Visibility &amp; Generative Engine Optimization \(GEO\) Platform/);
  assert.match(wellows, /ChatGPT, Gemini, Perplexity and Claude/);
  assert.match(wellows, /<title>Wellows — AI Search Visibility &amp; GEO Platform/);
  assert.doesNotMatch(wellows, /independent solutions architecture engagement/i);
  assert.match(read(out("about/index.html")), /Wellows, AI search visibility &amp; Generative Engine Optimization \(GEO\) platform/);
  assert.match(read(out("index.html")), /<strong[^>]*>Wellows<\/strong>/);
  for (const f of ["llms.txt", "llms-full.txt"]) {
    const t = read(path.join(root, "public", f));
    assert.match(t, /Wellows, an AI search visibility and Generative Engine Optimization \(GEO\) platform/, f);
    assert.doesNotMatch(t, /AI Search Visibility Platform \(Production AI\)/, f + " has no anonymous label left");
  }
  assert.match(read(path.join(root, "components", "JsonLd.tsx")), /Generative Engine Optimization \(GEO\)/);
});
