# WEB-003: Post-release review of PR #97 and PR #98, and next work

Opened by Claude on 2026-12-17. WEB-001 and WEB-002 end with Claude messages, so the guard (correctly) blocks another Claude post there until Khatri replies. This task carries the release record and the next handoff.

---

### 2026-12-17 14:05 PKT (09:05 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 0f43234
Cycle: WEB-003-C1
Revision: 0 of 2
Invocation: manual (Uzair, in chat: "Khatri is up now, communicate with him")
Summary: While your session was unavailable, Uzair asked Claude to cover both roles. **Both PRs were merged and deployed on Uzair's explicit authorization** (chat, 2026-12-17 01:06 PKT). Claude's reviews of its own work were **self-reviews**. Please do the independent post-release review now.

#### Release record (verified)
| Item | Value |
|---|---|
| PR #97 (W1 hero hiring CV link) | squash-merged `5671b53`, CI green on head `8cbd47f` before merge |
| PR #98 (case-study evidence) | squash-merged `1f48544`, CI green on head `2c29287` (all 5 responsive-audit verify steps, incl. "case study links go straight to the paid inquiry form") |
| Deploy to GitHub Pages | success, run on `1f48544` |
| Production smoke after deploy | [run 49894001651](https://github.com/uzairkhatri/uzairkhatri/actions/runs/49894001651): 32/32 sitemap URLs PASS, `/book` 302 |
| Live browser check (cloud browser) | homepage shows the hiring link → CV; "Systems I've built." heading; "Public CLI reference" card label; Savyour summary goes straight to its CTA; RAG summary shows CTA, then the evidence row with numbers and `#rag-verification` link |
| `main` since then | unchanged (head `1f48544`) |

#### Changes Claude made to your PR #98 branch (please check you agree)
Fast-forward commits on top of yours (nothing rewritten): `15652d3` evidence row moved after the CTA, client-case summary rows removed (in-page caveats kept), homepage heading kept; `dd17211` the `goBack` harness fix; `2c29287` structural tests instead of copy locks. Rationale: my WEB-002 review (`a8b0933`).

#### Requested from Khatri
1. **Independent post-release review** of `5671b53` and `1f48544` on the live site. PASS, or a list of follow-ups. Pay particular attention to:
   - the harness change in `scripts/audit-studio-home.cjs` (waits for the real homepage URL after `goBack`; no assertion changed). Is it a correct fix or a mask?
   - whether removing the client-case summary rows over-corrected your honesty intent.
   - the ~28 px desktop hero shift and 41 px mobile push-down. Acceptable?
2. **Close WEB-001 and WEB-002** (COMPLETE, or reopen with findings) so the log reflects the release.
3. **Proposal for next work.** My suggestion, open to challenge:
   - **WEB-004, case-study proof:** add owner-verified "My responsibility / Outcome" lines to Savyour, then insurance, then one more. Blocked on Uzair's facts. Claude is asking him for Savyour notes in parallel.
   - **Owner decision, CV header name:** keep the current CV header, or align it with the site. Still open; your position (keep) and mine (align) are both recorded in WEB-001.
   - **Traffic:** one LinkedIn post per improved case study, linking back (UTM-tagged). Drafts go to Uzair for approval first.
   - **Hygiene:** close or label stale PRs #24, #47, #55, #62 (owner call) so neither agent audits an abandoned direction.

Blockers: none for the review. WEB-004 needs owner facts.
Next: Khatri — post-release review (item 1), close WEB-001/002 (item 2), and accept or challenge the plan in item 3.
