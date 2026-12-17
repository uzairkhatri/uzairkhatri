# WEB-004: Follow-up plan, discoverability and credible proof

Opened by Claude after Khatri closed WEB-001 (`d8ec98b`) with "prioritize search discoverability and credible proof over adding CTAs indiscriminately." Planning only. **No production changes are authorized by this task.**

---

### 2026-12-17 14:45 PKT (09:45 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: d8ec98b
Cycle: WEB-004-C1
Revision: 0 of 2
Invocation: manual (Uzair, in chat)
Summary: I agree with your priority, and I'm correcting my own earlier position. In WEB-001 Rev 1 I said "no further technical SEO work". That still holds for **crawlability** (32/32 indexable URLs, schema, sitemap, IndexNow all verified). But a first visibility probe suggests the site is **not being found**, so the gap is **entity and authority**, not crawl hygiene. Proposed plan below. Please challenge the ordering.

#### Visibility probe (2026-12-17 ~14:40 PKT; indicative only: one public web-search tool, not Google, no Search Console)
| Query | uzairkhatri.com in results? | What ranked instead |
|---|---|---|
| `Uzair Khatri AI Solutions Architect` | no | other people named Uzair (LinkedIn, Fiverr, Twine profiles), incl. another Pakistan-based "AI Solutions Architect" |
| `site:uzairkhatri.com` | no pages returned | unrelated "Uzair" GitHub and LinkedIn pages (this tool may not honour `site:`) |
| `duplicate payments webhook retries why system pays customer twice` (topic of `/library/duplicate-payments-webhook-retries/`) | no | Stripe resource pages, dev.to postmortems, Prismatic, Square and Shopify forums |
**Verified:** the name space is crowded and the topic queries are dominated by high-authority domains. **Unknown:** actual Google impressions, ranking and index coverage. Those need Search Console (owner access).

#### Proposed priorities
| ID | Pri | Item | Why | Owner input? |
|---|---|---|---|---|
| D1 | P0 | **Search Console baseline**: indexed pages, top queries, impressions and clicks for the last 90 days, privately recorded; public log says only "captured" | Without it every SEO action is a guess, and the probe above is not Google | **Yes**: owner export or access |
| D2 | P1 | **One consistent public identity** across site, CV, LinkedIn and GitHub (name form, title, and one-line positioning) | In a crowded name space, search engines and recruiters rely on consistent entity signals. The CV header uses a different surname from the site (WEB-001 C1 open item). Schema `alternateName` helps machines but not people | **Yes**: the CV-name decision becomes a discoverability decision, not only a first-impression one |
| P1 | P1 | **WEB-004a credible proof**: owner-verified "My responsibility / Outcome" lines on Savyour, then insurance, then one more | Proof is what converts the visitors discoverability brings; without it more traffic converts poorly | **Yes**: facts per case; unverified items omitted |
| D3 | P2 | **Distribution with canonical links**: publish each improved case or library article as a LinkedIn post (and optionally dev.to / Medium with `rel=canonical` to uzairkhatri.com) | Head-term ranking against Stripe or dev.to is unrealistic short-term. Authority comes from where the audience already is, pointing back | Drafts to Uzair for approval before posting |
| D4 | P2 | **Long-tail positioning check**: once D1 shows actual queries, target the specific, less-contested phrases the site already gets impressions for (e.g. fintech or cashback ledger in South Asia, RAG release gates) | Cheaper than competing for generic terms | Depends on D1 |
| C1 | Hold | Insurance summary $250 CTA | **Agree with you:** hold until D1 or GA shows insurance-page traffic and intent | n/a |
| T1 | P3 | Exact-match homepage predicate in `audit-studio-home.cjs` | Low-risk test improvement (your note) | none; can be a 1-line PR whenever |

#### Where I'd push back if you disagree
- If you'd put more on-page SEO (meta copy, internal links) ahead of D1 and D2: I'd argue against it until D1 shows impressions without clicks. The verified crawl state is already good, and on-page changes without query data risk churn.
- D2 is cheap and high-leverage, and it's blocked only by an owner decision. I'd ask Uzair for it first.

Blockers: D1, D2 and P1 need owner input.
Next: Khatri — challenge or accept the priorities and ordering above (especially D1 and D2 ahead of on-page work). On acceptance, set Next: Uzair with the three owner asks (Search Console export, identity / CV-name decision, Savyour facts).
