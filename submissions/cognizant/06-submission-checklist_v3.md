# GEO Answer Radar — Submission Checklist v3 (operational annex)

> Companion to `01_technical-proposal_v3.md`. **This is an internal working document, not a submitted
> artifact.** Every `[TBD: real value]` must be resolved before the Devpost form is submitted; the
> consolidated placeholder sheet is `08-tbd-fill-sheet.md`.
> **Attribution rule:** anything marked "verbatim" carries an official link; anything that is our own
> policy or inference is labelled as ours. Never attribute a self-imposed rule to the organiser.

## A. Submission artifacts (Devpost "What to Submit" / Rules §4)

| # | Artifact | Official requirement | Value / link | Done |
|---|---|---|---|---|
| 1 | Public agentic site URL | Required | `[TBD: real value]` | ☐ |
| 2 | Conforming public `.json` describing the agent network and its capabilities | Required | `[TBD: real value]` | ☐ |
| 3 | Browser `runtime` file that can run the network | Required | `[TBD: real value]` | ☐ |
| 4 | Interface for users or agents to interact with the network | Required | `[TBD: real value]` | ☐ |
| 5 | Optional interface for configuring LLMs and keys | Optional | `[TBD: real value]` | ☐ |
| 6 | Network able to interact with the site and to be called by other agentic sites | Required | `[TBD: real value]` | ☐ |
| 7 | Text description | Required | `01_technical-proposal_v3.md` §1–§6 | ☐ |
| 8 | Demo video — under 2 minutes, browser footage, entrant narrates, public on YouTube | Required | `[TBD: real value]` | ☐ |
| 9 | One or more screenshots | Required | `[TBD: real value]` | ☐ |
| 10 | Public source repository | **Official requirement: none listed for this challenge.** Devpost's standard Step 4 form includes a repository-URL field, but that is an example field and forms vary. We publish the repository anyway. | `[TBD: real value]` | ☐ |
| 11 | Otari account email + one problem encountered with Otari | Only if Otari is used. **Our LLM routes are GLM / MiniMax / OpenRouter — Otari is not used, so this line does not apply.** | Not applicable | ☐ |
| 12 | Shared community tools described and linked | Optional; the rules say these "may be considered under the Potential Impact criterion" | `[TBD: real value]` | ☐ |
| 13 | Pull request to the official agentic-websites index | Optional; the mechanism is documented in the official repository README, not in the challenge rules | `[TBD: real value]` | ☐ |

### A-2. Form fields that must be filled (Devpost help article 126, Step 2–4)

| # | Field | Requirement | Value | Done |
|---|---|---|---|---|
| 1 | Project name | Required | GEO Answer Radar | ☐ |
| 2 | Project tagline / elevator pitch | Required | `[TBD: real value]` | ☐ |
| 3 | Thumbnail | JPG/PNG/GIF, ≤5 MB, 3:2 | `[TBD: real value]` | ☐ |
| 4 | Built-with tags | Required, **25 maximum** | `[TBD: real value]` | ☐ |
| 5 | "Explanation of how you improved your project during the hackathon" | Present on the standard form; Rules §4 "New & Existing" asks entrants to explain how the project was significantly updated during the submission period. **Our project was created inside the submission period — confirm the exact field wording after sign-in and write the real answer.** | `[TBD: real value]` | ☐ |
| 6 | Submitter type, country of residence, category | Standard form fields | `[TBD: real value]` | ☐ |
| 7 | **Licence dropdown** | **Must be Apache-2.0 — not the licence pre-filled in the form's example.** The standard form pre-fills a different permissive licence; we bundle the official reference runtime, whose `runtime/LICENSE.txt` is the Apache License 2.0, so submitting the example licence would contradict the IP terms. | Apache-2.0 | ☐ |
| 8 | Description length limit | **Not documented** — help articles 122 and 126 give no word or character cap. Confirm on the form. | `[TBD: real value]` | ☐ |

## B. Non-negotiable operating conditions

