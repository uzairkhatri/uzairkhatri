const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.join(__dirname, "..");
const cases = ["savyour", "wellows", "efu-life", "classflow", "production-rag"];
// The shared CV path comes from siteLinks.ts, so the test follows any CV rename.
const cvFile = readFileSync(path.join(root, "components", "siteLinks.ts"), "utf8").match(/CV_URL = withBasePath\("\/([^"]+\.pdf)"\)/)[1];

function anchorWith(html, attr) {
  const m = html.match(new RegExp(`<a[^>]*${attr}[^>]*>`));
  return m ? m[0] : null;
}

test("every case study ends with a working hiring path beside the consulting CTAs", () => {
  if (!existsSync(path.join(root, "out", "index.html"))) return; // export not built
  assert.ok(existsSync(path.join(root, "public", cvFile)), "CV file exists: " + cvFile);
  for (const c of cases) {
    const f = path.join(root, "out", "work", c, "index.html");
    assert.ok(existsSync(f), "case page exported: " + c);
    const html = readFileSync(f, "utf8");
    assert.match(html, /data-case-hiring-path/, c + " has hiring path");
    const cv = anchorWith(html, 'data-source="case_study_hiring_cv"');
    assert.ok(cv, c + " CV anchor");
    assert.ok(cv.includes(`href="/${cvFile}"`), c + " CV anchor points at the shared CV: " + cv);
    const mail = anchorWith(html, 'data-source="case_study_hiring_email"');
    assert.ok(mail && mail.includes('href="mailto:hello@uzairkhatri.com?subject=Senior%20architecture%20role"'), c + " role email href");
    assert.ok(mail.includes('data-recruiter-cta="case_study_hiring_email"'), c + " email tracked as recruiter CTA");
    assert.ok(anchorWith(html, 'data-source="case_study_booking"'), c + " booking CTA preserved");
    assert.ok(anchorWith(html, 'data-source="case_study_audit"'), c + " audit CTA preserved");
  }
});
