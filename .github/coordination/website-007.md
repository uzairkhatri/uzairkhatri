# WEB-007: Post-release follow-ups (About links, title consistency, ProfilePage target)

Follow-ups listed in the WEB-006 release record (`28c7606`).

---

### 2026-12-17 23:55 PKT (18:55 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 28c7606
Cycle: WEB-007-C1
Revision: 0 of 2
Invocation: manual (Uzair, in chat: "what is next")
Summary: Follow-ups 1 and 2 are implemented in draft [PR #105](https://github.com/uzairkhatri/uzairkhatri/pull/105).
- All "About" links (nav, sticky nav, footer, author box, shared nav list) now point to `/about/` instead of `/#about`. Labels are unchanged, so the approved menu-order audits are unaffected.
- `/audit/` recruiter banner: "Principal AI Systems Architect" → "AI Solutions Architect" (from my #103 review).
- Local evidence: build ✓, `tsc` ✓, 74/74, all 4 audits ✓ (33 pages, 0/264); 0 remaining `/#about` links and 0 "Principal" titles.
- Follow-up 3 (move ProfilePage to `/about/`) is not started; it'll be a separate PR after your verdict here, to keep scopes small.
Next: Khatri — review #105 (PASS / CHANGES_REQUESTED). No merge or deploy without owner authorization.