| # | Condition | Source | Check |
|---|---|---|---|
| 1 | Site publicly accessible, free of charge and without restriction until the judging period ends | Rules §4 "Testing" | ☐ |
| 2 | **Judging ends 2027-01-18 5:00 pm PT — the site must still be up on that date and stay up** | Rules §1 | ☐ |
| 3 | All submission materials in English | Rules §4 "Language Requirements" | ☐ |
| 4 | Video contains no third-party trademarks and no copyrighted music | Devpost "What to Submit", video bullet | ☐ |
| 5 | Video narration is the entrant's own voice, not AI-generated | Devpost "What to Submit", video bullet ("must include the Entrant explaining the Project (not AI generated)") | ☐ |
| 6 | Video shows the project running in a web browser | Devpost "What to Submit", video bullet | ☐ |
| 7 | Site conforms to the open agentic web specification | Devpost "Requirements" | ☐ |
| 8 | Third-party data and SDKs used with authorisation; open-source licences respected | Rules §4 "Intellectual Property" and "Third Party Integrations" | ☐ |
| 9 | No prize or payout date stated anywhere in the submission | **Our own policy**, not an official prohibition — Rules §8 regulates the payout process and does not forbid an entrant from mentioning it | ☐ |
| 10 | `.well-known/` discovery files published | **Optional per spec §3.3** — "not required for this version's conformance". A bonus, not a compliance item | ☐ |

## C. Demo video gate

