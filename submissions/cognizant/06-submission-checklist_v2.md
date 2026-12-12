# GEO Answer Radar — Submission Checklist v2 (operational annex)

> Companion to `01-technical-proposal_v2.md`. Not part of the submitted description — this is the pre-send
> gate. Every `[TBD: real value]` must be resolved before the Devpost form is submitted.
> **v2 changes vs v1:** added the data credibility panel specification, the README operations block, the
> live-run recording gate for the demo video, the index pull request, and the prize-handling note.

## A. Required submission artifacts

| # | Artifact | Official requirement | Value / link | Done |
|---|---|---|---|---|
| 1 | Public agentic site URL | Required | `[TBD: real value]` | ☐ |
| 2 | Conforming public `.json` describing the agent network and its capabilities | Required | `[TBD: real value]` | ☐ |
| 3 | Browser `runtime` file that can run the network | Required | `[TBD: real value]` | ☐ |
| 4 | Interface for users or agents to interact with the network | Required | `[TBD: real value]` | ☐ |
| 5 | Optional interface for configuring LLMs and keys | Optional | `[TBD: real value]` | ☐ |
| 6 | Network able to interact with the site and to be called by other agentic sites | Required | `[TBD: real value]` | ☐ |
| 7 | Text description | Required | `01-technical-proposal_v2.md` | ☐ |
| 8 | Demo video — under 2 minutes, browser footage, entrant narrates, public on YouTube | Required | `[TBD: real value]` | ☐ |
| 9 | One or more screenshots | Required | `[TBD: real value]` | ☐ |
| 10 | Public source repository | **Not listed in this challenge's Rules.** We provide it anyway; the field comes from Devpost's standard submission form, which article 126 describes as an *example* ("submission forms will vary here") | `[TBD: real value]` | ☐ |
| 11 | Otari account email + one problem encountered with Otari | Only if Otari is used | `[TBD: real value]` | ☐ |
| 12 | Shared community tools described and linked | Optional, scored under Potential Impact | `[TBD: real value]` | ☐ |
| 13 | Pull request to the official agentic-websites index | Optional, improves discoverability | `[TBD: real value]` | ☐ |

## B. Non-negotiable operating conditions

| # | Condition | Source | Check |
|---|---|---|---|
| 1 | Site publicly accessible, free and without restriction until the judging period ends | Rules §4 "Testing" | ☐ |
| 2 | **Judging ends 2027-01-18 5:00 pm PT — the site must still be up on that date and stay up** | Rules §1, §4 | ☐ |
| 3 | All submission materials in English | Rules §4 "Language Requirements" | ☐ |
| 4 | Video contains no third-party trademarks and no copyrighted music | Devpost "What to Submit" | ☐ |
| 5 | Video narration is the entrant's own voice, not AI-generated | Devpost "What to Submit" | ☐ |
| 6 | Video shows the project running in a web browser | Devpost "What to Submit" | ☐ |
| 7 | Site conforms to the open agentic web specification | Devpost "Requirements" | ☐ |
| 8 | Third-party data and SDKs used with authorisation; open-source licences respected | Rules §4 | ☐ |
| 9 | No prize or payout date stated anywhere in the submission | **Our own rule** (avoid promising a delivery date we do not control) — *not* a Rules §8 requirement | ☐ |
| 10 | **Final submission filed by 2027-01-04 08:00 PT (Beijing 2027-01-05 00:00, UTC+8)** — seven days before the 2027-01-11 08:00 PT deadline | Devpost help article 126, Step 6: submitting at least one week early gets the organiser's baseline-eligibility pre-check, so anything that needs revising surfaces while there is still time to fix it | ☐ |

## C. Demo video gate (v2 — a live run, not a tour)

| # | Check | Status |
|---|---|---|
| 1 | One continuous recording; no splices, no pre-recorded clips | ☐ |
| 2 | Question typed on camera, cursor visible | ☐ |
| 3 | Real dataset on camera — no mock/demo mode, no static screenshots | ☐ |
| 4 | Product visible by 00:08; problem stated by 00:15 | ☐ |
| 5 | Live refusal shown at 00:50, reason visible for two seconds | ☐ |
| 6 | Credibility panel shown with real numbers and limits | ☐ |
| 7 | `agent-manifest.json` and `.well-known/` opened from live URLs | ☐ |
| 8 | Peer-site call shown on the real second origin, consent prompt visible | ☐ |
| 9 | Runtime ≤ 1:58, verified with `ffprobe` or the YouTube trim slider | ☐ |
| 10 | Public on YouTube before the link is pasted into Devpost | ☐ |
| 11 | Safety take (unbroken, no retakes) exported as a fallback | ☐ |
| 12 | **The BYOK user-selected path shown on camera** — required by spec §6 whenever BYOK is offered, and Stage One is pass/fail | ☐ |

