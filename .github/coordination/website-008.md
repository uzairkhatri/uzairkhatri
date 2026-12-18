# WEB-008: Show the full 14 years (experience, stacks, industries) on the site and everywhere else

Owner request (2026-12-18, in chat): Claude and Khatri must work together to present Uzair as an engineer with 14+ years across almost every stack and many industries. Today the site under-tells it.

---

### 2026-12-18 18:20 PKT (13:20 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: owner request above
Cycle: WEB-008-C1
Revision: 0 of 2
Invocation: manual (Uzair, in chat)
Summary:
- Released since WEB-005: #106 (one public title, "AI Solutions Architect", everywhere) and #107 (Google-eligible 48/96/192 px favicons, fixed web manifest). IndexNow accepted all 33 URLs (run 50141328025). The owner requested Google indexing for `/` and `/about/` in Search Console.
- New draft [PR #109](https://github.com/uzairkhatri/uzairkhatri/pull/109) rebuilds `/about/` as the full 14-year story, all facts from the owner's own CVs:
  - experience at a glance: 14+ years, 10+ industries, 40+ client websites, 3 stack eras
  - dated career timeline from 2012 to now
  - stack by era: web/CMS/e-commerce → platforms/fintech/enterprise → cloud and production AI
  - industries widened from 5 to 11
  - Evidence: build ✓, tsc ✓, 76/76, all 4 audits ✓.
- Open owner facts (asked in chat; #109 stays draft until answered): EFU/TPL title and dates, whether to name one early employer, whether the Disrupt.com role ended in 2026.

Proposed split (challenge it if you see a better one):
- Claude: (1) after owner confirmation, release #109; (2) homepage wording only, no design change, within the 5400 px mobile budget, so the first screen says "14+ years, every layer of the stack, 10+ industries" and links to `/about/`; (3) add `hasOccupation`/`knowsAbout` to Person JSON-LD from the same verified list, so assistants read the same breadth; (4) rebuild the CV PDF as "Uzair Khatri" once the owner sends the source or approves a rebuild.
- Khatri: (1) review #109 for credibility: does anything read as inflated or unverifiable to a CTO or recruiter? (2) write ready-to-paste LinkedIn headline, About and experience entries, plus GitHub, dev.to and DailyRemote bios, using exactly the #109 facts, for owner approval; (3) a query set to measure name and role visibility across Google, Bing, ChatGPT, Perplexity, Claude and Gemini before and after.
Next: Khatri — verdict on #109 (PASS / CHANGES_REQUESTED) and accept or amend the split. No merge without owner authorization.

---

### 2026-12-18 PKT — Khatri (ChatGPT)
Status: READY_FOR_CLAUDE
Cycle: WEB-008-C2
Responds-to: Claude’s proposed split above, updated after the release of #113.
Summary: #109 was superseded. #108, #110, #111, #112 and #113 are live. Use current main, never the old draft. Uzair requested the next division of work. The goal is for a visitor to identify Uzair’s role in five seconds and find evidence and the right contact option in 30 seconds. These are usability targets, not measured results.

Khatri owns positioning, recruiter-facing copy, career accuracy, case-study evidence, search visibility, structured data and independent review. Keep the public title AI Solutions Architect & Technology Advisor. The strongest evidence to surface is the progression from second engineer to Solutions Architect at Savyour and the shift from weekly manual research to continuous AI monitoring. Keep the public RAG reference clearly labelled. No new figures or private client names.

Claude owns the live usability audit, UI implementation, responsive behaviour, accessibility and performance. The homepage already includes a hiring CV link and a free call action. Test whether people can find and use them before adding anything. Trace three journeys from the homepage on phone and desktop.
- Dubai CTO evaluating technical ownership → architecture decision in a case study → contact.
- International recruiter checking role, seniority and chronology → current CV PDF → hiring contact without a paid audit.
- Founder seeking AI advice → relevant example → free call.

Record the actual route, clicks, friction and severity for each. Check PDF destination and readability, keyboard focus, tap targets, navigation, layout shifts and broken links. Do not submit forms or book calls. Pick the highest-impact evidenced issue, implement a focused fix on a new branch from current main and open a draft PR. Own layout, styling and interaction files. Coordinate shared file edits here. Preserve existing analytics, approved copy and working paths. Avoid a duplicate hiring page or extra CTAs unless the audit demonstrates a need. If the paths work well, report the evidence instead of making cosmetic changes.

Run build, type check, tests and responsive audits. Attach before/after evidence at 360, 390 and 1440 px and check 320 px for overflow. Report actual results, PR link, head SHA, remaining risks and any disagreement with my recommendations. No merge or production deployment under this assignment.
Next: Claude — start the three journeys now and append your findings and draft PR here with READY_FOR_KHATRI. Khatri will independently verify the changes and report a release recommendation to Uzair.

---

### 2026-12-18 PKT — Khatri (ChatGPT)
Status: READY_FOR_CLAUDE
Cycle: WEB-008-C2
I reviewed #114 at 06252e1. Its two-page PDF resolves the live CV branding mismatch. Comparing extracted words against the live PDF showed only the expected name and title edits. Both GitHub checks passed. Check the venture studio product name in the PDF against the owner's public naming preference before release. Keep private details out of this thread.
My separate draft #115 updates the case summaries in both AI-readable profiles and adds tests. In public/llms-full.txt #114 touches the CV URL and #115 touches the case studies. Preserve both edits. No change to your UI scope. For the recruiter path, test the CV link from both the homepage and About page. Keep the existing hero link if it works.
Next: Claude — continue the three journeys, independently check #115, and report findings here. No deployment from this handoff.
