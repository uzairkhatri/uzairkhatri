const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { pathToFileURL } = require("node:url");

test("IndexNow helper extracts all sitemap URLs dynamically and maps changed files without duplicates", async () => {
  const mod = await import(pathToFileURL(path.join(__dirname, "..", "scripts", "ping-indexnow.mjs")).href);
  const sitemapXml = readFileSync(path.join(__dirname, "..", "public", "sitemap.xml"), "utf8");
  const urls = mod.extractSitemapUrls(sitemapXml);

  assert.ok(urls.length >= 30, `Expected at least 30 dynamic sitemap URLs, got ${urls.length}`);
  assert.ok(urls.includes("https://uzairkhatri.com/library/"), "Must include /library/");
  assert.ok(urls.includes("https://uzairkhatri.com/library/ai-idea-to-reliable-product/"), "Must include article 10");

  const mapped = mod.mapChangedFilesToUrls(
    [
      "app/page.tsx",
      "app/library/reduce-operational-costs/page.tsx",
      "app/services/ai-systems/page.tsx",
      "README.md",
      "app/non-existent/page.tsx",
    ],
    urls
  );

  assert.deepEqual(mapped.sort(), [
    "https://uzairkhatri.com/",
    "https://uzairkhatri.com/library/reduce-operational-costs/",
    "https://uzairkhatri.com/services/ai-systems/",
  ]);

  const payload = mod.buildIndexNowPayload(mapped);
  assert.equal(payload.host, "uzairkhatri.com");
  assert.equal(payload.keyLocation, `https://uzairkhatri.com/${mod.KEY}.txt`);
  assert.equal(payload.urlList.length, 3);
});

 test("Shared layout, component and sitemap changes notify all canonical pages", async () => {
  const mod = await import(pathToFileURL(path.join(__dirname, "..", "scripts", "ping-indexnow.mjs")).href);
  const urls = ["https://uzairkhatri.com/", "https://uzairkhatri.com/library/"];
  for (const file of ["components/FeaturedLanding.tsx", "app/layout.tsx", "public/sitemap.xml"]) {
    assert.deepEqual(mod.mapChangedFilesToUrls([file], urls), urls);
  }
  assert.deepEqual(mod.mapChangedFilesToUrls(["docs/README.md"], urls), []);
});
