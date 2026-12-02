# Personal Brand Execution Backlog (v3.1 — Reconciled Dec 2, 2026)

LinkedIn items remain excluded (handled independently by owner).

| Priority | Stream | Task | Owner | Status | PR / Verification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P0** | WS1 | Resubmit 30-URL `sitemap.xml` to Google Search Console | Agent | **Done** | Verified `lastSubmitted: 2026-12-02T08:12:43.266Z`, `204 OK`, `isPending: true`. |
| **P0** | WS1 | Submit all 30 verified live URLs via IndexNow (`api.indexnow.org`) | Agent | **Done** | `IndexNow Response: 200 OK` (Dec 2, 2026). |
| **P0** | WS1 | Manual GSC Request Indexing (Batches A–C in runbook) | Owner UI | **Ready for Owner** | See `docs/personal-brand/owner-setup-runbook.md` Section 1. |
| **P0** | WS1 | Bing Webmaster Tools sitemap upload (`sitemap.xml`) | Owner UI | **Ready for Owner** | See `docs/personal-brand/owner-setup-runbook.md` Section 3. |
| **P0** | WS4 | Mark GA4 Key Events (`generate_lead`, `audit_request`, `booking_scheduled`) | Owner UI | **Ready for Owner** | Admin API `403 SERVICE_DISABLED` on GCP; UI steps in runbook Section 2. |
| **P1** | WS1 | Dynamic IndexNow CLI + post-deploy GitHub Actions workflow (`search-discovery-notify.yml`) | Agent | **In PR #1** | `feat/p1-discovery-attribution-monitoring` |
| **P1** | WS1 | Full `out/` SEO regression suite (`tests/seo-regression.test.cjs`) + Windows CRLF `schema.test.cjs` fix | Agent | **In PR #1** | Passing locally (52/52 total tests). |
| **P1** | WS4 | First-touch UTM & landing-path attribution + session conversion deduplication + worker email attribution | Agent | **In PR #1** | `components/analytics.ts`, `Contact.tsx`, `app/audit/page.tsx`, `worker/index.ts`. |
| **P1** | WS5 | Master plan v3.1 reconciliation, 30-URL SEO/intent inventory, scorecard/backlog/runbook sync | Agent | **In PR #1** | `docs/personal-brand/*` |
| **P1** | WS4 | Confirm Gmail inbox receipt of test inquiry `INQ-E2BEAF65` | Owner | **Awaiting Owner** | Transport returned `200 OK`; inbox UI access unavailable locally. |
| **P2** | WS2 | Expand 4 `/services/*` pages (1,000+ words each, distinct intents, frameworks, GitHub proof links) | Agent | **Queued (PR #2)** | `feat/p2-content-intent-proof` |
| **P2** | WS2 | Deepen Problem Library #4–#10 with frameworks; strip repetitive boilerplate & unverified claims; disambiguate CAD wording | Agent | **Queued (PR #2)** | `feat/p2-content-intent-proof` |
| **P2** | WS2 | Align `/work/classflow/` & `/work/efu-life/` conservative confidentiality / unverified metric disclosures | Agent | **Queued (PR #2)** | Owner sign-off needed for `/work/ai-search-visibility/` 301 redirect. |
| **P3** | WS3 | External authority & AI citation plan (GitHub READMEs, DEV/Hashnode/Medium canonicals, InfoQ/DZone/podcast pitches) | Agent | **Queued (PR #3)** | `feat/p3-external-authority-pack` |
