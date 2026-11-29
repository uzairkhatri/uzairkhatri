const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

test("Rendered static HTML contains valid canonicals, unique titles, proper schema, and clean typography", () => {
  const outDir = path.join(__dirname, "..", "out");
  if (!existsSync(outDir)) {
    // If build hasn't run yet, skip static HTML assertions
    return;
  }

  const testPages = [
    { rel: "index.html", expectedCanonical: "https://uzairkhatri.com/" },
    { rel: path.join("library", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/" },
    { rel: path.join("library", "reduce-operational-costs", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/reduce-operational-costs/" },
    { rel: path.join("library", "growth-outpaces-software", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/growth-outpaces-software/" },
    { rel: path.join("work", "wellows", "index.html"), expectedCanonical: "https://uzairkhatri.com/work/wellows/" },
  ];

  for (const page of testPages) {
    const filePath = path.join(outDir, page.rel);
    if (!existsSync(filePath)) continue;

    const html = readFileSync(filePath, "utf8");

    // 1. Check title doesn't duplicate "| Uzair Khatri | Uzair Khatri"
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    assert.ok(titleMatch, `${page.rel} must have a title tag`);
    const title = titleMatch[1];
    assert.doesNotMatch(
      title,
      /Uzair Khatri\s*\|\s*Uzair Khatri/i,
      `${page.rel} title must not contain duplicate author name: "${title}"`
    );

    // 2. Check canonical URL matches expected and has trailing slash
    const canonicalMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
    assert.ok(canonicalMatch, `${page.rel} must have a canonical tag`);
    assert.equal(
      canonicalMatch[1],
      page.expectedCanonical,
      `${page.rel} canonical must match expected: ${page.expectedCanonical}`
    );

    // 3. Check for raw markdown syntax accidentally rendered in visible text
    assert.doesNotMatch(
      html,
      /<p>[^<]*\*\*[^*]+\*\*[^<]*<\/p>/i,
      `${page.rel} must not contain unparsed markdown bold (**) inside <p> tags`
    );

    // 4. Check for JSON-LD schema presence
    assert.match(
      html,
      /<script[^>]*type="application\/ld\+json"[^>]*>/i,
      `${page.rel} must contain application/ld+json script tags`
    );
  }

  // 5. Check Homepage WebSite and Person structured data alignment
  const homeHtmlPath = path.join(outDir, "index.html");
  if (existsSync(homeHtmlPath)) {
    const homeHtml = readFileSync(homeHtmlPath, "utf8");
    assert.match(
      homeHtml,
      /AI Solutions Architect &amp; Technology Advisor|AI Solutions Architect & Technology Advisor/i,
      "Homepage must reflect approved positioning in rendered output"
    );
  }
});
