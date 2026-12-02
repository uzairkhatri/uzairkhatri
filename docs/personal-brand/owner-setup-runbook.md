# Owner UI & Governance Setup Runbook (Dec 2, 2026)

Actions below require authenticated browser sessions or explicit owner approval and **must not be automated via workarounds**.

---

## 1. Google Search Console — Prioritized Manual "Request Indexing" List

Google Search Console returned `4/30` indexed pages (`26` unindexed) and explicitly prohibits using the Google Indexing API for non-`JobPosting` / non-`BroadcastEvent` URLs. Use the GSC **URL Inspection** bar (`Request Indexing`) on this prioritized order (respecting GSC's daily quota of ~10–12 manual requests/day):

### Batch A — Day 1 Priority (Commercial Revenue & Proof Hub)
1. `https://uzairkhatri.com/services/ai-systems/` *(currently `Discovered - currently not indexed`)*
2. `https://uzairkhatri.com/services/ai-agents/` *(currently `Discovered - currently not indexed`)*
3. `https://uzairkhatri.com/services/saas-architecture/` *(currently `Discovered - currently not indexed`)*
4. `https://uzairkhatri.com/services/ai-audit/` *(currently `Discovered - currently not indexed`)*
5. `https://uzairkhatri.com/library/` *(currently `URL is unknown to Google` — gateway to all 10 articles)*
6. `https://uzairkhatri.com/strategy-call/` *(currently `URL is unknown to Google`)*
7. `https://uzairkhatri.com/work/production-rag/` *(currently `Discovered - currently not indexed`)*
8. `https://uzairkhatri.com/work/classflow/` *(currently `Discovered - currently not indexed`)*
9. `https://uzairkhatri.com/work/efu-life/` *(currently `URL is unknown to Google`)*
10. `https://uzairkhatri.com/work/savyour/` *(currently `URL is unknown to Google`)*

### Batch B — Day 2 Priority (High-Intent Library & Insights Articles)
*(Wait 24h if GSC quota throttles after Batch A)*
1. `https://uzairkhatri.com/library/evaluating-ai-prototype-production-readiness/`
2. `https://uzairkhatri.com/library/ai-or-conventional-automation/`
3. `https://uzairkhatri.com/library/integrate-ai-without-replacing-software/`
4. `https://uzairkhatri.com/library/first-10000-ai-investment/`
5. `https://uzairkhatri.com/library/reduce-operational-costs/`
6. `https://uzairkhatri.com/library/ai-idea-to-reliable-product/`
7. `https://uzairkhatri.com/insights/production-ai-architecture/`
8. `https://uzairkhatri.com/insights/rag-production-checklist/`
9. `https://uzairkhatri.com/insights/ai-agent-guardrails/`
10. `https://uzairkhatri.com/insights/ai-agent-evaluation/`

### Batch C — Day 3 Priority (Remaining Hub & Library Articles)
1. `https://uzairkhatri.com/ai-playbook/`
2. `https://uzairkhatri.com/library/growth-outpaces-software/`
3. `https://uzairkhatri.com/library/why-software-delivery-slows-down/`
4. `https://uzairkhatri.com/library/turning-business-data-into-decisions/`
5. `https://uzairkhatri.com/library/technology-costs-growing-faster-than-business/`
6. *(Only after owner slug/confidentiality decision)* `https://uzairkhatri.com/work/wellows/` (or replacement URL)

---

## 2. Google Analytics 4 (GA4 Property `553870935`) — Mark Key Events

Verification against `analyticsadmin.googleapis.com/v1beta/properties/553870935/keyEvents` returned `403 SERVICE_DISABLED` because the **Google Analytics Admin API** is disabled on GCP project `318162388628`.

### Option A — GA4 Admin UI (2 minutes, recommended)
1. Open [Google Analytics](https://analytics.google.com/) and select property `553870935`.
2. Navigate to **Admin** (gear icon) -> **Data display** -> **Events**.
3. If `generate_lead`, `audit_request`, and `booking_scheduled` appear under **Recent events**, toggle **Mark as key event** on for all three.
4. If an event has not yet fired since initial deploy: go to **Admin** -> **Data display** -> **Key events** -> **New key event** and add each exact event name:
   - `generate_lead`
   - `audit_request`
   - `booking_scheduled`
5. Also inspect **Admin** -> **Data display** -> **Custom definitions** -> **Create custom dimension** (Event-scoped) for attribution parameters sent by `components/analytics.ts`:
   - `landing_path`
   - `utm_source`
   - `utm_medium`
   - `utm_campaign`

### Option B — Enable Analytics Admin API (if programmatic auditing is desired later)
1. In Google Cloud Console for project `318162388628`, enable **Google Analytics Admin API** (`analyticsadmin.googleapis.com`). No local credential files should be modified or committed.

---

## 3. Bing Webmaster Tools & IndexNow Verification

- **IndexNow (Active):** Key file `https://uzairkhatri.com/85a92cfb19d4e83bf65882b7d29ae70.txt` returns `HTTP 200`, and `scripts/ping-indexnow.mjs` submits verified live URLs directly to `https://api.indexnow.org/indexnow` (feeding Bing, Yandex, Seznam, and Naver).
- **Bing Webmaster Tools XML Sitemap (Owner UI):**
  1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters) (`Add a site` -> import from verified GSC property `https://uzairkhatri.com/` or verify via DNS/meta tag).
  2. Submit `https://uzairkhatri.com/sitemap.xml` under **Sitemaps**.
  3. Confirm IndexNow receipt under **IndexNow**.

---

## 4. Owner Decisions & Pending Verifications

| Item | Current Conservative Action in Code/PRs | Decision Needed from Owner |
| :--- | :--- | :--- |
| **Contact Inbox Delivery (`INQ-E2BEAF65`)** | Transport accepted `HTTP 200`, Gmail inbox delivery unverified without inbox access. | Check destination Gmail inbox/spam for test inquiry `INQ-E2BEAF65` (Dec 2) and send confirmation screenshot or reply. |
| **Neutral Case Study Slug vs `/work/wellows/`** | Preserved `/work/wellows/` with no new mentions of proprietary names until approved. | Approve migrating `/work/wellows/` -> `/work/ai-search-visibility/` + Cloudflare `301` redirect in `_redirects` / `worker/index.ts`. |
| **Enterprise Insurance Case Study (`/work/efu-life/`)** | Kept `/work/efu-life/` and scrubbed unconfirmed numbers (`five`, `weeks to days`) and client-specific stack attributions (`IBM FileNet`, `BigQuery`). | Confirm client authorization for naming, `IBM FileNet`/`BigQuery` stack mention, and verified metrics, OR approve anonymizing slug to `/work/enterprise-insurance-platform/`. |
| **Cloudflare Deployment & PR Merges** | PR #1, PR #2, PR #3 left open for independent review & GitHub CI. | Review diffs + CI checks, merge approved PRs, then authorize `npx wrangler deploy`. |
