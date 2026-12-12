# GEO Answer Radar — v3 change log

> What changed from v2 to v3, and why. Driven by two authoritative inputs and the explicit instructions of
> 2026-12-05: the citation audit `08-citation-audit.md` (32 checked quotations, M1–M8 mandatory, S1–S7
> recommended), the canonical numbers change list `08-canonical-numbers-change-list.md` (rev. 4), and
> `data/metrics.json` as the machine-readable source of truth. **Where the change list and
> `metrics.json` disagree, `metrics.json` wins** — it is the newer artefact and the one the site's own
> contract tests assert against.
> **v1 and v2 files are untouched** and kept for comparison; they are superseded and must not be
> submitted.

### How to read the tables in this log

The quoted strings in the tables below — the pre-change wording, the superseded figures, the retired
wordings — are an **archive of the text as it was before the change**, kept so that anyone can diff
exactly what moved and why. **They are not the current wording.** The current wording lives only in the
body of `01`–`04`, `06` and `00-real-data-factsheet.md`; when you `grep` for these strings, exclude this
log and the mirror's change section.

Two of them are especially easy to misread as current rules:

- **"payment is made within 60 days"** is a **retired phrasing**. The rule says prizes are *delivered*
  within 60 days of Devpost receiving the completed Required Forms (Rules §8.3) — which is not a payment
  date, and we state no payout date anywhere.
- **"01-05"** is a **retired target submission date**, replaced everywhere by **2027-01-04 08:00 PT**; the
  string "2027-01-05" survives only as the Beijing-time conversion of that PT target.

## Files

| v3 file | Replaces | Purpose |
|---|---|---|
| `01_technical-proposal_v3.md` | `01-technical-proposal_v2.md` | Canonical numbers, the seven specification checks, the code-anchored roles, the corrected header |
| `02_ppt-outline_v3.md` | `02-ppt-outline_v2.md` | 18 slides: new slide 8 (the seven checks), rewritten roles slide, BYOK slide, updated numbers |
| `03_demo-video-script_v3.md` | `03-demo-video-script_v2.md` | Re-recorded spoken line, new BYOK segment, linked quotes, corrected attributions |
| `04_qa-answers_v3.md` | `04-qa-answers_v2.md` | 15 questions on the canonical numbers, with the JD and coverage semantics answered |
| `05-cn-mirror_v3.md` | `05-cn-mirror_v2.md` | Chinese parallel of the whole v3 set |
| `06-submission-checklist_v3.md` | `06-submission-checklist_v2.md` | Form fields, corrected attributions, seven checks with the BYOK row, sign-in confirmations, submission timing |
| `08-tbd-fill-sheet.md` | — | Every placeholder with file, line, source and verification, plus the final gate |

---

## 1. Citation audit M1–M8 — all eight implemented

