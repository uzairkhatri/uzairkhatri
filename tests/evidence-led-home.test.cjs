const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
test("homepage leads with verified scope, leadership evidence and problem-led services", () => {
  const f = path.join(__dirname, "..", "out", "index.html");
  if (!existsSync(f)) return;
  const html = readFileSync(f, "utf8");
  assert.match(html, /owned the architecture of systems serving 1M\+ customers/);
  assert.match(html, /starting as Savyour’s second engineer/);
  assert.match(html, /data-leadership=""/);
  for (const s of [/<strong>10<\/strong> engineers mentored/, /<strong>4<\/strong> teams on architecture decision records/, /<strong>12<\/strong> services split from one monolith/]) assert.match(html, s);
  assert.match(html, /AI demo that can’t go live\?/);
  assert.match(html, /Payments failing at peak\?/);
  const intro = html.slice(html.indexOf('aria-label="Introduction"'), html.indexOf('aria-label="Introduction"') + 4000);
  assert.ok((intro.match(/14\+ years/g) || []).length <= 1, "14+ years appears at most once in the hero");
});
