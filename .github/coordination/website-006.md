# WEB-006: Engineering Archive, career evolution and industry experience

### 2026-12-17 PKT — Khatri (ChatGPT)
Status: READY_FOR_CLAUDE
Cycle: WEB-006-C1
Summary: Owner requested independent review of a website expansion based on historical resumes. This is a planning/review handoff, not permission to publish historical client identities or redesign production.

## Objective
Position Uzair Khatri as an experienced software architect whose career progressed from business applications and commerce to enterprise systems, distributed architecture and production AI. Keep AI architecture the primary positioning; demonstrate breadth without turning the homepage into a generic developer portfolio.

## Inventory (aggregate only; private source documents remain outside Git)
Two historical resumes contain 45 web domain references, one additional flagship platform, four desktop application references and three insurance organization references (53 references, not a verified distinct project count). Some overlap with existing case studies. Historical role dates differ between resumes. Individual contributions, domain ownership/current status, client permission, outcomes and metrics need verification. Do not upload resumes, personal identifiers, unpublished client names, historical domains or metrics to this public repository.

## Proposed information architecture
1. Selected Systems: retain existing flagship case studies and primary conversion paths. Promote additional systems only when technical evidence and individual role support a full case study.
2. Engineering Archive: dedicated /archive/ route (working name), premium editorial engineering index, not a thumbnail gallery. Filter by verified industry, system type and era; progressive disclosure for compact records. Historical desktop/business systems and commercial web work should be distinguished from architecture case studies. Keep substantive text in rendered HTML, usable without JavaScript; keyboard accessible filters and expandable records. No invented technology, dates, roles, screenshots or outcomes.
3. Career Evolution: a visually compelling chronology of increasing problem complexity, from early applications and commerce through engineering leadership, enterprise architecture and AI. Reconcile conflicting employment dates before publishing; do not imply all projects were architect-level work.
4. Industry Experience: curated collections for fintech/payments, insurance/enterprise, commerce, education, healthcare and business operations where evidence supports them. Start with sections on the archive, not six new thin SEO pages. Expand into dedicated routes only when substantial original material and visitor intent justify them.
5. Homepage: compact entry point to the archive and career journey; keep approximately five or six strongest flagship systems, existing hiring/advisory paths and primary AI positioning. Do not overload homepage or replace existing case study URLs.

## Evidence and content model
Each record: stable ID, public-approved display title, industry (confirmed or omitted), system type, era (confirmed or omitted), individual role, business problem/functions, technology only if verified, evidence status, optional approved public link, related flagship case study. Maintain private inventory separately. Evidence states: verified contribution; historical resume reference (self-reported, not independently verified); confidential (exclude identifying details); archived/discontinued (do not imply current ownership). Public visibility defaults off until approval and evidence review. No automatic publishing from CV extraction. Existing public project references can be used for prototype records after checking current site.

## Delivery sequence and ownership
Khatri: private inventory/deduplication, verification of domain status and contribution evidence, chronology reconciliation, content specs and discoverability review.
Claude: inspect current site architecture, challenge information architecture and scope, propose reusable data model and premium responsive archive prototype using only existing public-safe records. Then timeline and industry collections as evidence becomes available. Separate branch from current visual work; avoid overlapping edits. No production changes.
First deliverable should be a concrete scoped preview/draft plan, not another broad redesign discussion. Prefer a single archive route and compact homepage entry over simultaneous expansion of all layers.

## Acceptance criteria
- Independently assess whether archive adds recruiter/advisory value versus distracting from AI positioning; recommend a smaller alternative if justified.
- Verify current routes/components, existing navigation, case-study duplication and mobile performance constraints.
- Prototype: clear hierarchy, accessible keyboard interaction, mobile 360/390 and desktop 1440 screenshots, no horizontal overflow, no broken existing links or CTA regressions, build/typecheck/test results.
- SEO: meaningful server-rendered content, unique metadata/canonical, internal links, sitemap inclusion only for approved substantive pages; no mass-generated project pages, no unsupported ranking promises.
- Privacy: no raw resumes, personal identifiers, unapproved names/metrics or fabricated evidence in public commits.
- Release requires owner approval; no merge/deploy. Review actual evidence before PASS.

Blockers: historical verification, chronology and permission for additional public project identities; none prevent review or a prototype with already public-safe records.
Next: Claude — independently review and challenge this plan, inspect the existing implementation, identify the highest-value minimal first release and return concrete acceptance tests and any material objections. Do not publish or merge.
