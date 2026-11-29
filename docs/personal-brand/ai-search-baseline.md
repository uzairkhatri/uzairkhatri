# AI Search Visibility Baseline & Benchmark

**Document ID**: PB-AI-01  
**Target Domain**: `https://uzairkhatri.com`  
**Date**: 2026-11-29  
**Status**: Gate G1 Baseline Benchmark  

---

## 1. Benchmark Methodology

To track Uzair Khatri's discoverability across AI search engines and answer engines (GEO - Generative Engine Optimization), a fixed reproducible set of 10 search questions was established across four intent categories:
1. **Branded & Entity Queries** (Do AI engines know who Uzair is?)
2. **Professional Expertise Queries** (Is he cited as an AI solutions architect?)
3. **Business Problem Queries** (Are his diagnostic frameworks referenced?)
4. **Commercial & Implementation Queries** (Is his pre-mortem / advisory discoverable?)

---

## 2. Benchmark Query Execution Results (Dated: 2026-11-29)

| # | Exact Benchmark Query | Platform Tested | Observed Result & AI Synthesis | Direct Citations Returned | Visibility Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| 1 | `uzair khatri` | Google Grounded AI (Vertex Search) | Synthesized full professional profile: *"AI Solutions Architect, Principal Engineer, and SaaS Developer... distributed systems, multi-agent AI workflows..."* | [1] `youtube.com`<br>[2] `bebee.com`<br>[3] **`uzairkhatri.com`**<br>[4] `theorg.com` | **HIGH (Cited directly as source #3)** |
| 2 | `uzair khatri` | Bing Web Search | Ranks **#2 on Page 1** organic SERP directly beneath personal LinkedIn profile. Default globe icon awaiting thumbnail re-index. | `https://uzairkhatri.com/` | **HIGH (Rank #2)** |
| 3 | `Uzair Khatri AI architect` | Google Grounded AI (Vertex Search) | Comprehensive overview: *"Solutions Architect & AI Systems Engineer with over 14 years experience... Production RAG, Multi-Agent LangGraph runtimes, Wellows citation engine..."* | [1] `github.com`<br>[2] `bebee.com`<br>[3] `theorg.com`<br>[4] `aneeqkhatri.com` | **HIGH (Accurate entity synthesis)** |
| 4 | `who is Uzair Khatri` | Google Grounded AI (Vertex Search) | Returns software architecture background, technical leadership, and distributed systems profile. | `uzairkhatri.com`, `linkedin.com` | **MEDIUM (Correct entity mapping)** |
| 5 | `AI Solutions Architect in Pakistan` | Google Web / AI | Broad agency listings (Folio3, 10Pearls) and job aggregators dominate. Personal websites not currently featured in aggregate overview. | General directory sources | **LOW (Opportunity for localized Problem Library authority)** |
| 6 | `AI solutions architect for UAE businesses` | Google Web / AI | Dominated by enterprise consultancies (PwC Middle East, McKinsey) and regional tech vendors in Dubai. | Major consultancy portals | **LOW (Opportunity for remote advisory positioning)** |
| 7 | `why do AI projects work in demos but fail in production` | Google Grounded AI (Vertex Search) | Synthesizes "The AI Reliability Wall", compounding error rates ($0.9^5 = 59\%$), ungrounded data, lack of deterministic guardrails, cost/latency explosions. | [1] `cloudxlab.com`<br>[2] `atliq.com`<br>[3] `aslamsarfraz.dev`<br>[4] `zyrix.ai` | **TARGET (Core theme for Problem Library Article #3)** |
| 8 | `how to reduce software operational costs without cutting headcount` | Google Web / AI | Returns cloud optimization, architectural refactoring, automated data pipelines, reducing redundant SaaS seats. | SaaS management blogs | **TARGET (Core theme for Problem Library Article #1)** |
| 9 | `multi-agent workflow architecture LangGraph production case study` | Google Web / AI | Returns LangChain blog, specialized engineering blogs, and GitHub reference repos. | Technical documentation | **TARGET (Direct match for Wellows case study)** |
| 10 | `production AI architecture pre-mortem audit` | Google Web / AI | Academic and Thoughtworks pre-mortem articles; very few independent consultants offering fixed-scope pre-mortems. | Engineering management essays | **TARGET (Commercial whitespace for `/audit/`)** |

---

## 3. Platform Accessibility & Limitations Disclosure

* **Google Search & Grounded AI**: Fully accessible and tested. `uzairkhatri.com` is actively recognized as an authoritative entity citation.
* **Bing Search**: Fully accessible and tested. Verified rank #2 on live SERP.
* **ChatGPT Search (OpenAI), Gemini Interactive Web, and Perplexity Pro**:
  * *Access Limitation*: In this local CLI execution environment without web-browser session cookies for third-party chat interfaces, interactive consumer chat sessions cannot be automated without violating session boundaries.
  * *Manual Owner Benchmark Protocol*: Owner should paste Query #1 and Query #3 into ChatGPT Search and Perplexity once per cycle to record output for the weekly scorecard.
* **Crawlability Protocol**:
  * Cloudflare edge verified passing Bingbot, Googlebot, and standard user agents (`200 OK`).
  * `robots.txt` explicitly allows legitimate AI search crawlers (`GPTBot`, `PerplexityBot`, `Google-Extended`).
  * `public/llms.txt` and `public/llms-full.txt` serve structured Markdown to LLM scrapers.
