# GEO Answer Radar — Placeholder fill sheet (TBD → real value)

> **This is the single list of everything still missing before we can submit.** Every placeholder in the
> v3 documents appears here with its file, its line number, what has to go there, where the value comes
> from, and how to check it afterwards.
> **The rule: a submission carrying any placeholder is not a submission. Nothing ships until section 4 is
> fully ticked.**
> **Scope:** v3 documents only (`01_technical-proposal_v3`, `02_ppt-outline_v3`, `03_demo-video-script_v3`,
> `04_qa-answers_v3`, `05-cn-mirror_v3`, `06-submission-checklist_v3`). The superseded v1/v2 files are kept
> for comparison and are not submitted.

---

## 1. The placeholder table

| # | File | Line | Placeholder | What to fill | Where the value comes from | How to verify |
|---|---|---|---|---|---|---|
| 1 | `01_technical-proposal_v3.md` | 20 | `TBD: confirm the field limit at the form` | The length limit the Devpost description field actually enforces, or the word "none shown". The text to paste is §1–§6, currently **3,362 tokens** (method in the proposal header) | The submission form after sign-in (help articles 122 and 126 document no cap) | Paste §1–§6 into the field; if a counter appears, record the number and compress §8 prose first |
| 2 | `01_technical-proposal_v3.md` | 163 | `Live URLs: **TBD: real value**` (inference modes) | The live site URL, the publisher-funded proxy URL and the BYOK router in use | The deployment (Netlify / Cloudflare Pages) and the Cloudflare Worker | `curl -sI <site>/agent-manifest.json` returns 200 with `Access-Control-Allow-Origin` |
| 3 | `01_technical-proposal_v3.md` | 166 | `**TBD: real value**` (peer site URL) | The second origin used for the cross-origin demo | The second deployment | Open it in a browser and confirm the origin differs from the first |
| 4 | `01_technical-proposal_v3.md` | 185 | `Deployed paths: **TBD: real value**` | The live paths of `agent-manifest.json`, the network file, `links.json`, `agent-mcp.json` and the runtime bundle | The deployment | `curl -sI` each path; confirm CORS on every public artifact |
| 5 | `01_technical-proposal_v3.md` | 189 | `TBD: manifest and network URLs` | The two URLs proving check 1 (two-agent network + manifest on an ordinary HTTPS host) | The deployment | Open both in a browser without any key |
| 6 | `01_technical-proposal_v3.md` | 191 | `TBD: evidence that the user-selected path` | Evidence of the BYOK branch of check 2 | The BYOK run: screen recording + the site's own log | The key is entered in the browser and never appears in a request to any other origin |
| 7 | `01_technical-proposal_v3.md` | 194 | `TBD: evidence` (check 3) | Evidence that an internal agent and a grounded capability were called | The spec-conformance run log | The run log shows the internal agent call and the grounded capability call |
| 8 | `01_technical-proposal_v3.md` | 196 | `TBD: evidence` (check 4) | Evidence of a named network loaded from a second origin after approval | The cross-origin run | The peer page shows the named network running inside the caller's browser |
| 9 | `01_technical-proposal_v3.md` | 198 | `TBD: evidence` (check 5) | Evidence the peer never receives the key and cannot change the router | The network panel during the BYOK run | Inspect the request headers: no credential to the peer; the caller's router unchanged |
| 10 | `01_technical-proposal_v3.md` | 199 | `TBD: evidence` (check 6) | Evidence that private context stays unless a named field is allowed | The private-context run | The peer receives only the named field |
| 11 | `01_technical-proposal_v3.md` | 201 | `TBD: evidence` (check 7) | Evidence of the four visible error states | The error run | Trigger each of the four failures and capture the visible error |
| 12 | `01_technical-proposal_v3.md` | 239 | `Measured task-completion time and citation-matrix latency: **TBD: real value**` | Two measured numbers | A timed run: ask one question, time to first rendered answer; time to render the matrix | Time ten runs, report the median, and put the method in the fill sheet |
| 13 | `01_technical-proposal_v3.md` | 277–278 | `Repository: **TBD: real value**; index PR: **TBD: real value**` | The public repository URL and the merged pull-request URL | GitHub | Both URLs open publicly without a login |
| 14 | `01_technical-proposal_v3.md` | 281 | `Reach during judging: **TBD: real value**` | How many distinct agents or agentic sites called the network | The site's own counter / log | Count distinct callers; if none, state "not yet called by a peer site" |
| 15 | `01_technical-proposal_v3.md` | 333 | `Project licence: **TBD: real value**` | The project's own licence | The repository LICENSE file | The licence field on the submission form must match this file |
| 16 | `02_ppt-outline_v3.md` | 90 | `Live URLs: [TBD: real value]` | Same site URL as row 2 | The deployment | Same as row 2 |
| 17 | `02_ppt-outline_v3.md` | 114 | `Reach during judging: [TBD: real value]` | Same counter as row 14 | The site's counter / log | Same as row 14 |
| 18 | `02_ppt-outline_v3.md` | 126 | Site / Repository / Video URLs on the closing slide | The three public URLs | The deployment and the YouTube upload | All three open publicly; the video is public, not unlisted |
| 19 | `03_demo-video-script_v3.md` | 95 | `TBD: decide, and match the narration to it` | The decision on the inference mode shown on camera | The deployment: publisher-funded router live, or the local stub | The narration matches what the camera shows; if the stub runs, the narration says so |
| 20 | `03_demo-video-script_v3.md` | 205 | `agent-manifest.json — **TBD: real value**` | The live manifest URL | The deployment | Opens in a browser with no key |
| 21 | `03_demo-video-script_v3.md` | 217 | `peer site — **TBD: real value**` | The second origin URL | The second deployment | Different origin from the first |
| 22 | `03_demo-video-script_v3.md` | 223 | `public repository — **TBD: real value**` | The repository URL | GitHub | Opens publicly |
| 23 | `06-submission-checklist_v3.md` | 13–18 | Rows 1–6: site URL, conforming `.json`, runtime file, interface, LLM/key interface, callability | The six live artefacts | The deployment | `curl -sI` each; each returns 200 and serves CORS where the spec asks for it |
| 24 | `06-submission-checklist_v3.md` | 20–21 | Demo video URL and screenshots | The public YouTube URL and the screenshot files | The recording and the form upload | The YouTube video is public and ≤ 1:58 |
| 25 | `06-submission-checklist_v3.md` | 22 | Repository URL | The public repository | GitHub | Opens publicly; licence matches the LICENSE file |
| 26 | `06-submission-checklist_v3.md` | 24–25 | Shared community tools and the index pull request | The links to the shared artefacts and the PR | The repository and GitHub | Both open publicly |
| 27 | `06-submission-checklist_v3.md` | 32–36 | Tagline, thumbnail, built-with tags, the improvement explanation, submitter details | The real values for the form fields | The submission form | Fill once, read back from the saved draft |
| 28 | `06-submission-checklist_v3.md` | 38 | Description length limit | The limit the field enforces, if any | The submission form | See row 1 |
| 29 | `06-submission-checklist_v3.md` | 76–85 | The seven specification checks, the BYOK row, the optional `.well-known/` row, the refusal-state row | The pass/fail result and the evidence pointer for each | The spec-conformance run | Each row carries a link to its own log or recording |
| 30 | `06-submission-checklist_v3.md` | 197–201 | The five sign-in confirmations | The five answers from the form | The submission form | Screenshot the form; record the values here |
| 31 | `04_qa-answers_v3.md` | 204 | `[TBD: real value]` inside the scripted answer to "what am I missing?" | The one number we do not have | Wherever it applies at judging time | If we still do not have it, the line is spoken as "I would rather check than guess" — never filled with an estimate |
| 32 | `03_demo-video-script_v3.md` | 120 | **RESOLVED — path A: the five-assistant comparison.** The rendering layer is live and was tested in the browser: the card renders all five rows, and the capture is at `site/docs/screenshot-transcript-after.png`. The matrix cell matches `data/citation_matrix.json` q14 row by row: Doubao 14 sources / 0 brands, Yuanbao 4 sources / 4 brands (no links), Qianwen 4 sources / 1 brand, Wenxin 0 / 0, DeepSeek 19 / 0 | **Which path was recorded** — path A, or path B as the fallback | The live site, plus the recording itself | Log which path the camera took. **Path B stays in the script as the fallback**: if the mock's tool rotation hands the question to another tool, or the network misbehaves on the day, scroll back to the `q14` matrix row on the same page. **The hard rule holds on either path: read the numbers off the live page, say only what you can see, and if the screen disagrees with the canonical matrix, the screen wins.** |
| 33 | `01_technical-proposal_v3.md` + `02_ppt-outline_v3.md` | §2 method paragraph, slide 10 | The visible "without link" tag on a title-only citation | **RESOLVED on 2026-12-05.** The comparison row now carries its own title-only count (`without_link_count`), the Domains cell renders a visible amber **without link** tag next to the zero it explains, and a one-line note under the table says what the tag means. Browser check on the live site: the Yuanbao row of the `q14` card reads `4` sources and `0` domains **with the tag on the cell** | **Nothing to fill in.** Before recording, open the site once and confirm the tag is on the cell; if a later change breaks it, say so in the narration instead of pretending the card explains it | The live site, plus the capture at `site/docs/screenshot-transcript-after.png` |
| 34 | `site/docs/listing-and-registration.md` → 社区索引行 | — | **TBD: real value**（DevPost Team 名） | The team name we register under on the Devpost submission — the organisers' community index `docs/agentic_websites.md` has a "DevPost Team" column, and the row cannot be written without it | The Devpost account registration (not done yet) | After registering, write the row and open the pull request against `cognizant-ai-labs/agentic-web`; the row format and a drafted description are in `site/docs/listing-and-registration.md` |

