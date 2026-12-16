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
