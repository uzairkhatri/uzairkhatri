# Prioritized Technical & Content Backlog

**Document ID**: PB-BACKLOG-01 (v2.1 — Gate G1 Approved)  
**Project**: uzairkhatri.com 30-Day Growth Initiative  
**Date**: 2026-11-29  
**Status**: Days 4–7 Implementation Active on `feat/problem-library-foundation`  

---

## 1. Priority P0 — Critical Governance & Search Indexing Tracking

| ID | Title / Scope | Verified Finding & Hypothesis | Target Deliverable | Owner | Dependencies | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `P0-GOV-01` | **Full Master Plan v3.0 Restoration** | Original 190-line v3.0 Master Plan was truncated in commit `c5755ea`. | **RESTORED in full** (190 lines, hash verified `A75894B8...`). Preserves daily register, acceptance gates, and analytics protocols. | Local Agent | Complete | **DONE** |
| `P0-SEO-01` | **19-URL Indexing Progression Tracking** | 4 URLs indexed (`/`, `/case-studies/`, `/audit/`, `/insights/`); 3 discovered (`savyour`, `efu-life`, `production-rag`); 12 unknown. Inbound links exist in SSR HTML. Leading hypothesis is Google fresh-domain crawl latency (first crawl 2026-11-23). | Do **not** modify working navigation components. Track natural crawl progression via GSC URL Inspection API; verify edge headers and sitemap. | Local Agent | GSC API tracking | **In Progress** |

---

## 2. Priority P1 — Positioning, Claims Accuracy, and Core Hub Infrastructure

| ID | Title / Scope | Verified Finding & Root Cause Analysis | Target Deliverable | Owner | Dependencies | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `P1-POS-01` | **Homepage Brand Positioning Alignment** | Update hero and meta to approved positioning: *"Uzair Khatri — AI Solutions Architect & Technology Advisor"* with signature message: *"Don't bring me a technology requirement. Bring me a business problem."* Primary CTA: *"Tell me your business problem."* | Update `app/layout.tsx`, `components/Hero.tsx`, `components/JsonLd.tsx`. | Local Agent | Branch `feat/problem-library-foundation` | **In Progress** |
| `P1-CONT-01` | **Replace Misleading 80% Failure Headline** | Headline *"Why 80% of AI Demos Never Survive Production"* in `/insights/production-ai-architecture/` lacks direct academic attribution. | Replace headline across H1, title tag, OpenGraph, Twitter, and JSON-LD with approved title: **`"Why AI Projects Work in Demos but Fail in Production"`**. Preserve existing canonical URL. Contextualize RAND 2024 / Gartner findings accurately in body copy. | Local Agent | Branch `feat/problem-library-foundation` | **In Progress** |
| `P1-ARCH-01` | **Problem Library Hub Scaffolding** | Master plan mandates dedicated Problem Library section to house 10 indexable business problem articles. | Scaffold `/library/` hub page reusing the clean design tokens and components of `/insights/` and `/case-studies/`. Set up JSON-LD collection schema. | Local Agent | Branch `feat/problem-library-foundation` | **In Progress** |
| `P1-CONT-02` | **Days 4–7 Content Package (Unreduced Scope)** | Master plan commits to 3 complete article drafts and 6 distinct LinkedIn posts in Days 4–7. | Author full drafts for: <br>1. *How to reduce operational costs without reducing the workforce*<br>2. *What to do when business growth outpaces existing software*<br>3. *How to decide whether an AI prototype is ready for production*<br>+ 6 distinct LinkedIn post drafts. | Local Agent | P1-ARCH-01 | **In Progress** |
| `P1-CASE-01` | **Substantial Case Study Improvement #1** | Deliverable requires 2 new or substantially improved business-outcome case studies (currently 0/2). | Substantially improve **AI Search Visibility Case Study** (`/work/wellows/`) to lead with commercial risk, brand citation valuation, automated remediation economics, and complete client anonymization. | Local Agent | Branch `feat/problem-library-foundation` | **In Progress** |
| `P1-INQ-01` | **Business Problem Inquiry Pathway** | Adapt existing contact flow to support *"Tell me your business problem"* while preserving existing email dispatch and booking. | Update `components/Contact.tsx` copy and labels to emphasize business challenges. | Local Agent | Branch `feat/problem-library-foundation` | **In Progress** |

---

## 3. Priority P2 — External Profile Alignment & Outreach

| ID | Title / Scope | Target Deliverable | Owner | Dependencies | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `P2-DIST-01` | **LinkedIn Profile Positioning Audit** | Complete profile audit and draft headline/About updates emphasizing AI Solutions Architect & Technology Advisor. | Local Agent | Owner approval | **In Progress** |
| `P2-DIST-02` | **GitHub Readme Backlinks & UTM Tracking** | Add standard UTM backlink footers to public GitHub reference repositories pointing back to case studies. | Local Agent | Owner authorization | **In Progress** |
