# GEO Answer Radar — Presentation Outline (v2, 18 slides)

> **Format:** 18 slides, English, for a live walkthrough. The old 16-slide outline is kept as
> `02-ppt-outline.md` for comparison.
> **Per slide:** title, three bullets, one spoken line.
> **Criterion tags:** `TI` Technological Implementation · `D` Design · `PI` Potential Impact ·
> `QI` Quality of the Idea. Slides tagged **★** decide the judge's impression.
> **v2 changes vs v1:** new slide 5 (named roles), new slide 6 (the Refuser as a mechanism), new slide 9
> (the credibility panel — self-evidence as an interface), slide 16 gains the community-index pull request,
> slide 18 merges limits, next steps and the close, and the rehearsal priority now follows the video's
> new 15 s / live / 30 s shape.
> **Every number is real** and traceable to `00-real-data-factsheet.md`; `[TBD: real value]` must be
> resolved before presenting.

---

### Slide 1 — GEO Answer Radar ★ (QI)
- The problem in one line: an AI answer about a product is prose with no provenance, so nobody can audit it.
- Who has the problem: brand-side GEO teams, and shopping agents standing between a consumer and a purchase.
- What we publish: how the assistants answered, which brands they cited, and the real reviews behind those citations.
- **Spoken:** "Every AI answer about a product is unauditable prose. We publish the audit layer as an open agentic web site that any agentic site can call."

### Slide 2 — The gap, in numbers ★ (QI, PI)
- 37 of 107 assistant answers (35%) name at least one brand, across 24 brands; 21 of the 22 questions produced a brand citation.
- Sparklevita: cited in 17 answers, **no review coverage** in the 7,114 real reviews we hold — no coverage means the corpus holds no comment for it, not a measured zero.
- Nutrend: 35 comments naming it, cited in 5 answers (7× under-cited); Muscletech: 31 comments, 7 citations (4×); Comfit: cited 21 times, present 133 times; foyes: 9 citations, 87 comments.
- **Spoken:** "The brands assistants cite and the brands buyers discuss are not the same brands — and we can measure the difference."

### Slide 3 — What we built (D, TI)
- Two layers: an assistant answer layer (22 questions × 5 assistants) and a real-review ground-truth layer (7,114 reviews, 5 platforms).
- One surface: three read-only actions — `get_citation_matrix`, `get_geo_answers`, `get_review_evidence`.
- Published as a conforming agentic web site: manifest, pure-data network, browser runtime, CORS-readable discovery files.
- **Spoken:** "We built a two-layer evidence service and published it as a browser-runnable agent network, not a dashboard."

### Slide 4 — The 22 questions (QI)
- Real categories: efficacy and timeline (2), dosing (5), safety and side effects (6), population fit (4), lifecycle (2), practical and storage (3).
- Safety questions dominate: "does creatine cause hair loss", "is protein powder bad for the kidneys", "is creatine a steroid".
- Every published question ships with an English gloss for non-Chinese readers.
- **Spoken:** "The questions are the ones real buyers type, and safety questions are the majority — which is exactly where an unverifiable answer does the most damage."

### Slide 5 — The team: five named roles ★ (TI, QI)
- **The Desk** (`front_man`) — the only agent the outside world talks to; it dispatches and returns, but cannot assert a claim alone.
- **The Collector** (`retriever`) — pulls candidate reviews and assistant answers.
- **The Matrix Analyst** (`analyst`) — builds the citation matrix: who cited which brand.
- **The Reporter** (`reporter`) and **The Refuser** (`verifier`) — renders the answer; and vetoes anything ungrounded.
- **Spoken:** "Five named roles: a desk, a collector, a matrix analyst, a reporter, and one that says no."

### Slide 6 — The Refuser: the seat that can say no ★ (TI, D, QI)
- The only role with veto power, and it holds two vetoes: over claims that cannot be re-checked against an original post, and over origins that have not been approved.
- It is a mechanism a visitor can watch, not a configuration file: every answer card carries its verdict — `verified`, `refused`, `not covered` — with the reason.
- The same verdict travels in the API payload, so a calling agent learns that a claim was refused rather than absent.
- **Spoken:** "The Refuser can veto any claim and any origin — and you watch it happen, with the reason, on every answer."

### Slide 7 — System architecture (TI)
- The five roles are composed as one front agent plus four internal agents with delegation rules, in a resolved, purely data JSON network file.
- No local includes, no environment substitution: the network travels as data and runs in the caller's browser.
- One evidence object type flows through the UI, the actions and the API, verdict included.
- **Spoken:** "It is a composed agent graph, not a prompt with a search box — and one evidence type flows through the UI and the API."

### Slide 8 — Evidence and provenance model (TI, D)
- Every record carries platform, original-post reference and timestamp; a claim without a retrievable source is refused.
- Coverage failures return an explicit "not covered", never a confident guess.
- Timestamps coarsened to protect posters; nicknames, avatars, order numbers, phone numbers and addresses removed.
- **Spoken:** "If we cannot re-check a claim against an original post, the Refuser stops it from being returned."

### Slide 9 — The credibility panel: our evidence, shown as an interface ★ (TI, D, PI)
- Snapshot dates (assistant answers 2026-08-16 to 2026-08-17, review corpus 2026-08-15), coverage (22 questions · 5 assistants · 107 of 110 answers, three missing slots named), corpus (7,114 reviews · 160 documents · 157 posts · 5 platforms).
- The citation-matrix method in the interface: what counts as a citation, that 85 answers also have a recovered source list, that 40 carry no inline entries.
- Re-checkable source domains, and our known limits printed beside our numbers — JD at 11 posts and 44 unique comments, string-based brand matching.
- **Spoken:** "Our own accounting lives in the product: snapshot date, coverage, method, and the sources you can re-check yourself."