| # | What | Where | How it was fixed |
|---|---|---|---|
| **M1** | The header claimed a word-count band that no Devpost document states, and quoted a word count that did not reproduce | `01_technical-proposal_v3.md` header | Band deleted. Now: no length limit is documented in help articles 122 or 126, the limit is whatever the form shows after sign-in, and the submission text is reported as **measured** — **3,362 tokens**, alphanumeric runs on the §1–§6 slice, the method stated in the header and the same single figure used in the checklist and the Chinese mirror — with §8 named as the first thing to compress and §3–§6 named as the thing never to compress. |
| **M2** | The specification's §6 self-check was listed as six items; item 1 was missing and item 2's BYOK branch was dropped | `01` §3, `02` slide 8, `03` 01:18–01:26, `06` §D | All seven checks are now listed verbatim in the proposal, as a slide, as a checklist table and as a video segment. Because we offer BYOK, the conditional branch of check 2 is a real obligation: the user-selected router/model/credential path must be demonstrated. It has its own video segment and its own checklist row (2b). |
| **M3** | Three Devpost quotations had no source link | `03` §0 | Each now carries the Devpost blog link (https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video), and the 15 s / 2 min / 30 s shape is described as the **3-minute** template it is, which we compress to this challenge's 2-minute cap. |
| **M4** | The other hackathon's criterion was quoted in a truncated form | `01` §3, `03` §0 | Now quoted in full — "…not just a shallow wrapper **or a single hardcoded demo path?**" — with its source (Codegeist 2026 rules §6, https://codegeist2026.devpost.com/rules) and an explicit note that it is **not** this challenge's rule, only a reference. We also note that the truncated half is stricter than what we ship: we offer three inference modes, not one hardcoded path. |
| **M5** | The checklist put "public source repository" under a column headed "Official requirement" | `06` §A row 10 | Re-attributed: no official requirement lists it for this challenge; Devpost's standard Step 4 form includes a repository field as an **example** (article 126 says forms vary). Added the licence trap: the bundled official runtime is Apache-2.0, so the licence field must not be the example default that the standard form pre-fills. |
| **M6** | "No prize or payout date" was attributed to Rules §8, which does not forbid it | `06` §B row 9, `04` Q5 | Re-attributed to **our own policy**, and the rules' actual wording kept accurate: prizes are *delivered* within 60 days of Devpost receiving the completed Required Forms. |
| **M7** | The action name carried a two-letter transposition in its middle syllable | All v3 files | Renamed to **`get_geo_answers`**, matching the code the implementation side already changed (`site/site-actions.js`, `bridge/agent-mcp.json`) and the names pinned by the action contract test. **This is a typo fix, not a style choice**: a public API name that reads as a misspelling costs points on Technological Implementation for no reason. |
| **M8** | The planned final submission sat six days before the deadline | `06` §J, `02` slide 18, `01` header | Target submission moved to **2027-01-04 08:00 PT**, at least one week before the official 2027-01-11 8:00 am PT deadline, because Devpost help article 126 Step 6 says a submission made at least a week early gets a baseline-eligibility pre-check and a message if anything needs revision. Fallback written down: if we are not ready by 01-04, submit a compliant complete placeholder that day and replace it before the deadline. |

## 2. Recommended items with no dispute — also implemented

| Ref | Change | Where |
|---|---|---|
| S1 | Added the form fields: project name, tagline, thumbnail (≤5 MB, 3:2), built-with tags (≤25), the improvement explanation, submitter type, country, category | `06` §A-2 |
| S2 | Added the "submit at least a week early for the pre-check" step and a 48-hour revision turnaround | `06` §J |
| S3 | ~~"payment is made within 60 days"~~ (**superseded wording — not the current rule**) → "prizes are **delivered** within 60 days of Devpost receiving the completed Required Forms" (current wording) | `06` §H, `04` Q5 |
| S4 | `.well-known/` marked **optional per spec §3.3** and moved out of the conformance table | `01` §2.3, `06` §B row 10 and §D row 8 |
| S5 | All four criterion quotations now marked **Rules §6**, with the note that the challenge page carries a slightly shorter wording of Potential Impact | `01` §3–§6, `02` |
| S6 | "One continuous take" is now labelled **our choice, not an official rule**, next to the official advice to edit, to take multiple takes and to record a one-take version early — which our safety take already follows | `03` §1 |
| S7 | Added that Devpost's blog FAQ permits text-to-speech at most hackathons, which is why we do not use it here (this challenge requires the entrant's own explanation); and that "no static screenshots" is our rule derived from the official advice to use realistic demo content, not a literal rule | `03` §1 |

## 3. Canonical numbers — one source, applied everywhere

Every number now comes from `data/metrics.json` and the canonical table in `data/README.md` §0, which the
project's own contract tests assert one by one.

| Concept | Superseded | v3 |
|---|---|---|
| Citation entries | the pre-correction count | **974** (869 with a link, 105 title-only, 87 of those naming a source site) |
| Distinct source links / titles / domains | 42 titles | **497** links · **494** titles · **173** domains |
| Answers naming a brand | the pre-correction ratio | **37 of 107 (35%)**, 29 naming two or more |
| Published comments | the pre-correction corpus size | **7,114** unique (from 7,350 records) |
| Corpus scope | 93 items | **160** documents, **157** posts with comments |
| JD | the pre-correction coverage phrasing | **11 documents, 231 records, 44 unique comments** |
| Capture dates | one date | **two**: answers 2026-08-16 → 2026-08-17, corpus 2026-08-15 |

