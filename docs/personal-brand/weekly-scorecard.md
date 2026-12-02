# Personal Brand Weekly Scorecard & Verified Telemetry Baseline

**Baseline Snapshot Date:** December 2, 2026 (Sanitized summary of live production GSC, GA4, Cloudflare, and HTTP checks; 90-day lookback unless noted).

---

## 1. Search Discovery & Indexing Scorecard

| Metric | Nov 29 Baseline (Pre-Rollout) | Dec 2 Verified Reality | Stage Target |
| :--- | :--- | :--- | :--- |
| **Live Sitemap URLs (`public/sitemap.xml`)** | 19–22 URLs (transitional) | **30 URLs (`30/30` HTTP 200)** | 30 clean canonical URLs |
| **Google Indexed Pages (URL Inspection)** | 13 / 19 (unverified) | **4 / 30 (`13.3%`)** — `/`, `/audit/`, `/case-studies/`, `/insights/` | `>= 25 / 30` indexed |
| **Discovered — Currently Not Indexed** | Not tracked per URL | **7 / 30** (`4` `/services/*`, `production-rag`, `classflow`, `ai-agent-evaluation`) | `0` commercial services stuck |
| **URL Is Unknown to Google** | Not tracked per URL | **19 / 30** (all 11 `/library/*`, `strategy-call`, `ai-playbook`, `3` `/insights/*`, `3` `/work/*`) | `< 3` |
| **GSC Sitemap Status** | Downloaded Nov 24 (19 URLs) | **Resubmitted `2026-12-02T08:12:43Z` (`204 OK`, `isPending: true`)** | Fresh parse of all 30 URLs |
| **IndexNow Submission** | Stale static subset (excluded `/library/*`) | **30/30 live verified URLs submitted (`200 OK`, Dec 2)** | Automated on deploy |

---

## 2. Search Performance & Traffic (90-Day Verified Baseline)

| Metric | Observed 90-Day Baseline | Notes |
| :--- | :--- | :--- |
| **GSC Total Clicks** | **3** | Branded / navigational only; `0` observed commercial rankings |
| **GSC Total Impressions** | **19** | Severe discovery & authority bottleneck |
| **GA4 Users (90d)** | **333** | Includes direct/referral/dev bursts (~12 organic sessions) |
| **GA4 Sessions (90d)** | **372** | Tracked via GA4 property `553870935` |
| **GA4 Key Events Recorded** | **0** | `analyticsadmin.googleapis.com` disabled on GCP; requires UI setup |
| **Verified Inbound Test Delivery** | `INQ-E2BEAF65` transport `200 OK` | Owner Gmail inbox confirmation pending |

---

## 3. Weekly Monitoring Cadence

Run locally (writes sanitized snapshots to ignored local evidence storage; **do not commit raw telemetry to git**):

```bash
node scripts/visibility-monitor.mjs
```

Weekly check targets every Friday:
1. Indexed page delta in GSC (`4` &rarr; `15` &rarr; `28+`).
2. Impressions & non-branded commercial queries in GSC (`services/*` & `library/*` entry queries).
3. GA4 Key Events (`generate_lead`, `audit_request`, `booking_scheduled`) with `landing_path` & UTM attribution populated.
4. External citations & canonical syndication live count (DEV / Hashnode / Medium / GitHub referral traffic).
