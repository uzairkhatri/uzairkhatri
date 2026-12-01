const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

test("The Problem Library hub and articles are structured, canonical, and internally linked", () => {
  const libraryRoot = path.join(__dirname, "..", "app", "library");
  assert.equal(existsSync(path.join(libraryRoot, "page.tsx")), true, "Hub page /library/page.tsx must exist");

  const expectedPublishedArticles = [
    "reduce-operational-costs",
    "growth-outpaces-software",
    "evaluating-ai-prototype-production-readiness",
    "ai-or-conventional-automation",
    "why-software-delivery-slows-down",
    "turning-business-data-into-decisions",
    "first-10000-ai-investment",
    "integrate-ai-without-replacing-software",
    "technology-costs-growing-faster-than-business",
    "ai-idea-to-reliable-product"
  ];

  for (const slug of expectedPublishedArticles) {
    const articlePath = path.join(libraryRoot, slug, "page.tsx");
    assert.equal(existsSync(articlePath), true, `Article page ${slug}/page.tsx must exist`);

    const code = readFileSync(articlePath, "utf8");
    assert.match(code, /BreadcrumbJsonLd/, `${slug} must include BreadcrumbJsonLd`);
    assert.match(code, /TechArticleJsonLd/, `${slug} must include TechArticleJsonLd`);
    assert.match(code, /canonicalUrl = "https:\/\/uzairkhatri\.com\/library\/[^"]+\/"/, `${slug} must define canonical URL with trailing slash`);
    assert.match(code, /What Would Uzair Do\?/, `${slug} must cite signature series What Would Uzair Do?`);
    assert.match(code, /Tell Me Your Business Problem|Explore The Architecture Pre-Mortem|Discuss an Architecture Problem/, `${slug} must provide a clear next step CTA`);
  }


});

test("Public discovery resources link to the released Problem Library articles only", () => {
  const root = path.join(__dirname, "..", "public");
  for (const file of ["llms.txt", "llms-full.txt", "sitemap.xml"]) {
    const contents = readFileSync(path.join(root, file), "utf8");
    for (const slug of ["", "reduce-operational-costs/", "growth-outpaces-software/", "evaluating-ai-prototype-production-readiness/", "ai-or-conventional-automation/", "why-software-delivery-slows-down/", "turning-business-data-into-decisions/", "first-10000-ai-investment/", "integrate-ai-without-replacing-software/", "technology-costs-growing-faster-than-business/", "ai-idea-to-reliable-product/"]) {
      assert.ok(contents.includes("https://uzairkhatri.com/library/" + slug), file + " must link to " + slug);
    }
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

 test("AI discovery files preserve the AI investment article title and public positioning", () => {
  for (const file of ["llms.txt", "llms-full.txt"]) {
    const content = readFileSync(path.join(__dirname, "..", "public", file), "utf8");
    assert.ok(content.includes("First $10,000 on AI?](https://uzairkhatri.com/library/first-10000-ai-investment/)"));
    assert.ok(content.includes("AI Solutions Architect & Technology Advisor"));
    assert.equal(content.split("https://uzairkhatri.com/library/turning-business-data-into-decisions/").length - 1, 1);
  }
});
