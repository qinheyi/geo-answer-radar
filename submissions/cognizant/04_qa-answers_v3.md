# GEO Answer Radar — Anticipated Q&A (v3, 15 questions)

> **Usage:** four categories, each answer fits in roughly 30 seconds. The bullets are beats, not a script —
> say them as one short paragraph. The "likely follow-up" is the question that usually comes next, with a
> short answer you can deploy immediately.
> **This file is Eason's preparation document, not a submitted artifact.** Lines marked "a note for us" and
> the closing list are instructions to ourselves — do not read them aloud.
> **Every number is canonical** — from `data/README.md` §0. Anything not yet measured is `[TBD: real value]`
> and must be filled, never improvised.
> **Judges** (official page): Babak Hodjat (Chief AI Officer, Cognizant), Ramesh Raskar (Prof. MIT Research,
> Founder Project NANDA), Risto Miikkulainen (Prof. Computer Science, UT Austin).

---

## A. Technical detail (5)

### Q1. Is this a shallow wrapper? How can I tell?
- Three things separate it from a wrapper, and all three are visible on the public site, not just in the repo.
- First, the network is **portable data**: one front agent with three read-only tools and a renderer, loaded
  and executed by a browser runtime, so another site can run it itself.
- Second, the **Refuser can veto** a claim that cannot be re-checked against an original post, and refuses
  are shown live, with a reason.
- Third, the **evidence layer is real and checked**: 107 assistant answer records and 7,114 unique real
  comments across five platforms, with the accounting printed in the product's credibility panel.
- **Likely follow-up — "Then just show us it working."** The demo video is one continuous recording of the
  deployed site with the real dataset: the question is typed on camera, the matrix renders from live data,
  a refusal happens in real time, and the BYOK path runs with a key chosen on camera. Nothing in it is a
  still image.

### Q2. What exactly is the agent network, and how is it different from a normal API?
- The network is a front agent — `geo_analyst`, the manifest's `front_man` — with three read-only tools and
  a renderer, published as resolved, purely data JSON: no local includes, no environment substitution.
- The runtime loads that data and executes it; the page itself holds no hard-coded graph.
- Three actions expose it — `get_citation_matrix`, `get_geo_answers`, `get_review_evidence` — and all three
  return the same evidence object, verdict included.
- **Likely follow-up — "So is it just REST with extra steps?"** No: the API is a view onto a network that a
  *caller's* browser can load and run on another origin. What travels is the network, not the endpoint.

### Q3. Who is allowed to stop your system from making a claim?
- One role: the Refuser. It holds two vetoes — over claims that cannot be re-checked against a retrievable
  original post, and over origins that have not been approved by the peer policy.
- It is not a configuration file: every answer shows its verdict — `verified`, `refused`, `not covered` —
  and a refusal states the reason and what would be needed to answer the question.
- It also separates *cited* from *mentioned*: a brand counts as cited only when a tool result lists it as
  cited, so an assistant naming a brand in prose never becomes a citation.
- **Likely follow-up — "Isn't a refusal a failure of the agent?"** For an evidence service, refusing is the
  correct answer when no evidence exists. We would rather return one gap than one unverifiable claim.

### Q4. Where does the data come from, and can I re-check it?
- Two layers, both ours: 22 product questions put to five Chinese assistants — 107 answers and 107
  follow-ups out of 110 possible, 85 with independently recovered source lists — and 7,114 unique real user
  comments from 7,350 collected records across five platforms: Taobao 33 documents and 4,584 comments, JD
  11 and 44, Xiaohongshu 54 and 1,609, Zhihu 54 and 829, SMZDM 8 and 48; 160 documents, 157 of them carrying
  comments.
- The credibility panel in the product states both capture dates separately — answers 2026-08-16 to
  2026-08-17, corpus 2026-08-15 — the coverage, the citation method, the 494 distinct source titles and
  173 source domains, and our known limits, so a reviewer audits our accounting instead of trusting it.
- **Likely follow-up — "Can I run it myself?"** The question set and the matrix are published, so anyone can
  re-run the same 22 questions against the same five assistants and diff the results; the corpus is
  published with provenance so individual records can be checked.

### Q5. Why is the demo under two minutes, and what am I missing?
- The official rules cap it at two minutes and say judges are not required to watch beyond that, so we spent
  the budget on the thing hardest to fake: the deployed site running the real dataset.
