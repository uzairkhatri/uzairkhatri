const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

// WEB-001 W1: rendered homepage keeps its existing CTAs and adds exactly one hero hiring CV
// link pointing at the existing CV file. W1b (desktop-nav CV) was deferred: the approved
// homepage menu order in scripts/audit-responsive.cjs excludes CV from the desktop nav.
test("Homepage renders the hero hiring CV link without changing existing hero CTAs, mobile menu or footer CV", () => {
  const file = path.join(__dirname, "..", "out", "index.html");
  assert.ok(existsSync(file), "Run 'npm run build' before tests: out/index.html is missing");
  const html = readFileSync(file, "utf8");
  const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
  const bySource = (s) => anchors.filter((a) => a.includes(`data-source="${s}"`));
  const cvHref = /href="(?:[^"]*)\/Uzair-Khatri-AI-Solutions-Architect-CV\.pdf"/;

  for (const s of ["hero_hiring_cv"]) {
    assert.equal(bySource(s).length, 1, `expected exactly one ${s} link`);
    assert.match(bySource(s)[0], cvHref, `${s} must link to the existing CV file`);
    assert.doesNotMatch(bySource(s)[0], /data-recruiter-cta/, `${s} must not double-fire a recruiter CTA`);
  }
  assert.match(html, /Hiring an AI architect\? View CV \(PDF\)/);

  // Existing CTAs unchanged and still first, in their original order.
  const order = ["homepage_hero", "hero_selected_work", "hero_hiring_cv"].map((s) => html.indexOf(`data-source="${s}"`));
  assert.ok(order.every((i) => i > -1) && order[0] < order[1] && order[1] < order[2], "hero CTA order changed");
  assert.match(bySource("homepage_hero")[0], /calendly\.com\/uz-khatri\/30min/);
  assert.match(bySource("hero_selected_work")[0], /href="[^"]*\/case-studies\/"/);

  assert.equal(bySource("hero_nav_cv").length, 0, "desktop-nav CV (W1b) is deferred");

  // Mobile menu CV and footer CV preserved.
  assert.equal(bySource("hero_mobile_menu").filter((a) => cvHref.test(a)).length, 1);
  assert.equal(bySource("footer").filter((a) => cvHref.test(a)).length, 1);
});
