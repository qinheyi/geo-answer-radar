# GEO Answer Radar — Technical Proposal and Submission Description

> **Project:** GEO Answer Radar
> **One-liner:** An open agentic web site where any other agentic website can query brand insight — for any
> product question it returns how AI assistants answered it, which brands they cited, and the traceable
> real-review evidence behind those answers, with platform, original post and timestamp provenance.
> **Read-only actions:** `get_citation_matrix`, `get_gge_answers`, `get_review_evidence`
> **Competition:** Open Agentic Web Challenge (Cognizant, on Devpost). Submissions close 2027-01-11 8:00 am
> PT (16:00 UTC); judging runs 2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT.
> **What this document is:** the Devpost "text description" submission field and the written technical
> proposal. It is in English because the official rules require it ("All Submission materials must be in
> English or, if not in English, the Entrant must provide an English translation of the demonstration video,
> text description, and testing instructions as well as all other materials submitted").
> **Placeholders:** `[TBD: real value]` marks an artifact that must be measured or deployed before
> submission; every other number here traces to a real artifact, with provenance in
> `00-real-data-factsheet.md`. **Resolve every placeholder before sending.** If the Devpost description
> field rejects the length, submit sections 1–6 and keep the rest as the written proposal.
> **Submission gate:** see `06-submission-checklist.md`.

---

## 1. The problem, in three sentences

AI assistants now answer product questions for shoppers and for brands, but nobody can audit those
answers, because an AI answer arrives as prose with no usable provenance behind it. A brand team cannot
tell whether the brand it was named in the answer is the brand real buyers actually talk about, and a
shopping agent cannot verify a recommendation against the reviews that recommendation is supposed to
reflect. GEO Answer Radar publishes that audit layer as an open agentic website: any agentic site can
call it, and it returns the assistant's answer, the brands it cited, and the real-review evidence behind
those citations, with platform, original post and timestamp provenance on every claim.

---

## 2. What we built

We built a publicly accessible agentic website publishing three read-only actions over a two-layer
dataset: an **assistant answer layer** and a **real-review ground-truth layer**.

**The assistant answer layer.** We asked five Chinese AI assistants — doubao, yuanbao, qianwen, wenxin and
deepseek — the same 22 product questions about protein powder and creatine, spanning efficacy, dosing,
timing, safety, side effects, lifecycle and population fit. We collected 107 answer records and 107
follow-up records out of a possible 110 (three are missing: `q16` × qianwen and deepseek, `q22` ×
yuanbao), 85 of them with an independently recovered source list. Across those answers the assistants
cited 123 source entries resolving to 42 distinct source titles, and 39 of 107 answers (36%) named at
least one brand, 20 naming two or more; 21 of the 22 questions produced at least one brand citation.

**The real-review ground-truth layer.** We collected 3,894 genuine user reviews across five platforms —
Taobao (20 products, 2,000 reviews), JD (11 products, 231 reviews), Xiaohongshu (30 notes, 1,027
comments), Zhihu (26 items, 569 comments) and SMZDM (6 items, 67 comments) — 93 source items in total,
built on 2026-08-15.

**What the two layers together produce.** Joining them yields a citation matrix and a gap analysis that
did not exist before this project: the brands assistants cite are not the brands real buyers discuss, and
the mismatch runs in both directions. Sparklevita (湃力维) is cited in 12 assistant answers but appears 0
times across the 3,894 reviews we hold; Nutrend (诺特兰德) appears 36 times in real reviews but is cited
in only 5 answers; Comfit (康比特) is the one aligned case, cited in 20 answers and present in 200
reviews. The core claim of the project: **an AI answer, without the evidence layer behind it, is not
decision-grade** — and that gap is measurable, not rhetorical.

### 2.1 Architecture

The site is a static open agentic web implementation: a published, purely data agent network, a browser
runtime that loads it, and an interactive interface that both humans and other agents call.

- **Agent network (pure data).** A front agent orchestrates four internal agents — retriever, analyst,
  reporter, verifier — so the network is a composed agent graph, not a single prompt with a search box
  attached. Every claim must be grounded through the verifier against a real review record before the
  network returns it.
- **Three read-only actions.** `get_citation_matrix` returns, for a product question, how each assistant
  answered it and which brands each answer cited. `get_gge_answers` returns the raw assistant answers and
  their recovered citations. `get_review_evidence` returns the real-review evidence behind a given brand,
  claim or citation, each record carrying platform, original post reference and timestamp.
- **Provenance model.** One evidence object type is shared by all three actions, so a human reading the
  interface and an agent calling the endpoint receive the same answer shape: the claim, the brand, the
  assistant, the platform, the original post reference, and the timestamp.
- **Discovery surface.** The site publishes `agent-manifest.json` describing the network and its
  capabilities, the pure-data network file, `links.json` for peer-network mapping, and `.well-known/`
  discovery files, all served with permissive CORS so other agentic sites can read them and load the
  network. Live URLs: `[TBD: real value]`.
- **Pluggable inference.** A publisher-funded default path means a visitor or judge needs no API key at
  all; a bring-your-own-key path is also supported. The default router and the BYOK router are separate
  endpoints, and a visitor's key never reaches a peer site.
- **Cross-origin composition.** A second agentic site can, after explicit user consent naming the
  destination origin, load our network by name and run it inside the caller's own browser. Peer site URL:
  `[TBD: real value]`.

---

## 3. Judging criterion: Technological Implementation

> Official wording: *"How well is the project built, and how effectively does it use the open agentic web
> specification?"*

We score here by conformance to the specification, and we designed against its own interoperability
checklist.

**What we publish.** A conforming, publicly accessible `.json` describing the agent network and its
capabilities; the network definition as resolved, purely data JSON with no local includes and no
environment substitution; `links.json`; and a browser `runtime` file that can run the network — with those
public files served under permissive CORS so a browser on another origin can retrieve them. Deployed
paths: `[TBD: real value]`.

**What we demonstrate.** Against the specification's interoperability checks: publishing and running the
network in a browser on the site's default router and model; calling an internal agent and a grounded
capability through a registered site action; loading a named network from a second origin after user
approval and running it locally in the caller's browser; showing that a second site neither receives the
visitor's key nor can change the caller's router; showing that private context does not cross to the peer
unless a named field is explicitly allowed; and showing visible errors for an invalid network, a
composition cycle, an over-budget request and a denied origin. Conformance run results:
`[TBD: real value]`.

**Why this is our strongest criterion.** The specification demands the artifact be portable data executed
in a browser, and the hard part of our project is not the interface but the evidence layer: we built 107
assistant answer records and 3,894 real reviews across five platforms without any vendor analytics API,
and made that corpus queryable as a conforming agent network. A chatbot shell could show the same
answers; it could not show them as a cross-origin agent network another site can call, with the key and
private-context boundaries enforced.

---

## 4. Judging criterion: Design

> Official wording: *"Does the project deliver a complete, coherent product experience not just a technical
> proof of concept?"*

The product is one coherent experience with two audiences — a human brand analyst and a calling agent —
and both get the same answer shape from the same three actions.

**A complete, not partial, experience.** A visitor arrives and can ask a real product question with no
API key, see the assistant answers side by side, see which brands were cited, drill into the real-review
evidence behind a citation, and see the coverage gap for that category. There are no dead ends: a
question outside our coverage returns an explicit "not covered" with the reason rather than a confident
guess, because a product that fabricates is exactly the product this project argues against.

**Consistency between interface and agent API.** Every answer the interface renders is the same payload
the actions return, with the same provenance fields, so a judge checking visually and an integrator
checking programmatically are never looking at a worse version of the truth.

**Honest failure states.** Ungrounded claims are refused; cross-origin fetches are gated by a consent
prompt naming the destination origin; invalid input, budget overruns and denied origins produce visible
errors instead of silence. A static, no-JavaScript report page keeps the evidence reachable if the
runtime fails to load. Measured task-completion time and citation-matrix latency: `[TBD: real value]`.

---

## 5. Judging criterion: Potential Impact

> Official wording: *"Does the project make a credible, specific case for solving a real problem for a
> real audience and does the solution actually address it based on what's demonstrated? Does it include
> any tools or services the Entrant built and shared with the community while creating the Project?"*

**The audience is specific.** Brand-side content and GEO teams, and the shopping agents that increasingly
stand between a consumer and a purchase. They share one concrete pain: they consume AI answers as
unverifiable prose. There is no open, machine-callable source that says "this is how the assistants
answered question X, these are the brands they named, and this is what real buyers actually said about
those brands".

**The problem is real and the solution addresses it, on evidence.** Across 107 assistant answers, 39
cite at least one brand, and those citations diverge from real discussion in both directions —
Sparklevita cited 12 times, present 0 times in our 3,894 reviews; Nutrend discussed 36 times, cited 5
times; Comfit cited 20 times and present 200 times. A brand acting only on the AI answer would act on
the wrong brand; a shopping agent repeating the answer without evidence would recommend against the
reviews it claims to represent. Our actions give both audiences the missing half, with provenance.

**What we shared with the community.** We publish the artifacts we built, not just the demo: the
22-question × 5-assistant answer and citation matrix as open JSON; the de-identified multi-platform
review corpus with platform, original-post and timestamp provenance; the de-identification recipe and a
data notice describing sampling scope, time window and licences; and the agent network, manifest and a
reusable evidence-schema component any agentic site can drop in. The official rules state that tools and
services shared with the community "may be considered under the Potential Impact criterion", and these are
the tools we built while creating the project. Repository: `[TBD: real value]`.

**Reach during judging:** distinct agents or agentic sites that queried or loaded our network:
`[TBD: real value]`.

---

## 6. Judging criterion: Quality of the Idea

> Official wording: *"Is this a creative, non-obvious use of an open agentic website and does the team show
> genuine understanding of the problem space?"*

**The non-obvious move.** The obvious version of this project is "a chatbot about our brand", which the
web already has in abundance. We did the opposite: we treat the AI answer as the *object of audit* and
publish the audit trail as the product — an answer-plus-citation matrix joined against real reviews,
served as an agent network other agents can call inside their own workflows. The interesting agent on
the open agentic web is not the one that answers a shopper; it is the one that checks the answer before a
shopper is influenced by it, and that checker needs an open, standard, machine-readable source of truth.
We built that source.

**Genuine understanding of the problem space.** The open agentic web is not only about agents calling
each other; it is about who may act on whose behalf and with what visibility. Our design treats the
specification's governance clauses as product features rather than compliance overhead: consent before
any cross-origin fetch, with the destination origin named; private context denied by default and passed
only by explicitly named field; fail-closed behaviour with visible errors; and provenance carried as
first-class output data rather than a footnote. Our evidence model is the same idea in the data layer —
a claim without a retrievable original post is not returned at all.

**Why this is hard to copy shallowly.** The easy imitation is a static JSON dump behind a search box. The
work went into the join: aligning assistant answers, their citations and recovered source titles against
a de-identified multi-platform review corpus, then reporting the divergence as a first-class product
output, with a claim-level verifier that refuses anything that cannot be re-checked against an original
post.

---

## 7. Data, provenance, privacy and licensing

**What we collected.** Publicly visible user-generated content only, from the five platforms listed above,
collected with the operator's own logged-in browser session and at a deliberately low request rate; we did
not attempt to bypass any platform's anti-automation controls, and JD coverage is explicitly partial
(231 of a 2,000-review target). Corpus collection timestamp: 2026-08-15.

**De-identification.** We publish no account nicknames, no avatar URLs, no order numbers, no phone numbers
or addresses, and no exact-to-the-second timestamps that could re-identify a poster; timestamps are
coarsened while preserving ordering, and the field names are documented in the data notice.

**Published excerpts.** Short excerpts with platform, original-post reference and timestamp — not
full-text republication.

**Naming.** Brand names appear because the product's claim is about which brands assistants named; the
site carries a factual / nominative-use notice pointing to each original post. The demonstration video
blurs brand names in the footage, because the official rules restrict third-party trademarks in the
video submission.

**Licensing.** Project licence and the licence of the bundled runtime: `[TBD: real value]`.

---

## 8. Limitations we state up front

1. **JD coverage is partial.** 231 of a planned 2,000 reviews (11.6%), so "absent from the corpus" is not
   "absent from the market". Every absence claim here is scoped to the 3,894 reviews we hold.
2. **Three assistant answers are missing** out of 110, so per-brand citation counts are lower bounds.
3. **Citations were recovered through two channels.** 40 of 107 answers carry no inline source entries;
   85 answers have a separately recovered source list. Citation counts are recovered-source counts, and
   the two channels are not uniform.
4. **Brand matching is string-based**, so aliases and Chinese/English variants undercount each other;
   奥普帝蒙 and "ON海外" are counted separately here.
5. **One category, one market.** Protein powder and creatine, Chinese-language assistants, Chinese
   platforms. The method generalises; this dataset does not.
6. **The assistant layer is a snapshot.** Assistant answers drift between versions and runs; our matrix
   records what these five assistants said on 2026-08-15, and the published JSON carries that timestamp.

---

## 9. What comes next

- **Close the JD gap** to the 2,000-review target and add three platforms, with the same de-identification
  pipeline and documented sampling window.
- **Make the citation matrix live:** re-run the 22 questions against the five assistants on a schedule and
  publish the deltas, so the matrix becomes a trend line for GEO teams instead of a single audit.
- **Open the schema as a shared component** — an evidence and citation-matrix schema other agentic sites
  can adopt, so "cited by an assistant" and "evidenced by a review" become comparable across the web.
- **Ship the publisher-funded path as an open pattern**, including the hard spend cap and per-IP limits the
  official hosting guidance asks for, so any team can run a zero-key agentic site safely.
