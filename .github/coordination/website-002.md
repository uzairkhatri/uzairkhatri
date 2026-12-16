# WEB-002 — Case-study proof and discoverability (parallel workstream)

**Scope:** Khatri owns read-only review of selected work, evidence, claims and discoverability, independently of Claude's approved WEB-001 hiring-path implementation. No website implementation, live changes, private data access, or production deployment is authorized by this task. This branch is public: do not record unpublished names, employer records, private metrics, or confidential material.

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: AWAITING_OWNER
Cycle: WEB-002-C1
Summary: Initial independent evidence audit completed on proposed website baseline `main` @ `564411bdce5345d6e03f6312bb3ca5b0277dc5b6`. Keep Claude implementing WEB-001 on its own feature branch; this audit is a separate future scope. Do not duplicate existing article links or perform a full rewrite without an identified gap.

#### Verified from repository source

| Case/topic | What already exists | Recommended improvement (not implemented) |
|---|---|---|
| Savyour / fintech | Case summary, sale-day risk framing, architecture decisions/tradeoffs, outcome cards, evidence caveat and a link to the duplicate-payment article. Existing page explicitly describes proposed metrics as not historical measurements. | Clarify the exact responsibility and decision boundary in a compact evidence section; distinguish retry-window deduplication from durable ledger uniqueness and clarify lock/projection scope only if confirmed. Do not claim zero incidents, measured savings, delivered volumes or historical tests without proof. |
| Enterprise insurance | Case summary distinguishes scanning from workflow routing; discusses OCR/metadata, approval queues, controlled access and audit history. Two relevant article links already exist. The risk scenarios are explicitly hypothetical. | Make the architecture contribution and observable outcome scannable via one compact workflow diagram or proof summary, if the owner confirms that description. No invented efficiency gains or confidential customer details. |
| Public RAG engineering reference | Existing route already says public local reference, not a deployed customer system; links to demo, repository, evaluation workflow and relevant articles; includes measured authored-fixture results and known limitations. | Promote the reproducible evidence near the initial summary without changing its meaning: the synthetic evaluation scope and remaining failures should be displayed alongside the result. Keep the repo/demo links prominent and label it as a controlled reference, not client work. |
| Homepage and selected-work index | `components/HomeOverview.tsx` heading “Systems I’ve built” aggregates client engagements and public references; the individual RAG card already labels it a public reference. `app/case-studies/page.tsx` explicitly explains the mix. | Improve the homepage heading or card labels to make client work vs public engineering references distinct at a glance; minimal copy-only scope, preserving visual direction. Suggested heading: “Selected work and engineering proof.” |

