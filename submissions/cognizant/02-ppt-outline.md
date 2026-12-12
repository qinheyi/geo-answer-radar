# GEO Answer Radar — Presentation Outline (16 slides)

> **Format:** 16 slides, English, for a live or recorded walkthrough.
> **Per slide:** title, three bullets, one spoken line (the line is what you say out loud).
> **Criterion tags:** `TI` Technological Implementation · `D` Design · `PI` Potential Impact · `QI` Quality of the Idea.
> Slides tagged **★** are the ones that decide the judge's impression — rehearse those until they are
> automatic, and protect their time in the cut.
> **Every number below is real** and traceable to `00-real-data-factsheet.md`. Markers `[TBD: real value]`
> must be resolved before the deck is presented.
> **Speaker note:** the total spoken time of the 16 spoken lines is roughly 2 minutes of continuous talk,
> so the deck also works as the verbal track of the required sub-two-minute demo video.

---

### Slide 1 — GEO Answer Radar ★ (QI)
- One-liner: an open agentic web site any other agentic site can query for auditable brand insight.
- The audience problem: AI answers cannot be audited; they arrive as prose with no usable provenance.
- What we publish: how assistants answered, which brands they cited, and the real-review evidence behind those citations.
- **Spoken:** "Every AI answer about a product is unauditable prose. We publish the audit layer as an open agentic web site that any other agentic site can call."

### Slide 2 — The gap, in numbers ★ (QI, PI)
- 39 of 107 assistant answers (36%) name at least one brand; 21 of 22 questions produced a brand citation.
- Sparklevita: cited in 12 answers, 0 mentions in the 3,894 real reviews we hold.
- Nutrend: 36 real mentions, cited in 5 answers; Comfit: cited 20 times, present 200 times.
- **Spoken:** "The brands assistants cite and the brands buyers discuss are not the same brands — and we can measure the difference."

### Slide 3 — What we built (D, TI)
- Two layers: an assistant answer layer (22 questions × 5 assistants) and a real-review ground-truth layer (3,894 reviews, 5 platforms).
- One product surface: three read-only actions — `get_citation_matrix`, `get_gge_answers`, `get_review_evidence`.
- Published as a conforming agentic web site: manifest, pure-data network, browser runtime, CORS-readable discovery files.
- **Spoken:** "We built a two-layer evidence service and published it as a browser-runnable agent network, not a dashboard."

### Slide 4 — The 22 questions ★ (QI)
- Real categories: efficacy and timeline (2), dosing (5), safety and side effects (6), population fit (4), lifecycle (2), practical and storage (3).
- Safety questions dominate: "does creatine cause hair loss", "is protein powder bad for the kidneys", "is creatine a steroid".
- Every published question ships with an English gloss for non-Chinese readers.
- **Spoken:** "The questions are the ones real buyers type, and safety questions are the majority — which is exactly where an unverifiable answer does the most damage."

### Slide 5 — System architecture (TI)
- Front agent orchestrates retriever, analyst, reporter and verifier; every claim must pass the verifier against a real review record.
- Pure-data network file: resolved JSON, no local includes, no environment substitution.
- Shared evidence object type, so the human interface and the agent API return the identical answer shape.
- **Spoken:** "It is a composed agent graph, not a prompt with a search box — and one evidence type flows through both the UI and the API."

### Slide 6 — Evidence and provenance model (TI, D)
- Every record carries platform, original-post reference and timestamp; claim without a retrievable source is refused.
- Coverage failures return an explicit "not covered", never a confident guess.
- Timestamps coarsened to protect posters; nicknames, avatars, order numbers, phone numbers and addresses removed.
- **Spoken:** "If we cannot re-check a claim against an original post, the network refuses to return it."

### Slide 7 — The three actions (TI, D)
- `get_citation_matrix` — how each assistant answered a question and which brands each answer cited.
- `get_gge_answers` — raw assistant answers plus their recovered citations for that question.
- `get_review_evidence` — the real-review evidence behind a brand, claim or citation, with full provenance.
- **Spoken:** "Three read-only actions cover the matrix, the raw answers and the evidence, and they share one answer shape."

