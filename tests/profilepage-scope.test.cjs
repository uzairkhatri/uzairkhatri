const assert = require("node:assert/strict");
const { readFileSync, existsSync, readdirSync, statSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

// ProfilePage describes the homepage only (WEB-004 Track K finding). Person/WebSite stay site-wide.
const out = path.join(__dirname, "..", "out");
const htmlFiles = (dir) => readdirSync(dir).flatMap((f) => {
  const p = path.join(dir, f);
  return statSync(p).isDirectory() ? htmlFiles(p) : (f === "index.html" ? [p] : []);
});
const profilePages = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((m) => { try { return JSON.parse(m[1]); } catch { return null; } })
  .filter((s) => s && s["@type"] === "ProfilePage");

test("ProfilePage JSON-LD appears exactly once on the homepage and nowhere else", () => {
  assert.ok(existsSync(path.join(out, "index.html")), "Run 'npm run build' before tests");
  const home = profilePages(readFileSync(path.join(out, "index.html"), "utf8"));
  assert.equal(home.length, 1);
  assert.equal(home[0].url, "https://uzairkhatri.com");
  assert.equal(home[0].mainEntity["@id"], "https://uzairkhatri.com/#person");
  const interior = htmlFiles(out).filter((f) => f !== path.join(out, "index.html"));
  assert.ok(interior.length >= 20, "expected exported interior pages");
  for (const f of interior) {
    const html = readFileSync(f, "utf8");
    assert.equal(profilePages(html).length, 0, path.relative(out, f));
    assert.match(html, /"@type":"Person"/, "Person identity still site-wide: " + path.relative(out, f));
  }
});
