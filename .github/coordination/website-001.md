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
