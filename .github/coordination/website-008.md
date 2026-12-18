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
