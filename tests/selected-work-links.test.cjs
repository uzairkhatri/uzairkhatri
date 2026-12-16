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


test("selected work separates engineering references and exposes evidence boundaries without making new client claims", () => {
  const root = path.join(__dirname, "..");
  const read = (file) => readFileSync(path.join(root, file), "utf8");
  const home = read("components/HomeOverview.tsx");
  const summary = read("components/CaseSummary.tsx");
  const savyour = read("app/work/savyour/page.tsx");
  const insurance = read("app/work/efu-life/page.tsx");
  const rag = read("app/work/production-rag/page.tsx");

  assert.match(home, /Selected work and engineering proof\./);
  assert.match(home, /Public RAG reference with evaluation gates in CI/);
  assert.match(home, /Public CLI reference: static checks/);
  assert.match(summary, /evidence\s*&&/);
  assert.match(summary, /Evidence and limits:/);
  assert.match(savyour, /proposed measurement criteria, not verified historical results/);
  assert.match(insurance, /No independently verified approval-time or cost-saving figures are reported/);
  assert.match(rag, /18 answerable synthetic questions, reported Recall@5 was 0\.9444 and MRR was 0\.9167/);
  assert.match(rag, /5 of 6 unsupported questions were correctly rejected, one was not/);
  assert.match(rag, /authored fixtures, not customer accuracy results/);
  assert.match(rag, /href: "#rag-verification"/);
  assert.equal((rag.match(/id="rag-verification"/g) || []).length, 1);

  if (existsSync(path.join(root, "out", "index.html"))) {
    const page = (slug) => read("out/" + slug + "/index.html");
    const main = read("out/index.html");
    assert.match(main, /Selected work and engineering proof\./);
    for (const slug of ["work/savyour", "work/efu-life", "work/production-rag"]) {
      const html = page(slug);
      assert.match(html, /Evidence and limits:/);
    }
    const ragHtml = page("work/production-rag");
    assert.match(ragHtml, /18 answerable synthetic questions/);
    assert.match(ragHtml, /not customer accuracy results/);
    assert.match(ragHtml, /href="#rag-verification"/);
    assert.match(ragHtml, /id="rag-verification"/);
  }
});
