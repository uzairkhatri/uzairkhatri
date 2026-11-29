# Release & Rollback Procedure (Gate G2 Protocol)

**Project:** Uzair Khatri Personal Brand & Organic Growth  
**Target Domain:** `https://uzairkhatri.com`  
**Target Release:** Days 8–10 Foundation Deployment (Pending Gate G2 Approval)  
**Branch:** `feat/problem-library-foundation`  
**Pull Request:** [#25](https://github.com/uzairkhatri/uzairkhatri/pull/25)  
**Baseline Production Commit (Known-Good):** `353d8a9`  

---

## 1. Pre-Deployment Verification Gate
Before any production deployment is authorized, all of the following conditions must be satisfied:
- [ ] **Gate G2 Explicit Owner Approval:** The owner has reviewed PR #25, content drafts, and responsive artifacts.
- [ ] **Case Study Anonymization Sign-off:** The owner has confirmed the anonymized case study title and copy (*"AI Search Visibility Platform"*).
- [ ] **Cloudflare Pre-Release Baseline:** Note current active deployment state in Cloudflare Dashboard (Workers & Pages -> `uzairkhatri-portfolio` -> Deployments) or run `npx wrangler deployments list` (if `CLOUDFLARE_API_TOKEN` is configured locally).
- [ ] **Staging Verification:** Confirm that Article #3 (`evaluating-ai-prototype-production-readiness`) is staged in `docs/personal-brand/staged-articles/` and completely excluded from `app/`, `out/`, and `sitemap.xml` until its scheduled Days 11–14 release.
- [ ] **Clean Working Tree:** All changes committed on branch `feat/problem-library-foundation`.
- [ ] **Automated Regression Suite:** 100% passing (`npm test`).
- [ ] **TypeScript Check:** 0 compilation errors (`npx tsc --noEmit`).
- [ ] **Static Build:** All static pages exported cleanly to `out/` (`npm run build`).
- [ ] **Internal Link Audit:** 0 broken internal links across all HTML files (`crawl-static-links.mjs`).

---

## 2. Standard Deployment Steps (When Approved for Days 8–10)

### Option 1: Fast-Forward Merge (Clean Linear History)
```bash
# 1. Fetch latest main and check status
git checkout main
git pull origin main

# 2. Fast-forward merge approved PR branch
git merge feat/problem-library-foundation --ff-only

# 3. Clean dependencies and verify fresh static export
rm -rf .next out
npm run build
npm test

# 4. Deploy to Cloudflare Workers Edge
npx wrangler deploy

# 5. Push updated main to GitHub
git push origin main
```

### Option 2: Non-Fast-Forward Merge Commit (Audited Merge Boundary)
```bash
# If a distinct merge commit is preferred for one-step git revert:
git checkout main
git pull origin main
git merge --no-ff feat/problem-library-foundation -m "release(brand): merge Days 4-7 foundation (PR #25)"
npm run build
npm test
npx wrangler deploy
git push origin main
```

---

## 3. Post-Deployment Live Smoke Tests

Immediately verify live edge routing:
```bash
# Verify homepage
curl -I https://uzairkhatri.com/

# Verify Problem Library hub (HTTP 200)
curl -I https://uzairkhatri.com/library/

# Verify published articles (HTTP 200)
curl -I https://uzairkhatri.com/library/reduce-operational-costs/
curl -I https://uzairkhatri.com/library/growth-outpaces-software/

# Verify Calendly 302 redirect remains intact
curl -I https://uzairkhatri.com/book

# Verify Article 3 is NOT reachable in production (HTTP 404 expected)
curl -s -o /dev/null -w "%{http_code}\n" https://uzairkhatri.com/library/evaluating-ai-prototype-production-readiness/
```

### Contact Form Live Verification Protocol (Zero GA4 Contamination):
To verify end-to-end form dispatch without skewing genuine commercial analytics or polluting lead counts:

**Path 1: Client-Side Testing with Built-in Privacy Opt-Out (Recommended)**
1. Open the form in a browser using the testing opt-out parameter:  
   `https://uzairkhatri.com/?analytics=off#contact` (or `?test=true`).
2. This URL parameter immediately instructs `components/analytics.ts` to set `window["ga-disable-G-1LXS5Z6GJ6"] = true` and `isAnalyticsAllowed() === false`.
3. Submit test inquiry: name `QA Test`, email `test-verify@uzairkhatri.com`, stage `Idea / MVP`, message `TEST: Authorized post-release verification`.
4. Result: Edge email dispatch executes normally, but **zero `generate_lead` events are emitted to GA4**.

**Path 2: Direct Worker API Invocations (Bypasses Browser Analytics Entirely)**
Run an edge API test directly via curl:
```bash
curl -s -X POST https://uzairkhatri.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"QA Smoke Test","email":"test-verify@uzairkhatri.com","stage":"Idea / MVP","message":"TEST: Authorized edge verification"}'
```
Confirm response payload: `{"success":true,"dispatched":true,"referenceId":"INQ-..."}`. Zero client analytics code is touched.

---

## 4. Immediate Rollback Scenarios & Procedures

### Scenario A: Cloudflare Edge Routing or Worker Runtime Failure
*Symptom: Live domain returns HTTP 500, edge asset errors, or Worker execution timeouts.*

- **Primary Action (Cloudflare Dashboard — Zero CLI/Token Dependencies):**
  1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages**.
  2. Select **`uzairkhatri-portfolio`**.
  3. Click **Deployments** to view deployment history.
  4. Locate the pre-release deployment (commit `353d8a9`).
  5. Click the three dots (`...`) on that deployment row and select **Rollback**.
  6. Confirm the rollback modal.  
  *Result: Cloudflare instantly restores the previous known-good deployment globally across all edge nodes in ~15 seconds with zero local rebuild required.*

- **Secondary Action (Wrangler CLI with Token):**
  If `CLOUDFLARE_API_TOKEN` is exported in the terminal session:
  ```bash
  # List recent deployments to find the previous deployment ID
  npx wrangler deployments list

  # Execute instant CLI rollback
  npx wrangler rollback [PRE_RELEASE_DEPLOYMENT_ID]
  ```

### Scenario B: Code Rollback on Git `main`
*Symptom: Unexpected browser rendering defect or functional regression discovered post-deployment.*
- **If Fast-Forward Merge was used:**
  ```bash
  git checkout main
  # Revert the commits back to the known-good baseline commit 353d8a9
  git revert --no-commit 353d8a9..HEAD
  git commit -m "revert(brand): rollback to known-good baseline 353d8a9"
  npm run build
  npx wrangler deploy
  git push origin main
  ```
- **If Merge Commit (`--no-ff`) was used:**
  ```bash
  git checkout main
  git revert -m 1 [MERGE_COMMIT_SHA] --no-edit
  npm run build
  npx wrangler deploy
  git push origin main
  ```
  *Result: Restores the codebase strictly and traceably to the baseline state without rewriting history.*

### Scenario C: Search Engine Sitemap Rollback
*Symptom: Search engine crawling flags or sitemap parsing warnings.*
- **Action:**
  - Original 19 URLs have identical canonical tags, routes, and OpenGraph metadata.
  - If required, restore the 19-URL sitemap with:
    ```bash
    git checkout 353d8a9 -- public/sitemap.xml
    npm run build
    npx wrangler deploy
    ```
  - Zero original routes were modified, moved, or deleted during Days 4–7.
