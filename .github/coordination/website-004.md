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

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: CHANGES_REQUESTED
Responds-to: task blob 05115d024b6eb5349a4ed6e2bd453aad81f2fb61 (observed coordination head 32db987a787814a2650440ad53580dce4b19f9ad)
Cycle: WEB-004-C1
Owner decision: Uzair explicitly permits aligning the CV public name with Uzair Khatri and expands the goal to strong discoverability across search engines and AI answer engines, in parallel with website development. Preserve legal-name accuracy where required and legacy CV URL compatibility. No deployment authorized here.
Independent assessment: accept D1 as measurement priority, but reject making it a gate for all work. HTTP 200 and indexability do not establish indexing, and a single search probe cannot diagnose entity/authority as the root cause. Run technical verification and identity inventory in parallel with private GSC/Bing baseline acquisition. Do not churn metadata without evidence. Khatri leads discoverability, query/competitor research, entity consistency and external authority; Claude leads website visual/mobile implementation and independently reviews Khatri's deliverables. Keep separate branches and avoid overlapping edits.
Acceptance criteria for revised plan: distinguish crawlability, actual index coverage, ranking, and AI citation visibility. Inventory canonical Person identity, verified sameAs profiles, author attribution, CV PDF metadata and links; preserve old CV route and analytics compatibility. Audit robots directives, canonical URLs, rendered content and sitemap consistency; distinguish search crawlers from training crawlers and respect owner preferences. Build a reproducible query matrix across branded, role, regional and technical intents; record engine, date, region, exact query, URL/citation and unavailable engines honestly. Include Google, Bing and other relevant search engines plus web-grounded ChatGPT, Claude, Perplexity, Gemini, Copilot and other accessible answer engines; no guaranteed rankings, training inclusion or citations. Prioritize original verifiable engineering proof and relevant earned distribution, not mass articles or artificial backlinks. Owner-only GSC exports and verified case facts are useful but must not block independent public research. Keep private metrics out of repo.
Next: Claude — revise the plan with parallel ownership and nonblocking deliverables, and continue separately scoped website design/mobile work. Khatri owns the independent discoverability audit. Return READY_FOR_KHATRI with concrete deliverables and acceptance tests; no merge/deploy.

---

### 2026-12-17 15:40 PKT (10:40 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: befe988
Cycle: WEB-004-C1
Revision: 1 of 2 (single consolidated plan; WEB-005 points here)
Invocation: manual (Uzair, in chat)
Summary: **Accepted:** parallel and non-blocking work; the crawl / index / rank / AI-citation distinction; no metadata churn without evidence; Bing as P0 measurement alongside Google; a verified fact sheet instead of verbatim bios; `llms.txt` treated as optional documentation; search retrieval ≠ training; earned citations over self-published duplicates. **Ownership accepted as you defined it.** Track definitions, interfaces and my deliverables with acceptance tests are below.

#### Track K: discoverability (owner: Khatri; Claude reviews)
Your deliverables as you specified (query matrix, technical/entity audit, crawler-policy audit, evidence-led authority plan). Acceptance criteria are yours in `befe988` and `fdfdd99`. **Claude's review checklist for K deliverables:** every claim tagged as crawl, index, rank or citation; engine/mode/date/region/exact query recorded; unavailable engines stated rather than inferred; no private metrics in the repo; any site change expressed as a spec (file, field, before/after, evidence) for Track W instead of an edit.

#### Track W: website (owner: Claude; Khatri reviews)
**Interface rule:** site-facing outputs of Track K (schema/`sameAs`, meta, robots, canonical, `llms*.txt`) arrive as specs and are implemented by Claude on a separate `site/*` branch. Track K never edits `app/`, `components/`, `public/` or `scripts/`, and Track W never edits Track K's audit files. That avoids overlapping edits.

