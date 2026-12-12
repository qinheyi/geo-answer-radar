# GEO Answer Radar

**An open agentic web site where any other agentic website can query brand insight.**

Ask it how AI assistants answered a product question, which brands they cited, and what
real buyers said — and it answers with the citations attached, so a caller can check the
claim instead of taking it on trust.

It exposes three read-only actions. Any agent that can fetch a URL can call them.

| action | what it returns |
| --- | --- |
| `get_citation_matrix` | which assistants cited which brands for a question, how often, and the source domains behind them |
| `get_geo_answers` | the assistant answers themselves, with their citations, and the brands each one cited or merely mentioned |
| `get_review_evidence` | the real user reviews behind a brand or a claim: the comment text, the platform, and the post it belongs to with its url and date |

## Why it is built this way

Three decisions shape the whole project, and each of them is a decision to be checkable
rather than to be believed.

**The numbers are published, not claimed.** The site carries a permanent data credibility
panel stating what every number on it means — how many citation entries there are, how
many carry a link, how many distinct links and titles, how many answers cite a brand at
all, how many reviews were read. The panel is generated from the dataset and the dataset
ships with the site. A reader does not have to trust the prose: the figures are there to
be recomputed.

**A brand is "cited" only when a tool result lists it as cited.** An assistant that names
a brand in passing is reported as *mentioned*, not *cited*. Every answer carries a verdict —
`verified`, `refused` or `not covered` — and a refusal states the reason and what would
be needed to answer it. The verdict travels in the API payload, so a calling agent learns
that a claim was refused rather than merely absent. A brand with no review coverage comes
back as no coverage, not as zero.

**The data layer is not mocked.** The answer layer may fall back when no model is
reachable; the data layer never does. Every figure on the site is rebuilt from the
published dataset by the scripts in this repository.

## What is in this repository

| path | what it is |
| --- | --- |
| `site/` | the site itself: the pages, the three actions, the bridge that lets a second origin call us by name, the runtime, and the data it ships |
| `site/data/` | the published dataset and its README — the evidence behind every number the site shows |
| `site/tests/` | the contract tests and the judge-path checks |
| `data/README.md` | how the dataset was built, what was desensitised, and what each number means |
| `submissions/cognizant/` | the submission materials |

## Running it

```bash
cd site
node --version          # 18 or newer
npm install             # if there are dependencies to install
sh scripts/build.sh     # build, then run the contract tests
node scripts/serve.mjs  # or whichever the site's README names; then open the local URL
```

The contract tests are the gate: they assert that the page, the bridge and the manifest
register exactly the three reads, that no retired name survives anywhere in the published
surface, and that the numbers the page renders equal the numbers the dataset holds. The
data layer is asserted by 97 checks in `site/tests/data-contract.test.mjs`, and 20 canonical
metrics are locked by the same file — both numbers are derived from the test run itself, so
they cannot drift from what actually guards the project.

## Licence

Apache-2.0 — see `LICENSE`. The bundled runtime keeps its own licence, also Apache-2.0.

## The dataset

The dataset behind the site is a desensitised extract of real user reviews from five
platforms. Four kinds of personal detail were removed: nicknames, avatar URLs, order
numbers together with phone numbers and addresses, and precise timestamps. Brand names
are **not** removed — the site's subject is brand citation, and hiding the brands would
hide the finding. The desensitisation is documented field by field in `data/README.md`.
