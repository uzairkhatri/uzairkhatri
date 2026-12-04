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
    "ai-idea-to-reliable-product",
    "duplicate-payments-webhook-retries",
    "double-booking-race-conditions"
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
    for (const slug of ["", "reduce-operational-costs/", "growth-outpaces-software/", "evaluating-ai-prototype-production-readiness/", "ai-or-conventional-automation/", "why-software-delivery-slows-down/", "turning-business-data-into-decisions/", "first-10000-ai-investment/", "integrate-ai-without-replacing-software/", "technology-costs-growing-faster-than-business/", "ai-idea-to-reliable-product/", "duplicate-payments-webhook-retries/", "double-booking-race-conditions/"]) {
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

test("business diagnostic provides a relevant action, measurable outcome and risk boundary across all 54 combinations", () => {
  const ts = require("typescript");
  const vm = require("node:vm");
  const module = { exports: {} };
  const file = path.join(__dirname, "..", "app", "library", "diagnostic.ts");
  const source = ts.transpileModule(readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  vm.runInNewContext(source, { exports: module.exports, module });
  const { problems, diagnose } = module.exports;
  assert.equal(Object.keys(problems).length, 6);
  for (const problem of Object.keys(problems)) {
    for (const evidence of ["measured", "partial", "unknown"]) {
      for (const impact of ["reversible", "significant", "critical"]) {
        const result = diagnose(problem, evidence, impact);
        assert.ok(result.action && result.measure && result.firstStep && result.gate);
        assert.equal(existsSync(path.join(__dirname, "..", "app", "library", result.article, "page.tsx")), true);
        if (impact === "critical") assert.match(result.gate, /human review/);
        if (evidence === "unknown") assert.match(result.firstStep, /baseline/);
      }
    }
  }
  const component = readFileSync(path.join(__dirname, "..", "app", "library", "BusinessDiagnostic.tsx"), "utf8");
  assert.match(component, /trackEvent\("business_diagnostic_complete"\)/);
  assert.match(component, /No email required/);
  assert.match(readFileSync(path.join(__dirname, "..", "app", "library", "page.tsx"), "utf8"), /<BusinessDiagnostic\s*\/>/);
});

test("decision desk keeps the no-registration progressive flow and existing conversion link", () => {
 const code=readFileSync(path.join(__dirname,"..","app","library","BusinessDiagnostic.tsx"),"utf8");
 assert.match(code,/aria-current=\{step===i\?"step":undefined\}/);
 assert.match(code,/go\(step-1\)/);
 assert.match(code,/go\(step\+1\)/);
 assert.match(code,/data-source="business_diagnostic"/);
 assert.match(code,/trackEvent\("business_diagnostic_complete"\)/);
});


test("Production RAG buyer narrative retains evidence limits and reciprocal guidance links", () => {
  const root = path.join(__dirname,"..");
  const page = readFileSync(path.join(root,"app/work/production-rag/page.tsx"),"utf8");
  assert.match(page,/not a deployed customer system/);
  assert.match(page,/hypothetical failure scenarios/);
  assert.match(page,/not independently held-out benchmarks/);
  assert.match(page,/Strict 100% abstention still fails/);
  assert.match(page,/proposed review criteria/);
  assert.match(page,/fixed-scope \$250 Pre-Mortem/);
  for(const slug of ["library/evaluating-ai-prototype-production-readiness","insights/rag-production-checklist"]){
    assert.ok(page.includes("/"+slug+"/"));
    assert.ok(readFileSync(path.join(root,"app",slug,"page.tsx"),"utf8").includes("/work/production-rag/"));
  }
});
