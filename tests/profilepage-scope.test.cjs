const assert = require("node:assert/strict");
const { readFileSync, existsSync, readdirSync, statSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

// ProfilePage describes the dedicated About page (WEB-005). Person/WebSite stay site-wide.
const out = path.join(__dirname, "..", "out");
const htmlFiles = (dir) => readdirSync(dir).flatMap((f) => {
  const p = path.join(dir, f);
  return statSync(p).isDirectory() ? htmlFiles(p) : (f === "index.html" ? [p] : []);
});
const profilePages = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((m) => { try { return JSON.parse(m[1]); } catch { return null; } })
  .filter((s) => s && s["@type"] === "ProfilePage");

test("ProfilePage JSON-LD appears exactly once on the About page and nowhere else", () => {
  assert.ok(existsSync(path.join(out, "index.html")), "Run 'npm run build' before tests");
  const aboutPath = path.join(out, "about", "index.html");
  assert.ok(existsSync(aboutPath), "About page must be exported");
  const profile = profilePages(readFileSync(aboutPath, "utf8"));
  assert.equal(profile.length, 1);
  assert.equal(profile[0].url, "https://uzairkhatri.com/about/");
  assert.equal(profile[0]["@id"], "https://uzairkhatri.com/about/#profilepage");
  assert.equal(profile[0].mainEntity["@id"], "https://uzairkhatri.com/#person");
  const all = htmlFiles(out);
  assert.ok(all.length >= 20, "expected exported pages");
  for (const f of all) {
    const html = readFileSync(f, "utf8");
    assert.equal(profilePages(html).length, f === aboutPath ? 1 : 0, path.relative(out, f));
    assert.match(html, /"@type":"Person"/, "Person identity still site-wide: " + path.relative(out, f));
    assert.match(html, /"@type":"WebSite"/, "WebSite identity still site-wide: " + path.relative(out, f));
  }
});

test("About navigation points to the dedicated route; old homepage anchor still exists", () => {
  const home = readFileSync(path.join(out, "index.html"), "utf8");
  assert.match(home, /id="about"/, "legacy homepage fragment remains usable");
  for (const rel of ["index.html", "work/savyour/index.html", "about/index.html"]) {
    const html = readFileSync(path.join(out, rel), "utf8");
    const aboutLinks = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>About<\/a>/g)];
    assert.ok(aboutLinks.length > 0, "About navigation exists: " + rel);
    for (const link of aboutLinks) assert.equal(link[1], "/about/", rel);
  }
});

test("AI-readable documentation is ASCII-compatible and includes the canonical About route", () => {
  for (const file of ["llms.txt", "llms-full.txt"]) {
    const text = readFileSync(path.join(out, file), "utf8");
    assert.doesNotMatch(text, /[^\x00-\x7F]/, file);
    assert.ok(text.includes("https://uzairkhatri.com/about/"), file);
  }
});