**The JD gap is explained, not hidden.** 231 collected records de-duplicate to 44 unique comments because
the same inline comment repeats across several SKUs of one product; we publish each comment once. Saying
so is better than quoting the larger raw number, which the published corpus does not contain.

**Coverage is marked, never zero-filled.** Twelve of the twenty-four cited brands have no user comment in
the corpus we hold; the site marks them "no coverage", and the documents use the same wording. The
honest phrase is "no review of this brand in the corpus we hold", not "no review exists".

**Where `metrics.json` disagreed with the change list, `metrics.json` won** — the numbers this v3 uses are
the ones the site actually serves.

## 4. Two things the change list did not cover, found while building v3

**The network publishes one front agent, not five.** v2 described "a front agent plus four internal
agents". The shipped network is a single agent — `geo_analyst`, the manifest's `front_man` — with three
read-only tools and a renderer. v3 therefore anchors the five-role story to what exists: the roles name
the steps of the pipeline (Desk / Collector / Matrix Analyst / Reporter / Refuser) and each is tied to its
real implementation, with the Refuser being the grounding rule set that decides *cited* versus *mentioned*
and refuses claims that cannot be re-checked. The narrative device from the champion playbook survives;
the claim about the code no longer does.

**The default browser path is a deterministic local stub.** The manifest ships `llm_router.base_url =
browser://mock`, with a BYOK router and a publisher-funded path available. The data layer is real; the
inference layer has a documented default. That is legitimate — the requirement is a non-trivial
implementation, not a hosted model — but it must be said out loud, so the video script now carries a
decision point: either publish the site with the publisher-funded router live so the on-camera answer is a
real model call, or keep the stub and say so in the narration. Either is defensible; saying nothing is not.

## 5. Step 5 of the video — final form, after the rendering fix

**The problem it had.** The runtime's mock truncated the tool result to 1,200 characters, so the shot
showed one assistant and a wall of escaped JSON instead of the comparison.

**The fix on the implementation side.** The action now puts the comparison and the conclusion first in the
returned payload, and a new rendering layer (`site/transcript.js`, alongside changes to `site/site.js`,
`site/site-actions.js`, `site/radar-data.js`, `site/styles.css`, `site/README.md` and
`scripts/build_dataset.py`, which now strips HTML from source titles) turns the tool result into a card:
the question row, one English conclusion row, the five-row comparison table (Assistant / Cited brands /
Sources / Domains), a collapsed "What each assistant answered" section and the clickable source links.

**What changed in the script.** Step 5 is no longer a tour with two fallback paths; it is one shot with a
measured procedure:

- ask **「肌酸一天吃多少？各 AI 助手引用了哪些品牌？」** — and it must be the **first question of a new
  session**, because in mock mode the runtime picks tools in registration order: the first question lands
  on the five-assistant comparison, the second on the next tool. If something was asked before, click
  **New chat** first.
- press Enter, then **wait 3.5 seconds** — three tools run before the card appears — and **rest the mouse on
  the table** so the camera faces it.
- dwell: table 4 s, scroll down 2 s to the source links, back to the table.
- the spoken line is now the fact-bound one: *"Same question, five assistants. Two of them cited a brand —
  Yuanbao cited four, Qianwen one. Doubao, Wenxin and DeepSeek cited nobody, even though DeepSeek still
  pulled nineteen sources."* (28 words; exactly 8 s at 210 wpm, 11 s at 150 wpm), with a 7-word short line
  for a tighter slot.
- **The fact boundary is now explicit in the script**: DeepSeek cited no brand but pulled nineteen sources;
  Wenxin is the one with nothing at all. Counts may be spoken, brand names stay blurred on screen.
- **The raw payload is not on screen.** "Tool call trace — get_geo_answers (raw JSON)" is collapsed by
  default; the script may open it for one line — "Below is the complete tool call record."

**Numbers re-measured against the canonical matrix** (`data/citation_matrix.json`, `q14`): Doubao 14 sources
and no brand, Yuanbao 4 sources and 4 brands (titles only, no links), Qianwen 4 sources and 1 brand,
Wenxin 0 and 0, DeepSeek 19 and none — 41 cited sources in total, which is the number the card's own
conclusion row prints. The script quotes that row verbatim and says: if the screen disagrees with it, the
screen wins.