**Count: 33 tracked rows — 31 open placeholders, row 32 resolved (path A confirmed), row 33 resolved on 2026-12-05 (the visible "without link" tag now ships on the cell).** The Chinese mirror `05-cn-mirror_v3.md` carries the same
placeholders in Chinese and is filled in the same pass, from the same values.

---

## 2. The four items called out in the brief — where they live

| Item | Where | What must happen |
|---|---|---|
| **Licence dropdown must be Apache-2.0, not the example default pre-filled in the form** | `06-submission-checklist_v3.md` §A-2 row 7, §K row 2 | The project bundles the official reference runtime, whose `runtime/LICENSE.txt` is the Apache License 2.0. Selecting the form's example licence instead would contradict the IP terms. Confirm Apache-2.0 is selectable in the form, and make the repository LICENSE match it. |
| **"Explanation of how you improved your project during the hackathon"** | `06-submission-checklist_v3.md` §A-2 row 5, §K row 3 | The field may exist on the standard form, and Rules §4 "New & Existing" asks entrants to explain how the project was significantly updated during the submission period. Our project was created inside the submission period — confirm the exact wording after sign-in and write the real answer. Do not invent the field or its wording. |
| **Description length limit** | `01_technical-proposal_v3.md` line 20, `06-submission-checklist_v3.md` §A-2 row 8 and §K row 1 | No cap is documented in help articles 122 or 126. Confirm on the form; the document header already says the limit is whatever the form shows. If a cap exists, compress §8 prose first and never §3–§6. |
| **BYOK user-selected path evidence (spec §6 check 2)** | `01_technical-proposal_v3.md` line 172, `02_ppt-outline_v3.md` slide 14, `03_demo-video-script_v3.md` 01:18–01:26, `06-submission-checklist_v3.md` §D row 2b | We offer BYOK, so the conditional branch of check 2 is a real obligation. The demo segment must show a visitor-supplied key driving a real answer, with the key never leaving the browser. Keep the evidence (recording + log) in the checklist row. |

