import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const KEY = "85a92cfb19d44e83bf65882b7d29ae70";
export const HOST = "uzairkhatri.com";
export const SITEMAP_PATH = path.resolve(process.cwd(), "public", "sitemap.xml");

/**
 * Extracts canonical https URLs from a sitemap.xml string.
 */
export function extractSitemapUrls(xmlContent) {
  const urls = [];
  const seen = new Set();
  for (const match of xmlContent.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)) {
    const url = match[1].trim();
    if (!seen.has(url)) {
      seen.add(url);
      urls.push(url);
    }
  }
  return urls;
}

/**
 * Maps modified repository file paths (e.g. app/library/foo/page.tsx) to canonical production URLs.
 */
export function mapChangedFilesToUrls(changedFiles, allSitemapUrls) {
  const validSet = new Set(allSitemapUrls);
  const mapped = new Set();

  for (const rawFile of changedFiles) {
    const file = rawFile.replace(/\\/g, "/").trim();
    if (!file) continue;

    if (file === "app/page.tsx" || file === "components/Landing.tsx") {
      if (validSet.has(`https://${HOST}/`)) mapped.add(`https://${HOST}/`);
      continue;
    }

    const appRouteMatch = file.match(/^app\/(.+)\/page\.tsx$/);
    if (appRouteMatch) {
      const route = `https://${HOST}/${appRouteMatch[1]}/`;
      if (validSet.has(route)) mapped.add(route);
      continue;
    }

    if (/^(components\/|app\/|public\/)/.test(file) || file === "next.config.js" || file === "next.config.mjs" || file === "next.config.ts") {
      // Shared assets and layouts may affect every canonical page.
      for (const url of allSitemapUrls) mapped.add(url);
    }
  }

  return Array.from(mapped);
}

/**
 * Builds an IndexNow API JSON payload.
 */
export function buildIndexNowPayload(urlList) {
  return {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  };
}

function getChangedFilesFromGit(baseRef) {
  const out = execFileSync("git", ["diff", "--name-only", baseRef, "HEAD", "--"], { encoding: "utf8" });
  return out.split(/\r?\n/).filter(Boolean);
}

async function verifyUrlsLive(urls) {
  const verified = [];
  const failed = [];
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(10000) });
      if (res.status === 200) {
        verified.push(url);
      } else {
        failed.push({ url, status: res.status });
      }
    } catch (err) {
      failed.push({ url, error: err.message });
    }
  }
  return { verified, failed };
}

export async function runCli(argv = process.argv.slice(2)) {
  const dryRun = argv.includes("--dry-run");
  const skipVerify = argv.includes("--skip-verify");
  const urlsIdx = argv.indexOf("--urls");
  const diffIdx = argv.indexOf("--changed-since");

  const sitemapXml = fs.readFileSync(SITEMAP_PATH, "utf8");
  const allUrls = extractSitemapUrls(sitemapXml);

  let targetUrls = allUrls;
  if (urlsIdx !== -1 && argv[urlsIdx + 1]) {
    targetUrls = argv[urlsIdx + 1]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  } else if (diffIdx !== -1 && argv[diffIdx + 1]) {
    const changed = getChangedFilesFromGit(argv[diffIdx + 1]);
    targetUrls = mapChangedFilesToUrls(changed, allUrls);
    if (targetUrls.length === 0) {
      console.log("No changed sitemap page routes detected since", argv[diffIdx + 1], "- skipping IndexNow ping.");
      return { submitted: 0, skipped: true };
    }
  }

  if (!skipVerify) {
    const { verified, failed } = await verifyUrlsLive(targetUrls);
    if (failed.length > 0) {
      console.warn("Skipping URLs that did not return live HTTP 200:", JSON.stringify(failed));
    }
    targetUrls = verified;
  }

  if (targetUrls.length === 0) {
    console.log("No verified HTTP 200 URLs to submit.");
    return { submitted: 0, skipped: true };
  }

  const payload = buildIndexNowPayload(targetUrls);
  if (dryRun) {
    console.log("Dry-run IndexNow payload:", JSON.stringify(payload, null, 2));
    return { submitted: 0, dryRun: true, count: targetUrls.length };
  }

  console.log(`Submitting ${targetUrls.length} verified URL(s) to IndexNow...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  const bodyText = await res.text();
  console.log(`IndexNow Response: ${res.status} ${res.statusText}${bodyText ? " | " + bodyText : ""}`);
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow submission failed with status ${res.status}: ${bodyText}`);
  }
  return { submitted: targetUrls.length, status: res.status };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
