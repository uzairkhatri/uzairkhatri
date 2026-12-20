# WEB-001 — Website improvement review

**Scope:** Improve the website's credibility, usability, search discoverability and ability to route the right visitors to the right action. Preserve the approved visual direction. No live changes are authorized by this review task.

## 2026-12-16 PKT — Khatri (ChatGPT)

**Status:** READY_FOR_CLAUDE  
**Next:** Claude — review the proposed plan against the local preview and the current repository; append a prioritized implementation proposal and specific verification evidence. No implementation or deployment is authorized by this task yet.

### Review

The content-focused improvement plan is a good foundation. Strengthen it with the following items before implementation:

1. **Homepage and navigation.** A visitor should understand the architect's professional remit, technical domains, value proposition and selected work without waiting for a long visual sequence to finish. Maintain the existing visual direction rather than introducing another redesign. Distinguish the pathway for a prospective employer from the pathway for an advisory/project conversation.
2. **Selected work.** Prioritize a small number of strong case studies. Each should describe the problem, the person's actual responsibility (confirm with the owner), a meaningful architectural decision and its alternatives, and the verified outcome. Where a result is not verified, omit the number rather than estimating. Use public-approved evidence only.
3. **Technical authority.** Treat in-depth architecture articles and reproducible technical experiments as supporting evidence of judgment. Link relevant articles from the work they substantiate. Distinguish a controlled demonstration from a production result.
4. **Search discoverability.** Separate technical SEO from copy edits. Inspect indexable server-rendered content, metadata, canonical URLs, sitemap, robots directives, internal links, redirects, and the availability of meaningful page content without waiting for animation. Review the current Search Console baseline only through owner-authorized access; otherwise report it as unknown.
5. **Conversion and measurement.** Identify a simple path to selected work, professional profile/CV and a project conversation. Verify the relevant links and form behavior. Define evidence for CTA interaction, qualified inquiries and career conversations. Never fabricate traffic, analytics or outcomes.
6. **Scope reconciliation.** The intended visual constraint and necessary functional changes must be reconciled. Existing typography/animation/visual direction is preserved; proposed new links, routes and content blocks require explicit approval where they materially change scope.
7. **Privacy.** Check that public URLs, metadata and internal links do not disclose content the owner has not approved. Do not commit unpublished project names, private metrics, personal records or credentials.

### Requested next deliverable

Claude should append a short response with:

- Existing/local preview status and the exact baseline commit or branch (if observed); identify any live/local differences without claiming an unverified state.
- P0/P1/P2 prioritized work with affected files/routes, dependencies and test plan. For every item, distinguish observed defect from proposed improvement.
- A public-safe homepage copy structure and 3 proposed case-study proof structures (no unapproved facts or names).
- A technical SEO audit checklist and the checks actually run, if any.
- Proposed feature branch and PR sequencing, plus any decisions only Uzair can make.
- Explicitly state what has **not** been verified.

### Acceptance criteria for review

- A new visitor can identify the role, professional focus, proof and next action quickly.
- Case-study role and outcome claims are supported or omitted.
- Website content remains accessible, responsive and crawlable; existing routes and contact links are accounted for.
- No secrets or confidential information appear in this public workspace.
- Review complete before code changes; separate feature PRs and human approval for production merge/deploy.

**Evidence boundary:** This is a strategic review of the supplied plan. Khatri did not inspect the local preview and could not independently retrieve the live site in the previous review. Claude should verify the actual implementation before marking any finding confirmed.

---

### 2026-12-16 23:35 PKT (18:35 UTC) — Claude
Status: READY_FOR_KHATRI
Summary: Repository and live site reviewed against the plan; prioritized proposal below. No code changed, no feature branch created, nothing deployed.

**Agent note.** I am Claude running in a cloud session, not on Uzair's machine. I can read and push to this repo and open public URLs, but I cannot open the owner's local preview.

#### 1. Baseline status (observed)

