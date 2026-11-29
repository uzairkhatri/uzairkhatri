# Prioritized Technical & Content Backlog

**Document ID**: PB-BACKLOG-01  
**Project**: uzairkhatri.com 30-Day Growth Initiative  
**Date**: 2026-11-29  
**Status**: Active Baseline (Gate G1)  

---

## 1. Priority P0 — Critical Search Discovery & Indexing Blockers

| ID | Title / Scope | Root Cause & Impact | Target Deliverable | Owner | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P0-SEO-01` | **Service Page Crawlability & Discovery** | GSC reports all `/services/*` pages (`ai-systems`, `ai-agents`, `saas-architecture`, `ai-audit`) as *"URL is unknown to Google"*. Existing links rely on interactive card components rather than explicit SSR HTML anchor text with crawlable descriptive text. | Add crawlable semantic `<a href="/services/...">` links directly in homepage SSR markup with contextual anchor text. | Local Agent | Homepage layout |
| `P0-SEO-02` | **Case Study Indexing Transition** | `/work/wellows/` is *"unknown to Google"* while `/work/savyour/`, `/work/efu-life/`, and `/work/production-rag/` are in *"Discovered - currently not indexed"*. | Add direct crawlable cross-links between indexed `/case-studies/` page and all individual case study URLs. | Local Agent | `app/case-studies/page.tsx` |

---

## 2. Priority P1 — Positioning, Claims, and Core Hub Infrastructure

| ID | Title / Scope | Root Cause & Impact | Target Deliverable | Owner | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P1-CONT-01` | **Citation Attribution for 80% Demo Failure Claim** | In `/insights/production-ai-architecture/`, the headline *"Why 80% of AI Demos Never Survive Production"* lacks research attribution. | Add explicit in-text citations referencing RAND Corporation (2024) and Gartner enterprise AI benchmark studies. | Local Agent | Owner claim verification |
| `P1-ARCH-01` | **Problem Library Hub Scaffolding** | The master plan mandates a dedicated Problem Library hub (`/library/` or `/problems/`) to host 10 indexable problem-led articles. | Scaffold `/library/` hub page reusing the clean design tokens and components of `/insights/` and `/case-studies/`. | Local Agent | Approved design tokens |
| `P1-GEO-01` | **Update `llms.txt` and `llms-full.txt` Positioning** | Current `llms.txt` uses legacy *"AI Systems Architect & Full-Stack SaaS Engineer"*. | Update header to approved positioning: *"Uzair Khatri — AI Solutions Architect & Technology Advisor"* with signature message. | Local Agent | `public/llms.txt` |
| `P1-CONT-02` | **Draft Problem Library Article #1** | Deliver Article #1: *"How to Reduce Operational Costs Without Reducing the Workforce"*. | Complete full markdown draft, technical diagrams, trade-offs, and first 2 LinkedIn post variants. | Local Agent | P1-ARCH-01 |

---

## 3. Priority P2 — Brand Distribution & Profile Alignment

| ID | Title / Scope | Root Cause & Impact | Target Deliverable | Owner | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P2-DIST-01` | **LinkedIn Profile Positioning Alignment** | Public LinkedIn headline and About section currently emphasize general engineering over advisory architecture. | Implement recommended headline and About modular copy from `docs/growth-system/04-github-linkedin.md`. | Uzair (Owner) | Owner approval |
| `P2-DIST-02` | **GitHub Readme Backlinks & UTMs** | GitHub profile `README.md` and repository READMEs lack standardized attribution banners back to `uzairkhatri.com`. | Add standard UTM backlink footers to public GitHub repos (`production-rag-reference`, `high-throughput-event-platform`). | Local Agent | Owner authorization |

---

## 4. Priority P3 — Long-Term Topical Expansion

| ID | Title / Scope | Description |
| :--- | :--- | :--- |
| `P3-CONT-01` | Articles 2–10 Drafting | Sequentially author remaining 9 Problem Library articles according to approved editorial backlog. |
| `P3-SEO-01` | External Mentions & Community Outreach | Reach out to relevant technical editors and engineering communities for 3 earned mentions/citations. |