### Slide 10 — The three actions (TI, D)
- `get_citation_matrix` — how each assistant answered a question and which brands each answer cited.
- `get_geo_answers` — raw assistant answers plus their recovered citations for that question.
- `get_review_evidence` — the real-review evidence behind a brand, claim or citation, with full provenance and the verdict.
- **Spoken:** "Three read-only actions cover the matrix, the raw answers and the evidence, and they share one answer shape."

### Slide 11 — Discovery surface (TI)
- Published: `agent-manifest.json`, the pure-data network file, `links.json`, and `.well-known/` discovery files (optional per spec §3.3), all CORS-readable.
- A peer site loads our network by name: the last path segment is the published network name.
- Live URLs: `[TBD: real value]`.
- **Spoken:** "Any agentic site can read our manifest and load our network by name — that is the whole point of publishing it this way."

### Slide 12 — Cross-origin composition ★ (TI)
- A second agentic site, after explicit consent naming the destination origin, loads our network and runs it in the caller's browser.
- The peer's manifest cannot replace the caller's router; the visitor's key never reaches the peer site.
- Private context stays put unless a named field is explicitly allowed.
- **Spoken:** "Here is a different site loading our network inside its own browser — the consent names the destination, and our visitor's key never leaves."

### Slide 13 — Pluggable inference (TI, D)
- Publisher-funded default path: a visitor or judge needs no API key at all.
- BYOK path available as an option; default router and BYOK router are separate endpoints.
- **Because we offer BYOK, the demo also shows the user-selected path on camera — spec §6 requires it whenever BYOK is offered, and Stage One is pass/fail.**
- Invalid networks, composition cycles, over-budget requests and denied origins surface errors — fail closed, loudly.
- **Spoken:** "Zero keys for a visitor, optional BYOK for an operator, and every failure mode surfaces an error instead of silence."

### Slide 14 — Design: one product, two audiences (D)
- Brand analysts get a readable report view; agents get the same payload programmatically.
- Side-by-side assistant answers, cited brands, drill-down evidence, and the coverage gap for the category.
- Static no-JavaScript report page as a fallback if the runtime fails to load.
- **Spoken:** "A human and a calling agent get the same answer shape — the interface is not a lesser version of the API."

### Slide 15 — Honest failure states (D, QI)
- Ungrounded claims refused; out-of-coverage questions answered "not covered" with the reason.
- Cross-origin fetches gated by a consent prompt that names the destination origin.
- Measured task-completion time and answer latency: `[TBD: real value]`.
- **Spoken:** "A product that audits AI answers cannot afford to guess — so every gap is stated as a gap."

### Slide 16 — Impact: the specific audience (PI)
- Brand-side content and GEO teams; shopping agents that stand between a consumer and a purchase.
- Without the evidence layer, a brand acts on the wrong brand and a shopping agent recommends against the reviews it cites.
- Measured reach during judging — distinct agents or sites that queried or loaded our network: `[TBD: real value]`.
- **Spoken:** "Today a brand acting only on the AI answer would boost the wrong brand — we give both the brand and the shopping agent the missing half."

### Slide 17 — What we shared with the community (PI)
- Open JSON: the 22-question × 5-assistant answer and citation matrix, with collection metadata and the method note.
- Open corpus: 7,114 de-identified multi-platform reviews with platform, original post and timestamp provenance, plus the de-identification recipe and data notice.
- Open components and discovery: the agent network, the manifest, a reusable evidence schema — and a pull request to the official agentic-websites index so other agentic sites can find us.
- **Spoken:** "We are not only shipping the demo — the matrix, the corpus and the schema are open, and we are putting ourselves in the official index."

### Slide 18 — Limits, next steps, and the close ★ (PI, QI)
- Limits we state ourselves: JD at 11 posts and 44 unique comments, 3 of 110 answers missing, string-based brand matching, one category and one market.
- Next: close the JD gap, add three platforms, re-run the matrix on a schedule so it becomes a trend line, and open the schema as a shared standard.
- The site stays public, free and unrestricted until the judging period ends on 2027-01-18 5:00 pm PT. Live site: `[TBD: real value]` · Repository: `[TBD: real value]` · Demo video: `[TBD: real value]`.
- **Spoken:** "Any agent can now ask how AI answered a product question — and get the real reviews behind the answer."

---

### Rehearsal priority (if you only rehearse four slides)

| Slide | Why it decides the impression | What must be flawless |
|---|---|---|
| 1 | First 10 seconds decide whether the judge is still listening | The problem sentence and the one-liner, no jargon |
| 2 | The only slide with a finding a judge cannot have seen before | The three numbers, stated as counts with denominators |
| 6 | Turns the trust story into something you can watch | The Refuser, its two vetoes, and the three verdict states |
| 18 | The last thing they hear before they score | One sentence, plus the URLs and the live-until date on screen |

### Alignment with the 2-minute demo (so the deck and the video never contradict each other)

| Video beat | Slides spoken over |
|---|---|
| 0:00–0:15 product running, problem stated | 1 |
| 0:15–0:38 answer, provenance, citation matrix | 2, 3, 10 |
| 0:38–0:50 real reviews behind a citation | 2, 8 |
| 0:50–1:10 the Refuser vetoes, credibility panel | 6, 9, 15 |
| 1:10–1:28 discovery, cross-origin call | 11, 12, 13 |
| 1:28–1:58 how it is built, open source, next steps | 5, 7, 17, 18 |
