const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
test("Savyour case study shows the owner's role progression with sourced public milestones", () => {
  const f = path.join(__dirname, "..", "out", "work", "savyour", "index.html");
  if (!existsSync(f)) return;
  const html = readFileSync(f, "utf8");
  assert.match(html, /data-case-proof="savyour-role"/);
  assert.match(html, /second engineer in its engineering department/);
  for (const src of ["propakistani.pk/2021/06/17", "dawn.com/news/1656976", "propakistani.pk/2023/06/02"]) assert.ok(html.includes(src), "source linked: " + src);
  assert.match(html, /not personal performance figures/);
  assert.doesNotMatch(html, /Wellows/);
});