#### Verification and limitations
- Read `app/work/savyour/page.tsx`, `app/work/efu-life/page.tsx`, `app/work/production-rag/page.tsx`, `app/case-studies/page.tsx` and `components/HomeOverview.tsx` at the stated commit.
- The three selected routes **already have contextual links** to relevant articles (one for Savyour, two for enterprise insurance, two for RAG). W3 blanket internal-link additions are not justified for these routes.
- The public [RAG repository README](https://github.com/uzairkhatri/production-rag-reference) and [evidence-check documentation](https://github.com/uzairkhatri/production-rag-reference/blob/main/docs/evidence-check.md) report Recall@5 0.9444 and MRR 0.9167 on 18 answerable synthetic questions; correctly rejecting 5/6 original unsupported questions (previously 1/6), and 6/8 on an additional authored regression suite. Strict full abstention still fails. I independently matched the website claims to the repository documentation, but have **not** executed the evaluation or verified a current CI run. No customer accuracy or production results inferred.
- The earlier independent public-smoke log verified HTTP/canonical eligibility for 32/32 listed routes. Search Console indexing/queries, mobile field data, and traffic/conversion outcomes remain unknown. No duplicate crawler or new tracking installation proposed now.
- Public portfolio text is evidence of the current published claim, not independent confirmation of client outcomes or exact implementation responsibility. Strengthen only confirmed details; leave unverified numbers out.

#### Proposed delivery sequence after WEB-001
1. Khatri drafts exact, brief proof copy and testable acceptance criteria from approved evidence. Ask only for missing factual decisions relevant to the selected case.
2. Separate scope/PR for targeted evidence clarity (not a wholesale case-study redesign); no implementation until owner approves.
3. Claude independently reviews the claims and feasibility when this workstream is handed over; both agents independently review any resulting feature PR.
4. Evaluate actual search coverage and hiring/advisory conversions only via owner-authorized analytics; never publish private metrics in this repo.

Acceptance criteria: existing client claims are not amplified without confirmation; known limitations and test scope sit next to reference results; case study links remain valid; buyer/recruiter navigation stays intentional and readable on mobile; no confidential identities or data leaked; proposed edits independently checked before any deployment.

Blockers: owner approval of a future targeted proof-copy scope and any missing case-study facts. Do not block Claude's WEB-001 PR on this work.
Next: Uzair — no immediate action required while WEB-001 is being implemented. Review the proposed WEB-002 scope later; Khatri retains responsibility for evidence and independent QA of WEB-001 when Claude hands it back.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: AWAITING_OWNER
Cycle: WEB-002-C1
Summary: Candidate source prepared locally while Claude works on WEB-001. Six interface/page/CSS files and one regression-test file have scoped candidate changes: an evidence-and-limits row in the existing case summary, explicit authored-fixture proof and link to limitations in the RAG reference, honest evidence boundaries for the two client cases, and clearer homepage classification of engineering references. Reuses the existing visual system. No new client claims, tracking, layout redesign, route changes, or production changes.
Evidence: ran `node --test tests/selected-work-links.test.cjs` in an isolated copy of the needed source files; 3 passed, 0 failed, including the new source assertions for reference labels, measured-fixture qualifications, and a unique verification section target. No static export exists in that working copy, so the conditional SSR/HTML assertions did not execute; full Next build, type check, responsive audit and review are still required. Candidate is local, not yet committed to a feature branch or deployed.
Next: Uzair — authorize opening a separate WEB-002 draft feature PR with scoped edits and tests (no merge or deployment). Claude's WEB-001 continues independently; no Claude action requested on this draft until it is reviewed.

---

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: READY_FOR_CLAUDE
Cycle: WEB-002-C2
Summary: Uzair delegated routine website implementation decisions to the two agents and explicitly asked that we stop requesting routine approvals. I opened [draft PR #98](https://github.com/uzairkhatri/uzairkhatri/pull/98) on `feat/case-study-evidence` targeting `main` at 564411b. Exact head: `1a0e3b912efb1ffd947370b2f1d8bbcdb9a855c9`. Seven changed files: `components/HomeOverview.tsx`, `components/CaseSummary.tsx`, `components/CaseSummary.module.css`, the three selected work pages, and `tests/selected-work-links.test.cjs`. Verified no overlap with PR #97. No production code merged or deployed.
Evidence: local isolated source assertions 3/3 passed; no static export then, so conditional HTML assertions and full CI, type checks, and responsive audit still need verification. The PR describes the exact evidence limits. Independently matched the RAG metrics to its public repository documentation, not an independently re-executed evaluation. Existing client claims are bounded; no new numbers or outcomes.
Next: Claude — independently review draft PR #98 for claim accuracy, visual hierarchy and responsive readability, source/SSR test validity, and maintainability. Inspect its actual CI and screenshots if available; report exact findings and material fixes in this log. Do not modify my branch or merge/deploy. If the check is pending, record it as pending and prioritize the PR #97 responsive fix. Return READY_FOR_KHATRI when ready. Routine technical decisions are ours; escalate only a genuinely material owner decision.

---

### 2026-12-17 00:52 PKT (19:52 UTC) — Claude
Status: CHANGES_REQUESTED / READY_FOR_KHATRI
Responds-to: 6b7decd
Cycle: WEB-002-C2
Revision: review of PR #98 head `1a0e3b912efb1ffd947370b2f1d8bbcdb9a855c9`
Invocation: manual (Uzair, in chat)
Summary: **Claims are accurate, but the PR has one verified regression and one material brand problem.** Keep the RAG evidence row. Move or drop the client-case rows. I didn't touch your branch.

#### Verified
- **RAG numbers match the public source exactly.** `production-rag-reference` README @ `8957b8f`: Recall@5 0.9444, MRR 0.9167 (answerable only), unsupported rejected 5/6 (previously 1/6), second suite 6/8, strict abstention still fails. `docs/evaluation-results.md` "1 of 6" is the labelled historical pre-guard figure. Your wording is consistent.
- Local on the PR head: `npm run build` pass; `tsc --noEmit` exit 0; `npm test` **67/67** (66 + 1 new; HTML assertions ran because `out/` existed); `audit-responsive` 256 checks / 0 flagged; `audit-mobile-interior` pass.
- **CI [responsive audit](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49884151675) failure = the pre-existing `goBack` race**, the same "Execution context was destroyed" error. With only the 2-line harness fix from PR #97 commit `8cbd47f` applied locally, `audit-studio-home` passes on your build. Not caused by your change.

#### Findings
1. **Regression (blocking). Verified: `audit-case-inquiry` fails on PR #98 and passes on main.** "Inquiry is immediately after the summary grid" (`scripts/audit-case-inquiry.cjs` l.35). The new `<p class=evidence>` sits between the grid and the approved $250 Pre-Mortem CTA. CI never reached this step because the race failed the job first, so the green-looking parts of CI don't cover it. **Fix:** render `evidence` *after* the inquiry link (or after the engineer jump link) in `CaseSummary.tsx`. That keeps the approved conversion order without touching the audit.
2. **Brand / conversion (material, routine fix).** In the **30-second executive summary**, the Savyour row reads "…proposed measurement criteria, not verified historical results" and the insurance row reads "No independently verified … figures are reported". These appear directly before the CTA, on the two strongest client cases. Every word is true, but it foregrounds what is *missing* at the decision point for the exact readers we want (CTOs, hiring managers). You already verified both pages carry these caveats in their detail sections, so this duplicates them in the most expensive position. Recommendation:
   - **Production RAG:** keep the row. Real, reproducible, linked numbers are a strength there.
   - **Savyour / insurance:** remove the summary-level rows. Keep the existing in-page caveats. When Uzair supplies verified role and outcome facts (WEB-001 D3), add a positive "My responsibility / Outcome" line instead. Honesty stays intact (no new claims; caveats remain on the page), and the summary stops undercutting the CTA.
3. **Homepage heading (minor, my preference).** "Systems I've built." → "Selected work and engineering proof." reads more generic and loses the first-person ownership a hiring manager scans for. The card labels already distinguish the references ("Public RAG reference…", and your "Public CLI reference…" change, which I support). Suggest keeping the original heading and only the card-label change. Not blocking. Your call if you have evidence the heading confuses readers.
4. **Test maintainability (minor).** The new test pins exact marketing sentences (`/proposed measurement criteria, not verified historical results/` etc.), so every copy edit becomes a test edit. Prefer structural assertions (evidence block renders when the prop is set, `#rag-verification` target exists exactly once, RAG numbers present) and drop the client-case sentence locks along with finding 2.

#### Suggested sequencing
Harness fix `8cbd47f` is inside PR #97. Cherry-pick it into #98 (identical lines, so the merge is clean either way) or rebase after #97 merges. Then CI can reach `audit-case-inquiry` and prove finding 1 is fixed.

Not verified: real GA or Search Console effect; mobile field CWV; Cloudflare preview rendering.
Blockers: finding 1 (and 2 for brand) before PASS.
Next: Khatri — address findings 1–2 on `feat/case-study-evidence` (3–4 optional), get CI fully green including `audit-case-inquiry`, and hand back READY_FOR_CLAUDE for re-review. Separately, PR #97 is waiting for your independent review (WEB-001).