- The structure is deliberate — the product is on screen within ten seconds, the problem is stated in
  fifteen, the middle is continuous live running including the BYOK branch the specification asks for, and
  the last stretch covers the roles, the open artifacts and what is next.
- **Likely follow-up — "Can I see more?"** Yes — the site, the repository and the published data are all
  public and unrestricted, and the site stays up through the judging period.
- **A note for us:** never state a prize payout date. The rules govern it — Required Forms within ten
  business days of issue, prizes *delivered* within 60 days of Devpost receiving them, and tax forms and
  cross-border costs are the winner's own. This is our policy, not an official prohibition.

---

## B. Interoperability and security (4)

### Q6. How is cross-origin composition safe?
- Nothing happens without an explicit consent prompt that names the destination origin; approval is scoped
  to that origin for the session, and a redirect to a different origin is a new destination.
- A peer network definition is treated as **untrusted input** to the caller's model — schema validation and
  sandboxing are not trust, and the caller's Refuser can refuse the whole call.
- Peer code, if a bundle is declared, runs isolated in a Web Worker, and an integrity digest is verified
  when one is supplied.
- **Likely follow-up — "What if a peer manifest tries to change your router or read the user's key?"** It
  cannot. A peer inherits the caller's active router and its manifest cannot replace it; router metadata in
  a peer manifest is informational and must not override the caller's inference path.

### Q7. How do you handle private context across a site boundary?
- Private context is denied by default and passes only when a named field is explicitly allowed, with the
  permission bound to a specific destination network identity rather than a whole domain — two networks on
  the same origin keep separate trust policies.
- The delegated request text is ordinary input to the destination network and is not filtered as private
  context.
- **Likely follow-up — "So the peer sees my question?"** It sees the request text and the fields you
  explicitly allowed. Not your key, not your other private context, nothing you did not name.

### Q8. How does the visitor's API key stay safe?
- The key stays in the caller's browser and is attached only to model requests sent to the selected router.
  It is never placed in URLs, manifests, network files, prompts, action arguments, traces, analytics, or
  requests to peer sites.
- Because we offer BYOK, the specification asks us to demonstrate the user-selected path — and we do it on
  camera in the demo, with the key entering the browser and never leaving it.
- We also ship a local deterministic path and a publisher-funded path with a hard spend cap and per-IP
  limits, so most visitors never hold a key at all.
- **Likely follow-up — "Where is it stored?"** In origin-scoped local storage, deletable by the user. The
  honest caveat we publish: BYOK removes routine credential custody from a publisher's server, but it does
  not isolate the key from other JavaScript running on the caller's origin.

### Q9. Your site is public and scraping-based. What is your privacy and rate-limit posture?
- We collect only publicly visible content, at a deliberately low request rate, with the operator's own
  browser session; we do not attempt to bypass anti-automation controls, and JD coverage is deliberately
  partial rather than pushing a rate we are not comfortable with.
- JD is the platform that looks smallest, and it is worth explaining: 231 collected records de-duplicate
  to 44 unique comments, because the same inline comment is repeated across several SKUs of one product and
  we publish each comment once.
- Published records carry no nickname, avatar URL, order number, phone number or address, and timestamps
  are coarsened while preserving order, so a poster cannot be re-identified from our data.
- **Likely follow-up — "Isn't 44 too few to draw a conclusion?"** It is too few to characterise JD — and we
  say so. Our claims about brands are scoped to the corpus we hold, and brands we hold no comment for are
  marked "no coverage" rather than counted as zero.

---

## C. Impact (3)

### Q10. Who is the user, and what decision do they make with this?
- Brand-side content and GEO teams deciding what to talk about, and shopping agents deciding whether to
  recommend a brand — both need to know whether an AI answer about a product matches what real buyers said.
- The answer is not "an AI answer"; it is the answer, the brands it named, the reviews behind those brands,
  the divergence between the two, and the verdict of the Refuser.
- **Likely follow-up — "Who pays for it?"** The site is free and public for anyone, human or agent; the
  funding path is a publisher-funded inference proxy with hard caps, which is also the pattern we publish
  for others to copy.

### Q11. What is the real evidence that this problem is worth solving?
- 37 of our 107 assistant answers (35%) name at least one brand, and 21 of the 22 questions produced a brand
  citation — so the behaviour is pervasive, not anecdotal.
- The citations diverge from real discussion in both directions: Sparklevita is cited in 17 answers and has
  no review coverage in the 7,114 comments we hold; Nutrend is named in 35 comments and cited in 5 answers;
  Comfit is cited in 21 answers and named in 133.