**Timing.** The narration is now 252 words (232 with the short line) — 100.8 s at 150 words per minute inside the same 118-second runtime, every segment keeping at least 1.0 s of margin; the timeline did not move, so the deck's alignment table and the specification-to-timestamp map stay valid.

## 6. Two more things that changed after the step-5 card landed

**The step-5 placeholder is resolved — path A is live.** The rendering layer is on
(`site/site.js` imports `TranscriptRenderer` from `site/transcript.js`), the card was run in a browser, and
the capture is at `site/docs/screenshot-transcript-after.png`. The card's five rows match
`data/citation_matrix.json` q14 cell by cell: Doubao 14 sources / 0 brands, Yuanbao 4 sources / 4 brands
(`linked_count` 0), Qianwen 4 sources / 1 brand, Wenxin 0 / 0, DeepSeek 19 sources / 0 brands. So the
placeholder sheet's row 32 now reads *resolved — path A*, and **path B stays in the script as the fallback**
for the two things that can still go wrong on the day: the mock's tool rotation handing the question to
another tool if it is not the first question of a new session, or a network problem. The hard rule is
stated on both paths: read the numbers off the live page, say only what you can see, and if the screen
disagrees with the canonical matrix, the screen wins.

**"4 sources · 0 domains" — we say it before the judge asks.** A title-only citation has no domain by
nature, and the Yuanbao row is exactly that case, so the cell has to carry a visible "without link" tag
rather than a bare zero. The method sentence now appears in three places:

- the technical proposal's method paragraph: 974 entries = 869 with a link + 105 title-only, the 105 have
  no domain by nature, 87 of them still name a source site, both counts published as
  `citation_entries_without_link` and `citation_entries_with_source_site` in the dataset README, section 0;
- the deck, slide 10: the method is on screen rather than in a footnote, and slide 3 says why the title-only
  entries exist at all;
- the video, in the credibility-panel shot: *"Some assistants return titles without links — the site marks
  those instead of hiding them."*

**One gap this exposed, left as a build item for the implementation side.** The comparison table currently
renders the Sources and Domains cells as bare numbers, and the comparison row carries no per-row count of
title-only entries — the global 105 exists only in the metadata. Until the row exposes that count and the
cell renders the tag, the shot would leave "4 sources · 0 domains" standing unexplained. That is row 33 of
the placeholder sheet, and a checklist line in the video gate: verify the tag on screen before recording;
if it is not visible, say so in the narration rather than pretending the card already explains it.

**Timing.** The narration is 252 words (232 with the short line) — 100.8 s at 150 words per minute in the same 118-second runtime, with **at least +1.0 s of margin in every segment** (the tightest are "Problem and subject" and "Answer + provenance"). No boundary moved: the method sentence went into the credibility-panel shot because step 5's card window is about eight seconds once the 3.5-second render wait is taken out of the shot, and the brand-count line already fills it — the opening clause is spoken over the wait.

## 7. The root-word collision evidence moved from the internal log into the submitted materials

Two brands among the twelve marked "no coverage" have a root word that does occur in our corpus, always
in a different sense: the root for 元素力 appears in five comments, all about trace elements or
multi-element formulations, and the root for 雀巢健康科学 appears in one comment, in a non-nutrition
category context. Both are recorded in the brand registry's `root_note` field, and an independent
re-computation from the raw corpus — alias substring match with the `exclude` rule — reproduces every
count in the published table.

**Why this had to leave this log.** It was only here, in an internal file that is not submitted, so a
judge who asks "are those zeros a gap in your collection?" would have had no answer. It is now in the
three places a judge can actually reach: the proposal's data section (counting rule, the two collisions,
the `root_note` field), a footnote on deck slide 10 (no new slide — the table is already eight), and the
credibility-panel shot in the video, where it is **on screen and not spoken**: that segment has 1.2 s of
margin and nothing else may be added to it. No product title or comment text is quoted; the second case
is described only as a non-nutrition price comparison, so it cannot be misread as a product
recommendation or as stray category data in the corpus.

