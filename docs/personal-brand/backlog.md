# Prioritized Technical & Content Backlog

**Document ID**: PB-BACKLOG-01 (v2.0 — Post-Audit Correction)  
**Project**: uzairkhatri.com 30-Day Growth Initiative  
**Date**: 2026-11-29  
**Status**: Gate G1 Baseline  

---

## 1. Priority P0 — Critical Governance & Search Indexing Tracking

| ID | Title / Scope | Verified Finding & Root Cause Analysis | Target Deliverable | Owner | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P0-GOV-01` | **Full Master Plan v3.0 Restoration** | Original 190-line v3.0 Master Plan was truncated in commit `c5755ea`. | **RESTORED in full** (190 lines, hash verified). Preserves daily register, acceptance gates, and analytics protocols. | Local Agent | Complete |
| `P0-SEO-01` | **19-URL Indexing Progression Tracking** | 4 URLs indexed (`/`, `/case-studies/`, `/audit/`, `/insights/`); 3 discovered (`savyour`, `efu-life`, `production-rag`); 12 unknown. Independent code audit confirmed internal anchor links already exist in static SSR HTML (`EngagementModels.tsx`, `SelectedWork.tsx`, `FeaturedLanding.tsx`). Root cause is Google fresh-domain crawling latency (initial crawl was 2026-11-23), not missing internal links. | Do **not** refactor working navigation components. Track natural crawl progression via GSC URL Inspection API and ensure Cloudflare edge passes Googlebot/Bingbot without hindrance. | Local Agent | GSC API tracking |

---

## 2. Priority P1 — Positioning, Claims Accuracy, and Core Hub Infrastructure

| ID | Title / Scope | Verified Finding & Root Cause Analysis | Target Deliverable | Owner | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P1-CONT-01` | **Replace Misleading 80% Failure Headline** | Headline *"Why 80% of AI Demos Never Survive Production"* in `/insights/production-ai-architecture/` lacks direct academic attribution. | Replace headline across H1, title tag, OpenGraph, Twitter, and JSON-LD with approved title: **`"Why AI Projects Work in Demos but Fail in Production"`**. Preserve existing canonical URL. Contextualize RAND 2024 / Gartner findings accurately in body copy. | Local Agent | Days 4–7 branch |
| `P1-ARCH-01` | **Problem Library Hub Scaffolding** | Master plan mandates dedicated Problem Library section to house 10 indexable business problem articles. | Scaffold `/library/` hub page reusing the clean design tokens and components of `/insights/` and `/case-studies/`. Set up JSON-LD collection schema. | Local Agent | Days 4–7 branch |
| `P1-CONT-02` | **Days 4–7 Content Package (Unreduced Scope)** | Master plan commits to 3 complete article drafts and 6 distinct LinkedIn posts in Days 4–7. | Author full drafts for: <br>1. *How to reduce operational costs without reducing the workforce*<br>2. *What to do when business growth outpaces existing software*<br>3. *Why AI projects work in demos but fail in production (Executive Edition)*<br>+ 6 distinct LinkedIn post drafts. | Local Agent | P1-ARCH-01 |
| `P1-CASE-01` | **Substantial Case Study Improvement #1** | Deliverable requires 2 new or substantially improved business-outcome case studies (currently 0/2). | Substantially improve **Wellows Case Study** (`/work/wellows/`) to lead with commercial risk, brand citation valuation, and automated remediation economics. | Local Agent | Owner fact verification |
| `P1-GEO-01` | **Minor Housekeeping: `llms.txt` Updates** | Current `llms.txt` uses legacy subtitle. | Update header to approved positioning: *"Uzair Khatri — AI Solutions Architect & Technology Advisor"* with signature message. (Treated as optional housekeeping per Google guidelines). | Local Agent | `public/llms.txt` |

---

## 3. Priority P2 — External Profile Alignment & Outreach

| ID | Title / Scope | Target Deliverable | Owner | Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| `P2-DIST-01` | **LinkedIn Profile Positioning Audit** | Complete profile audit and draft headline/About updates emphasizing AI Solutions Architect & Technology Advisor. | Uzair (Owner) | Owner approval |
| `P2-DIST-02` | **GitHub Readme Backlinks & UTM Tracking** | Add standard UTM backlink footers to public GitHub reference repositories pointing back to case studies. | Local Agent | Owner authorization |

---

## 4. Priority P3 — Future Content Pipeline (Articles 4–10)

| ID | Deliverable |
| :--- | :--- |
| `P3-CONT-01` | Sequentially author remaining 7 Problem Library articles across Days 11–26 according to approved editorial backlog. |
| `P3-SEO-01` | Identify 3 targeted editorial/community outreach opportunities for genuine earned mentions. |
