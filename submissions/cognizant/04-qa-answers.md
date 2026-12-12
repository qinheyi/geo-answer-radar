# GEO Answer Radar — Anticipated Q&A (15 questions)

> **Usage:** four categories, each answer fits in roughly 30 seconds of speech. The bullet points are the
> beats, not the script — say them as one short paragraph. The "likely follow-up" is the question that
> usually comes next, with a short answer you can deploy immediately.
> **Rule:** every number below is real and traceable to `00-real-data-factsheet.md`. Anything not yet
> measured appears as `[TBD: real value]` — fill it before the Q&A, do not improvise a number.
> **Judges** (official page): Babak Hodjat (Chief AI Officer, Cognizant), Ramesh Raskar (Prof. MIT Research,
> Founder Project NANDA), Risto Miikkulainen (Prof. Computer Science, UT Austin).

---

## A. Technical detail (4)

### Q1. What exactly is an "agent network" here, and how is it different from a normal API?
- We publish a composed agent graph as **pure data**: a front agent plus retriever, analyst, reporter and
  verifier agents, each with its own tools and delegation rules, in a resolved JSON network file.
- The browser runtime loads that data and executes it; nothing about the graph is hard-coded in the page.
- Three read-only actions expose it — `get_citation_matrix`, `get_gge_answers`, `get_review_evidence` — and
  every one of them returns the same evidence object shape.
- **Likely follow-up — "So is it just REST with extra steps?"** No: the API is a view onto a network that
  a *caller's* browser can load and run on another origin. The interesting capability is that the network
  travels, not the endpoint.

### Q2. Where does the data come from, and is it reproducible?
- Two layers, both built by us: 22 product questions put to five Chinese assistants (107 answers and 107
  follow-ups collected out of 110 possible, 85 with recovered source lists), and 3,894 real user reviews
  across five platforms — Taobao 2,000, JD 231, Xiaohongshu 1,027, Zhihu 569, SMZDM 67 — 93 source items,
  collected 2026-08-15.
- We publish the matrix, the corpus and the collection notes, including the de-identification recipe and
  the licence of every component.
- **Likely follow-up — "Can we re-run it?"** The question set and the matrix are published, so anyone can
  re-run the same 22 questions against the same five assistants and diff the results; the review corpus is
  published with provenance so a reviewer can audit individual records.

### Q3. How does the verifier prevent hallucinated evidence?
- Every claim must be grounded through a claim-check step against a stored review record before the
  network returns it; a claim with no matching original post is refused rather than softened.
- Out-of-coverage questions return an explicit "not covered" with the reason, which is the behaviour the
  whole project is arguing for.
- **Likely follow-up — "Isn't a refusal a failure of the agent?"** For an evidence service, a refusal is
  the correct answer when no evidence exists; we would rather return one gap than one unverifiable claim.

### Q4. What happens when the runtime, the model endpoint or the network file is unavailable?
- The site publishes a static, no-JavaScript report page so the evidence stays reachable if the runtime
  fails to load.
- Invalid network, composition cycle, over-budget request and denied origin all produce visible errors —
  the runtime fails closed instead of continuing with a half-validated graph.
- The default inference path is publisher-funded, so a judge needs no key and no account to see the
  product work.
- **Likely follow-up — "What is your cost per answer?"** Currently `[TBD: real value]`; the proxy enforces a
  hard spend cap and per-IP limits, and the published design is a pattern others can copy with their own
  budget.

---

## B. Interoperability and security (4)

### Q5. How is cross-origin composition safe?
- Nothing happens without an explicit consent prompt that names the destination origin; the approval is
  scoped to that origin for the session, and a redirect to a different origin is treated as a new
  destination.
- The peer network definition is treated as **untrusted input** to the caller's model — schema validation
  and sandboxing are not trust.
- Peer code, if a bundle is declared, runs isolated in a Web Worker, and an integrity digest is verified
  when one is supplied.
- **Likely follow-up — "What if a peer manifest tries to change your router or read the user's key?"** It
  cannot. A peer inherits the caller's active router and its manifest cannot replace it; router metadata in
  a peer manifest is informational and must not override the caller's inference path.

### Q6. How do you handle private context across a site boundary?
- Private context is denied by default and passes only when a named field is explicitly allowed, with the
  permission bound to a specific destination network identity rather than a whole domain — so two networks
  hosted on the same origin keep separate trust policies.
- The delegated request text is ordinary input to the destination network and is not filtered as private
  context.
- **Likely follow-up — "So the peer sees my question?"** It sees the request text and the fields you
  explicitly allowed. It does not see your key, your other private context, or anything you did not name.

### Q7. How does the visitor's API key stay safe?
- The key stays in the caller's browser and is attached only to model requests sent to the selected
  router. It is never placed in URLs, manifests, network files, prompts, action arguments, traces,
  analytics, or requests to peer sites.
- We ship a publisher-funded default path so most visitors never hold a key at all; BYOK is optional.
- **Likely follow-up — "Where is it stored?"** In origin-scoped local storage, deletable by the user, and
  the honest caveat we publish: BYOK removes routine credential custody from a publisher's server, but it
  does not isolate the key from other JavaScript on the caller's origin.

### Q8. Your site is public and scraping-based. What is your privacy and rate-limit posture?
- We collect only publicly visible content, at a deliberately low request rate, with the operator's own
  browser session; we do not attempt to bypass anti-automation controls, and JD coverage is deliberately
  partial at 231 of 2,000 reviews rather than pushing a rate we are not comfortable with.