### Slide 8 — Discovery surface ★ (TI)
- Published: `agent-manifest.json`, the pure-data network file, `links.json`, and `.well-known/` discovery files, all CORS-readable.
- A peer site loads our network by name: the last path segment is the published network name.
- Live URLs: `[TBD: real value]`.
- **Spoken:** "Any agentic site can read our manifest and load our network by name — that is the whole point of publishing it this way."

### Slide 9 — Cross-origin composition ★ (TI)
- A second agentic site, after explicit consent naming the destination origin, loads our network and runs it in the caller's browser.
- The peer's manifest cannot replace the caller's router; the visitor's key never reaches the peer site.
- Private context stays put unless a named field is explicitly allowed.
- **Spoken:** "Here is a different site loading our network inside its own browser — the consent names the destination, and our visitor's key never leaves."

### Slide 10 — Pluggable inference (TI, D)
- Publisher-funded default path: a visitor or judge needs no API key at all.
- BYOK path available as an option; default router and BYOK router are separate endpoints.
- Visible errors for invalid networks, composition cycles, over-budget requests and denied origins — fail closed, loudly.
- **Spoken:** "Zero keys for a visitor, optional BYOK for an operator, and every failure mode surfaces an error instead of silence."

### Slide 11 — Design: one product, two audiences (D)
- Brand analysts get a readable report view; agents get the same payload programmatically.
- Side-by-side assistant answers, cited brands, drill-down evidence, and the coverage gap for the category.
- Static no-JavaScript report page as a fallback if the runtime fails to load.
- **Spoken:** "A human and a calling agent get the same answer shape — the interface is not a lesser version of the API."

### Slide 12 — Honest failure states (D, QI)
- Ungrounded claims refused; out-of-coverage questions answered "not covered" with the reason.
- Cross-origin fetches gated by a consent prompt that names the destination origin.
- Measured task-completion time and answer latency: `[TBD: real value]`.
- **Spoken:** "A product that audits AI answers cannot afford to guess — so every gap is stated as a gap."

### Slide 13 — Impact: the specific audience ★ (PI)
- Brand-side content and GEO teams; shopping agents that stand between a consumer and a purchase.
- Without the evidence layer, a brand acts on the wrong brand and a shopping agent recommends against the reviews it cites.
- Measured reach during judging — distinct agents or sites that queried or loaded our network: `[TBD: real value]`.
- **Spoken:** "Today a brand acting only on the AI answer would boost the wrong brand — we give both the brand and the shopping agent the missing half."

### Slide 14 — What we shared with the community (PI)
- Open JSON: the 22-question × 5-assistant answer and citation matrix.
- Open corpus: 3,894 de-identified multi-platform reviews with platform, original post and timestamp provenance.
- Open components: the agent network, the manifest, and a reusable evidence schema any agentic site can adopt.
- **Spoken:** "We are not only shipping the demo — the matrix, the corpus and the schema are all open for other builders."

### Slide 15 — Limits and next steps (PI, QI)
- Partial JD coverage (231 of 2,000), 3 of 110 answers missing, string-based brand matching, one category and one market.
- Next: close the JD gap, add platforms, re-run the matrix on a schedule so it becomes a trend line, and open the schema as a shared standard.
- Publication licence and runtime licence: `[TBD: real value]`.
- **Spoken:** "Here is exactly where our data is thin — and closing those gaps is the first thing on our roadmap."

### Slide 16 — Close (QI)
- One line: any agent can ask how AI assistants answered a product question — and get the real reviews behind it.
- Public site: `[TBD: real value]` · Repository: `[TBD: real value]` · Demo video: `[TBD: real value]`.
- **Spoken:** "Any agent can now ask how AI answered a product question — and get the real reviews behind the answer."

---

### Rehearsal priority (if you only rehearse four slides)

| Slide | Why it decides the impression | What must be flawless |
|---|---|---|
| 1 | First 10 seconds decide whether the judge is still listening | The one-liner and the problem sentence, no jargon |
| 2 | The only slide with a finding a judge cannot have seen before | The three numbers, stated as counts with denominators |
| 9 | The strongest proof that this is a real agentic web site | Consent prompt visible, key-not-leaked visible |
| 16 | The last thing they hear before they score | One sentence, site and repository URLs on screen |
