const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.join(__dirname, "..");
const out = (p) => path.join(root, "out", p);

// RELEASE GATE: the career page must not ship with unconfirmed facts.
test("About/career page has no unconfirmed [FILL] placeholders (owner must confirm dates and titles)", () => {
  const src = readFileSync(path.join(root, "app/about/career.ts"), "utf8");
  const fills = src.match(/\[FILL:[^\]]*\]/g) || [];
  assert.equal(fills.length, 0, "Unconfirmed facts:\n" + fills.join("\n"));
});

test("About/career page renders server-side content, canonical, breadcrumb and links to existing case studies", () => {
  if (!existsSync(out("about/index.html"))) return;
  const html = readFileSync(out("about/index.html"), "utf8");
  assert.match(html, /<h1[^>]*>Uzair Khatri<\/h1>/);
  assert.equal((html.match(/rel="canonical" href="https:\/\/uzairkhatri.com\/about\/"/g) || []).length, 1);
  assert.match(html, /"@type":"BreadcrumbList"/);
  for (const href of ["/work/savyour/", "/work/efu-life/", "/work/production-rag/", "/case-studies/"]) {
    assert.ok(html.includes(`href="${href}"`), "links to " + href);
  }
  assert.ok((html.match(/<li class="[^"]*step/g) || []).length >= 8, "career milestones and selected projects rendered in HTML");
  for (const period of ["2012–2016", "2015–2016", "2016–2017", "2017–2024", "2021–2023", "2024–2026"]) {
    assert.ok(html.includes(period), "career period visible: " + period);
  }
  assert.match(html, /I started building software in 2012/);
  assert.match(html, /aria-label="Experience at a glance"/);
  assert.match(html, /second engineer in the engineering department/);
  assert.match(html, /Wellows, AI search visibility &amp; Generative Engine Optimization \(GEO\) platform/, "Wellows named with its positioning (owner decision 2026-12-18)");
  assert.match(html, /Senior Software Engineer → Lead Engineer → Associate Architect → Solutions Architect/);
  assert.match(html, /Selected projects across other industries/);
  for (const example of ["school administration software", "trading software", "pharmacy medicine inventory", "travel-agency ticketing"]) {
    assert.ok(html.includes(example), "historical business-system example visible: " + example);
  }
  assert.match(html, /id="technical-breadth"/);
  for (const title of ["Production AI &amp; agent architecture", "Distributed backends &amp; financial systems", "Enterprise applications &amp; integration", "Full-stack web &amp; commerce platforms", "Cloud infrastructure &amp; data platforms", "Engineering leadership &amp; delivery"]) {
    assert.ok(html.includes(title), "technical capability: " + title);
  }
  assert.ok((html.match(/<li class="[^"]*capability/g) || []).length === 6, "six technical capabilities rendered");
  for (const stack of ["Python", "Laravel", "Spring Boot", "IBM FileNet", "React/Next.js", "Magento", "Kubernetes", "Cassandra"]) {
    assert.ok(html.includes(stack), "technology examples visible: " + stack);
  }
  // Privacy: nothing from historical resumes beyond public-safe text.
  assert.doesNotMatch(html, /\b\d{5}-\d{7}-\d\b|uzairiq@|\+92\s?3\d{2}/i);
  const home = readFileSync(out("index.html"), "utf8");
  assert.match(home, /href="\/about\/"[^>]*data-source="about_career"/);
});