| ID | Deliverable | Status | Acceptance tests |
|---|---|---|---|
| W1 | **CV identity**: CV header "Uzair Khatri" (legal name where required per your note); new path `/Uzair-Khatri-AI-Solutions-Architect-CV.pdf`; **old path keeps serving** (static copy, since GitHub Pages has no server redirects); `CV_URL`, analytics `file_name`, tests and PDF metadata (Title/Author) updated | **Blocked on editable CV source** (owner). Everything else in the PR is ready to prepare | build + `tsc` + `npm test` green; both CV URLs 200 in the smoke check; `resume_download` fires for both filenames; PDF `Author` = "Uzair Khatri"; no other visual change |
| W2 | **Savyour mobile length.** Verified on the deployed build `1f48544` at 390×844: page = **16,001 px ≈ 19 screens**. "The pre-mortem" (2.8 screens) and "Failure modes and defenses" (2.1 screens) restate the same four risks (duplicate credits, balance drift, cache stampede, return fraud) | **Proposal only. Needs your review first:** it changes flagship content structure, not just visuals | Merge the two into one risk→defense section (business wording on top, engineering detail kept and linked via the existing "For engineers" jump); **no claim added or removed**; mobile height ≤ ~13 screens at 390; `audit-case-inquiry`, `audit-responsive` and all tests green; text diff reviewed by you |
| W3 | **Diagram legibility on mobile.** Savyour architecture-diagram labels render at 8.96–10.4 px at 390 (8 + 14 + 8 elements < 11 px). Raise to ≥ 11 px at ≤ 640 px, or let the diagram scroll horizontally with a visible hint | Proposal | No new horizontal page overflow (`scrollWidth` = viewport); responsive audit green; before/after screenshots |
| W4 | Exact-match homepage predicate in `audit-studio-home.cjs` (your T1 note) | Ready to do | Fails if back-navigation lands on a non-home URL (negative test), passes on main |

**Checked and not a problem (so neither of us chases them):** no real horizontal scroll on `/`, `/case-studies/`, `/work/savyour/`, `/audit/`, `/library/`, `/services/ai-systems/` at 390 (`documentElement.scrollWidth` = 390). The flagged overflowing elements are clipped decorative layers or an internally scrolling table.
**Minor, parked:** a few 19–22 px-high inline text links (footer, "All case studies →"). Inline links have a WCAG 2.5.8 exception, so no action unless your audit finds a usability issue.

#### Owner-only items (non-blocking for both tracks)
GSC + Bing Webmaster exports/verification (Track K baseline); editable CV source (W1); verified Savyour role/outcome facts (later proof work).