## D. Spec conformance (Stage One)

| # | Check | Status |
|---|---|---|
| 1 | `agent-manifest.json` publicly reachable with permissive CORS | `[TBD: real value]` |
| 2 | Network definition published as resolved, purely data JSON | `[TBD: real value]` |
| 3 | `links.json` published | `[TBD: real value]` |
| 4 | `.well-known/` discovery files published — **optional per spec §3.3** (not a conformance requirement; we publish it for discoverability) | `[TBD: real value]` |
| 5 | Runtime runs the network in the browser with the default router | `[TBD: real value]` |
| 6 | Cross-origin load of a named network after consent | `[TBD: real value]` |
| 7 | Visitor key never reaches the peer site | `[TBD: real value]` |
| 8 | Private context absent at the peer unless a named field is allowed | `[TBD: real value]` |
| 9 | Visible errors: invalid network, composition cycle, over-budget request, denied origin | `[TBD: real value]` |
| 10 | The Refuser's refusal and not-covered states visible in the running site | `[TBD: real value]` |
| 11 | **spec §6 check 1 — a two-agent HOCON network and a manifest published from an ordinary HTTPS host** | `[TBD: real value]` |
| 12 | **spec §6 check 2 — the BYOK user-selected path demonstrated** (mandatory because we offer BYOK) | `[TBD: real value]` |
| 13 | **All seven spec §6 checks passed, one by one, with the run log linked** | `[TBD: real value]` |

## E. Data credibility panel — the fields the panel must display

The panel is our self-evidence surface; it must be reachable from every answer, not buried in docs.

| # | Field | Value to display |
|---|---|---|
| 1 | Snapshot dates | Assistant answers 2026-08-16 to 2026-08-17 · review corpus 2026-08-15 |
| 2 | Coverage | 22 questions · 5 assistants · 107 of 110 answers · three missing slots named |
| 3 | Corpus | 7,114 reviews · 160 documents (157 carry comments) · 5 platforms with per-platform counts |
| 4 | Citation-matrix method | What counts as a citation; 85 answers with a recovered source list; 40 answers with no inline entries; 24 brands named across the citations |
| 5 | Re-checkable source domains | The 494 distinct cited source titles, with counts and links to the original posts; 105 citation entries carry a title only and therefore no domain |
| 6 | Known limits | JD partial — 11 posts, 231 records collected, 44 unique comments; string-based brand matching; 3 missing answers; one category, one market |

## F. README operations block (paste into the repository README)

```markdown
## Operations and availability

- **Live site:** <URL> — publicly accessible, free of charge, and without any restriction, continuously
  available from the submission date until the judging period ends on **2027-01-18 5:00 pm PT** (after
  which the site stays up on a best-effort basis).
- **Data snapshot:** the assistant answer matrix is a snapshot of **2026-08-16 to 2026-08-17** and the review
  corpus of **2026-08-15** — two separate captures, and we never show one date for both.
  Every published record carries its own snapshot date; the in-product credibility panel shows coverage,
  method and limits.
- **De-identification:** no account nicknames, avatar URLs, order numbers, phone numbers or addresses are
  published, and timestamps are coarsened while preserving ordering. See `data/README.md` for the method
  and the field-by-field mapping.
- **Licensing:** Apache-2.0 — the project and the bundled official runtime (`runtime/LICENSE.txt` is the
  Apache License 2.0).
```

## G. Numbers that must not drift

> **Every number in these documents comes from one generated source.** `data/metrics.json` is written by
> `scripts/build_dataset.py` and asserted by **97 data-contract checks** in
> `site/tests/data-contract.test.mjs`, so the figures the site publishes and the figures the submission
> quotes cannot drift apart — the same build produces both, and a mismatch fails the build. The table of
> record, with every definition, is `data/README.md` section 0; each value below is re-derivable from it and
> from the published corpus.
>
> **Two readings we state deliberately.** A brand with no comment in the corpus is marked **no coverage**,
> never a measured zero. The JD figure is **11 posts / 231 collected records / 44 unique comments**, because
> the same inline comment repeats across SKUs and is counted once per comment.