## 8. Trademark decision — confirmed, with its source
**Decision (confirmed by Eason): brand names are blurred in the video; the site keeps full brand names
with a factual / nominative-use notice pointing at each original post.**

Source: the Devpost "What to Submit" bullet on the video states *"must not include third party trademarks,
or copyrighted music or other material unless the Entrant has permission to use such material."* Rules §4
imposes no equivalent restriction on the content of the site itself. The project decision to expose real
brand names applies to the site and the data, not to the film. The earlier "Eason to confirm this split"
note is now an executed decision, recorded here with its authority.

## 9. The transcript card now says what the zero means (2026-12-05)

**What was wrong.** Two defects in the same table, both visible on the demo screen.

1. **A wrong number.** The comparison card took the domain count from the six sources it shows,
   not from the whole source list of the answer. **26 of the 107 answers showed a smaller domain
   count than the citation matrix cell for the same question and assistant** — q01 Doubao read
   "2 domains" on the card and "19 domains" in the matrix. The card and the matrix were two
   different answers to the same question on the same page.
2. **A zero that looked like a missing measurement.** The card rendered Sources and Domains as
   bare numbers, so the Yuanbao row read "4 sources · 0 domains" with nothing on the cell. The
   proposal, deck slide 10 and the video script all say the title-only entries are marked
   **visibly on the cell**, not in a footnote — and the comparison row did not even carry a
   per-row count of them (the 105 existed only in the global metadata).

**What changed.**

- `site/radar-data.js`: the counts are now taken from the whole source list, and each comparison
  row carries `linked_count`, `without_link_count` and `domain_count`. The citation matrix action
  carries the same three numbers.
- `site/transcript.js`: the Domains cell renders a visible amber **without link** tag next to the
  zero it explains, and a one-line note under the table says what the tag means. The conclusion
  line adds "N of them carry only a title and have no domain by nature."
- `site/styles.css`: the tag and the note get their own styles.
- `site/tests/data-contract.test.mjs`: four new assertions — the comparison row counts the whole
  source list like its matrix cell, the comparison row reports the sources that carry no link,
  the title-only rows are the 21 the snapshot says they are, and **the README states the number of
  checks this file runs**, so the count cannot drift again. **86 → 90 assertions.**

**Verified in the browser**, on the live site, asking "肌酸一天吃多少" (q14): the card renders all
five rows and the Yuanbao row reads `4` sources, `0` domains **with the tag on the cell**;
Doubao 14 / 1, Qianwen 4 / 4, Wenxin 0 / 0, DeepSeek 19 / 16 — every row now equal to
`data/citation_matrix.json` q14. Capture: `site/docs/screenshot-transcript-after.png`.

## 10. The same rule on every zero, not only the Yuanbao one (2026-12-05, second pass)

**What was still wrong.** §8 fixed the Yuanbao row of the transcript card. Two things were left.

1. **The counts still came from the page, not from the matrix.** The comparison row took its
   source count from the answer record's own source list. The numbers happened to agree with the
   citation matrix cell for all 107 answers, but that agreement was luck, not construction: the
   card was reading its own list while the matrix published the counts.
2. **The Wenxin row was still a bare zero.** Wenxin returns no source list at all, so its 22 cells
   read "0 sources · 0 domains" with nothing on the cell — the same defect as the Yuanbao row, one
   row over. The citation matrix table on the page explained the title-only case but not the
   no-source-list case.

**What changed.**

- `site/radar-data.js`: the comparison rows now read `source_count`, `linked_count` and
  `without_link_count` **from the citation matrix cell** of the same (question, assistant) pair.
  The page never recounts; the cell is the published place where those counts live.
- `site/transcript.js`: the marker is a pure function of the row (`domainMarker()`), so the card
  and the test read the same rule. A zero-domain cell whose sources were all title-only carries the
  amber **"N without link"** tag; a zero-domain cell whose answer came back with no source list
  carries the quiet **"no source list"** tag; a cell that has domains but also title-only sources
  carries a quiet **"N without link"** tag, so a complete cell never shouts. The note under the
  table names all three. The table keeps its four columns.
- `site/site.js`: the citation matrix table uses the same words — `6 sources · 0 domains · 6
  without link`, `0 sources · 0 domains · no source list` — so the two tables read the same.