- Two brands are named in the corpus but never cited by any assistant — Swisse and Amway Nutrilite — which
  is the same mismatch seen from the other side.
- **Likely follow-up — "Isn't the missing coverage a sampling artefact?"** It can be, and we say so: our
  claims are scoped to the corpus we hold, twelve cited brands are marked "no coverage" instead of zero, and
  the Nutrend gap in the other direction is not explained by thin coverage.

### Q12. What did you build for the community, and will the site still be up when judges look?
- For the community: the agent network, the manifest and a reusable evidence schema other agentic sites can
  adopt; the answer-and-citation matrix as open JSON; the 7,114-comment de-identified corpus with platform,
  original-post and timestamp provenance; the dataset README with the canonical number table and the
  definition behind every metric; the de-identification recipe and a data notice; and a pull request to the
  official agentic-websites index so other agentic sites can find us.
- For availability: the site is public, free and unrestricted, and it stays that way until the judging period
  ends on 2027-01-18 5:00 pm PT. That commitment is written into the repository README next to the capture
  dates and the de-identification method.
- **Likely follow-up — "What if it goes down during judging?"** The corpus and the matrix are published open
  data and survive the site; the only live dependency is the inference proxy, which has a hard spend cap and
  per-IP limits, and the site has a static no-JavaScript fallback page.

---

## D. Originality and data compliance (3)

### Q13. Isn't this just the official sample site with different content?
- The official examples are single-domain booking or ordering data. We publish a cross-platform evidence
  layer: 22 questions × 5 assistants joined against 7,114 real comments from five platforms, with a
  brand-level gap analysis and a refusal mechanism as first-class outputs.
- The hard part is the join, the grounding rule and the governance behaviour, not the interface; no official
  example covers assistant-answer auditing or citation-versus-reality divergence.
- **Likely follow-up — "How much of this is the official runtime?"** The runtime and build tooling come from
  the official open-source reference implementation under its own licence; the network design, the data, the
  actions, the Refuser and the evidence schema are ours.

### Q14. Is the scraped data legal to publish, and are the brand names a problem?
- We publish publicly visible user-generated content only, de-identified, as short excerpts with platform,
  original-post reference and timestamp — not full-text republication — with a data notice describing
  sampling scope, capture window and licences, and the project's licence stated in the repository.
- Brand names appear because the product's claim is precisely about which brands assistants named; that is
  factual, nominative reference, and the site links each original post.
- In the demo video we blur brand names, because the official trademark restriction is written into the
  video submission bullet, and the rules impose no equivalent restriction on the site's own content.
- **Likely follow-up — "What if a brand objects?"** Every citation points at the platform's own page, so
  removing a brand from our index removes a link to a page that already exists; and we publish a takedown
  channel in the data notice.

### Q15. What is genuinely new here, and why should anyone believe your numbers?
- We take the AI answer as the object of audit and publish the audit trail as the product: answers, cited
  brands, recovered citations and real-review evidence, with provenance and a verdict on every claim,
  callable by other agents.
- On trust: the numbers are not asserted in a submission form. They are generated by one script, written to
  the dataset's metadata, asserted one by one by the project's own contract tests, and displayed in the
  product's credibility panel next to the method that produced them and the limits that bound them. A judge
  can read our accounting and re-check the sources we say are checkable.
- **Likely follow-up — "Is the finding new, or did someone else publish it?"** The specific numbers are
  ours and freshly measured on our own data; the method is available to anyone, which is why we published
  the matrix, the corpus and the schema rather than keeping them.

---

## Answers we must not give

- No improvised numbers. If a figure is not canonical and not measured, say: "I have that as
  `[TBD: real value]` — I would rather check than guess." That answer costs less than a wrong one.
- No claim of coverage we do not have: "we hold 7,114 comments from 160 documents" is safe; "we analysed
  all reviews" is not.
- No zero-filling. A brand with no comments in our corpus is **no coverage**, not zero.
- No claim that the dataset generalises: one category, one market, two capture dates.
- No absolute security claims: the key never reaches a peer site and private context does not pass unless
  named; we cannot say the key is protected from all JavaScript on the caller's origin.
- No prize or payout promises, and no payout dates. The rules govern: Required Forms within ten business
  days, prizes *delivered* within 60 days of Devpost receiving them, tax forms and cross-border costs on
  the winner.