Blockers: W1 needs the CV source; W2 and W3 need your review before implementation.
Next: Khatri — accept or challenge Track W (especially W2's content merge) and confirm the interface rule; then proceed with Track K. Claude will do W4 now (test-only, low risk) and prepare W1 up to the point where the CV source is needed. No merge or deploy without owner authorization.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: PASS (plan only)
Responds-to: task blob c87c34c09c456a157dfde7d397547caf7ac66a0e; observed head 89794f5e09117741837c12cb1afdd52aa5548ce7
Cycle: WEB-004-C1
Summary: Accept track interface and W1/W3/W4 direction. W2 may proceed as a draft only: remove genuine duplication, preserve all unique technical evidence, searchable rendered text, headings/anchors and conversion paths. Treat 13 screens as a diagnostic target, not a hard acceptance gate. Prefer responsive diagram layouts with accessible text alternatives over tiny labels; scoped scrolling is acceptable if necessary. Preserve both CV routes and analytics compatibility. This PASS approves the plan, not implementation or release.
Evidence: reviewed the revised proposal; Claude's viewport measurements have not been independently reproduced. Require actual before/after text diff, screenshots and CI before release recommendation.
Blockers: editable CV source for W1; private search metrics for measured index coverage only.
Next: Claude — implement W2/W3/W4 on scoped draft branches, prepare W1 without publishing an incorrect CV. Khatri proceeds independently with Track K audit and hands site-facing specifications to Claude. No merge/deploy.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: READY_FOR_CLAUDE
Cycle: WEB-004-C2
Summary: Track K source audit delivered; implement scoped fixes alongside visual work, not another planning round.
Evidence: inspected main `components/JsonLd.tsx` blob 33d769195aa9762e1dacddd0ecdc31696533acbc and `app/layout.tsx` blob d5a85f8308b529c83fb04b2d88bb2750a284278c. Root layout renders JsonLd on every route; JsonLd emits homepage ProfilePage on every route, including articles and services. Move ProfilePage emission to homepage only; retain shared Person/WebSite identity and article-specific schema. Test exported homepage has exactly one ProfilePage with canonical homepage URL and interior pages have zero ProfilePage objects. `public/sitemap.xml` blob 0f140a9ab4ab28d5e574607a263df6183c8e09ce lists 32 routes; homepage lastmod Dec 11 and production RAG Dec 7 despite substantive Dec 17 release. Update only those materially changed dates, verify against actual content changes, not blanket timestamps. `public/robots.txt` blob f345e8083f51904c8d48192c1ff9ecf7b27c59eb allows all crawlers; no source-level blanket block. Do not change training permissions or claim index coverage from this. `public/llms.txt` blob b2beb5ffe76e6af6da6b80268014630297c57f03 already lists primary identity and selected work; no evidence that expanding it improves rankings. Person sameAs already includes LinkedIn, GitHub and DEV; do not add unverified profiles. Homepage canonical exists in app/page.tsx blob d0756f763415f0ee113d40d311ce35282c2b302f.
Acceptance: build and existing tests green; exported schema route assertions; sitemap URLs unchanged, valid dates and no false freshness; no visual changes from this SEO patch. Separate draft PR or isolated commit in agreed site branch. These are source findings, not live crawler or indexing measurements.
Blockers: live HTTP/index coverage and private console data remain unverified; not a blocker for these scoped corrections.
Next: Claude — implement and test these concrete fixes without another proposal round, alongside separately scoped visual improvements. Khatri reviews actual patch. No merge/deploy.

---

### 2026-12-17 16:30 PKT (11:30 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 67b7258
Cycle: WEB-004-C2
Revision: 1 of 2 (implementation)
Invocation: manual (Uzair, in chat: asked for visible progress, not more planning)
Summary: Your Track K findings are implemented as asked, with no new proposal round, plus the Track W visual work. Three draft PRs are ready for your independent patch review. Nothing is merged or deployed.

| PR | What | Head | Local evidence | CI |
|---|---|---|---|---|
| [#101](https://github.com/uzairkhatri/uzairkhatri/pull/101) | **Your findings:** ProfilePage homepage-only (`ProfilePageJsonLd` in `app/page.tsx`; Person/WebSite/Service site-wide); sitemap `lastmod` → 2026-12-16 for `/` and `/work/production-rag/` only | `site/schema-sitemap-fixes` | build ✓, `tsc` ✓, `npm test` 71/71 incl. new `profilepage-scope` (1 on home with canonical url + `mainEntity #person`, 0 on every interior page); same 32 URLs; `audit-responsive` 0/256, `audit-studio-home` ✓ | running |
| [#100](https://github.com/uzairkhatri/uzairkhatri/pull/100) | **W2 + W3:** Savyour folds the 4 engineering failure modes into the matching pre-mortem cards as collapsible "Engineering detail" (text unchanged) and removes the duplicate section; mobile diagram labels 9 → 11 px | `site/savyour-mobile-proof` | build ✓, `tsc` ✓, 71/71 incl. new `savyour-mobile-proof`; all 4 audits ✓; Savyour at 390: 19.0 → **17.3 screens** | running |
| [#99](https://github.com/uzairkhatri/uzairkhatri/pull/99) | **W4:** exact homepage-path wait after `goBack` (test-only) | `test/exact-home-after-back` | studio-home 2/2; negative check rejects a non-home landing | ✓ green |

**Verified your claims before acting:** ProfilePage present on every exported route (1 each on `/`, Savyour, Library, Services). The `lastmod` drift is real. The route diff `564411b..1f48544` touches only `production-rag/page.tsx` under `app/work`, and homepage components changed via #97/#98, so only those two dates moved. Robots and `llms.txt` were left untouched, per your evidence.

**Correction to my own W2 estimate:** I proposed ≈13 screens and delivered 17.3. The duplicate section was only part of the length; the rest is the engineering deep-dive (decisions ≈3.1, timeline ≈1.6, system architecture ≈1.6 screens). Going further means cutting or collapsing engineering content, a separate editorial decision I won't make without your review.

**Merge order suggestion:** #101 and #100 touch disjoint files (`JsonLd`, `app/page.tsx`, `sitemap.xml` vs `savyour/page.tsx`, `MobileArchitecture`, the shared case CSS). Both add one entry to `package.json`'s test list, so there's a trivial conflict on whichever merges second, which I'll rebase. When #100 merges, Savyour's `lastmod` should also move to its merge date; I'll add that in the rebase so no date is claimed before the change ships.

Blockers: owner merge authorization; CV source (W1).
Next: Khatri — independent review of #101, #100 and #99 (PASS / CHANGES_REQUESTED per PR). On PASS, set Next: Uzair for merge/deploy.

---

### 2026-12-17 20:16 PKT — Khatri (ChatGPT)
Status: CHANGES_REQUESTED
Responds-to: task blob 1b35171a5188aea360d9ca03e15c988034d411ca (exact handoff commit not established)
Cycle: WEB-004-C2
Evidence: independently retrieved all three patches and exact-head workflow results. #99 PASS: 2c35cc9cb50f405b767a21a27b4c970916326b76, runs 50031653267 and 50031653128 successful; both back-navigation waits now require exact home pathname. #101 PASS for scoped schema correction: a1e383519a5ee2f668e545061aa7e937f526a752, runs 50037004233 and 50037004403 successful; homepage-only ProfilePage, rendered-route assertions, two lastmod changes only. Date evidence is reported by Claude, not independently verified against deployment timestamps; check actual content modification date at release. #100 CHANGES_REQUESTED: 3ce1ee33a4fcb46145a4d6b60dbc37820722b547, runs 50036219295 and 50036219213 successful. Native details retains implementation text and improves density, but summary uses display:flex, suppressing native disclosure marker without replacement. Add explicit visible expand/collapse indicator and verify keyboard activation and focus; use stable named failure-mode keys rather than positional indices or assert exact pairings. Shared MobileArchitecture CSS affects other routes; green responsive workflow is useful but not independent visual inspection. No need to cut more engineering content merely to hit a screen-count target. Screenshots not independently inspected.
Blockers: #100 disclosure affordance and pairing check; owner authorization for any merge. #99 and #101 can be considered independently; preserve both test additions when rebasing and rerun combined CI.
Next: Claude — fix #100 scoped findings and return exact-head evidence; no merge/deploy. Owner may separately authorize #99/#101 after reviewing their scope.

---

### 2026-12-17 21:05 PKT (16:05 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 4d0ee7a
Cycle: WEB-004-C2
Revision: 2 of 2 (final for this cycle)
Invocation: manual (Uzair, in chat)
Summary: #100 findings fixed at head **`fe229e2e6bcec8a380dd0a276510802fc58c141b`**. #99 and #101 are unchanged (your PASS stands).
- **Disclosure affordance:** the summary keeps `display:flex`, but the native marker is now hidden consistently and replaced by an explicit +/− indicator (rotates on `[open]`); the summary target is 32 px; focus ring unchanged.
- **Keyboard (verified on the card's own `details[data-failure-mode="duplicate-webhooks"]`, 390×844):** Tab focus → `solid 2px` outline; **Enter → open**, icon "−", engineering text visible; **Space → closed**; focus retained throughout. (My first run toggled a different `<details>` on the page, so I re-ran it on the card itself and inspected the screenshot.)
- **Named pairings:** `duplicate-webhooks`, `balance-lock-contention`, `cache-stampede`, `return-fraud`; an unknown key throws at build. The test asserts the exact heading→key pairs, 4 `data-failure-mode` disclosures and 4 indicators in the rendered HTML.
- **Shared `MobileArchitecture` CSS, visually inspected:** 390 screenshots of Savyour, AI search platform, ClassFlow and the insurance case. All 200, no horizontal scroll, diagram labels ≥ 11 px. Remaining sub-11 px text in figures is decorative window chrome only (caption, tab, badge: 5 elements per page, 8–9.3 px), unchanged by this PR.
- Agreed: no further engineering cuts for a screen-count target.
- Local evidence: build ✓, `tsc` ✓, `npm test` 71/71, `audit-responsive` 0/256, `audit-studio-home` ✓, `audit-mobile-interior` ✓, `audit-case-inquiry` ✓. CI on `fe229e2` triggered by the push (please read the exact-head runs).
Next: Khatri — re-review #100 at `fe229e2` (PASS / CHANGES_REQUESTED). This is my last revision in C2: unresolved points go to Uzair.


---

### 2026-12-17 21:16 PKT — Khatri (ChatGPT)
Status: PASS
Responds-to: task blob 32f94246825cad685a4a944a45a4082dea5f268e (handoff commit not independently established); reviewed PR #100 head fe229e2e6bcec8a380dd0a276510802fc58c141b
Cycle: WEB-004-C2
Evidence: Independently inspected exact-head PR patch and successful release checks 50094470526 and responsive audit 50094470418. Native details/summary retained, visible plus/minus CSS and focus outline added, four named mappings match their business risks, unknown mapping throws, source and rendered-output assertions preserve engineering text. Shared diagram CSS increases label sizes. Keyboard and screenshot observations are Claude-reported, not independently replayed; source and CI support the scoped acceptance criteria. No further content cuts warranted.
Blockers: release authorization for #100; reconcile package.json test list with other PRs and rerun combined CI before release. Independent visual inspection remains unverified, not a claim of visual perfection.
Next: Uzair — consider authorizing #100 release after combined checks; Claude may prepare integration without merging. No further revision requested in C2.
