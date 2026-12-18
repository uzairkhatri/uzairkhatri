const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "out");

test("SEO regression: all sitemap pages have unique titles, valid descriptions, single self-canonicals, valid JSON-LD, and live internal links", () => {
  assert.ok(existsSync(OUT), "Static output directory out/ must exist before running SEO regression tests");

  const sitemapXml = readFileSync(path.join(ROOT, "public", "sitemap.xml"), "utf8");
  const urls = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length >= 30, `Expected >= 30 sitemap URLs, found ${urls.length}`);

  const seenTitles = new Map();
  const seenDescs = new Map();

  for (const url of urls) {
    const pathname = new URL(url).pathname;
    const htmlPath = path.join(OUT, pathname === "/" ? "index.html" : path.join(pathname, "index.html"));
    assert.ok(existsSync(htmlPath), `Missing built HTML for sitemap URL ${url}`);

    const html = readFileSync(htmlPath, "utf8");

    // 1. Unique, non-empty title
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    assert.ok(titleMatch && titleMatch[1].trim().length > 10, `${pathname} must have meaningful <title>`);
    const title = titleMatch[1].trim();
    assert.equal(seenTitles.has(title), false, `Duplicate <title> "${title}" on ${pathname} and ${seenTitles.get(title)}`);
    seenTitles.set(title, pathname);

    // 2. Unique, non-empty meta description
    const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/i);
    assert.ok(descMatch && descMatch[1].trim().length >= 30, `${pathname} must have meaningful meta description`);
    const desc = descMatch[1].trim();
    assert.equal(seenDescs.has(desc), false, `Duplicate meta description on ${pathname} and ${seenDescs.get(desc)}`);
    seenDescs.set(desc, pathname);

    // 3. Single self-referencing canonical
    const canonicals = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
    assert.equal(canonicals.length, 1, `${pathname} must have exactly 1 canonical tag`);
    assert.equal(canonicals[0], url, `${pathname} canonical mismatch`);

    // 4. Non-empty H1 and no meta noindex / refresh
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    assert.ok(h1Match && h1Match[1].replace(/<[^>]+>/g, "").trim().length > 3, `${pathname} must contain non-empty <h1>`);
    assert.doesNotMatch(html, /<meta[^>]*name="(?:robots|googlebot)"[^>]*content="[^"]*noindex/i, `${pathname} must not contain noindex`);
    assert.doesNotMatch(html, /<meta[^>]*http-equiv="refresh"/i, `${pathname} must not contain meta refresh`);

    // 5. All JSON-LD blocks must parse cleanly
    const jsonLds = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    assert.ok(jsonLds.length >= 1, `${pathname} must embed structured JSON-LD`);
    for (const block of jsonLds) {
      assert.doesNotThrow(() => JSON.parse(block[1]), `${pathname} contains invalid JSON-LD`);
    }

    // 6. All relative href links (excluding /_next, /book, hash-only, /Uzair-Iqbal...) resolve to files in out/
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith("/_next") || href === "/book" || href === "/book/") continue;
      if (/\.[a-z0-9]{2,12}$/i.test(href)) {
        assert.ok(existsSync(path.join(OUT, href)), `Broken static asset link ${href} on ${pathname}`);
        continue;
      }
      const targetHtml = href === "/" ? path.join(OUT, "index.html") : path.join(OUT, href, "index.html");
      assert.ok(existsSync(targetHtml), `Broken internal link ${href} on ${pathname}`);
    }
  }
});

test("SEO regression: robots.txt, llms.txt, and llms-full.txt expose discovery paths cleanly", () => {
  const robots = readFileSync(path.join(ROOT, "public", "robots.txt"), "utf8");
  for (const bot of ["Googlebot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot"]) {
    if (bot !== "Googlebot") {
      assert.match(robots, new RegExp(`User-agent:\\s*${bot}[\\s\\S]*?Allow:\\s*/`, "i"), `robots.txt must allow ${bot}`);
    }
  }
  assert.match(robots, /Sitemap:\s*https:\/\/uzairkhatri\.com\/sitemap\.xml/);

  const llms = readFileSync(path.join(ROOT, "public", "llms.txt"), "utf8");
  const llmsFull = readFileSync(path.join(ROOT, "public", "llms-full.txt"), "utf8");
  const sitemapXml = readFileSync(path.join(ROOT, "public", "sitemap.xml"), "utf8");
  const libraryUrls = [...sitemapXml.matchAll(/<loc>(https:\/\/uzairkhatri\.com\/library\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const u of libraryUrls) {
    assert.ok(llms.includes(u), `llms.txt missing ${u}`);
    assert.ok(llmsFull.includes(u), `llms-full.txt missing ${u}`);
  }
});

test("About and case studies have page-specific search and sharing metadata", () => {
  for (const slug of ["about", "case-studies"]) {
    const html = readFileSync(path.join(OUT, slug, "index.html"), "utf8");
    const tags = html.match(/<meta\b[^>]*>/gi) || [];
    const meta = (name) => tags.find(t => t.includes('="' + name + '"'))?.match(/content="([^"]+)"/)?.[1];
    const title = html.match(/<title>(.*?)<\/title>/)?.[1] || "";
    assert.equal((title.match(/Uzair Khatri/g) || []).length, 1, slug);
    for (const prefix of ["og", "twitter"]) {
      assert.ok(meta(prefix + ":title")?.includes("Uzair Khatri"), slug);
      assert.equal(meta(prefix + ":description"), meta("description"), slug);
      const image = new URL(meta(prefix + ":image"));
      assert.ok(existsSync(path.join(OUT, image.pathname)), image.pathname);
    }
    if (slug === "about") assert.ok(meta("description").includes("14+ years"));
  }
});
