const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

// Savyour: engineering failure modes are folded into the matching pre-mortem cards
// (no duplicated risk section), and every engineering claim is still present.
test("Savyour folds engineering failure modes into pre-mortem cards without losing any claim", () => {
  const src = readFileSync(path.join(__dirname, "..", "app/work/savyour/page.tsx"), "utf8");
  assert.doesNotMatch(src, /aria-label="Failure modes and defenses"/, "duplicate risk section should be gone");
  // Exact, named pairings: business failure heading -> engineering failure-mode key.
  const pairs = {
    "The same order pays out twice": "duplicate-webhooks",
    "Balances drift and nobody can explain why": "balance-lock-contention",
    "The database melts at peak": "cache-stampede",
    "Cashback is paid for cancelled orders": "return-fraud",
  };
  for (const [heading, key] of Object.entries(pairs)) {
    const block = src.slice(src.indexOf(`title: "${heading}"`));
    assert.match(block.slice(0, block.indexOf("prevented:")), new RegExp(`engineering: "${key}"`), heading + " -> " + key);
    assert.ok(src.includes(`key: "${key}",`), "failure mode key defined: " + key);
  }
  for (const claim of ["Duplicate Affiliate Conversion Webhooks", "Database Lock Contention on Balances", "Redis Eviction & Cache Stampede", "Order Return Fraud & Chargebacks"]) {
    assert.ok(src.includes(claim), claim);
  }
  const out = path.join(__dirname, "..", "out", "work", "savyour", "index.html");
  if (existsSync(out)) {
    const html = readFileSync(out, "utf8");
    assert.equal((html.match(/data-failure-mode="/g) || []).length, 4);
    for (const key of ["duplicate-webhooks", "balance-lock-contention", "cache-stampede", "return-fraud"]) assert.ok(html.includes(`data-failure-mode="${key}"`), key);
    assert.equal((html.match(/class="[^"]*failureDetailIcon/g) || []).length, 4, "visible disclosure indicator on every card");
    for (const s of ["HMAC request signature verification", "Immutable append-only ledger", "probabilistic early expiration (XFetch)", "Two-phase settlement state machine"]) {
      assert.ok(html.includes(s), "engineering text still rendered: " + s);
    }
  }
});