---

## 3. What is *not* a placeholder

These are decided and must not be re-opened in the final pass:

| Item | Decision | Why |
|---|---|---|
| Whether the video blurs brand names | **Blurred in the video, full names on the site** | The official trademark restriction is written into the video submission bullet; the rules impose no equivalent restriction on site content, and the project decision is to expose real brand names in the site and the data. |
| Whether the project states a prize payout date | **Never** | Our own conservative policy. Rules §8 regulates the payout process; it does not forbid an entrant from mentioning it. |
| Whether step 5 shows the card or the matrix row | **Path A is the expected path and it is tested** — the rendering layer is live, the card renders all five rows, and the capture is at `site/docs/screenshot-transcript-after.png`. Path B, the `q14` matrix row on the same page, stays in the script as the fallback for a tool-rotation miss or a network problem. Never a screenshot. |


| Whether the camera shows raw JSON | **No.** The tool-call trace stays collapsed; the card is what the judge reads, and the raw payload may be opened for one line as the tool-call record. |
| Whether we explain "4 sources · 0 domains" ourselves | **Yes, and before the judge asks.** The Yuanbao cell carries a visible "without link" tag, and the panel names the two counts (`citation_entries_without_link` = 105, `citation_entries_with_source_site` = 87). Saying it first is the point: we did not lose data, we marked it. |


| Whether the demo is one continuous take | **Yes, our choice** | Devpost's blog explicitly allows editing and multiple takes; we still export a one-take safety version first. |
| Whether text-to-speech narration is used | **No** | This challenge requires the entrant's own explanation, even though the Devpost blog FAQ says TTS is fine at most hackathons. |
| The canonical dataset numbers | **Fixed** | Generated by `scripts/build_dataset.py` into `data/meta.json` and `data/metrics.json`, and asserted by the project's contract tests. If a document disagrees with the site, the site wins. |
| The submission date | **2027-01-04 08:00 PT** target; official deadline 2027-01-11 8:00 am PT | At least one week early buys the organiser's baseline-eligibility pre-check (Devpost help article 126, Step 6). |