- Published records carry no nickname, avatar URL, order number, phone number or address, and timestamps
  are coarsened while preserving order, so a poster cannot be re-identified from our data.
- **Likely follow-up — "Why is the JD sample so small?"** Because we chose to stay under the platform's
  tolerance. It is a stated limitation, and our absence claims are scoped to the 3,894 reviews we hold —
  never to the market.

---

## C. Impact (4)

### Q9. Who is the user, and what decision do they make with this?
- Brand-side content and GEO teams deciding what to talk about, and shopping agents deciding whether to
  recommend a brand — both need to know whether an AI answer about a product matches what real buyers said.
- The answer is not "an AI answer"; it is the answer, the brands it named, and the reviews behind those
  brands — and the divergence between the two.
- **Likely follow-up — "Who pays for it?"** The site is free and public for anyone, human or agent; the
  funding path is a publisher-funded inference proxy with hard caps, which is also the pattern we publish
  for others to copy.

### Q10. What is the real evidence that this problem is worth solving?
- 39 of our 107 assistant answers (36%) name at least one brand, and 21 of 22 questions produced a brand
  citation — so the behaviour is pervasive, not anecdotal.
- The citations diverge from reality in both directions: Sparklevita is cited in 12 answers but appears 0
  times in 3,894 real reviews; Nutrend appears 36 times in reviews but is cited in 5 answers; Comfit is
  cited 20 times and present 200 times.
- **Likely follow-up — "Isn't the zero a sampling artefact?"** It can be, and we say so: JD coverage is
  231 of 2,000, so we claim only "absent from the corpus we hold". The direction of the finding — a
  7× gap on Nutrend in the other direction — is not explained by that gap.

### Q11. What did you build for the community, not just for the demo?
- The agent network, the manifest and a reusable evidence schema other agentic sites can adopt.
- The answer-and-citation matrix for 22 questions × 5 assistants as open JSON, with collection metadata.
- The de-identified 3,894-review corpus with platform, original-post and timestamp provenance, plus the
  de-identification recipe and a data notice stating scope, time window and licences.
- **Likely follow-up — "Why open the corpus?"** Because the corpus is the part that took the longest to
  build and is useless to only one project. Open it and every agentic site can ground its own brand answers.

### Q12. What would break if this stopped running tomorrow?
- The agent network and the evidence are published as open data and open source, so the corpus and the
  matrix survive the site.
- The site is hosted with redundancy and stays free and unrestricted until the judging period ends on
  2027-01-18 17:00 PT, as the rules require.
- The LLM proxy is the only live dependency, and it has a hard spend cap plus per-IP limits, so a
  runaway cannot bankrupt the project.
- **Likely follow-up — "Can you afford to keep it up after judging?"** Yes — `[TBD: real value]` — and the
  corpus and matrix are cheap to keep online; the inference cost is the part we cap.

---

## D. Originality and data compliance (3)

### Q13. Isn't this just the official sample site with different content?
- The official examples are single-domain booking or ordering data. We publish a cross-platform
  evidence layer: 22 questions × 5 assistants joined against 3,894 real reviews from five platforms, with
  a brand-level gap analysis as a first-class output.
- The hard part is the join and the verifier, not the interface; no official example covers
  assistant-answer auditing or citation-versus-reality divergence.
- **Likely follow-up — "How much of this is the official runtime?"** The runtime and the build tooling come
  from the official open-source reference implementation under its own licence; the network design, the
  data, the actions and the verification rules are ours.

### Q14. Is the scraped data legal to publish, and are the brand names a problem?
- We publish publicly visible user-generated content only, de-identified, as short excerpts with platform,
  original-post reference and timestamp — not full-text republication — with a data notice describing the
  sampling scope, time window and licences, and the project's own licence stated in the repository.
- Brand names appear because the product's claim is precisely about which brands assistants named; that is
  factual, nominative reference, and the site links each original post.
- In the demo video we blur brand names, because the official rules restrict third-party trademarks in the
  video submission.
- **Likely follow-up — "What if a brand objects?"** Every citation points at the platform's own page, so
  removing a brand from our index removes a link to a page that already exists; and we publish a takedown
  channel in the data notice.

### Q15. What is genuinely new here?
- We take the AI answer as the object of audit and publish the audit trail as the product: answers, cited
  brands, recovered citations and real-review evidence, with provenance on every claim, callable by other
  agents.
- The contribution is a measurable finding plus a reusable mechanism: the citation matrix shows assistants
  and buyers disagree about brands, and the evidence schema lets any agentic site carry that check into its
  own workflow.
- **Likely follow-up — "Is the finding new, or did someone else publish it?"** The specific numbers are
  ours and freshly measured on our own data; the method — auditing assistant answers against real reviews —
  is available to anyone, which is why we published the matrix and the schema rather than keeping them.

---

## Answers we must not give

- No invented numbers. If a figure is not in the factsheet and not measured, say: "I have that as
  `[TBD: real value]` — I would rather check than guess." That answer costs less than a wrong one.
- No claim of coverage we do not have: "we analysed 3,894 reviews" is safe; "we analysed all reviews" is not.
- No claim that the dataset is generalisable: one category, one market, one snapshot date.
- No absolute security claims: we can say the key never reaches a peer site and private context does not
  pass unless named; we cannot say the key is protected from all JavaScript on the caller's origin.
