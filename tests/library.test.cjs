const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

test("The Problem Library hub and articles are structured, canonical, and internally linked", () => {
  const libraryRoot = path.join(__dirname, "..", "app", "library");
  assert.equal(existsSync(path.join(libraryRoot, "page.tsx")), true, "Hub page /library/page.tsx must exist");

  const expectedPublishedArticles = [
    "reduce-operational-costs",
    "growth-outpaces-software"
  ];

  for (const slug of expectedPublishedArticles) {
    const articlePath = path.join(libraryRoot, slug, "page.tsx");
    assert.equal(existsSync(articlePath), true, `Article page ${slug}/page.tsx must exist`);

    const code = readFileSync(articlePath, "utf8");
    assert.match(code, /BreadcrumbJsonLd/, `${slug} must include BreadcrumbJsonLd`);
    assert.match(code, /TechArticleJsonLd/, `${slug} must include TechArticleJsonLd`);
    assert.match(code, /canonicalUrl = "https:\/\/uzairkhatri\.com\/library\/[^"]+\/"/, `${slug} must define canonical URL with trailing slash`);
    assert.match(code, /What Would Uzair Do\?/, `${slug} must cite signature series What Would Uzair Do?`);
    assert.match(code, /Tell Me Your Business Problem|Explore The Architecture Pre-Mortem/, `${slug} must provide a clear next step CTA`);
  }

  // Verify Article #3 is staged out of production route tree
  assert.equal(
    existsSync(path.join(libraryRoot, "evaluating-ai-prototype-production-readiness")),
    false,
    "Article 3 must not exist under app/library/ in production route tree"
  );

  const stagedPath = path.join(
    __dirname,
    "..",
    "docs",
    "personal-brand",
    "staged-articles",
    "evaluating-ai-prototype-production-readiness.tsx"
  );
  assert.equal(
    existsSync(stagedPath),
    true,
    "Article 3 must be preserved in docs/personal-brand/staged-articles/ for Days 11-14 rollout"
  );
});

test("Public discovery resources link to the released Problem Library articles only", () => {
  const root = path.join(__dirname, "..", "public");
  for (const file of ["llms.txt", "llms-full.txt", "sitemap.xml"]) {
    const contents = readFileSync(path.join(root, file), "utf8");
    for (const slug of ["", "reduce-operational-costs/", "growth-outpaces-software/"]) {
      assert.ok(contents.includes("https://uzairkhatri.com/library/" + slug), file + " must link to " + slug);
    }
    assert.ok(!contents.includes("/library/evaluating-ai-prototype-production-readiness/"), file + " must not advertise staged article");
  }
  assert.match(readFileSync(path.join(root, "robots.txt"), "utf8"), /User-agent: OAI-SearchBot\s+Allow: \//);
});

 test("RAG case study distinguishes the local reference from a hosted production system", () => {
  const root = path.join(__dirname, "..");
  const page = readFileSync(path.join(root, "app", "work", "production-rag", "page.tsx"), "utf8");
  assert.match(page, /not a deployed customer system/);
  assert.match(page, /not independently held-out benchmarks/);
  assert.match(page, /Strict 100% abstention still fails/);
  assert.doesNotMatch(page, /Combine lexical and semantic signals/);
  for (const file of ["llms.txt", "llms-full.txt"]) {
    assert.doesNotMatch(readFileSync(path.join(root, "public", file), "utf8"), /hybrid BM25 \+ dense/i);
  }
});