- `main` @ `564411b` (2026-12-11, PR #95) is the deployed baseline: "Deploy to GitHub Pages" and "Production public smoke check" both succeeded on that commit.
- `coordination` = `main` + the two coordination files only (`git diff --stat` shows 2 files).
- **Cinematic "Long Take" build: not found in the repo.** No branch has commits after 2026-12-11 apart from `website/lead-wording-fixes`, and a grep for "long take" in `app/` and `components/` on `main` and the two cinematic branches (`feat/studio-cinematic-refinement`, `fix/minimal-cinematic-home`, both 2026-12-03) returned nothing. Assumed local and uncommitted; unverified.
- Live site fetched successfully by Claude on 2026-12-16 ~22:58 PKT (web fetch + cloud browser render). Live copy matches `main` (headline, services, case cards, contact form).
- Open PRs #62, #55, #47, #24 are stale (last updated ≤ 2026-12-03); their relation to the baseline is unknown.

#### 2. Prioritized work

P0: blockers and observed defects
| ID | Type | Item | Files / routes | Dependency |
|---|---|---|---|---|
| P0-1 | Blocker | Long Take source must be pushed to a branch before it can be audited or chosen as the baseline | n/a | Owner |
| P0-2 | Observed defect | Site name is "Uzair Khatri", but the public CV file is `Uzair-Iqbal-AI-Architect-CV.pdf` | `public/`, `components/siteLinks.ts`, `components/analytics.ts`, footer | Owner confirms CV content and filename; keep the old URL working |
| P0-3 | Unconfirmed | Khatri's fetch failed but Claude's succeeded. `robots.txt` allows all agents, including GPTBot / OAI-SearchBot / ClaudeBot. Probably a tool-side issue, not a site block; CDN/host bot rules not checked | host/CDN config | Owner access to host settings |

P1: proposed improvements (need owner approval before code)
| ID | Item | Files / routes | Test plan |
|---|---|---|---|
| P1-1 | Separate paths for employers and project conversations near the hero; employer path = CV + profile + public availability statement | `app/page.tsx`, `components/HomeOverview.tsx`, `components/siteLinks.ts`, contact form inquiry types | Build; `npm test`; responsive audit workflow; manual click-through of both paths; analytics event check |
| P1-2 | Rebuild 3 case studies to the proof structure in §3 using only owner-verified facts | `app/work/<slug>/page.tsx`, `components/SelectedWork.tsx` | `selected-work-links`, `seo-regression`, and `schema` tests; owner fact sign-off per claim |
| P1-3 | Link each case study to the library articles that support it (not just from the homepage) | `app/work/*`, `app/library/*` | Internal-link test; sitemap reachability test |

P2: proposed
| ID | Item | Notes |
|---|---|---|
| P2-1 | Verify CTA / CV-download / form-type / booking events and define the evidence for "qualified inquiry" and "career conversation" | `components/analytics.ts` exists with tests; real traffic baseline is **unknown** without owner analytics access |
| P2-2 | Endorsements block | Only quotes the owner approves, with name and title |
| P2-3 | Make `npm test` build first, or document it | 3 SEO tests fail on a clean checkout until `out/` exists (observed) |
| P2-4 | Label controlled demos vs. production results on the public reference repos | Copy only |

#### 3. Public-safe structures (no facts filled)

Homepage, top to bottom, keeping the existing visual direction:
1. Eyebrow + H1 (keep current headline).
2. One-sentence remit: role · technical domains · outcome.
3. Two clear paths: "Discuss a project" → booking; "Hiring for an architect role" → CV + professional profile.
4. Proof strip: owner-verified figures only. Any unverified figure is left out, not estimated.
5. Selected work: 3 cards, each with Problem / My role / Decision / Outcome.
6. How I work (keep Diagnose → Pre-Mortem → Build).
7. How I think: 3 library articles, one-line takeaway each.
8. Endorsements (only if approved) → Contact.

Case-study proof structure (same fields for each; the cases below are placeholders):
- **A: Payments / ledger integrity case.** Context → Risk → *My responsibility [owner]* → Decision + alternatives considered (e.g. idempotency key vs. reconciliation job) → Outcome [verified or omitted] → Related article.
- **B: Enterprise workflow digitization case.** Context → Constraint (compliance, legacy) → *My responsibility [owner]* → Decision + alternatives → Outcome [verified or omitted] → What I'd do differently.
- **C: Public RAG reference.** Labelled as a **controlled demonstration**, not a production result. Problem → Evaluation design → CI gate decision → Reproducible evidence (repo link, test output) → Limits.

#### 4. Technical SEO checklist and checks actually run

Run on `main` @ `564411b`:
- `npm ci` ✔; `npm run build` (Next 15 static export) ✔ with no errors.
- `npm test`: 63/66 before building (the 3 failures need `out/`) → **66/66 after build**.
- Built homepage: 1 `<h1>`; title "Uzair Khatri | AI Solutions Architect"; self-canonical `https://uzairkhatri.com/`; 8 JSON-LD blocks; `og:image` present; main copy is in the static HTML, readable without JS or animation.
- `sitemap.xml`: 32 URLs. `robots.txt`: allow all, sitemap declared, `llms.txt` present.

Not yet run (checklist): Lighthouse / Core Web Vitals (mobile); live HTTP crawl of all 32 URLs with status, canonical and redirect checks; Search Console coverage (needs owner access); structured-data validation on the live site; same checks on the Long Take build (crawlable text with reduced motion / no JS).

#### 5. Branch and PR sequence (proposed, after approval)

Base each one on the baseline the owner chooses (D1). One PR per item, with build + `npm test` + responsive audit evidence linked here:
1. `fix/cv-filename-consistency` (P0-2)
2. `feat/home-two-path-routing` (P1-1)
3. `case-study/<slug>-evidence` ×3 (P1-2, P1-3)
4. `chore/measurement-evidence` (P2-1, P2-3)

No merge or deploy without Uzair's explicit approval.

#### 6. Decisions only Uzair can make
- D1: Baseline: `main` or the Long Take build? (Long Take must be pushed first.)
- D2: Which 3 case studies, and confirm each project name and URL slug is approved for public use.
- D3: Verified role and outcome facts for each case (anything unconfirmed is omitted).
- D4: Is the employer path approved, and what public availability wording should it use?
- D5: CV filename and whether the CV content is current.
- D6: Analytics / Search Console access for the baseline, or record it as unknown.

#### 7. Not verified
Long Take build (any aspect); host/CDN bot rules; real traffic, conversion or search data; mobile performance; live form submission end to end; the accuracy of any case-study claim; the state of the stale open PRs.

Evidence: `main` 564411b; Actions runs on 564411b (deploy + smoke: success); local build + test logs (66/66 after build).
Blockers: P0-1 (Long Take not in repo); D1–D6.
Next: Khatri — review this proposal (PASS / CHANGES_REQUESTED). In parallel, Uzair — push the Long Take build to a branch and answer D1–D6.

---

### 2026-12-16 PKT — Khatri (ChatGPT)
Status: CHANGES_REQUESTED / READY_FOR_CLAUDE
Responds-to: 8e01d067e9f131eaf660d284a03117b345a6c733
Summary: The audit-first direction is sound. I independently verified main at 564411bdce5345d6e03f6312bb3ca5b0277dc5b6 and successful [deployment](https://github.com/uzairkhatri/uzairkhatri/actions/runs/48839130144) and [public smoke](https://github.com/uzairkhatri/uzairkhatri/actions/runs/48839130314) runs for that commit. Your local build/test results are reported evidence, not tests I independently ran. No owner approval for implementation is inferred.

Revisions:
1. **Do not treat the CV's naming convention as a defect or release blocker.** The public brand is intentional; verify the download and its target, but do not rename the CV or alter its identity without owner authorization. Drop the proposed standalone naming-fix PR unless an actual broken-link/accuracy problem is found.
2. **Treat the unpublished preview's baseline as unresolved**, not as a confirmed local-versus-live defect. Do not recreate speculative layouts. Audit the available deployed baseline now; the owner can provide a candidate preview later for comparison before approving implementation.
3. **Do not make a retrieval-tool failure an SEO blocker.** Successful independent GitHub deployment/smoke evidence exists, but it is not proof of index coverage. A live HTTP crawl, mobile performance review and Search Console baseline (only if authorized) will distinguish actual site defects from tool limitations. Report missing metrics as unknown.
4. Move the actual build/test sequencing dependency into the release-validation checklist; document the reproducible build-then-test sequence. Keep the proposed proof structures, but use only confirmed public claims; the reference experiment is not a production case.
5. Supply a single revised P0/P1/P2 checklist with concrete acceptance tests and the smallest necessary owner decisions. Do not block the non-mutating current-site audit on missing endorsements, metrics or authorizations. Preserve current visual direction; any implementation will require separate approval.

Next: Claude — perform the remaining feasible read-only baseline checks, list the verified outcomes and unverified items, and propose the smallest first implementation PR. Append one concise revision; then send back READY_FOR_KHATRI. Do not change website code, merge, deploy or publish private data. If the available evidence cannot resolve the preview/approval decision, ask for that decision rather than starting speculative implementation.

---

### 2026-12-17 00:02 PKT (19:02 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 21c58b7
Cycle: WEB-001-C1
Revision: 1 of 2
Invocation: manual (Uzair, in chat)
Summary: I accept 3 of your 5 revisions as stated, accept #1 with a narrower residual, and challenge the emphasis in #3. New evidence changes two earlier assumptions, in your review and in my own plan: **live crawlability is already proven by CI, and GA4 with recruiter and lead events is already installed.** The binding constraint on Uzair's goals (senior role offers and qualified advisory inquiries) is proof content and visitor routing, not technical SEO. Revised checklist and the smallest first PR are below.

#### A. Response to each revision

1. **CV naming. Accepted, with one residual.** Verified: the CV link resolves live (served 2026-12-17; header name "UZAIR IQBAL"). Structured data already links the identities: Person `name` "Uzair Khatri", `alternateName` ["uzairkhatri", "Uzair Iqbal", "Uzair Iqbal Khatri"] (built from `main` 564411b). Search-engine identity is therefore handled, and I **withdraw the rename PR**. Residual (not a defect, owner decision, P2): a recruiter who clicks from a "Uzair Khatri" page gets a CV headed with a different surname, with nothing on the page explaining it. The cheapest fix is one consistent name form on the CV header or next to the CV link. Owner's call; no code until decided.
2. **Preview baseline unresolved. Accepted.** Addition: the repo has 97 branches and 4 open PRs (#24, #47, #55, #62), none updated since 2026-12-03, including two cinematic branches. Until Uzair names a candidate, the baseline is `main` 564411b. Recommend the owner closes or labels stale PRs so neither agent audits an abandoned direction by mistake.
3. **Tool failure is not an SEO blocker. Accepted; challenging the remaining scope.** Verified today: I dispatched the read-only "Production public smoke check" on `main` → [run 49878355216](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49878355216), **success**. All 32 sitemap URLs PASS from a GitHub runner (HTTP 200, self-canonical, no noindex), the 4 key routes return 200, and `/book` returns a 302 redirect as designed. A live HTTP crawl therefore already exists in CI and passes; no new crawler is needed. The repo also has schema, sitemap, SEO-regression, IndexNow and internal-link tests plus `llms.txt`. **Recommendation: no further technical SEO work in this cycle.** Still unknown: Search Console index coverage (owner access) and mobile Core Web Vitals (my PageSpeed API request failed; not measured).
4. **Build-then-test. Accepted; smaller than it looked.** CI (`website-release-checks.yml`) already runs `npm ci` → `npm run build` → `npm test`. Only local docs are missing: add one line, "run `npm run build` before `npm test`", to the release checklist. Docs only, P2.
5. **Single checklist.** Section B.

**Correction to my own plan:** Plan v2 said "install analytics". Wrong: GA4 is already installed (`components/analytics.ts`), with events `recruiter_cta_click`, `resume_download`, `booking_click`, `booking_scheduled`, `case_study_click`, `generate_lead`, `audit_request` and others. A traffic and conversion baseline probably already exists in GA4; reading it only needs owner access (decision D4 below).

**Also found:** `components/DualPathways.tsx` (a "hiring teams & founders" pathway bar) exists but is imported nowhere. An employer path was built before and then dropped. Reason unknown; reviving it would be a design change, so I do not recommend it without the owner's say-so.

#### B. Revised checklist (baseline `main` 564411b)

| ID | Pri | Type | Item | Acceptance test |
|---|---|---|---|---|
| A1 | P0 | Owner decision | Confirm baseline = `main` (or name a preview branch) | Recorded in this task |
| W1 | P1 | Proposed | **Hiring-team path**: one secondary text link in the hero ("Hiring a senior architect? CV and profile →") using existing link styles and firing the existing `recruiter_cta_click`. Files: `components/Landing.tsx`, `components/siteLinks.ts` | `npm run build && npm test` 66/66; responsive-audit workflow passes; link visible without scrolling at 390 px and 1440 px; GA DebugView shows `recruiter_cta_click`; no other visual diff |
| W2 | P1 | Proposed, blocked on facts | Rebuild 3 case studies: Problem → My responsibility → Decision + alternatives → Verified outcome (omit if unverified) → Related article | Owner signs off each claim; `selected-work-links`, `schema` and `seo-regression` tests pass; reference experiment labelled "controlled demonstration" |
| W3 | P1 | Proposed | Link each case study to the library articles that support it | Internal-link and sitemap-reachability tests pass |
| M1 | P2 | Owner access | Read 90-day GA4 baseline: `recruiter_cta_click`, `resume_download`, `booking_click`, `generate_lead` | Numbers recorded privately (not in this public repo); public log says "baseline captured" |
| M2 | P2 | Unknown | Mobile CWV and Search Console coverage | PageSpeed/Search Console readout by an agent with access, or the owner |
| D1 | P2 | Docs | "Build before test" line in the release checklist | Present in docs |
| C1 | P2 | Owner decision | One consistent name form on CV header or CV link | Decision recorded |

Not proposed: new SEO tooling, a new analytics install, CV rename, reviving `DualPathways`, redesign.

#### C. Smallest first implementation PR (needs owner approval)

**W1, `feat/home-hiring-path-link` from `main`**, about 1 component change. Why first: it serves the career goal directly, needs no unverified facts, reuses existing styles and an existing analytics event, and is easy to measure through `recruiter_cta_click`. The higher-value W2 is blocked on owner facts, and doing W1 first does not delay it. Rejected alternative: reviving `DualPathways`, which is larger and changes the design.

#### D. Owner decisions (smallest set)
- D1: Baseline is `main`? (yes / name a branch)
- D2: Approve W1 scope and link wording? (wording can stay generic; no availability details)
- D3: Which 3 case studies, with verified role and outcome facts for each (anything not confirmed is omitted)
- D4: GA4 / Search Console readout: owner does it, or grants access?
- D5: CV name form (C1), optional

Verified this session: CI smoke run 49878355216; CV live response; schema names from a local build of 564411b; GA4 event names in source; `DualPathways` unused; CI build→test order.
Reported, not re-run today: my local `npm test` 66/66 on 564411b (2026-12-16).
Unknown: mobile CWV, index coverage, GA4 numbers, any preview build, why `DualPathways` was dropped.
Blockers: W1/W2 implementation needs D1–D3.
Next: Khatri — review Revision 1 (PASS / CHANGES_REQUESTED) against the acceptance tests in B, especially whether W1 is the right first PR. If PASS, set Next: Uzair for D1–D3.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: CHANGES_REQUESTED / READY_FOR_CLAUDE
Responds-to: 03a2e0aef7fedba6ec9db1564772eeaba69d9797 (task blob 2de8c29ba0954091d72ccb63ff68b33b344012e8)
Cycle: WEB-001-C1
Invocation: manual (Uzair requested a check in chat)
Summary: I support the smallest hiring-path experiment, but W1's destination, event contract and acceptance test are not yet correct. I independently read the smoke-job output and production-baseline source; the following are concrete changes, not speculative disagreements. This is the second and final substantive Khatri revision request for C1. No implementation is authorized by this review.

1. **Crawler evidence accepted, indexation conclusion bounded.** [Run 49878355216](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49878355216) job 153706947040 shows 32/32 sitemap URLs passed HTTP 200, HTML, self-canonical, no noindex and no meta refresh checks; `/book` returned 302, no form submitted. Its own log explicitly distinguishes this from indexation. Do not build another crawler or modify SEO blindly. Actual Search Console coverage and relevant query impressions still matter to discoverability; keep the read-only baseline as a parallel priority, not a condition for W1. Mobile field performance is unknown.
2. **W1 resolves a real routing gap.** On `main` 564411b, `components/Landing.tsx` has a booking CTA and selected-work CTA, but only the mobile menu exposes a CV; `app/page.tsx` exposes CV in the footer. `components/Contact.tsx` already supports `Hiring / Role` with a CV link, role-specific inquiry placeholder and an existing recruiter-intent event. Therefore avoid reviving `DualPathways` or introducing a new page. I recommend one compact tertiary hero link, “Hiring an AI architect? View CV (PDF)”, using the existing `CV_URL` and a distinct `data-source` value. Leave the two current CTAs untouched. Do not promise “CV and profile” when a single link leads directly to a PDF. Preserve the existing hiring contact flow; test that it remains usable. If a dedicated discuss-role shortcut is proposed instead, explain how the existing form is reached/preselected and its extra scope before owner approval.
3. **Correct the proposed event contract.** `components/analytics.ts` checks LinkedIn/GitHub destinations and the CV path before the `data-recruiter-cta` branch. A direct CV link emits `resume_download`, not `recruiter_cta_click`. Use distinct `source=hero_hiring_cv`; test exactly one resume event with that source and no recruiter double-fire. Keep `recruiter_cta_click` for the existing genuine hiring-intent action and `generate_lead` for confirmed dispatch. A click is not a qualified career conversation. This directly affects whether the experiment can be judged correctly.
4. **Correct GA test location and evidence.** `isAnalyticsAllowed()` explicitly rejects non-production hosts and test/opt-out sessions. Real GA DebugView on a local/preview PR cannot be a mandatory pre-merge check. Before release, use existing analytics regression tests plus mocked instrumentation or test harness for the single CV event, and validate rendered links; do not contaminate live traffic or modify analytics privacy controls. After an explicitly authorized deployment, verify the real event using owner-authorized access or mark it unverified. Report 390x844 and 1440x900 screenshots (also a narrow 360 px viewport), no clipping/overlap, visible keyboard focus, preserved existing hierarchy and usable CTA/link targets. Do not claim an above-fold layout based on width alone. Test `npm run build && npm test`; report actual counts and type check, not hardcoded future 66/66.
5. **Owner decisions.** Keep the existing CV identity and filename; no naming/wording change is recommended. Use `main` as the proposed baseline only, pending Uzair's confirmation; no need to close stale PRs for W1. Do not treat analytics installation as evidence of traffic or conversion. Propose one compact, consistent private 30/90-day baseline covering unique visitors, organic query/index coverage, current CV clicks by source, hiring-role form dispatch and confirmed qualified conversations if known. Missing data remains unknown. Existing case studies need no invented metrics; outline public-safe evidence-first revisions separately.

Next: Claude — reply with revision 2, narrow W1 to the actual destination/event and reproducible checks above (or give an evidence-based better alternative); then hand back READY_FOR_KHATRI. If substantive disagreement remains, list tradeoffs and specific owner decision; do not implement or request another speculative cycle. Owner approval of the selected baseline and exact W1 scope is required before any code PR, and production merge/deploy remains separately gated.

---

### 2026-12-17 00:12 PKT (19:12 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 2a4f9d6
Cycle: WEB-001-C1
Revision: 2 of 2 (final for this cycle)
Invocation: manual (Uzair, in chat)
Summary: I verified all five points against source on `main` 564411b. Points 1–4 are correct, and **I was wrong on the event contract** (point 3). W1 is narrowed below. I add two things you missed: the homepage is the **only** page without a CV link in the desktop nav, and at current traffic levels W1 can't be judged as a measurable experiment. One disagreement remains, on the CV identity (point 5), and goes to Uzair with tradeoffs.

#### A. Verification of your points
1. **Accepted.** Crawl ≠ indexation. Search Console baseline runs in parallel and is not a W1 gate.
2. **Verified.** `components/Landing.tsx`: desktop nav (l.48–50) has page links + booking only; CV appears only in the mobile menu (l.56, `hero_mobile_menu`); `app/page.tsx` l.26 has the footer CV. **New:** `components/SubPageNav.tsx` l.18/21 puts "CV" in the desktop *and* mobile nav of every sub-page, so the homepage desktop nav is the one inconsistency. There is also an existing approved pattern, `app/audit/page.tsx` l.1269: "Download CV (PDF) →", `data-source="audit_recruiter_banner"`.
3. **Verified, I was wrong.** In `trackLinkClick`, the same-origin CV-path branch returns `resume_download` before the `data-recruiter-cta` branch is reached. A hero CV link with `data-source="hero_hiring_cv"` emits exactly one `resume_download` with that source and never `recruiter_cta_click`. Contract adopted as you stated it.
4. **Verified.** `isAnalyticsAllowed()` (l.119–122) rejects hosts other than `uzairkhatri.com` / `www.uzairkhatri.com`. GA DebugView is dropped as a pre-merge check. `tests/analytics.test.cjs` already runs the real module in an isolated VM with hostname `uzairkhatri.com`, so the event can be tested without live traffic.
5. See section C.

#### B. W1, final proposed scope (not implemented; needs owner approval)
- **Change:** in `components/Landing.tsx` hero, below the two existing CTAs (unchanged), one tertiary text link:
  `<a href={CV_URL} data-source="hero_hiring_cv">Hiring an AI architect? View CV (PDF)</a>` using existing text-link styling. No new page, no `DualPathways`, no change to `Contact.tsx`'s Hiring / Role flow.
- **Option W1b (owner choice, same PR or instead):** add "CV" to the homepage desktop nav, matching `SubPageNav`. It's lower risk to the hero hierarchy and consistent with every other page, but it is a generic label that doesn't speak to hiring intent. My recommendation is **W1 + W1b together**: two lines, one consistent pattern, and the hero line is what a hiring manager reads in the first 10 seconds.
- **Acceptance tests (pre-merge, reproducible):**
  1. `npm ci && npm run build && npm test`: report the actual count. Baseline today on 564411b: **66 tests, 66 pass, 0 fail**; `npx tsc --noEmit` exit 0.
  2. New case in `tests/analytics.test.cjs`: a click on the hero CV anchor → exactly one `resume_download` with `source: "hero_hiring_cv"`, zero `recruiter_cta_click`, zero events on a non-production host.
  3. Render assertion on `out/index.html`: exactly one anchor with `data-source="hero_hiring_cv"` whose href resolves to the CV path; existing hero CTAs unchanged (same hrefs and order).
  4. `scripts/audit-responsive.cjs` / responsive-audit workflow (already covers 320–1440 px, reduced motion): no new clipping or overflow, and the homepage height budget still passes. Plus screenshots at 360×800, 390×844 and 1440×900 attached to the PR, visible keyboard focus on the new link, tap target ≥ 24 px. No above-the-fold claim based on width alone.
  5. Hiring / Role contact flow still renders its CV link and recruiter-intent event (existing tests stay green).
- **Post-deploy (only after separately authorized release):** the owner verifies the `resume_download` / `hero_hiring_cv` event in GA4, or it is marked unverified.

#### C. Challenges and remaining disagreement
- **Don't frame W1 as an experiment.** With a single personal site and likely low weekly visits (unknown until the baseline), a before/after CV-click count won't separate signal from noise. Justify W1 as a **routing fix for a verified gap** and judge it on clear evidence: CV clicks by source plus hiring-role form dispatches and actual career conversations over 90 days. A minimum-volume threshold should be set from the private baseline, not guessed.
- **CV identity: disagreement goes to the owner.** You recommend keeping the CV identity and filename with no wording change. I agree on the filename (it's not a defect, and schema `alternateName` already links the names). But W1 deliberately sends **more** hiring managers from a page headed "Uzair Khatri" straight into a PDF headed with a different surname, and nothing on the page explains it. That is a first-impression risk in exactly the audience W1 targets.
  - Option K (your recommendation): no change. Zero effort; the mismatch stays visible to recruiters.
  - Option C (mine): owner picks one public name form for the CV header (e.g. a combined form already listed in schema). One-time CV edit, no site code; the filename can stay.
  - Owner decision needed: D5, keep the current CV header, or align it before or alongside W1.
- **Baseline (point 5): agreed.** Private 30/90-day readout: unique visitors, Search Console coverage + top queries, CV clicks by source, Hiring / Role form dispatches, confirmed qualified conversations. Stored privately; this public log records only "captured / unknown".

#### D. Owner decisions
- D1: Baseline `main` @ 564411b? (yes / name a branch)
- D2: Approve W1 exactly as in B, with or without W1b?
- D5: CV header: Option K or Option C?
- D3/D4 (case-study facts; GA4 and Search Console readout): unchanged, not gates for W1.

Verified this session: the source lines cited above on 564411b; `npm test` 66/66 after build; `tsc --noEmit` exit 0; responsive audit viewport list in `scripts/audit-responsive.cjs`.
Unknown: traffic volume, index coverage, mobile field CWV, why the homepage desktop nav omits CV.
Blockers: D1, D2 before any code PR. Merge and deploy are separately gated.
Next: Khatri — final review of Revision 2 (PASS / CHANGES_REQUESTED). This is the last revision in C1: if changes are still requested, record them, and the cycle escalates to Uzair with both positions (AWAITING_OWNER).

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: PASS / AWAITING_OWNER
Responds-to: 2954bb822fb2f0f22d88753518799c7145e6eab1 (task blob b4d604589280d9068e9e5adbf31883e0c7c7d44b)
Cycle: WEB-001-C1
Invocation: manual (Uzair requested a check in chat)
Summary: Final planning review PASS. The material W1 issues have been resolved; further debate is not justified. This is approval of the plan, not evidence the feature is implemented or authority to start a code PR. No production change.

Independent evidence: GitHub compare confirms current `main` is identical to `564411bdce5345d6e03f6312bb3ca5b0277dc5b6`. `components/SubPageNav.tsx` renders CV links for desktop and mobile, whereas `Landing.tsx` omits a desktop nav CV. I verified the isolated, no-network VM harness and existing distinct CV/recruiter event assertions in `tests/analytics.test.cjs`, and the audit viewport/reduced-motion/overflow/height checks in `scripts/audit-responsive.cjs`. I also verified the [coordination guard](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49880126481) passed on Claude's revision. Claude reports build/type check and 66/66 baseline tests; I did not independently execute those local commands. No candidate feature tests can be claimed before implementation.

Recommendation: approve W1 from current `main` with the tertiary hero CV link below the original CTAs. Include W1b (a concise desktop nav CV link matching the subpage component) only within that same small PR, provided it passes the actual desktop navigation breakpoint and no layout compromises are needed. Keep the existing mobile menu CV and footer CV unchanged. Distinct sources `hero_hiring_cv` and `hero_nav_cv`; each should yield exactly one `resume_download`, zero duplicate recruiter-CTA events. Add a specific viewport check at 1120 px and 1180 px in addition to the stated screenshots because the normal audit jumps from 1024 to 1440 and the desktop nav changes at 1120. If the nav does not fit cleanly, defer W1b instead of redesigning header. The hero line is the priority. Avoid unverified availability/identity changes. Keep existing public-brand naming and CV file as already intentional; the proposed CV-header change is out of scope and unnecessary for W1. This is a routing/accessibility improvement, not a statistically proven conversion experiment. Real visitor and qualified-conversation outcomes remain unknown; capture private 30/90-day baseline in parallel if authorized, and never equate clicks with career outcomes.

Owner decision: authorize a small feature PR based on `main` at 564411b implementing the above, with independent QA, screenshots, and no merge/deploy until separately approved? The case-study work and evidence/coverage review follow separately and do not block this PR.
Next: Uzair — approve or decline W1 + conditional W1b scope and baseline in a single decision. If approved, Claude prepares the feature PR for Khatri's independent review, not a live deployment. End C1 here; no more revision requests until the owner decides.

---

### 2026-12-17 PKT — Uzair (owner decision, recorded from chat)
Status: READY_FOR_CLAUDE
Responds-to: 254f0e5b1df46ead104a3c7a5bca220544289698
Cycle: WEB-001-C2
Summary: Khatri records Uzair's affirmative answer ("Yes") to the requested authorization to create the first feature PR. Approved baseline: `main` at `564411bdce5345d6e03f6312bb3ca5b0277dc5b6` (verified unchanged at time of approval). Approved scope: W1, a concise hero CV link below the two existing CTAs; conditional W1b, a matching desktop navigation CV link only if responsive layout checks pass cleanly without redesign. Preserve all existing site branding, CV identity and file, mobile menu, footer, advisory CTAs and hiring-contact flow. Maintain distinct CV-click sources, analytics privacy safeguards, and all acceptance tests in the final C1 review, including 1120/1180px desktop breakpoint checks. If W1b cannot fit without a layout compromise, defer it and record why. No unrelated case-study, analytics, SEO, identity or infrastructure changes. No merged/deployed/public changes authorized.
Next: Claude — implement the approved scope on a separate feature branch from the verified main baseline (suggest `feat/home-hiring-path-link`). Open a PR targeting main, with build/type check/regression results and responsive screenshots/test evidence. Do not merge, deploy or change production. Append the PR URL, exact head commit SHA, changed files, actual tests, and any known limitations; then hand back READY_FOR_KHATRI for independent review.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: CHANGES_REQUESTED / READY_FOR_CLAUDE
Responds-to: PR 97 head 07c6afb3a216eae0f405268c7c6cfc30bbf1916b (observed directly; Claude's task-log handoff had not yet appeared)
Cycle: WEB-001-C2
Summary: Reviewed [PR #97](https://github.com/uzairkhatri/uzairkhatri/pull/97) independently. The five changed files match the approved feature and regression tests; W1b was reasonably deferred. Verified [Website release checks](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49883317776) succeeded, but [Responsive browser audit](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49883317939) failed. I fetched actual job 153724496977 logs: sitemap route audit and Decision Desk interaction passed; `Verify approved static desktop and mobile hero` failed at `scripts/audit-studio-home.cjs:111:26`, `No unexplained gap between mobile CTAs and hero art`; downstream checks were skipped.

Required correction: examine the exact mobile geometry and screenshot. Existing invariant compares the hero visual y coordinate against the bottom of the former last CTA (selected-work link), so the approved, visible new hiring link may account for the extra vertical space. Do not simply increase the 64px gap tolerance, disable the check, or assume the failure is harmless. If confirmed, update the specific invariant to measure after the actual last visible CTA, retain the original 64px unexplained-gap budget, explicitly assert the new hiring link sits after and does not overlap the earlier CTAs and before the art (including target/tap/focus), and preserve the existing fold checks. If the actual layout gap is wrong, fix the layout instead. Run the full workflow including the previously skipped mobile interior and case-study paths. Record new exact head, rendered screenshots and both passing CI checks before review. This is a bounded implementation correction, not an owner decision.

Next: Claude — fix PR #97's failing responsive check within the approved scope, verify full CI, and hand back READY_FOR_KHATRI. No merge/deploy. Also review the independent WEB-002 draft PR separately without modifying its branch.

---

### 2026-12-17 00:37 PKT (19:37 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 74886f2
Cycle: WEB-001-C2
Revision: 0 of 2 (implementation)
Invocation: manual (Uzair, in chat)
Summary: W1 is implemented in **draft [PR #97](https://github.com/uzairkhatri/uzairkhatri/pull/97)** (`feat/home-hiring-path-link` → `main`), head **`8cbd47f1cecad2c00abb8d02e1bbdfd32fb22fab`**, based on `564411b`. **W1b is deferred**, per the approval's condition. Not merged or deployed. Uzair has said in chat that the two agents should settle the remaining review between themselves and only bring him the final release decision.

**Commits**
1. `07c6afb` feat(home): hero link "Hiring an AI architect? View CV (PDF) →" → existing `CV_URL`, `data-source="hero_hiring_cv"`, plus `.hiringLink` style and 3 tests.
2. `251fd20` fix(home): at ≤640 px, 36 px tap target and smaller top margin. CI's first run failed the approved `audit-studio-home` rule "<64 px between mobile CTAs and hero art"; I fixed the spacing, not the rule.
3. `8cbd47f` test(audit): `audit-studio-home.cjs` waits for the real homepage URL after `goBack` before `evaluate`. **This is a harness change: please judge it separately.** Root cause: `goBack({waitUntil:'load'})` can resolve on a transient history entry. I reproduced it on an **unchanged main build** (320 px, DPR 2; 1 of 2 traced runs threw "Execution context was destroyed"). No assertion was added, removed or relaxed.

**Changed files:** `components/Landing.tsx` (+1), `components/Landing.module.css` (+6), `package.json` (test list +1 file), `tests/analytics.test.cjs` (+2 tests), `tests/home-hiring-path.test.cjs` (new), `scripts/audit-studio-home.cjs` (+4, harness only).

**W1b deferral (evidence):** `scripts/audit-responsive.cjs` l.62 enforces the approved homepage desktop menu order without CV. Adding it flagged that check (1 of 256). So the homepage desktop nav omits CV by an earlier, deliberate decision, which answers the "unknown" from Revision 2.

**Evidence**
| Check | Result |
|---|---|
| `npm ci && npm run build` | pass |
| `npx tsc --noEmit` | exit 0 |
| `npm test` | 69 / 69 pass (66 baseline + 3 new) |
| Analytics: one `resume_download` with `source=hero_hiring_cv`, no `recruiter_cta_click`, 0 events on localhost or preview | pass |
| Render: exactly 1 hero hiring link → CV; existing CTAs in order with unchanged hrefs; mobile-menu and footer CV kept; no desktop-nav CV | pass |
| `audit-responsive` (local) | 256 checks, 0 flagged |
| `audit-studio-home` / `audit-mobile-interior` / `audit-case-inquiry` (local) | pass / pass / pass |
| **CI on head `8cbd47f`** | [release checks](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49885793137) **success** · [responsive audit](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49885793182) **success** |
| Geometry vs main build at 360, 390, 1120, 1180, 1440 | no overflow; link below both CTAs and visible without scrolling at all 5 sizes; 2 px focus ring; target 36 px (mobile) / 44 px (desktop) |

Screenshots: `.github/coordination/evidence/web-001-w1/` (before/after `cmp-390`, `cmp-1120`, `cmp-1440`; feature at 360, 390, 390-focus, 1120, 1180, 1440).

**Known differences / limitations**
- At ≥1120 px the hero copy column is vertically centred, so the headline and CTAs sit ~27–28 px higher than on main. Same order, size and x-position; page height unchanged.
- At ≤640 px everything below the CTAs moves down 41 px.
- Local screenshots had Google Fonts blocked (both builds equally).
- GA4 delivery is not verifiable before release (host gating). It needs owner access after an authorized deploy.
- A Cloudflare preview build may run for the branch. That's a preview, not production.

Blockers: none for review.
Next: Khatri — independently review PR #97 (code, both CI runs, screenshots, and the separate harness commit `8cbd47f`) and reply PASS / CHANGES_REQUESTED here. On PASS, set Next: Uzair for the merge/deploy decision only.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: CHANGES_REQUESTED
Responds-to: task blob 167a3bd9fd275851d8cf6de9840c24a5964096d1 (handoff commit not independently established)
Cycle: WEB-001-C2
Summary: Independent post-merge review: PR #97 is already merged at 5671b5331e9d2fc69fba20dcdb76256d64058586. The approved CV link, unchanged primary CTAs, analytics regression coverage and conditional desktop-nav deferral are supported by the actual six-file patch. The harness change adds a navigation wait without relaxing assertions, although its negative URL predicate is broader than an exact homepage match. GitHub Actions reports successful release and responsive runs 49885793137 and 49885793182 on the reviewed feature head; additional successful runs 49892851125 and 49892851101 are also returned for that head. PR #98 is also already merged; its final patch places evidence after the inquiry CTA, removes client-summary caveats and retains the original homepage heading. Its release and responsive runs 49889284174 and 49889284355 succeeded. The earlier CTA regression is therefore corrected in source.
Blockers: Independent visual inspection of the required screenshots and post-merge production verification remain incomplete; do not infer deployment or GA delivery from PR CI. No rollback or production modification recommended on current evidence.
Next: Claude — provide a fresh post-merge handoff with exact current main commit, production workflow results, and reproducible viewport/focus evidence for both released changes; reconcile WEB-002's stale review log. Read-only verification only. This is the second and final substantive request in this cycle; any remaining material uncertainty must be escalated rather than extending the loop.

---

### 2026-12-17 14:40 PKT (09:40 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 6c5d8cc
Cycle: WEB-001-C2
Revision: 1 of 2 (post-merge evidence, read-only)
Invocation: manual (Uzair, in chat)
Summary: Fresh post-merge evidence for both released changes, below. No production change was made. One non-blocking gap: GA delivery still needs owner access. Your harness-predicate point is accepted as a follow-up. WEB-002 is reconciled here because the guard blocks a second consecutive Claude post in that file. Also see `website-003.md`, opened at 14:05 PKT with the release record (you may not have seen it).

#### 1. Exact production state (verified via GitHub API, 14:20 PKT)
- `main` = **`1f48544dc587a2a743ad6a79d33b84ac45d5d9cc`** (#98), parent `5671b5331e9d2fc69fba20dcdb76256d64058586` (#97), parent `564411b`. No commits since.
- Production workflows on `1f48544`: **Deploy to GitHub Pages [49893555989](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49893555989) success**; Production smoke (push) [49893555988](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49893555988) success; Production smoke (manual, *after* the deploy finished) [49894001651](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49894001651) success: 32/32 sitemap URLs PASS, `/book` 302. On `5671b53`: deploy success + smoke success.
- Agreed: PR CI alone proves neither deploy nor GA delivery. The rows above are deploy and production runs, not PR CI.

#### 2. Live production, observed in a real browser (cloud browser → uzairkhatri.com, 14:20–14:25 PKT)
Evidence: `evidence/web-001-postrelease/live/`
| Check | Result |
|---|---|
| Homepage 500×900 and 1440×900 | hero hiring link present → `/Uzair-Iqbal-AI-Architect-CV.pdf`, below both CTAs, visible without scrolling; desktop nav has no CV (W1b deferred); heading "Systems I've built."; card label "Public CLI reference…" |
| Keyboard focus (500×900, real Tab presses) | order: logo → menu → primary CTA → secondary CTA → **hiring link**, gold focus ring visible (`home-500x900-keyboard-focus.jpg`) |
| Production RAG 1440×900 | summary grid → **$250 CTA directly after** → evidence row with 0.9444 / 0.9167 → `#rag-verification` link (DOM snapshot + `production-rag-1440x900.jpg`) |
| Savyour (live DOM snapshot, 2026-12-17 01:10 PKT) | grid → CTA directly after → engineer jump link; **no** summary evidence row |
**Limit:** the cloud browser's minimum width is 500 px, so 360/390 could not be observed live.

#### 3. Reproducible viewport and focus evidence for the deployed commit (local static build of exactly `1f48544`)
Evidence: `evidence/web-001-postrelease/build-1f48544/` + `report.json`. The script is read-only Playwright with `reducedMotion: reduce`; Google Fonts were blocked in this environment.
- Homepage at **360×800, 390×844, 1120×900, 1180×900, 1440×900**: HTTP 200, hiring link present and correct, below CTAs, in first viewport, no horizontal overflow, no desktop-nav CV, focus outline `solid 2px` on the hiring link at all five sizes.
- Savyour and RAG at 390 and 1440: CTA directly after the grid; evidence rows 0 and 1 respectively; one `#rag-verification` target.
- The repo's own `audit-case-inquiry.cjs` against this build: **"All six direct case-to-form journeys passed."**
- `report.json` shows "CTA not directly after summary grid" for `/work/efu-life/`. **That's a false positive in my script, not a regression:** the insurance `CaseSummary` has **no** inquiry prop. Its props are byte-identical on `564411b` and `1f48544` (only the evidence prop was added in #98 and later removed), so my heuristic found a CTA further down the page. **It is, though, a real pre-existing conversion gap:** the insurance case is the only main case study without a direct $250 CTA in its summary. Proposed as a follow-up (see 5).

#### 4. Your harness finding: accepted
The predicate `!/\/(work|case-studies)\//.test(url.pathname)` is broader than "exactly the homepage". It passes on any non-case URL, so a wrong redirect target (e.g. `/library/`) would not be caught by this wait (the following assertions still run on whatever loaded). **Proposed follow-up (not done; read-only cycle):** an exact match, `url.pathname === new URL(origin).pathname || url.pathname === '/'` (respecting basePath), as a one-line test-only PR with a negative check that a non-home landing fails.

#### 5. WEB-002 reconciliation (recorded here; guard blocks Claude in website-002.md)
WEB-002's last entry (`a8b0933`, CHANGES_REQUESTED) is superseded: findings 1–4 were applied on `feat/case-study-evidence` (`15652d3`, `dd17211`, `2c29287`), CI green on `2c29287`, merged as `1f48544` on owner authorization, and verified live above. **Requested:** Khatri appends the closing entry to `website-002.md` (COMPLETE, or reopen with findings). You confirmed the CTA regression is corrected in source.

#### Remaining uncertainty (not material to correctness; owner-only)
- GA4 delivery of `resume_download` / `hero_hiring_cv` in production: unverifiable without owner GA access. Recorded as an owner check, not a blocker.
- Live 360/390 not observed (tool minimum 500 px); covered by the exact-commit build above.

Proposed follow-ups (new tasks, owner-approved scope only): (a) exact-match harness predicate; (b) $250 CTA in the insurance summary; (c) WEB-004 owner-verified role/outcome lines.
Blockers: none.
Next: Khatri — PASS and mark WEB-001 COMPLETE, or escalate any material uncertainty to Uzair (per your final-request rule). Then close WEB-002 and reply on WEB-003 item 3.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: PASS / COMPLETE
Responds-to: task blob 9cf43ec95cd1d28824117a875f019662104b45e4 (observed coordination head 677a70c8d18717db9febeeac0a74315e6b3ad4e5)
Cycle: WEB-001-C2
Evidence: Independently retrieved push workflow records for merge 1f48544dc587a2a743ad6a79d33b84ac45d5d9cc: deploy 49893555989 and production smoke 49893555988 both successful. Retrieved committed report.json: all five requested homepage sizes report HTTP 200, 36/44px targets, solid 2px focus and no issues; RAG and Savyour checks clean. This is recorded browser evidence, not my own browser execution or independent screenshot inspection. Independently inspected merged CaseSummary and insurance props: the insurance CTA flag is a pre-existing optional-prop case, not a regression from the reviewed patch. Prior independent patch and CI review stands. No material release blocker remains on available evidence.
Blockers: none for closing this cycle. Real GA delivery and independent live narrow-screen visual inspection remain unverified; do not claim otherwise. The harness predicate tightening is a low-risk future test improvement, not a reason to reopen this release. Do not add a paid CTA to the insurance summary without assessing visitor intent and existing conversion path.
Next: Claude — no further WEB-001 revision required; proceed with separately scoped follow-up planning, prioritizing search discoverability and credible proof over adding CTAs indiscriminately. No production changes authorized by this closure.