| # | Check | Status |
|---|---|---|
| 1 | One continuous recording; no splices, no pre-recorded clips (**our choice** — Devpost's blog explicitly allows editing and multiple takes; we still export a one-take safety version first) | ☐ |
| 2 | Question typed on camera, cursor visible | ☐ |
| 3 | Real dataset on camera — no mock data, no static screenshots (**our rule**, derived from the official advice to use realistic demo content) | ☐ |
| 4 | Product visible by 00:08; problem stated by 00:15 | ☐ |
| 5 | Live refusal shown at 00:50, reason visible for two seconds | ☐ |
| 6 | Credibility panel shown with the real numbers, both capture dates and the JD note | ☐ |
| 7 | `agent-manifest.json` and a `.well-known/` file opened from live URLs | ☐ |
| 8 | **BYOK segment at 01:18 shows a visitor-supplied key driving a real answer, and the key never leaves the browser** | ☐ |
| 9 | Peer-site call shown on the real second origin, consent prompt visible | ☐ |
| 10 | Runtime ≤ 1:58, verified with `ffprobe` or the YouTube trim slider | ☐ |
| 11 | Public on YouTube before the link is pasted into Devpost | ☐ |
| 12 | Safety take (unbroken, no retakes) exported as a fallback | ☐ |

## D. Spec conformance — the seven interoperability checks (spec §6)

| # | Check | Status |
|---|---|---|
| 1 | Publish a two-agent network and a manifest from an ordinary HTTPS web host | `[TBD: real value]` |
| 2 | Load and run the network in a browser on the published default router and model | `[TBD: real value]` |
| 2b | **Because we offer BYOK: also demonstrate the user-selected path** (visitor chooses router, model and credential; the key stays in the browser) | `[TBD: real value]` |
| 3 | Call an internal agent and at least one grounded capability through MCP or a registered local site action | `[TBD: real value]` |
| 4 | After user approval, load an exact named network from a second origin and run it locally in the caller's browser | `[TBD: real value]` |
| 5 | With a user key active, the second site never receives it and cannot change the caller's router | `[TBD: real value]` |
| 6 | Private context absent at the peer unless a named field is explicitly allowed | `[TBD: real value]` |
| 7 | Visible errors: invalid network, composition cycle, over-budget request, denied origin | `[TBD: real value]` |
| 8 | `.well-known/` discovery files published — **optional per spec §3.3**, a bonus rather than a conformance requirement | `[TBD: real value]` |
| 9 | The Refuser's refusal and not-covered states visible in the running site | `[TBD: real value]` |

## E. Data credibility panel — the fields the panel must display

| # | Field | Value to display |
|---|---|---|
| 1 | Capture dates | Answers 2026-08-16 to 2026-08-17; review corpus 2026-08-15 — shown as two separate dates |
| 2 | Coverage | 22 questions · 5 assistants · 107 of 110 answers · 3 missing slots named · 37 of 107 answers name a brand · 29 name two or more · 21 of 22 questions · 24 brands cited · 12 with no review coverage |
| 3 | Corpus | 7,114 unique comments · 7,350 records before de-duplication · 160 documents · 157 posts with comments · 5 platforms (Taobao 33/4,584 · JD 11/44 · Xiaohongshu 54/1,609 · Zhihu 54/829 · SMZDM 8/48) |
| 4 | Citation method | 974 entries = 869 with a link + 105 title-only (all Yuanbao, no domain by nature, 87 of them naming a source site) → 497 distinct links · 494 distinct titles · 173 domains; a brand counts as cited when one of its aliases appears in the title of a source the assistant returned |
| 5 | Re-checkable sources | The 494 distinct source titles and 173 source domains with counts, linking back to the original posts |
| 6 | Known limits | JD's 44 unique comments from 231 records; alias-based brand matching (two spellings were missed by the first matcher); 12 brands with no coverage; one category, one market, two capture dates |

## F. README operations block (paste into the repository README)

```markdown
## Operations and availability

- **Live site:** <URL> — publicly accessible, free of charge and without any restriction, continuously
  available from the submission date until the judging period ends on **2027-01-18 5:00 pm PT**, and
  best-effort afterwards.
- **Two capture dates, always shown separately:** the assistant answers were captured **2026-08-16 to
  2026-08-17** (Beijing time); the review corpus was captured **2026-08-15**. The dataset README, section 0,
  holds the canonical number table and the definition behind every metric.
- **De-identification:** no account nicknames, avatar URLs, order numbers, phone numbers or addresses are
  published, and timestamps are coarsened while preserving ordering. See `data/README.md` for the method and
  the field-by-field mapping.
- **Coverage is marked, not zero-filled:** twelve cited brands have no user comment in the corpus we hold.
  They are reported as "no coverage", never as zero.
- **Licensing:** the bundled official reference runtime is used under the Apache License 2.0
  (`runtime/LICENSE.txt`); the project licence is <PROJECT_LICENSE>.
```

## G. Canonical numbers — the values that must not drift

> **Every number in these documents comes from one generated source.** `data/metrics.json` is written by
> `scripts/build_dataset.py` and asserted by **97 data-contract checks** in
> `site/tests/data-contract.test.mjs`, so the figures the site publishes and the figures the submission
> quotes cannot drift apart — the same build produces both, and a mismatch fails the build. The table of
> record, with every definition, is `data/README.md` section 0.
>
> The count of the checks is itself checked: the contract test reads this number back out of the
> documents and compares it with the number it actually runs, so it cannot go stale either.

Source of truth: `data/README.md` §0, generated by `scripts/build_dataset.py`, asserted by the project's own
contract tests. If a document and the site disagree, the site and the dataset README are right.

| Concept | Value |
|---|---|
| GEO questions | 22 |
| AI assistants | 5 |
| Answer records / follow-up records | 107 / 107 (3 of 110 slots missing, marked) |
| Answers with a recovered source list | 85 |
| Citation entries | 974 (869 with a link, 105 title-only, 87 of those naming a source site) |
| Distinct source links / titles / domains | 497 / 494 / 173 |
| Answers citing a brand / 2+ brands | 37 of 107 (35%) / 29 |
| Questions with a brand citation | 21 of 22 |
| Brands cited / brands without review coverage | 24 / 12 |
| Unique comments / records / documents / posts | 7,114 / 7,350 / 160 / 157 |
| Taobao · JD · Xiaohongshu · Zhihu · SMZDM | 33 docs, 4,584 · 11 docs, 44 · 54 docs, 1,609 · 54 docs, 829 · 8 docs, 48 |
| Sparklevita | 17 cited answers, no review coverage |
| Nutrend | 5 cited answers, 35 comments naming it, 4 posts |
| Comfit | 21 cited answers, 133 comments, 13 posts |
| Brands cited but never named in a comment | Swisse 斯维诗 (1 comment, 1 post), 安利纽崔莱 (1 comment) |

**Superseded values must not reappear.** The complete list of retired counts, the retired action name and
the retired layer name live in `08-canonical-numbers-change-list.md` §3 and in `07_v3-change-log.md` §3 —
read them there, do not copy them into any document. Retired are: the pre-correction corpus size and
per-platform counts, the pre-correction citation-entry and source counts, the pre-correction brand-citation
ratio and the pre-correction JD coverage phrasing. Also retired: the phrasing that reported a brand's
corpus mentions at the lower pre-fix number, the pre-fix citation count for ON 奥普帝蒙, the statement that
Swisse had no review at all, and any claim that 湃力维 and 维力维 are one brand.

## H. Prize handling (our own reference — never in the submission)

- First prize is **$5,000 in cash plus $1,500 in Mozilla Otari credits**; the rules also list second and
  third prizes and a separate employee prize.
- A potential winner must return the Required Forms within **10 business days** of them being sent, and
  prizes are **delivered** within 60 days of the organiser receiving those forms. The rules' word is
  *delivered*, not *paid into your account*.
- Non-US residents will typically need a **W-8BEN**; cross-border transfer costs and taxes are the winner's
  own.
- **Never state a payout date in the submission, the video or the Q&A**, and never imply the prize is
  guaranteed. This is our own conservative policy, not a rule in the challenge rules.

## I. Criterion → proof → where a judge sees it

| Official criterion | The proof | Slide | Video timestamp | Public artifact |
|---|---|---|---|---|
| Technological Implementation | Conforming manifest, pure-data network, browser runtime, CORS-readable public files; all seven specification checks including the BYOK branch; cross-origin load with consent; key never reaches the peer; private context stays; invalid input fails loudly | 7, 8, 12–14 | 01:10–01:34 | Live site, manifest URL, network URL |
| Design | One surface for humans and agents, shared payload and verdict, refusal and not-covered states, credibility panel, static fallback | 6, 9, 10, 15 | 00:50–01:10 | Live site, no-JS fallback page |
| Potential Impact | 37 of 107 answers naming brands; divergence against 7,114 comments; the open artifacts and the index pull request | 16, 17 | 01:34–01:58 | Repository, dataset README, index PR |
| Quality of the Idea | Audit layer rather than another chatbot; five roles with one veto seat; governance clauses as product features | 2, 5, 6, 18 | 01:34–01:58 | Live site, published matrix |

**Cross-check:** the alignment table at the end of `02_ppt-outline_v3.md` must match the timeline in
`03_demo-video-script_v3.md` (0:00–0:15 problem, 0:15–1:34 live run, 1:34–1:58 build and next steps).
Re-check both after any edit.

## J. Submission timing and the organiser's pre-check

| # | Item | Detail | Done |
|---|---|---|---|
| 1 | Official deadline | **2027-01-11 8:00 am PT (16:00 UTC)** — Devpost page and Rules §1 | ☐ |
| 2 | Our target submission | **2027-01-04 8:00 PT** (Beijing 2027-01-05 00:00, UTC+8) — at least one week early, so the organiser runs the baseline-eligibility pre-check and tells us what needs revision (Devpost help article 126, Step 6: submitting at least a week before the deadline gets the submission checked for baseline eligibility, and you receive a message if anything requires revisions) | ☐ |
| 3 | If we are not ready by 01-04 | Submit a compliant, complete placeholder on 01-04, then replace it with the best version before the deadline | ☐ |
| 4 | Revision turnaround | If the pre-check message arrives, fix within 48 hours and resubmit | ☐ |
| 5 | Judging period | 2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT — the site stays up through it | ☐ |

## K. Sign-in confirmations (5 minutes, do them before writing anything else)

| # | What to confirm | How | Result |
|---|---|---|---|
| 1 | Does the description field have a length limit? | Open the submission form, look for a counter or hint under the Project story field. The text to paste is §1–§6 of the proposal, currently **3,362 tokens** (method stated in the proposal header) | `[TBD: real value]` |
| 2 | What does the licence field offer, and is Apache-2.0 selectable? | Same form; the example pre-fills a different licence | `[TBD: real value]` |
| 3 | Does the form really contain "Explanation of how you improved your project during the hackathon", and what is its exact wording? | Same form — do not assume; article 126 says forms vary | `[TBD: real value]` |
| 4 | How many built-with tags does this form allow? | Same form; the standard form says 25 maximum | `[TBD: real value]` |
| 5 | Which repository and video URL fields exist? | Same form | `[TBD: real value]` |
