# Release & Rollback Procedure (Gate G2 Protocol)

**Project:** Uzair Khatri Personal Brand & Organic Growth  
**Target Domain:** `https://uzairkhatri.com`  
**Target Release:** Days 8–10 Foundation Deployment (Pending Gate G2 Approval)  
**Branch:** `feat/problem-library-foundation`  
**Pull Request:** [#25](https://github.com/uzairkhatri/uzairkhatri/pull/25)  
**Baseline Commit (Known-Good Production):** `353d8a9`  

---

## 1. Pre-Deployment Verification Gate
Before any production deployment is authorized, all of the following conditions must be satisfied:
- [ ] **Gate G2 Explicit Owner Approval:** The owner has reviewed PR #25, content drafts, and responsive artifacts.
- [ ] **Case Study Authorization:** The owner has decided whether to retain `"Wellows"` or apply the prepared anonymized version.
- [ ] **Clean Git Working Tree:** All changes committed, 0 uncommitted modifications, isolated branch tracking `origin/feat/problem-library-foundation`.
- [ ] **Automated Tests:** 41/41 passing (`npm test`).
- [ ] **TypeScript Check:** 0 compilation errors (`npx tsc --noEmit`).
- [ ] **Static Build:** All 27 pages exported cleanly to `out/` (`npm run build`).
- [ ] **Internal Link Audit:** 0 broken internal links across 533 occurrences (`crawl-static-links.mjs`).

---

## 2. Standard Deployment Steps (When Approved for Days 8–10)

```bash
# 1. Switch to main and pull latest origin
git checkout main
git pull origin main

# 2. Merge approved release branch (via GitHub PR interface or fast-forward merge)
git merge feat/problem-library-foundation --ff-only

# 3. Clean dependencies and verify fresh static export
rm -rf .next out
npm run build
npm test

# 4. Deploy to Cloudflare Workers Edge
npx wrangler deploy

# 5. Immediate Post-Deployment Live Smoke Tests
curl -I https://uzairkhatri.com/
curl -I https://uzairkhatri.com/library/
curl -I https://uzairkhatri.com/library/reduce-operational-costs/
curl -I https://uzairkhatri.com/library/growth-outpaces-software/
curl -I https://uzairkhatri.com/library/evaluating-ai-prototype-production-readiness/
curl -I https://uzairkhatri.com/book  # Must return HTTP 302 to Calendly
```

---

## 3. Immediate Rollback Scenarios & Procedures

### Scenario A: Edge Routing or Cloudflare Worker Failure
*Symptom: Edge returns HTTP 500, asset 404s, or Worker runtime exceptions.*
- **Action (Zero-Build Cloudflare Instant Rollback):**
  ```bash
  npx wrangler rollback
  ```
  *Result: Cloudflare instantly restores the previous active worker deployment and asset manifest across all global edge locations in ~15 seconds.*

### Scenario B: Git Reversion to Known-Good Baseline (`353d8a9`)
*Symptom: Unforeseen UI or browser rendering defect discovered after deployment.*
- **Action:**
  ```bash
  git checkout main
  git revert -m 1 HEAD --no-edit
  npm run build
  npx wrangler deploy
  ```
  *Result: Restores the codebase strictly to the audited Day 1 state.*

### Scenario C: Search Engine & Sitemap Rollback
*Symptom: Sitemap ingestion error in Google Search Console or Bing Webmaster Tools.*
- **Action:**
  - All original 19 URLs preserved identical URLs, canonical links, and OpenGraph structures.
  - If necessary, restore the 19-URL sitemap by running `git checkout 353d8a9 -- public/sitemap.xml` and redeploying.
  - Zero URL redirects or broken paths were introduced during Days 4–7.

---

## 4. Post-Rollout Monitoring Protocol
1. Monitor real-time errors in Cloudflare Workers Dashboard (Metrics -> Errors & CPU Time).
2. Verify contact form submission using internal verification reference ID.
3. Submit updated `https://uzairkhatri.com/sitemap.xml` via Google Search Console and Bing Webmaster Tools API.
4. Record release timestamp and commit SHA in `docs/personal-brand/execution-log.md`.