| Claim in the description | Canonical value | Source |
|---|---|---|
| Assistant answer records | 107 of 110 | `answer_records` |
| Citation entries | 974 (869 with a link, 105 title-only, 87 naming a source site) | `citation_entries` |
| Distinct source links / titles / domains | 497 / 494 / 173 | `unique_source_links` / `unique_source_titles` / `unique_source_domains` |
| Answers citing at least one brand | 37 of 107 (35%); 29 name two or more | `answers_citing_brand` |
| Questions with at least one brand citation | 21 of 22 | `data/README.md` §0 |
| Brands cited | 24 (registry 26 names; 12 with no review coverage) | `brands_cited` / `brands_without_review_coverage` |
| Real reviews across five platforms | 7,114 unique (7,350 records); 160 documents, 157 carry comments | `corpus_comments_unique` / `corpus_documents` |
| Taobao / JD / Xiaohongshu / Zhihu / SMZDM | 4,584 / 44 / 1,609 / 829 / 48 | per-platform counts |
| Sparklevita: AI citations vs corpus coverage | 17 vs **no coverage** (never a measured zero) | `brands.json` |
| Nutrend: AI citations vs comments naming it | 5 vs 35 (7× under-cited) | `brands.json` |
| Muscletech: AI citations vs comments naming it | 7 vs 31 (4× under-cited) | `brands.json` |
| Comfit: AI citations vs comments naming it | 21 vs 133 | `brands.json` |
| foyes: AI citations vs comments naming it | 9 vs 87 | `brands.json` |
| ON 奥普帝蒙: AI citations vs comments naming it | 13 vs 10 | `brands.json` |
| 训练怪兽: AI citations vs comments naming it | 6 vs 120 | `brands.json` |
| Swisse 斯维诗: comments naming it | 0 cited, 1 comment on 1 product page | `brands.json` |
| JD: comment records collected vs unique comments published | 231 vs 44 (the same inline comment repeats across SKUs, so it is published once) | `data/README.md` §0.2 |
| Corpus capture date | 2026-08-15 (the answer layer is 2026-08-16 → 2026-08-17) | `corpus_captured_at` |

## H. Prize handling (for our own reference, not for the submission)

- First prize is **$5,000 in cash plus $1,500 in Mozilla Otari credits**; the rules also list second and
  third prizes and a separate employee prize.
- A potential winner must return the Required Forms within **10 business days** of them being sent, and
  prizes are **delivered** within **60 days** of the organizer receiving those forms.
- Non-US residents will typically need a **W-8BEN**; cross-border transfer costs and taxes are the
  winner's own.
- **Never state a payout date in the submission, the video or the Q&A**, and never imply the prize is
  guaranteed. The Potential Impact section makes no money claim.

## I. Criterion → proof → where a judge sees it

Treat the rubric as a self-check list: every official criterion must have a live artifact and a named
place where a judge can see it. If a row is empty, it is not ready to send.

| Official criterion | The proof | Slide | Video timestamp | Public artifact |
|---|---|---|---|---|
| Technological Implementation | Conforming manifest, pure-data network, browser runtime, CORS-readable discovery files; cross-origin load with consent; key never reaches the peer; private context stays; invalid input fails loudly | 7, 11–13 | 01:10–01:28 | Live site, manifest URL |
| Design | One surface for humans and agents, shared payload and verdict, refusal and not-covered states, credibility panel, static fallback | 6, 9, 14, 15 | 00:50–01:10 | Live site, no-JS fallback page |
| Potential Impact | 37 of 107 answers citing brands; divergence against 7,114 reviews; four shared open artifacts plus the index pull request | 16, 17 | 01:42–01:58 | Repository, index PR |
| Quality of the Idea | Audit layer rather than another chatbot; named roles with a veto seat; governance clauses as product features | 2, 5, 6, 18 | 01:28–01:42 | Live site, published matrix |

**Video-to-slide cross-check:** the deck's alignment table at the end of `02-ppt-outline_v2.md` must
match the video timeline in `03-demo-video-script_v2.md` (0:00–0:15 problem, 0:15–1:28 live run,
1:28–1:58 build and next steps). Re-check both after any edit.

## K. Still to be confirmed by Eason at login (cannot be settled from public pages)

| # | Item | How to confirm |
|---|---|---|
| 1 | Does the Devpost description field have a length limit? | Devpost help article 126 states none; open the submission form and look for a counter or hint in the Project story box |
| 2 | The licence dropdown's actual options — we must pick **Apache-2.0**, not the MIT shown as the example default | Open the submission form's licence field |
| 3 | The exact wording of the "Explanation of how you improved your project during the hackathon" field (a standard-form example field) — we must state that this project was created during the submission period | Open Step 4 of the submission form |
| 4 | The remaining form fields (project name, tagline, thumbnail 3:2 ≤5 MB, built-with tags ≤25, try-it-out links, image gallery) | Step 2–3 of the submission form |
| 5 | Whether the organiser's baseline-eligibility pre-check email arrived after the 01-04 submission | prizes/competition inbox |
