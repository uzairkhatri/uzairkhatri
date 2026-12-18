const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

test("Selected Work case study links are crawlable, canonical, and discoverable in SSR HTML", () => {
  const selectedWorkPath = path.join(__dirname, "..", "components", "SelectedWork.tsx");
  const code = readFileSync(selectedWorkPath, "utf8");

  const requiredSlugs = [
    "/work/wellows/",
    "/work/savyour/",
    "/work/classflow/",
    "/work/efu-life/"
  ];

  // 1. Check all canonical slugs exist in SelectedWork.tsx source
  for (const slug of requiredSlugs) {
    assert.ok(
      code.includes(slug),
      `SelectedWork.tsx must explicitly reference canonical path: ${slug}`
    );
    assert.match(
      slug,
      /\/$/,
      `Canonical slug ${slug} must include trailing slash`
    );
  }

  // 2. If out/index.html exists (static export), verify real anchor tags for all 4
  const outIndexPath = path.join(__dirname, "..", "out", "index.html");
  if (existsSync(outIndexPath)) {
    const html = readFileSync(outIndexPath, "utf8");

    for (const slug of requiredSlugs) {
      // Must exist as an href in an anchor tag
      const hrefRegex = new RegExp(`href=["'](?:[^"']*)?${slug}["']`);
      assert.match(
        html,
        hrefRegex,
        `Compiled out/index.html must contain real anchor tag with href="${slug}" without requiring JS tab activation`
      );

      // Verify destination file exists in static export
      const destIndex = path.join(__dirname, "..", "out", slug.replace(/^\//, ""), "index.html");
      assert.ok(
        existsSync(destIndex),
        `Exported destination file must exist: ${destIndex}`
      );
    }
  }
});



test("Enterprise workflow story links business risks, documented controls and relevant frameworks", () => {
  const root = require("node:path").join(__dirname, "..");
  const read = (file) => require("node:fs").readFileSync(require("node:path").join(root,file),"utf8");
  const page = read("app/work/efu-life/page.tsx");
  for (const slug of ["ai-or-conventional-automation","integrate-ai-without-replacing-software"]) {
    assert.ok(page.includes("/library/"+slug+"/"));
    assert.ok(read("app/library/"+slug+"/page.tsx").includes("/work/efu-life/"));
  }
  assert.match(page,/hypothetical risks/);
  assert.match(page,/not additional claims/);
  assert.match(page,/fixed-scope \$250 Pre-Mortem/);
});


test("selected work separates engineering references and shows evidence limits only where evidence is public", () => {
  const root = path.join(__dirname, "..");
  const read = (file) => readFileSync(path.join(root, file), "utf8");
  const home = read("components/HomeOverview.tsx");
  const summary = read("components/CaseSummary.tsx");
  const rag = read("app/work/production-rag/page.tsx");

  // Public references are labelled as such on the homepage cards.
  assert.match(home, /Public RAG reference/);
  assert.match(home, /Public CLI reference/);

  // Evidence row is optional and rendered after the approved inquiry CTA, never between grid and CTA.
  assert.match(summary, /evidence\s*&&/);
  assert.ok(summary.indexOf("styles.inquiry") < summary.indexOf("styles.evidence"), "evidence row must follow the inquiry CTA");

  // Only the public RAG reference carries a summary-level evidence row, linked to its verification section.
  assert.match(rag, /evidence=\{\{/);
  assert.match(rag, /href: "#rag-verification"/);
  assert.equal((rag.match(/id="rag-verification"/g) || []).length, 1);
  for (const file of ["app/work/savyour/page.tsx", "app/work/efu-life/page.tsx"]) {
    assert.doesNotMatch(read(file), /evidence=\{\{/, file + " should not repeat caveats in the executive summary");
  }

  if (existsSync(path.join(root, "out", "index.html"))) {
    const page = (slug) => read("out/" + slug + "/index.html");
    const ragHtml = page("work/production-rag");
    assert.equal((ragHtml.match(/<strong>Evidence and limits:<\/strong>/g) || []).length, 1);
    for (const n of ["0.9444", "0.9167"]) assert.ok(ragHtml.includes(n), n);
    assert.match(ragHtml, /href="#rag-verification"/);
    assert.match(ragHtml, /id="rag-verification"/);
    for (const slug of ["work/savyour", "work/efu-life"]) assert.doesNotMatch(page(slug), /Evidence and limits:/, slug);
  }
});

test("case summaries distinguish personal decisions from documented outcomes", () => {
  const root = path.join(__dirname, "..");
  const cases = {
    "production-rag": /six synthetic questions/i,
    "classflow": /45-second hold/i,
    "efu-life": /audit history/i,
    "wellows": /partial/i,
  };
  for (const [slug, evidence] of Object.entries(cases)) {
    const source = readFileSync(path.join(root, "app/work", slug, "page.tsx"), "utf8");
    const summary = source.match(/<CaseSummary[\s\S]*?\/>/)?.[0] || "";
    assert.match(summary, /built="I /, slug);
    assert.match(summary, /showOutcome/, slug);
    assert.match(summary, evidence, slug);
    if (existsSync(path.join(root, "out/index.html"))) {
      const html = readFileSync(path.join(root, "out/work", slug, "index.html"), "utf8");
      assert.match(html, /<span>What changed<\/span>/, slug);
    }
  }
});
