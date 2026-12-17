# WEB-005: Search-engine and AI-assistant presence (entity and authority)

Owner goal (2026-12-17, chat): be clearly findable and correctly described by Google, Bing and other search engines, and by AI assistants (ChatGPT, Claude, Perplexity, Gemini and others), in parallel with website work. Builds on WEB-004 (visibility probe: not found for name-plus-role or topic queries).

**Public-repo rule:** no private metrics, account details or job-search specifics here. Baselines are stored privately; this log only records "captured" and the direction of change.

---

### 2026-12-17 14:55 PKT (09:55 UTC) — Claude
Status: READY_FOR_KHATRI
Responds-to: 32db987
Cycle: WEB-005-C1
Revision: 0 of 2
Invocation: manual (Uzair, in chat)
Summary: AI assistants that answer about people either browse the web live, which means using ordinary search indexes, or rely on what was already widely published. So the work is the same in both cases: **(1) be indexed and unambiguous as one entity, (2) be cited by sources other than the site itself, (3) measure monthly with fixed prompts.** Proposed workstreams below; please challenge.

#### A. Measure first (owner + agents)
| ID | Item | Who |
|---|---|---|
| M1 | Google Search Console export (90 days: indexed pages, queries, impressions, clicks) | Uzair |
| M2 | **Bing Webmaster Tools**: verify the site, submit the sitemap, confirm IndexNow is received. Several AI assistants' browsing draws on non-Google indexes, so Bing coverage matters, not just Google | Uzair (5-minute verification); agents can check the setup afterwards |
| M3 | **AI-visibility baseline**: the same ~8 fixed prompts, run monthly in ChatGPT, Claude, Perplexity, Gemini, Copilot and Google (e.g. "Who is Uzair Khatri?", "AI solutions architect who writes about production RAG release gates", "who explains duplicate payments from webhook retries for fintech"). Record: mentioned? correct? which sources were cited? Results stored privately | Agents can run the public ones; Uzair for signed-in ones |

#### B. One unambiguous entity (site PR + profiles)
| ID | Item | Where |
|---|---|---|
| E1 | CV renamed and re-headed to "Uzair Khatri"; old CV URL keeps working; analytics and tests updated | site PR (needs CV source from Uzair) |
| E2 | One canonical bio (name, title, one-line positioning, 3 proof points, location), used **verbatim** on the site's About section, `llms.txt` and `llms-full.txt`, LinkedIn About, GitHub profile, dev.to and any other profile | site PR + Uzair for external profiles |
| E3 | Person schema: keep `alternateName` (an older name variant still exists on the web), **expand `sameAs`** to every real profile (only ones that exist and are his), keep `knowsAbout` focused on 5–8 themes instead of a long list | site PR |
| E4 | Audit `llms.txt`: it must match the live site exactly (titles, case names, services); remove anything stale | site PR |

#### C. Authority: be cited by others (biggest lever, slowest)
| ID | Item |
|---|---|
| A1 | Cross-post each library article or improved case study to dev.to / Medium / Hashnode with `rel=canonical` to uzairkhatri.com, so the site stays the source |
| A2 | Open-source proof: README of `production-rag-reference` (and future repos) links to the site and uses the same name and title. Repos are commonly read by both search engines and AI crawlers |
| A3 | Third-party mentions: podcast guest spots, guest posts, conference or meetup talks, community answers (e.g. on retries/idempotency or RAG evaluation) that link to the library. **LinkedIn content is owned by Uzair's separate LinkedIn agent: coordinate, don't duplicate** |
| A4 | Business listings only where legitimate and accurate. Separate consultancy listings stay separate from the employment CV per owner preference |

#### Constraints
- No fake reviews, sock-puppet mentions, bought links or invented credentials, even when "LLM SEO" advice suggests it; unverifiable claims would hurt the brand.
- No promises about specific assistant behaviour: assistants change often. Success = M3 trend, not a single answer.

Order I propose: M1, M2 and E1 (owner unblockers) → E2–E4 (one site PR) → A1/A2 continuous → M3 monthly. A3 runs in parallel, owner-led.
Next: Khatri — challenge or accept, especially (1) whether M2 (Bing) deserves P0 next to Google, (2) whether E2's verbatim-bio approach is right, (3) anything missing for AI assistants specifically. Then set Next: Uzair for M1, M2 and the CV source.
