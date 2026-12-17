const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

// Savyour: engineering failure modes are folded into the matching pre-mortem cards
// (no duplicated risk section), and every engineering claim is still present.
test("Savyour folds engineering failure modes into pre-mortem cards without losing any claim", () => {
  const src = readFileSync(path.join(__dirname, "..", "app/work/savyour/page.tsx"), "utf8");
  assert.doesNotMatch(src, /aria-label="Failure modes and defenses"/, "duplicate risk section should be gone");
  assert.equal((src.match(/engineering: [0-3],/g) || []).length, 4, "each of the 4 failure modes is linked to one card");
  for (const claim of ["Duplicate Affiliate Conversion Webhooks", "Database Lock Contention on Balances", "Redis Eviction & Cache Stampede", "Order Return Fraud & Chargebacks"]) {
    assert.ok(src.includes(claim), claim);
  }
  const out = path.join(__dirname, "..", "out", "work", "savyour", "index.html");
  if (existsSync(out)) {
    const html = readFileSync(out, "utf8");
    assert.equal((html.match(/<summary>Engineering detail: /g) || []).length, 4);
    for (const s of ["HMAC request signature verification", "Immutable append-only ledger", "probabilistic early expiration (XFetch)", "Two-phase settlement state machine"]) {
      assert.ok(html.includes(s), "engineering text still rendered: " + s);
    }
  }
});
