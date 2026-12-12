# GEO Answer Radar — Submission Checklist (operational annex)

> Companion to `01-technical-proposal.md`. Not part of the submitted description — this is the pre-send
> gate. Each row states the official requirement and where to verify it.
> **Rule:** every `[TBD: real value]` must be resolved before the Devpost form is submitted.

## A. Required submission artifacts

| # | Artifact | Official requirement | Value / link | Done |
|---|---|---|---|---|
| 1 | Public agentic site URL | Required | `[TBD: real value]` | ☐ |
| 2 | Conforming public `.json` describing the agent network and its capabilities | Required | `[TBD: real value]` | ☐ |
| 3 | Browser `runtime` file that can run the network | Required | `[TBD: real value]` | ☐ |
| 4 | Interface for users or agents to interact with the network | Required | `[TBD: real value]` | ☐ |
| 5 | Optional interface for configuring LLMs and keys | Optional | `[TBD: real value]` | ☐ |
| 6 | Network able to interact with the site and to be called by other agentic sites | Required | `[TBD: real value]` | ☐ |
| 7 | Text description | Required | `01-technical-proposal.md` | ☐ |
| 8 | Demo video — under 2 minutes, browser footage, entrant narrates, public on YouTube | Required | `[TBD: real value]` | ☐ |
| 9 | One or more screenshots | Required | `[TBD: real value]` | ☐ |
| 10 | Public source repository | Required by project framing | `[TBD: real value]` | ☐ |
| 11 | Otari account email + one problem encountered with Otari | Only if Otari is used | `[TBD: real value]` | ☐ |
| 12 | Shared community tools described and linked | Optional, scored under Potential Impact | `[TBD: real value]` | ☐ |

## B. Non-negotiable operating conditions

| # | Condition | Source | Check |
|---|---|---|---|
| 1 | Site publicly accessible, free, and without restriction until the judging period ends | Rules §4 "Testing" | ☐ |
| 2 | Judging period ends 2027-01-18 5:00 pm PT — the site must stay up past that date | Rules §1 | ☐ |
| 3 | All submission materials in English | Rules §4 "Language Requirements" | ☐ |
| 4 | Video contains no third-party trademarks and no copyrighted music | Devpost "What to Submit" | ☐ |
| 5 | Video narration is the entrant's own voice, not AI-generated | Devpost "What to Submit" | ☐ |
| 6 | Site conforms to the open agentic web specification | Devpost "Requirements" | ☐ |
| 7 | Third-party data and SDKs used with authorisation; open-source licences respected | Rules §4 | ☐ |

## C. Spec conformance (Stage One)

| # | Check | Status |
|---|---|---|
| 1 | `agent-manifest.json` publicly reachable with permissive CORS | `[TBD: real value]` |
| 2 | Network definition published as resolved, purely data JSON | `[TBD: real value]` |
| 3 | `links.json` published | `[TBD: real value]` |
| 4 | `.well-known/` discovery files published | `[TBD: real value]` |
| 5 | Runtime runs the network in the browser with the default router | `[TBD: real value]` |
| 6 | Cross-origin load of a named network after consent | `[TBD: real value]` |
| 7 | Visitor key never reaches the peer site | `[TBD: real value]` |
| 8 | Private context absent at the peer unless a named field is allowed | `[TBD: real value]` |
| 9 | Visible errors: invalid network, composition cycle, over-budget request, denied origin | `[TBD: real value]` |

## D. Numbers that must not drift

| Claim in the description | Value | Source |
|---|---|---|
| Assistant answer records | 107 of 110 | `00-real-data-factsheet.md` §1 |
| Real reviews across five platforms | 3,894 | §2 |
| Answers citing at least one brand | 39 of 107 | §1 |
| Questions with at least one brand citation | 21 of 22 | §1 |
| Sparklevita: AI citations vs corpus mentions | 12 vs 0 | §2.2 |
| Nutrend: AI citations vs corpus mentions | 5 vs 36 | §2.2 |
| Comfit: AI citations vs corpus mentions | 20 vs 200 | §2.2 |
| JD coverage | 231 of 2,000 (11.6%) | §2 |
| Corpus build date | 2026-08-15 | §2 |
