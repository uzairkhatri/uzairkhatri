const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

test("The Problem Library hub and articles are structured, canonical, and internally linked", () => {
  const libraryRoot = path.join(__dirname, "..", "app", "library");
  assert.equal(existsSync(path.join(libraryRoot, "page.tsx")), true, "Hub page /library/page.tsx must exist");

  const expectedArticles = [
    "reduce-operational-costs",
    "growth-outpaces-software",
    "evaluating-ai-prototype-production-readiness"
  ];

  for (const slug of expectedArticles) {
    const articlePath = path.join(libraryRoot, slug, "page.tsx");
    assert.equal(existsSync(articlePath), true, `Article page ${slug}/page.tsx must exist`);

    const code = readFileSync(articlePath, "utf8");
    assert.match(code, /BreadcrumbJsonLd/, `${slug} must include BreadcrumbJsonLd`);
    assert.match(code, /TechArticleJsonLd/, `${slug} must include TechArticleJsonLd`);
    assert.match(code, /canonicalUrl = "https:\/\/uzairkhatri\.com\/library\/[^"]+\/"/, `${slug} must define canonical URL with trailing slash`);
    assert.match(code, /What Would Uzair Do\?/, `${slug} must cite signature series What Would Uzair Do?`);
    assert.match(code, /Tell Me Your Business Problem|Explore The Architecture Pre-Mortem/, `${slug} must provide a clear next step CTA`);
  }
});
