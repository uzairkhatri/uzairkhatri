const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const cases = ["savyour", "wellows", "efu-life", "classflow", "production-rag"];
test("every case study ends with a hiring path (CV and role email) beside the consulting CTAs", () => {
  for (const c of cases) {
    const f = path.join(__dirname, "..", "out", "work", c, "index.html");
    if (!existsSync(f)) continue;
    const html = readFileSync(f, "utf8");
    assert.match(html, /data-case-hiring-path/, c + " has hiring path");
    assert.match(html, /data-source="case_study_hiring_cv"[^>]*>|href="[^"]*CV\.pdf"[^>]*data-source="case_study_hiring_cv"/, c + " CV link");
    assert.match(html, /mailto:hello@uzairkhatri\.com\?subject=Senior%20architecture%20role/, c + " role email");
    assert.match(html, /data-recruiter-cta="case_study_hiring_email"/, c + " email tracked as recruiter CTA");
    assert.match(html, /data-source="case_study_booking"/, c + " booking CTA preserved");
    assert.match(html, /data-source="case_study_audit"/, c + " audit CTA preserved");
  }
});