---

## 4. Final gate — nothing ships until every line is ticked

**Content completeness**
- [ ] Every placeholder in section 1 is filled with a real, sourced value — no estimates, no "about", no "TBD" left.
- [ ] The Chinese mirror carries the same filled values; no Chinese placeholder remains either.
- [ ] All 31 locations checked; each row's "how to verify" step actually run and passed.

**Numbers**
- [ ] Every number in every document matches `data/README.md` §0 (or `data/metrics.json`) exactly.
- [ ] Zero occurrences of every superseded value listed in `08-canonical-numbers-change-list.md` §3 — the retired corpus size and per-platform counts, the retired citation and source counts, the retired brand-citation ratio, the retired JD coverage phrasing, the retired action name and the retired layer name.
- [ ] The retired action name and the retired layer name return zero hits: `grep -rniE "get_g+ge|[^a-z]g+ge layer" 0*_v3.md` returns nothing.
- [ ] No heading anywhere uses the retired layer name.

**Form**
- [ ] Licence dropdown = **Apache-2.0**, matching the repository LICENSE and the bundled runtime's licence.
- [ ] Description field length confirmed (or confirmed unlimited) and the submitted text re-measured.
- [ ] "Explanation of how you improved your project during the hackathon" answered in the field's real wording.
- [ ] Project name, tagline, thumbnail (≤5 MB, 3:2), built-with tags (≤25), submitter type, country, category all filled.
- [ ] Video URL is public on YouTube; screenshots attached; repository URL pasted.
- [ ] Draft saved, then submitted **by 2027-01-04 08:00 PT** to trigger the baseline-eligibility pre-check.

**Conformance and availability**
- [ ] All seven specification checks pass, including the BYOK branch, each with evidence linked in §D.
- [ ] The site is publicly reachable, free and unrestricted, with CORS on every public artefact.
- [ ] The site stays up through **2027-01-18 5:00 pm PT**; the README states this commitment.
- [ ] The demo video is ≤ 1:58, shows the real site with real data, and the safety take is archived.
- [ ] **Step 5 was recorded in a new session**, so the runtime called the five-assistant comparison, and the card rendered with all five rows (path A).
- [ ] **The step-5 card was logged against the script**: mouse rested on the table, table 4 s → source links 2 s → table, and the facts spoken match the card — DeepSeek nineteen sources and no brand, Wenxin nothing.
- [ ] **No shot holds on raw JSON**: the camera rests on the summary area in every beat.
- [ ] **The "without link" tag is visible on the Yuanbao cell** — so the shot never leaves "4 sources · 0 domains" standing on its own.

---

## 5. Re-verification commands

```shell
# rebuild the dataset and re-assert every canonical number
cd /Users/qhy/Desktop/ai-comp/site && sh scripts/build.sh

# placeholder sweep across the v3 set
cd /Users/qhy/Desktop/ai-comp/submissions/cognizant
grep -n "TBD" 01_technical-proposal_v3.md 02_ppt-outline_v3.md 03_demo-video-script_v3.md \
             04_qa-answers_v3.md 05-cn-mirror_v3.md 06-submission-checklist_v3.md

# typo sweep — the pattern deliberately avoids spelling the retired name literally, and
# excludes ordinary words that merely contain the same letters
grep -rniE "get_g+ge|[^a-z]g+ge layer" 0*_v3.md

# retired-value sweep — the blacklist is the source of truth, not a copy of it here.
# Exclude the two change-log files: they archive the pre-change wording on purpose.
sed -n '/^## 3\. Things that must not appear/,/^## 4\./p' 08-canonical-numbers-change-list.md \
  | grep '^- ' | sed 's/^- //' > /tmp/retired-tokens.txt
while IFS= read -r s; do
  [ -z "$s" ] && continue
  grep -rniF --exclude=05-cn-mirror_v3.md --exclude=07_v3-change-log.md -- "$s" 0*_v3.md \
    && echo "HIT: $s"
done < /tmp/retired-tokens.txt

# the two change-log files carry the archive notice; check it is still there
grep -c "not the current wording" 07_v3-change-log.md
grep -c "不是当前口径" 05-cn-mirror_v3.md

# public artefacts must answer with CORS
curl -sI -H "Origin: https://judge.example" <SITE>/agent-manifest.json
curl -sI -H "Origin: https://judge.example" <SITE>/.well-known/nsdeploy.json
```
