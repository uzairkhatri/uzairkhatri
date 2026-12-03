import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const SITEMAP_PATH = path.join(ROOT, "public", "sitemap.xml");
const GSC_CREDS = path.join(ROOT, ".agents", "gsc-credentials.json");
const REPORT_DIR = process.env.VISIBILITY_REPORT_DIR || path.join(os.tmpdir(), "uzairkhatri-visibility");

function createJwt(email, key, scopes) {
  const header = { alg: "RS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const claim = { iss: email, scope: scopes.join(" "), aud: "https://oauth2.googleapis.com/token", exp: now + 3600, iat: now };
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");
  const unsigned = `${b64(header)}.${b64(claim)}`;
  const sig = crypto.createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  return `${unsigned}.${sig}`;
}

async function getGscToken() {
  if (!fs.existsSync(GSC_CREDS)) return null;
  const creds = JSON.parse(fs.readFileSync(GSC_CREDS, "utf8"));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: createJwt(creds.client_email, creds.private_key, ["https://www.googleapis.com/auth/webmasters.readonly"]),
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  return (await res.json()).access_token;
}

async function checkUrl(url, gscToken) {
  let httpStatus = null;
  let canonical = "";
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(10000) });
    httpStatus = res.status;
    if (httpStatus === 200) {
      const html = await res.text();
      canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1] || "";
    }
  } catch {
    httpStatus = "ERR";
  }

  let gscVerdict = "UNAVAILABLE";
  let gscCoverage = "UNAVAILABLE";
  let lastCrawl = "NONE";
  if (gscToken) {
    try {
      const insp = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
        method: "POST",
        headers: { Authorization: `Bearer ${gscToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ inspectionUrl: url, siteUrl: "sc-domain:uzairkhatri.com" }),
        signal: AbortSignal.timeout(12000),
      });
      if (insp.ok) {
        const data = await insp.json();
        const isr = data.inspectionResult?.indexStatusResult || {};
        gscVerdict = isr.verdict || "UNKNOWN";
        gscCoverage = isr.coverageState || "Unknown";
        lastCrawl = isr.lastCrawlTime || "NONE";
      }
    } catch {
      gscCoverage = "TIMEOUT";
    }
  }
  return { url, httpStatus, canonicalMatch: canonical === url, gscVerdict, gscCoverage, lastCrawl };
}

async function main() {
  const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
  const urls = [...xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  const gscToken = await getGscToken();
  const rows = [];
  const batchSize = 5;

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const batchRows = await Promise.all(batch.map((u) => checkUrl(u, gscToken)));
    rows.push(...batchRows);
    console.log(`Checked ${rows.length}/${urls.length}...`);
  }

  fs.mkdirSync(path.join(REPORT_DIR, "evidence"), { recursive: true });
  const outPath = path.join(REPORT_DIR, "evidence", `daily_visibility_${new Date().toISOString().slice(0, 10)}.json`);
  fs.writeFileSync(outPath, JSON.stringify({ checkedAt: new Date().toISOString(), rows }, null, 2));
  const inspected = rows.filter((r) => !["UNAVAILABLE", "UNKNOWN"].includes(r.gscVerdict));
  const indexed = inspected.filter((r) => r.gscVerdict === "PASS").length;
  const coverage = inspected.length === rows.length ? `${indexed}/${rows.length} PASS` : `${indexed}/${inspected.length} PASS among inspected URLs (${rows.length - inspected.length} unknown)`;
  console.log(`Visibility check complete: ${rows.length} URLs checked, GSC: ${coverage}. Saved: ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
