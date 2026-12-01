const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

test("Rendered static HTML contains valid canonicals, unique titles, proper schema, and clean typography", () => {
  const outDir = path.join(__dirname, "..", "out");
  assert.ok(
    existsSync(outDir),
    "Production build directory 'out/' must exist. Execute 'npm run build' before running regression suite."
  );

  const testPages = [
    { rel: "index.html", expectedCanonical: "https://uzairkhatri.com/" },
    { rel: path.join("library", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/" },
    { rel: path.join("library", "reduce-operational-costs", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/reduce-operational-costs/" },
    { rel: path.join("library", "growth-outpaces-software", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/growth-outpaces-software/" },
    { rel: path.join("library", "evaluating-ai-prototype-production-readiness", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/evaluating-ai-prototype-production-readiness/" },
    { rel: path.join("library", "ai-or-conventional-automation", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/ai-or-conventional-automation/" },
    { rel: path.join("library", "why-software-delivery-slows-down", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/why-software-delivery-slows-down/" },
    { rel: path.join("library", "turning-business-data-into-decisions", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/turning-business-data-into-decisions/" },
    { rel: path.join("library", "first-10000-ai-investment", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/first-10000-ai-investment/" },
    { rel: path.join("library", "integrate-ai-without-replacing-software", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/integrate-ai-without-replacing-software/" },
    { rel: path.join("library", "technology-costs-growing-faster-than-business", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/technology-costs-growing-faster-than-business/" },
    { rel: path.join("library", "ai-idea-to-reliable-product", "index.html"), expectedCanonical: "https://uzairkhatri.com/library/ai-idea-to-reliable-product/" },
    { rel: path.join("work", "wellows", "index.html"), expectedCanonical: "https://uzairkhatri.com/work/wellows/" },
  ];

  for (const page of testPages) {
    const filePath = path.join(outDir, page.rel);
    assert.ok(
      existsSync(filePath),
      `Rendered static page '${page.rel}' must exist in out/ directory`
    );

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

    // 5. Strict client confidentiality check in rendered output
    assert.doesNotMatch(
      html,
      /Visit wellows\.com|Wellows \/\/ Multi-Agent|KIVA Writer|OPTA Auditor/i,
      `${page.rel} must not contain unanonymized client or tool names`
    );
  }

  const caseStudyHtml = readFileSync(path.join(outDir, "work", "wellows", "index.html"), "utf8");
  assert.doesNotMatch(
    caseStudyHtml,
    /\b(?:KIVA|OPTA)\b/,
    "Case study must use descriptive agent labels, not proprietary display names"
  );

  // 6. Released articles must be indexable and linked from the library hub.
  const hubHtml = readFileSync(path.join(outDir, "library", "index.html"), "utf8");
  for (const slug of ["evaluating-ai-prototype-production-readiness", "ai-or-conventional-automation", "why-software-delivery-slows-down", "turning-business-data-into-decisions", "first-10000-ai-investment", "integrate-ai-without-replacing-software", "technology-costs-growing-faster-than-business", "ai-idea-to-reliable-product"]) {
    const html = readFileSync(path.join(outDir, "library", slug, "index.html"), "utf8");
    assert.doesNotMatch(html, /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i);
    assert.ok(hubHtml.includes(`/library/${slug}/`), `Hub must link to ${slug}`);
  }

  // 7. Check Homepage WebSite and Person structured data alignment
  const homeHtmlPath = path.join(outDir, "index.html");
  assert.ok(existsSync(homeHtmlPath), "Homepage index.html must exist");
  const homeHtml = readFileSync(homeHtmlPath, "utf8");
  assert.match(
    homeHtml,
    /AI Solutions Architect &amp; Technology Advisor|AI Solutions Architect & Technology Advisor/i,
    "Homepage must reflect approved positioning in rendered output"
  );
});
