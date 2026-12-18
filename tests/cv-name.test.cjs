const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const pub = (f) => path.join(__dirname, "..", "public", f);
test("public CV uses the name Uzair Khatri; the legacy URL serves the same file", () => {
  const cur = readFileSync(pub("Uzair-Khatri-AI-Solutions-Architect-CV.pdf"));
  const legacy = readFileSync(pub("Uzair-Iqbal-AI-Architect-CV.pdf"));
  assert.ok(cur.equals(legacy), "legacy CV URL must serve the current CV");
  let text = "";
  try { text = execFileSync("pdftotext", [pub("Uzair-Khatri-AI-Solutions-Architect-CV.pdf"), "-"]).toString(); } catch { return; }
  assert.match(text, /UZAIR KHATRI/);
  assert.doesNotMatch(text, /UZAIR IQBAL|Uzair Iqbal/);
  assert.doesNotMatch(text, /purchase value|PKR/i, "no internal daily purchase value in the public CV");
  assert.match(text, /Wellows — AI Search Visibility & Generative Engine Optimization \(GEO\) Platform/);
});
test("site links point to the new CV file name", () => {
  const src = readFileSync(path.join(__dirname, "..", "components", "siteLinks.ts"), "utf8");
  assert.match(src, /Uzair-Khatri-AI-Solutions-Architect-CV\.pdf/);
});
