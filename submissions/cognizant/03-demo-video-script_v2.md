# GEO Answer Radar — 2-Minute Demo Video Script (v2)

> **v2 change:** rebuilt on the champion playbook's demo structure. The old v1 opened on the product but
> ran the live segment as a fast tour and spent its last third on approach; v2 front-loads the problem,
> spends its middle entirely on the deployed site running real data, and closes with how it was built.
> The old file `03-demo-video-script.md` is kept unchanged for comparison.
> **This file is Eason's production document, not a submitted artifact** — sections 0 and 1 are internal
> rationale and recording rules; only section 2 is spoken.

---

## 0. Why this script is shaped the way it is

**Official constraints it must satisfy** (Devpost "What to Submit" / Rules §4):
less than **two (2) minutes** — *"Judges are not required to watch beyond two minutes"*; footage must show
the project running in a **web browser**; must include **the Entrant explaining the Project (not AI
generated)** — record your own voice; must be uploaded to and made **publicly visible on YouTube**; must
not include third-party trademarks or copyrighted music without permission.

**The judging bar this answers to.** Another hackathon's official criterion spells out what a panel looks
for — Codegeist 2026, Rules §6 (https://codegeist2026.devpost.com/rules): *"Does the app feel like a genuine, working, non-trivial
implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"* (A reference
from another hackathon, **not** this challenge's rule.) A wrapper cannot be filmed running. So the middle of
this video is not a tour of the UI — it is the deployed site, live, with the real dataset loaded, answering
a question typed on camera.

**The structure, from Devpost's own demo guidance** (Devpost blog, "How to make a winning hackathon demo
video", https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video): *"Your demo video is often the first thing judges see, and sometimes the only thing."* Their
template is 15 seconds of problem and subject, then two minutes of real running footage, then 30 seconds on
how it was built and what is next. That template totals 2:45 — which **exceeds this challenge's 2:00
limit**. So the template's shape is kept and its middle is compressed: the 15-second opener and the
30-second closer are honoured almost exactly, and the live segment carries the rest.

| Devpost template | This video | Why |
|---|---|---|
| 15 s problem + subject | 0:00–0:15 (15 s) | kept as-is |
| 2 min real running | 0:15–1:28 (73 s) | compressed to fit the official 2-minute cap |
| 30 s how + next | 1:28–1:58 (30 s) | kept as-is |

**The product must be visible inside 10 seconds.** The recording opens on the live site in a browser with
the cursor already over the input, the question typed on camera, and the answer rendering — no logo, no
title card, no splash. The same failure mode, from Devpost's blog: a live-review video spent over a minute on
intro footage before showing the product, and the verdict was *"Way too long."* (https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video)

**Narration budget:** 272 spoken words ≈ 109 s at 150 wpm, ≈ 117 s at 140 wpm. The remaining 2–10 s of
the 118 s runtime is live interaction — typing, waiting for the matrix to render, clicking through to a
source. Those pauses are the proof, not padding: a pre-recorded or static product cannot produce them.

---

## 1. Recording rules (non-negotiable)

| Rule | Reason |
|---|---|
| **One continuous screen recording**, no edits between segments, no cutting to pre-recorded clips | **Our own choice, not an official requirement** (Devpost's guidance is "Edit … don't be afraid to do multiple takes"): a judge testing the site sees the same thing, and a splice is how a wrapper is caught. We also export a one-take safety recording as the fallback |
| **Type the question live**, with the cursor visible | Codegeist 2026's rubric (another hackathon, a reference only): "Genuine, working, non-trivial implementation when tested … or a single hardcoded demo path" |
| **The BYOK user-selected path shown on camera** | **Required, not decorative:** spec §6 says that if BYOK is offered, the user-selected path must also be demonstrated — and Stage One is pass/fail. Picture only for now; the final line is written in the final script pass |
| **Real dataset, no mock/demo mode on camera** | If the product ships a mock fallback, it must not appear in the video |
| **Show the real latency** — the matrix takes a moment to render, so let it | A demo that renders instantly reads as a video edit, not a running system |
| **No static screenshots, no image of a screenshot** | Explicitly called out as the failure mode in the playbook |
| **Your own voice, no music, no third-party audio** | Official rules require the entrant's explanation and forbid unlicensed material |
| **Brand names blurred in the footage** | Official rules restrict third-party trademarks in the video; the site itself keeps full names with a factual-use notice |
| **Assistant names stay readable** | They are functional labels for the dataset |
| **Record a safety take first** — one unbroken pass with no retakes | A complete take exists before the polished one; you can always submit the safety take |

**Fallback if something breaks live:** the camera keeps rolling and you narrate what you are doing
("this is the refusal state — the Refuser rejects the claim because no original post matches"). An honest
failure is more credible than a cut, and the reviewer sees a system with real states.

---

## 2. Shot list

### 00:00 – 00:08 · The product, already running
**Picture:** Browser already open on the live site. Cursor in the question input. Type a real question on
camera — for example, the creatine-hair-loss question. The answer starts rendering.

> "This is GEO Answer Radar, running live, and I am typing a real question into it right now."

### 00:08 – 00:15 · The problem and who has it
**Picture:** The answer with its provenance badges is on screen. Point at one badge.

> "Every AI assistant answers product questions, but nobody can check whether those answers are true for
> brands and buyers."

### 00:15 – 00:26 · The answer and its provenance
**Picture:** The answer is fully rendered. Every claim carries a badge: platform, original post, timestamp.
Click one badge to open the source.

> "The answer appears with provenance on every single claim — the platform, the original post, and the
> timestamp — and every badge links back to the source."

### 00:26 – 00:38 · The citation matrix
**Picture:** Switch to the citation matrix for the same question. Five assistants side by side, the brands
each one cited. On screen: 37 of 107 answers name a brand, and 21 of 22 questions produced one.

> "Now the citation matrix: the same twenty-two questions put to five assistants. Thirty-seven of the
> hundred and seven collected answers name at least one brand."

### 00:38 – 00:50 · The real reviews behind a citation
**Picture:** Click a cited brand. The real review evidence appears with platform and timestamp. Then show
the gap panel for that brand: cited count against comments naming it in the 7,114 reviews.

> "Click a brand and the real reviews appear. Sparklevita: seventeen citations, no review coverage in our
> seven thousand one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations."

### 00:50 – 01:00 · The Refuser, vetoing a claim
**Picture:** Ask a question the corpus cannot ground. The response refuses, visibly, with a reason. Keep
the refusal on screen for a full two seconds.

> "Now ask something we cannot ground, and the Refuser stops us and shows why. That role can veto any
> claim in the whole network."

### 01:00 – 01:10 · The credibility panel
**Picture:** Open the credibility panel. Show snapshot date, coverage counts, the citation-matrix method
note, the re-checkable source domains, and the limits.

> "This is the credibility panel: snapshot date, coverage, method, and the domains you can re-check
> yourself. Our limits are printed next to our numbers."

### 01:10 – 01:20 · Machine-readable discovery
**Picture:** New tab. Open `agent-manifest.json` — `[TBD: real value]` — then the `.well-known/` file.
Scroll through the network name and capabilities. **Then open ⚙ AI model settings and show the
user-selected (BYOK) path being saved — this is a required Stage One demonstration, not decoration.**
*No narration is budgeted for it here; the spoken line for this beat is written in the final script pass.*

> "Any agentic site can find us: the manifest describes the network, the network is pure data, and the
> discovery files allow cross-origin reads."

### 01:20 – 01:28 · A different site calling us
**Picture:** Switch to the peer site — `[TBD: real value]` — a different origin. The consent prompt appears
naming the destination origin. Approve. The result renders. Briefly show the network panel.

> "A different site, a different origin, loads our network after consent — and the visitor's key stays
> put."

### 01:28 – 01:42 · How it is built: named roles and one seat that says no
**Picture:** Back to the site. Show the five roles on screen if the site renders them; otherwise stay on
the live answer and let the narration carry it.

> "Under the hood: a front desk, a collector, a matrix analyst, a reporter, and one seat that can say no
> to every claim and every origin it is allowed to contact."

### 01:42 – 01:58 · Open source and what is next
**Picture:** Open the public repository — `[TBD: real value]`. Show README, data notice, licence, and the
released data files. End on the live site with the URL and repository URL on screen.

> "Everything is open source — the network, the manifest, the answer matrix, the de-identified corpus.
> Next: close the JD gap, add platforms, and re-run this on a schedule, so the matrix becomes a trend
> line, not a snapshot."

---

## 3. Timing and word budget

| Segment | Duration | Cumulative | Spoken words | What the judge sees |
|---|---|---|---|---|
| Product already running | 8 s | 0:08 | 18 | The deployed site, question typed live |
| Problem and subject | 7 s | 0:15 | 19 | Answer with provenance badges |
| Answer + provenance | 11 s | 0:26 | 25 | Badges link back to sources |
| Citation matrix | 12 s | 0:38 | 25 | 5 assistants, brands cited, 37/107 and 21/22 on screen |
| Reviews behind a citation | 12 s | 0:50 | 29 | Real evidence, the two-sided gap |
| The Refuser vetoes | 10 s | 1:00 | 24 | A live refusal with a reason |
| Credibility panel | 10 s | 1:10 | 24 | Our own accounting and limits |
| Machine-readable discovery | 10 s | 1:20 | 23 | manifest, .well-known, and the BYOK user-selected path (picture only) |
| A different site calling us | 8 s | 1:28 | 17 | Consent prompt, result, key isolation |
| How it is built | 14 s | 1:42 | 31 | Named roles, the veto seat |
| Open source + next | 16 s | 1:58 | 37 | Repository, data notice, roadmap |
| **Total** | **118 s** | | **272** | Under the 2-minute limit by 2 s |

**Word-budget note (2026-12-05).** The reviews line grew from 27 to 29 spoken words — the new wording
names the coverage state and the corpus size. At 150 wpm that is 11.6 s inside a 12 s slot, so the
click-through in that beat is tight. If rehearsal runs long, cut "the real reviews appear" to "real reviews
appear" (−2 words) and keep every number.

## 4. Final checklist before upload

- [ ] The video opens on the running site, product visible by 00:08.
- [ ] The question is typed on camera; the cursor is visible; no cut before the answer renders.
- [ ] The dataset on camera is the real dataset — no mock mode, no static images.
- [ ] The refusal at 00:50 is a real refusal from the real system, not a staged screenshot.
- [ ] The credibility panel is the real panel with the real numbers and limits.
- [ ] `agent-manifest.json` and the `.well-known/` file are the live URLs, not a local copy.
- [ ] The BYOK user-selected path is shown on camera (required by spec §6 whenever BYOK is offered).
- [ ] The peer-site call is the real second origin, with the consent prompt visible for two seconds.
- [ ] Your own voice; no music; no third-party audio; brand names blurred in the footage.
- [ ] Spoken read-through measured with a stopwatch: under 118 s including pauses.
- [ ] `ffprobe` or the YouTube trim slider confirms the runtime is ≤ 1:58.
- [ ] Uploaded to YouTube and set to **public** before the link goes into the Devpost form.
- [ ] A safety take (unbroken, no retakes) exists and is exported as a fallback.