- `site/tests/data-contract.test.mjs`: the card is now rendered against a small DOM stub, and the
  assertions read **the card a judge reads**, not the source text of the renderer: every zero
  domain cell carries a marker, a complete cell carries none, the marker says what the data says,
  a complete cell never gets the loud marker, the marker tone follows the case, the note appears
  exactly when a cell carries a marker, and every title-only row reports the matrix cell's own
  count. **90 → 97 assertions.**
- **The count of these checks is guarded too.** `site/tests/check-count-claims.json` lists every
  document that states a check count; the contract test reads each number back out of the document
  and compares it with the number the test actually runs, so a stale count fails the build instead
  of reaching a judge. `node site/scripts/sync-check-counts.mjs` writes the real number into every
  one of them. This is the fix for the two defects an earlier read-only pass reported on the
  canonical change list — a hand-typed "(84 checks)" in a header and a different hand-typed total
  in the same file: the third version of that number cannot appear now. The current-state claims
  are guarded; the change-log deltas are history.
- `data/README.md`: the Wenxin known-gap wording corrected (its cells are empty, not "thinner"),
  the marker vocabulary documented, and the check count updated.

**Verified in the browser**, on the local site, asking "肌酸一天吃多少" (q14): the card renders all
five rows — Yuanbao `4` sources, `0` domains **with the amber "4 without link" tag**; Wenxin
Yiyan `0` sources, `0` domains **with the quiet "no source list" tag**; Doubao 14 / 1, Qianwen
4 / 4, DeepSeek 19 / 16 — every row equal to `data/citation_matrix.json` q14. The note under the
table names both markers. Capture: `site/docs/screenshot-transcript-after.png`.

## 11. Self-check performed on this revision

> The strings named in this section are the retired ones listed above — they are archived pre-change text, not the current wording.
- The retired two-letter action name — zero occurrences across the v3 set.
- The example permissive licence pre-filled in the form — never used as the project's licence; the Apache-2.0 requirement is stated in the proposal §7 and
  the checklist §A-2 / §K.
- The invented word-count band and the unreproducible word count — removed; replaced by one measured figure with its method stated (3,362 tokens, §1–§6 slice; 3,350 by raw `wc -w` on the same slice) and the "no documented limit" statement. No second counting convention appears anywhere in the set.
- **That figure now reproduces.** A read-only audit on 2026-12-05 found the header claimed 3,066 tokens while the slice it names measures **3,362** by that very method (3,350 by raw `wc -w`, 3,204 by whitespace tokens carrying an alphanumeric character) — the same "quotes a number that does not reproduce" defect that M1 had already fixed once. The header now states **3,362 tokens** and, for transparency, the raw `wc -w` figure beside it; 01 / 05 / 06 / 07 / 08 were updated together, and an independent re-measurement of the §1–§6 slice returns the same two numbers.
- The old target submission date — replaced by the 2027-01-04 08:00 PT target everywhere.
- Every superseded count listed in the canonical change list — zero occurrences in the v3 set.
- Every number cross-checked against `data/metrics.json`.
- The seven specification checks appear in all four places: the proposal §3, the deck slide 8, the
  checklist §D and the video segment list.
- The video step 5 carries the card procedure, the fact boundary (DeepSeek's nineteen sources and
  no brand; Wenxin at zero) and the new-session rule; the placeholder sheet and the Chinese mirror
  carry the same text and the same line numbers.
- The "4 sources · 0 domains" case is stated in all three required places
- The root-word collision evidence is in the proposal's data section, a footnote on deck slide 10 and the
  credibility-panel shot in the video, where it is shown and not spoken. — the proposal's method
  paragraph, deck slide 10, and the video's credibility-panel shot — with the two published counts
  (`citation_entries_without_link`, `citation_entries_with_source_site`) named.
- That case is now **shown, not only stated**: the visible "without link" tag ships on the Domains
  cell of the card, verified in the browser against the live site (see §8).
- The data-contract count is 97, and the README and the test now check each other, so the two
  cannot disagree again.
- The same guard covers the submission documents: every document that states a check count is
  read back out of the document and compared with the number the test actually runs.
- The Potential Impact section contains no money, payout or prize-timing statement.
