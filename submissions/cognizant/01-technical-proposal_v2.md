# GEO Answer Radar — Technical Proposal and Submission Description (v2)

> **Project:** GEO Answer Radar
> **One-liner:** An open agentic web site where any other agentic website can query brand insight — for any
> product question it returns how AI assistants answered it, which brands they cited, and the traceable
> real-review evidence behind those answers, with platform, original post and timestamp provenance.
> **Read-only actions:** `get_citation_matrix`, `get_geo_answers`, `get_review_evidence`
> **Competition:** Open Agentic Web Challenge (Cognizant, on Devpost). Submissions close 2027-01-11 8:00 am
> PT (16:00 UTC); judging runs 2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT.
> **What this document is:** the Devpost "text description" submission field and the written technical
> proposal. It is in English because the official rules require it ("All Submission materials must be in
> English or, if not in English, the Entrant must provide an English translation of the demonstration video,
> text description, and testing instructions as well as all other materials submitted").
> **Placeholders:** `[TBD: real value]` marks an artifact that must be measured or deployed before
> submission; every other number traces to a real artifact, with provenance in `00-real-data-factsheet.md`.
> **Resolve every placeholder before sending.** **The Devpost text description is sections 1–6 — measured
> **2,779 words** by raw `wc -w` over sections 1–6, and **2,663** whitespace-separated tokens that contain
> at least one alphanumeric character (re-measure after every edit); sections 7–9 are the written-proposal
> appendix.** Devpost's official help documentation states **no length limit** for the description field —
> confirm the actual limit in the input box when logged in; if the field rejects the length, submit sections
> 1–6 and keep the rest as the written proposal.
> **Gate:** `06-submission-checklist_v2.md`; **change log:** `07-v2-change-log.md`.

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
deepseek — the same 22 product questions about protein powder and creatine (efficacy, dosing, timing,
safety, side effects, lifecycle, population fit). We collected 107 answer records and 107 follow-ups out
of 110 possible (three missing: `q16` × qianwen and deepseek, `q22` × yuanbao), 85 with an independently
recovered source list. The answers cite 974 source entries — 869 with a link, 105 with only a title —
resolving to 497 distinct source links, 494 distinct source titles and 173 source domains; 37 of
107 answers (35%) name at least one brand, 29 name two or more, and 21 of the 22 questions produced a
brand citation. Those citations name 24 brands.

**The real-review ground-truth layer.** We collected 7,114 genuine user reviews across five platforms —
Taobao (33 posts, 4,584 comments), JD (11 posts, 231 collected records that de-duplicate to 44 unique
comments once the same inline comment repeated across SKUs is removed), Xiaohongshu (54 notes, 1,609
comments), Zhihu (54 items, 829 comments) and SMZDM (8 items, 48 comments) — 160 documents, 157 of which
carry comments, built on 2026-08-15.

**What the two layers together produce.** The brands assistants cite are not the brands real buyers
discuss, and the mismatch runs in both directions. The core claim: **an AI answer, without the evidence
layer behind it, is not decision-grade** — and that gap is measurable, not rhetorical.

### 2.1 Named roles, and one seat that can veto

The network is written as a small team of named roles with one explicit authority to stop things, because
a product whose subject is trust has to show where trust is enforced.

| Role | Network agent | Responsibility |
|---|---|---|
| **The Desk** (`front_man`) | front agent | The only agent the outside world talks to. It clarifies, dispatches and returns the answer; it cannot assert a claim on its own. |
| **The Collector** (`retriever`) | internal agent | Pulls candidate review records and assistant answers for a question. |
| **The Matrix Analyst** (`analyst`) | internal agent | Builds the citation matrix: which assistant cited which brand, and how often. |
| **The Reporter** (`reporter`) | internal agent | Renders the answer, the matrix and the coverage gap. |
| **The Refuser** (`verifier`) | internal agent — **the audit seat** | The only role with veto power. It stops any claim, any answer and any cross-origin fetch that cannot be re-checked against a retrievable original post, and it owns the two refusal states a user sees: *refused* and *not covered*. |

**The Refuser is a mechanism a visitor can watch, not a configuration file.** Every answer card carries
its verdict — `verified`, `refused`, `not covered` — and a refusal card states the reason and what would
be needed to answer it. The same verdict travels in the API payload, so a calling agent learns that a claim
was refused, not merely absent. The Refuser also holds the second veto: before any contact with another
origin, the peer policy names the destination and requires approval, and a denied origin produces a
visible refusal rather than a silent timeout.

### 2.2 The data credibility panel — our evidence, shown as an interface

The fastest way to prove an implementation is genuine is to publish your own measurement surface. The site
therefore carries a permanent **data credibility panel** stating what our numbers mean:

| Panel field | What it states |
|---|---|
| **Snapshot dates** | The assistant answers are a snapshot of **2026-08-16 to 2026-08-17**; the review corpus is a separate, earlier capture of **2026-08-15**. Both dates are carried in the published JSON — the site never shows one date for both layers. |
| **Coverage** | 22 questions · 5 assistants · 107 of 110 answers collected · the three missing slots are named, not hidden. |
| **Corpus** | 7,114 reviews · 160 documents (157 carry comments) · 5 platforms, with per-platform counts broken out. |
| **Citation-matrix method** | What counts as a citation (source entries attached to an answer; brands matched against the cited source titles), that 85 answers also carry an independently recovered source list, and that 40 answers carry no inline source entries at all. |
| **Re-checkable source domains** | The 494 distinct cited source titles, with their domains and counts, each linkable back to the original post. 105 of the 974 citation entries carry a title only and therefore no domain. |
| **Known limits** | JD coverage is partial — 11 posts, 231 comment records collected, but 44 unique comments once the same inline comment repeated across SKUs is removed; brand matching is string-based, so a brand named only under an unregistered spelling may still be missed; three answers are missing. |

The numbers in this submission are the numbers the panel shows: a judge can open it, read the exact
accounting of our dataset, and re-check the sources we say are checkable.

### 2.3 Architecture

A static open agentic web implementation: a published, purely data agent network, a browser runtime that
loads it, and an interactive interface that both humans and other agents call.

- **Agent network (pure data).** The five roles above are composed as one front agent plus four internal
  agents with delegation rules, in a resolved JSON network file — a composed agent graph, not a single
  prompt with a search box attached.
- **Three read-only actions.** `get_citation_matrix` returns how each assistant answered a question and
  which brands each answer cited; `get_geo_answers` returns the raw answers with their recovered
  citations; `get_review_evidence` returns the real-review evidence behind a given brand, claim or
  citation, each record carrying platform, original post reference, timestamp and verdict.
- **Discovery surface.** The site publishes `agent-manifest.json` describing the network and its
  capabilities, the pure-data network file, `links.json`, and `.well-known/` discovery files (optional
  per spec §3.3), all with permissive CORS so other agentic sites can read them and load the network.
  URLs: `[TBD: real value]`.
- **Pluggable inference.** A publisher-funded default path means a visitor or judge needs no API key at
  all; a bring-your-own-key path is also supported. The default router and the BYOK router are separate
  endpoints, and a visitor's key never reaches a peer site. **Because we offer BYOK, the demo also shows the
  user-selected path on camera — spec §6 requires demonstrating it whenever BYOK is offered, and Stage One is
  pass/fail.**
- **Cross-origin composition.** A second agentic site can, after explicit user consent naming the
  destination origin, load our network by name and run it inside the caller's own browser. Peer site URL:
  `[TBD: real value]`.

---

## 3. Judging criterion: Technological Implementation

> Official wording (Rules §6): *"How well is the project built, and how effectively does it use the open
> agentic web specification?"*
> The bar this answers to, quoted from **another hackathon's** official page — Codegeist 2026, Rules §6
> (https://codegeist2026.devpost.com/rules) — a reference only, **not** this challenge's rule: *"Does the app feel like a genuine, working,
> non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"*

We publish a conforming, publicly accessible `.json` describing the agent network and its capabilities;
the network definition as resolved, purely data JSON with no local includes and no environment
substitution; `links.json`; and a browser `runtime` file that can run the network — all served under
permissive CORS so a browser on another origin can retrieve them. Deployed paths: `[TBD: real value]`.

We demonstrate **all seven** of the specification's own interoperability checks (spec §6): (1) publishing a
two-agent HOCON network and a manifest from an ordinary HTTPS host; (2) loading and running that network in a
browser on the site's published default router and model — **and, because we offer BYOK, also demonstrating the
user-selected path**; (3) calling an internal agent and at least one grounded capability through a registered
site action; (4) after user approval, loading an exactly named network from a second origin and running it
locally in the caller's browser; (5) showing that, with a user key active, the second site never receives it
and cannot change the caller's router; (6) showing that private context is absent at the peer unless a named
field is explicitly allowed; and (7) showing visible errors for an invalid network, a composition cycle, an
over-budget request and a denied origin. Conformance run results: `[TBD: real value]`.

**Why we earn points here.** The hard part is not the interface but the evidence layer: 107 assistant
answer records and 7,114 real reviews across five platforms, built without any vendor analytics API and
made queryable as a conforming agent network another site can call. A chatbot shell could show the same
answers; it could not show them as cross-origin portable data with the key and private-context boundaries
enforced, a veto seat that can reject a claim, and an in-product panel publishing our own limits.

---

## 4. Judging criterion: Design

> Official wording (Rules §6): *"Does the project deliver a complete, coherent product experience not just a
> technical proof of concept?"*

The product is one coherent experience with two audiences — a human brand analyst and a calling agent —
and both get the same answer shape from the same three actions.

A visitor arrives, asks a real product question with no API key, sees the assistant answers side by side,
sees which brands were cited, drills into the real-review evidence behind a citation, watches the Refuser
refuse a claim that cannot be grounded, and reads the credibility panel explaining exactly what our numbers
cover. There are no dead ends: a question outside our coverage returns an explicit "not covered" with the
reason rather than a confident guess, because a product that fabricates is exactly the product this
project argues against.

**Consistency between interface and agent API.** Every answer the interface renders is the same payload the
actions return, with the same provenance fields and the same verdict, so a judge checking visually and an
integrator checking programmatically never see a worse version of the truth.

**Self-evidence as an interface.** The credibility panel is not a documentation page — it is part of the
product surface, reachable from every answer, reporting our limits beside our numbers. A reviewer's first
instinct on a brand-claims product is "who says so?"; this product answers that before it is asked.

**Honest failure states.** Ungrounded claims are refused; cross-origin fetches are gated by a consent
prompt naming the destination origin; invalid input, budget overruns and denied origins produce visible
errors instead of silence. A static, no-JavaScript report page keeps the evidence reachable if the runtime
fails to load. Measured task-completion time and citation-matrix latency: `[TBD: real value]`.

**The demo shows the thing working, not a recording of it.** Our demonstration video is one continuous
screen recording of the deployed site with the real dataset loaded — a question typed live, the matrix
rendering from live data, a refusal happening in real time — because the fastest way to look non-trivial
is to be non-trivial on camera. (The one-continuous-take rule is **our own choice, not an official
requirement**: Devpost's guidance is "Edit … don't be afraid to do multiple takes", and we keep a
one-take safety recording as the fallback.)

---

## 5. Judging criterion: Potential Impact

> Official wording (Rules §6): *"Does the project make a credible, specific case for solving a real problem for
> a real audience and does the solution actually address it based on what's demonstrated? Does it include any
> tools or services the Entrant built and shared with the community while creating the Project?"*

**The audience is specific.** Brand-side content and GEO teams, and the shopping agents that increasingly
stand between a consumer and a purchase. They share one concrete pain: they consume AI answers as
unverifiable prose. There is no open, machine-callable source that says "this is how the assistants
answered question X, these are the brands they named, and this is what real buyers actually said about
those brands".

**The problem is real and the solution addresses it, on evidence.** Across 107 assistant answers, 37 cite
at least one brand, and across the 24 brands those citations name they diverge from real discussion in both
directions — Sparklevita is cited 17 times and has **no review coverage** in our 7,114 reviews (**no coverage** means the corpus holds no comment for that brand, not a measured zero); Nutrend is named in 35
review comments but cited in only 5 answers (**7× under-cited**); Muscletech is named in 31 comments against
7 citations (**4× under-cited**); Comfit is cited 21 times and present in 133 comments; foyes is cited 9 times
against 87 comments. A brand acting only on the AI answer would act on the wrong brand; a
shopping agent repeating the answer without evidence would recommend against the reviews it claims to
represent.

**What we shared with the community.** We publish the artifacts we built, not just the demo: the
22-question × 5-assistant answer and citation matrix as open JSON; the de-identified multi-platform review
corpus with platform, original-post and timestamp provenance; the de-identification recipe and a data
notice describing sampling scope, time window and licences; and the agent network, manifest and a reusable
evidence-schema component any agentic site can drop in. We also submit a pull request to the official
agentic-websites index so other agentic sites can discover this one, rather than waiting to be found. The
official rules state that tools and services shared with the community "may be considered under the
Potential Impact criterion", and these are the tools we built while creating the project. Repository:
`[TBD: real value]`; index PR: `[TBD: real value]`.

**Reach during judging:** distinct agents or agentic sites that queried or loaded our network:
`[TBD: real value]`.

---

## 6. Judging criterion: Quality of the Idea

> Official wording (Rules §6): *"Is this a creative, non-obvious use of an open agentic website and does the team
> show genuine understanding of the problem space?"*

**The non-obvious move.** The obvious version of this project is "a chatbot about our brand", which the web
already has in abundance. We did the opposite: we treat the AI answer as the *object of audit* and publish
the audit trail as the product — an answer-plus-citation matrix joined against real reviews, served as an
agent network other agents can call inside their own workflows. The interesting agent on the open agentic
web is not the one that answers a shopper; it is the one that checks the answer before a shopper is
influenced by it, and that checker needs an open, standard, machine-readable source of truth.

**Genuine understanding of the problem space.** The open agentic web is not only about agents calling each
other; it is about who may act on whose behalf and with what visibility. So we gave the network one named
seat that can say no — the Refuser — with two vetoes: over claims that cannot be re-checked, and over
origins that have not been approved. The specification's governance clauses become product features rather
than compliance overhead: consent before any cross-origin fetch with the destination named, private context
denied by default and passed only by explicitly named field, fail-closed behaviour with visible errors, and
provenance as first-class output data. A claim without a retrievable original post is not returned at all.

**Why this is hard to copy shallowly.** The easy imitation is a static JSON dump behind a search box. The
work went into the join: aligning assistant answers, their citations and recovered source titles against a
de-identified multi-platform review corpus, then reporting the divergence as a first-class product output,
with a claim-level verifier that refuses anything that cannot be re-checked against an original post.

---

## 7. Data, provenance, privacy and licensing

**What we collected.** Publicly visible user-generated content only, from the five platforms listed above,
collected with the operator's own logged-in browser session and at a deliberately low request rate; we did
not attempt to bypass any platform's anti-automation controls, and JD coverage is explicitly partial
(11 posts; 231 comment records collected, 44 unique comments once the same inline comment repeated
across SKUs is removed). Corpus collection timestamp: 2026-08-15.

**De-identification.** We publish no account nicknames, no avatar URLs, no order numbers, no phone numbers
or addresses, and no exact-to-the-second timestamps that could re-identify a poster; timestamps are
coarsened while preserving ordering, and the field names are documented in the data notice. Published
excerpts are short, with platform, original-post reference and timestamp — not full-text republication.

**Naming.** Brand names appear because the product's claim is about which brands assistants named; the site
carries a factual / nominative-use notice pointing to each original post. The demonstration video blurs
brand names in the footage, because the official rules restrict third-party trademarks in the video
submission.

**Licensing.** The project and the bundled official runtime are both under **Apache-2.0** — `site/README.md`
states it, and the bundled `runtime/LICENSE.txt` is the Apache License 2.0. *When the Devpost form asks for
the licence, pick Apache-2.0, not the MIT that appears as the example default in Devpost's own help
article — confirm the dropdown's actual options when logged in.*

---

## 8. Limitations we state up front

1. **JD coverage is partial.** JD holds 11 posts: 231 comment records were collected, but only 44 are
   unique once the same inline comment repeated across SKUs is removed, so "absent from the corpus" is not
   "absent from the market". Every absence claim here is scoped to the 7,114 reviews we hold, and a brand
   with no comment in that corpus is marked **no coverage** rather than a measured zero.
2. **Three assistant answers are missing** out of 110, so per-brand citation counts are lower bounds.
3. **Citations were recovered through two channels.** 40 of 107 answers carry no inline source entries;
   85 answers have a separately recovered source list. Citation counts are recovered-source counts, and
   the two channels are not uniform.
4. **Brand matching is string-based**, so aliases and Chinese/English variants undercount each other;
   奥普帝蒙 and "ON海外" are counted separately here.
5. **One category, one market.** Protein powder and creatine, Chinese-language assistants, Chinese
   platforms. The method generalises; this dataset does not.
6. **The assistant layer is a snapshot.** Assistant answers drift between versions and runs; our matrix
   records what these five assistants said on 2026-08-16 to 2026-08-17, and the published JSON carries that
   timestamp.

All six limits are displayed inside the product's credibility panel, so a user sees them at the same moment
they see the numbers.

---

## 9. What comes next

- **Close the JD gap** — JD holds 11 posts and 44 unique comments against a much larger catalogue — and add
  three platforms, with the same de-identification
  pipeline and documented sampling window.
- **Make the citation matrix live:** re-run the 22 questions against the five assistants on a schedule and
  publish the deltas, so the matrix becomes a trend line for GEO teams instead of a single audit.
- **Open the schema as a shared component** — an evidence and citation-matrix schema other agentic sites
  can adopt, so "cited by an assistant" and "evidenced by a review" become comparable across the web.
- **Ship the publisher-funded path as an open pattern**, including the hard spend cap and per-IP limits the
  official hosting guidance asks for, so any team can run a zero-key agentic site safely.
- **Operate the site through the judging period.** It stays publicly accessible, free and unrestricted until
  the judging period ends on 2027-01-18 5:00 pm PT, and the repository README states this commitment next
  to the snapshot date and the de-identification method.

Where each of the four official criteria is proven — slide, video timestamp and public artifact — is mapped
in `06-submission-checklist_v2.md`, section I.
