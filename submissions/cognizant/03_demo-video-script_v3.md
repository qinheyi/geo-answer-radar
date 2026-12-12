# GEO Answer Radar — 2-Minute Demo Video Script (v3)

> **v3 change:** the spoken line is re-recorded because the canonical numbers changed; a BYOK segment is
> added because the specification's second interoperability check obliges us to demonstrate the
> user-selected path; the Devpost quotes now carry their source; and our own choices are labelled as our
> choices. v1 and v2 are kept unchanged for comparison.
> **This file is Eason's production document, not a submitted artifact** — sections 0 and 1 are internal
> rationale and recording rules; only section 2 is spoken.

---

## 0. Why this script is shaped the way it is

**Official constraints it must satisfy** (Devpost "What to Submit" / Rules §4): less than **two (2)
minutes** — *"Judges are not required to watch beyond two minutes"*; footage must show the project running
in a **web browser**; must include **the Entrant explaining the Project (not AI generated)**; must be
uploaded to and made **publicly visible on YouTube**; must not include third-party trademarks or
copyrighted music without permission.

**The judging bar this answers to.** Another hackathon's rubric spells out what a panel looks for:
*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow
wrapper or a single hardcoded demo path?"* (Codegeist 2026 rules, §6 — https://codegeist2026.devpost.com/rules
— **not this challenge's rule**, quoted only as a reference). The second half of that sentence is stricter
than what we ship: we offer three inference modes (a local deterministic stub, a bring-your-own-key path
and a publisher-funded path), not one hardcoded path. A wrapper cannot be filmed running, so the middle of
this video is the deployed site, live, with the real dataset loaded.

**The structure, from Devpost's own demo guidance.** *"Your demo video is often the first thing judges see,
and sometimes the only thing."* (Devpost official blog, "How to make a winning hackathon demo video" —
https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video). The same post gives the shape
as *"A simple shape for a 3-minute video: 15 seconds on the problem and who it's for, 2 minutes showing the
app, 30 seconds on how you built it and what's next."* — a **3-minute** template. This challenge's limit is
2 minutes, so the shape is kept and its middle compressed:

| Devpost template (3-minute version) | This video | Why |
|---|---|---|
| 15 s problem and subject | 0:00–0:15 (15 s) | kept as-is |
| 2 min real running | 0:15–1:34 (79 s) | compressed to fit the official 2-minute cap |
| 30 s how + next | 1:34–1:58 (24 s) | kept as-is |

**The product must be visible inside 10 seconds.** The recording opens on the live site in a browser with
the cursor already over the input, the question typed on camera and the answer rendering — no logo, no
title card, no splash. A separate account of the same failure mode from a live judging session: *"Way too
long."* — a one-minute intro that had not shown the product.

**Narration budget:** the script below is **252 spoken words** — **232** if you take the short line in step 5.
At 150 words per minute that is **100.8 s** of speech inside a **118 s** runtime, with **+17.2 s** of total
margin and **at least +1.0 s in every single segment**. Section 3 carries the per-segment table and the
measurement method.
The remaining seconds are live interaction — typing, waiting for the matrix to render, clicking through to
a source. Those pauses are the proof, not padding: a pre-recorded or static product cannot produce them.

---

## 1. Recording rules

| Rule | Whose rule it is | Why |
|---|---|---|
| **One continuous screen recording, no edits between segments, no cutting to pre-recorded clips** | **Our choice, not an official rule.** Devpost's blog explicitly says *"Edit… don't be afraid to do multiple takes"*, and the same post advises recording a one-take version early as a fallback. We keep one take because a splice is how a wrapper is caught; we still record the fallback take first. | Our argument, plus the official safety-take advice |
| **Type the question live, cursor visible** | Our rule, derived from the official advice to *"Use realistic demo content"* and to show the project running in a browser | A judging criterion that asks whether the app feels genuine when tested |
| **Real dataset on camera — no mock data, no demo mode** | Our rule; the official requirement is that the video shows the Project running | The data layer is real; only the LLM layer has a documented local stub |
| **Show the real latency** — the matrix takes a moment to render | Our rule | A demo that renders instantly reads as a video edit |
| **No static screenshots, no image of a screenshot** | **Our rule**, derived from the official advice to use realistic demo content; the rules do not literally ban screenshots | It is the substitute a wrapper falls back on |
| **The camera rests on the rendered card, never on raw JSON** | **Our rule.** The tool result now renders as a card — question row, English conclusion row, the five-row comparison table, a collapsed "What each assistant answered" section and the clickable source links. The raw payload sits in a collapsed "Tool call trace" section | A judge should read the answer, not the tool's wire format |
| **The step-5 question must be the FIRST question in a new session** | **Our rule, forced by the mock.** In mock mode the runtime picks tools in registration order, so the first question lands on the five-assistant comparison and the second question lands on the next tool. If anything was asked before, click **New chat** and ask again | Otherwise the camera shows the wrong tool's output and the whole point of the shot is lost |
| **Wait 3.5 seconds after sending, then rest the mouse on the table** | Our rule, from the measured behaviour: in mock mode three tools run before the card appears, and the camera has to be on the table, not chasing the cursor | A shot that starts moving while the card renders reads as a cut |
| **Step 5 has one final visual — the card** | Our rule. The card *is* the product surface. If the card fails to render on the day, fall back to the `q14` row of the matrix on the same page; never to a screenshot | The fallback is a real product surface, not a workaround the script hides |
| **Your own voice, no music, no third-party audio** | **This challenge's rule.** The official video bullet requires the entrant's explanation and forbids unlicensed material. Note the Devpost blog FAQ says text-to-speech is fine at most hackathons — we do not use it, because this challenge requires the entrant's own explanation. | Rules §4 and the Devpost "What to Submit" bullet |
| **Brand names blurred in the footage** | **Our choice, grounded in the official rule.** The trademark restriction is written into the video submission bullet, and the rules impose no equivalent restriction on site content, so the site keeps full brand names with a factual / nominative-use notice while the video blurs them. | Devpost "What to Submit", bullet 3 |
| **Assistant names stay readable** | Our rule | They are functional labels for the dataset |
| **Record a safety take first** — one unbroken pass, no retakes | Matches the official advice to record a one-take version early | Devpost blog, same post |

**Fallback if something breaks live:** the camera keeps rolling and you narrate what you are doing
("this is the refusal state — the Refuser rejects the claim because no original post matches"). An honest
failure is more credible than a cut, and it shows a system with real states.

### Which conformance check each shot proves

The specification's seven interoperability checks all have to be demonstrable. Here is where each one is
visible in this video, so that a judge ticking the list finds every item on screen:

| spec §6 check | Visible at | What the camera shows |
|---|---|---|
| 1 · Two-agent network and manifest from an ordinary HTTPS host | 01:10–01:18 | The live `agent-manifest.json` and the network it names, loaded over HTTPS |
| 2 · Run in a browser on the published default router and model — **and, because we offer BYOK, the user-selected path** | 00:15–00:26 (default path) and **01:18–01:26** (user-selected router, model and credential) | The answer rendered by the published default; then the same network run on a key the presenter supplies |
| 3 · Call an internal agent and a grounded capability | 00:15–00:26, **00:26–00:38** and 00:38–00:50 | The front agent calling the grounded reads, the five-assistant comparison card it returns, and the real review evidence |
| 4 · After approval, load a named network from a second origin and run it in the caller's browser | 01:26–01:34 | The peer site loading our network by name after the consent prompt |
| 5 · With a user key active, the second site never receives it and cannot change the caller's router | 01:18–01:26 (key in the browser) and 01:26–01:34 (peer call) | The key stays in the browser; the peer's consent prompt names the destination |
| 6 · Private context absent at the peer unless a named field is allowed | 01:26–01:34 | The peer receives only what the request names |
| 7 · Invalid network, composition cycle, over-budget request and denied origin stop with visible errors | 00:50–01:00 | The refusal state on screen, with the reason |

**One decision to make before recording:** the site's default browser path runs a deterministic local stub
over the real dataset. Either publish the site with the publisher-funded router live, so the on-camera
answer is a real model call, or keep the stub and say so in the narration. Either is defensible; saying
nothing is not. **TBD: decide, and match the narration to it.**

---

## 2. Shot list

### 00:00 – 00:08 · The product, already running
**Picture:** Browser already open on the live site. Cursor in the question input. Type a real question on
camera — for example the creatine-hair-loss question. The answer starts rendering.

> "This is GEO Answer Radar, running live, and I am typing a real question into it now."

### 00:08 – 00:15 · The problem and who has it
**Picture:** The answer with its provenance badges is on screen. Point at one badge.

> "Every AI assistant answers product questions, and nobody can check whether those answers are true."

### 00:15 – 00:26 · The answer and its provenance
**Picture:** The answer is fully rendered. Every claim carries a badge: platform, original post,
timestamp. Click one badge to open the source. Keep the camera on the rendered answer and the badges — not on
the tool-call trace underneath, which stays collapsed by default.

> "The answer appears with provenance on every single claim — the platform, the original post, and the
> timestamp — and every badge links back to the source."

### 00:26 – 00:38 · The citation matrix — one question, five assistants
**Picture:** In a **new session** (click **New chat** first if anything was asked before), type the
question into the assistant input, exactly as the page shows it:

```
肌酸一天吃多少？各 AI 助手引用了哪些品牌？
```

Press **Enter** (or click **Send**), then **wait 3.5 seconds** — in mock mode three tools run before the
card appears. When the card lands, **rest the mouse on the table and do not move it**, so the camera
faces the table.

**What the card shows, top to bottom:** the question row · one English conclusion row · the five-row
comparison table (Assistant / Cited brands / Sources / Domains) · a collapsed "What each assistant
answered" section · a column of clickable source links (search.xiaohe.cn, cnpp.cn, finance.yahoo.com …).

**The Yuanbao cell needs to be readable on its own.** It shows sources but no domains, because Yuanbao
returns citation titles without links. That is a property of the source, not a gap in our data — so the
cell has to say so on its face, with a visible "without link" tag, not in a footnote. Verify that tag is
on screen before you record.

**Dwell plan:** table **4 seconds** — long enough to read five rows — then **scroll down 2 seconds** to
bring the source links into frame, then **back to the table**.

**Narration (28 words, ≈ 11 s at 150 wpm, or exactly 8 s at 210 wpm; use the short line if you must land it in 8 s):**

> "Same question, five assistants. Two of them cited a brand — Yuanbao cited four, Qianwen one. Doubao,
> Wenxin and DeepSeek cited nobody, even though DeepSeek pulled nineteen sources."

**Short line (7 words, ≈ 3 s):**

> "One question, five assistants, two brands cited."

**Facts you must not get wrong on camera**
- **DeepSeek cited no brand but did pull nineteen sources.** Wenxin is the one with nothing at all
  (0 sources, 0 brands). Saying "the others had no sources" would be wrong and the table would contradict it.
- **Counts may be spoken; brand names may not.** The trademark restriction is on the video, so the names stay
  blurred on screen — but "Yuanbao cited four, Qianwen one" is a count and can be said out loud.
- The card's own conclusion line reads: *"2 of 5 assistants cited a brand: Yuanbao cited 4 (康比特, 湃力维,
  ON 奥普帝蒙, 诺特兰德); Qianwen cited 1 (康比特). Doubao, Wenxin Yiyan, DeepSeek cited none. 41 cited
  sources in total. Snapshot 2026-08-16."* Read the counts off the screen; if the screen disagrees with
  this line, the screen wins.
- **The raw payload is not on screen.** "Tool call trace — get_geo_answers (raw JSON)" is a collapsed
  section by default. You may open it for one line: *"Below is the complete tool call record."*

**Why this shot exists, for the record:** the runtime's mock used to truncate the tool result to 1,200
characters, which is why an earlier take showed one assistant and a wall of escaped JSON. The action now
puts the comparison and the conclusion first, and the page renders the result as a card.

### 00:38 – 00:50 · The real reviews behind a citation
**Picture:** Click a cited brand. The real review evidence appears with platform and timestamp. Then show
the gap panel for that brand: cited answers against comments naming it.

> "Click the brand: the real reviews appear. Sparklevita: seventeen citations, no review coverage in seven
> thousand one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations."

### 00:50 – 01:00 · The Refuser, vetoing a claim
**Picture:** Ask a question the corpus cannot ground. The response refuses, visibly, with a reason. Keep
the refusal on screen for a full two seconds.

> "Now ask something we cannot ground, and the Refuser stops us and shows why. It can veto any claim in
> the network."

### 01:00 – 01:10 · The credibility panel
**Picture:** Open the credibility panel. Show the two capture dates, the coverage counts, the citation
method note, the re-checkable source domains, and the limits — including the JD line, which reads
"11 documents · 231 records · 44 unique comments (the same inline comment repeats across SKUs)". The
reason for 231 → 44 is on screen; the numbers are said out loud.

The panel's coverage section is also where the "no coverage" brands are listed, and two of the twelve
carry a root-word collision — the root occurs in our corpus, but always in a different sense (five
comments for one of them, one non-nutrition price-comparison comment for the other), recorded in the
registry's `root_note`. **This is on screen, not spoken** — the segment has 1.2 s of margin and nothing
else may be added to it.

> "The credibility panel: two capture dates, coverage, method. Some assistants return titles without
> links — the site marks those instead of hiding them."

**Why the titles line is here and not in step 5.** The step-5 card window is about eight seconds once the
3.5-second render wait is taken out of the shot, and the brand-count line already fills it. This is the
shot where the method is explained, so the method sentence belongs here — and the thing it points at is
on screen in both shots: the Yuanbao cell carries a visible "without link" tag, so "4 sources · 0 domains"
reads as a property of the source, not as data we lost.

### 01:10 – 01:18 · Machine-readable discovery
**Picture:** New tab. Open `agent-manifest.json` — **TBD: real value** — then a `.well-known/` file. Scroll
through the network name and the front agent.

> "Any agentic site can find us: the manifest describes the network; the discovery files allow cross-origin reads."

### 01:18 – 01:26 · The BYOK path, with the visitor's own key
**Picture:** Open the provider settings, point at the router and model fields, paste a key into the
browser's own storage — the key never leaves the browser. Run a question on that path.

> "The path the specification asks for: I bring my own key, and it never leaves the browser."

### 01:26 – 01:34 · A different site calling us
**Picture:** Switch to the peer site — **TBD: real value** — a different origin. The consent prompt appears
naming the destination origin. Approve. The result renders. Briefly show the network panel.

> "A different site, a different origin, loads our network after consent — and it runs in that page."

### 01:34 – 01:58 · How it is built, what is open, what is next
**Picture:** Back to the site. Then open the public repository — **TBD: real value** — showing the README,
the dataset table, the data notice and the licence. End on the live site with the URL and repository URL on
screen.

> "Under the hood: a front desk, a collector, a matrix analyst, a reporter, and one seat that can say no.
> Everything is open source — the network, the manifest, the matrix, the corpus. Next we re-run this on a
> schedule, so the matrix becomes a trend line."

---

## 3. Timing and word budget

| Segment | Duration | Cumulative | Spoken words | Need at 150 wpm | Margin | What the judge sees |
|---|---|---|---|---|---|---|
| Product already running | 8 s | 0:08 | 17 | 6.8 s | +1.2 s | The deployed site, question typed live |
| Problem and subject | 7 s | 0:15 | 15 | 6.0 s | +1.0 s | Answer with provenance badges |
| Answer + provenance | 11 s | 0:26 | 25 | 10.0 s | +1.0 s | Badges link back to sources |
| Citation matrix | 12 s | 0:38 | 27 — or 7 with the short line | 10.8 s (2.8 s) | +1.2 s (+9.2 s) | The card: question row, English conclusion row, the five-row comparison table, the source links |
| Reviews behind a citation | 12 s | 0:50 | 27 | 10.8 s | +1.2 s | Real evidence, the two-sided gap |
| The Refuser vetoes | 10 s | 1:00 | 22 | 8.8 s | +1.2 s | A live refusal with a reason |
| Credibility panel | 10 s | 1:10 | 22 | 8.8 s | +1.2 s | Two capture dates, our own accounting, the titles-without-links line |
| Machine-readable discovery | 8 s | 1:18 | 17 | 6.8 s | +1.2 s | manifest and .well-known |
| The BYOK path | 8 s | 1:26 | 17 | 6.8 s | +1.2 s | A key chosen on camera, staying in the browser |
| A different site calling us | 8 s | 1:34 | 17 | 6.8 s | +1.2 s | Consent prompt, result on the peer site |
| How it is built + open + next | 24 s | 1:58 | 46 | 18.4 s | +5.6 s | Named roles, repository, roadmap |
| **Total** | **118 s** | | **252** (232 with the short line) | **100.8 s** | **+17.2 s** | Under the 2-minute limit by 2 s |

**How the budget is measured.** One word = 0.4 s, i.e. 150 words per minute — the pace this script is
written for. A segment's margin is its slot minus its spoken words × 0.4 s. **The acceptance rule is that
every segment keeps at least 1.0 s of margin**, so one pause or one slow word cannot push the video past
the official two-minute limit. The tightest segments are "Problem and subject" and "Answer + provenance"
at exactly +1.0 s; everything else has more.

**The step-4 short line.** If the card is slow on the day, the 7-word line — "One question, five
assistants, two brands cited." — takes 2.8 s and leaves +9.2 s in that segment, which buys you a slower
start or a second look at the table. It replaces the long line; it does not add to it.

**The one overlap you have to time deliberately.** The 3.5-second render wait sits inside the citation-matrix
segment. Say the opening clause — "Same question, five assistants." — over that wait, and the rest of the
line lands on the card. That is why the segment fits 10.8 s of speech in a 12 s slot.

## 4. Final checklist before upload

- [ ] The video opens on the running site, product visible by 00:08.
- [ ] The question is typed on camera; the cursor is visible; no cut before the answer renders.
- [ ] The dataset on camera is the real dataset — no mock data, no static screenshots.
- [ ] **Step 5 was recorded in a new session** — the question was the first one asked, so the runtime called the five-assistant comparison.
- [ ] **The card rendered** — question row, English conclusion row, five-row table, collapsed "What each assistant answered", source links — and the mouse rested on the table through the dwell.
- [ ] **Dwell held:** table 4 s, scroll down 2 s to the source links, back to the table.
- [ ] **The facts spoken are the facts on screen**: DeepSeek = nineteen sources and no brand; Wenxin = nothing; counts said aloud, brand names blurred.
- [ ] **No shot holds on raw JSON**: the tool-call trace stays collapsed; if it is opened at all, it is one line — "Below is the complete tool call record."
- [ ] **The panel's JD line is legible on camera** — "11 documents · 231 records · 44 unique comments (the same inline comment repeats across SKUs)". The narration budget in that shot is spent on the method line, so this one is shown rather than said.
- [ ] **The Yuanbao cell shows a visible "without link" tag on its face**, so "4 sources · 0 domains" reads as a property of the source rather than as data we lost.
- [ ] The refusal at 00:50 is a real refusal from the real system.
- [ ] The credibility panel shows the real numbers, both capture dates and the JD note.
- [ ] `agent-manifest.json` and the `.well-known/` file are opened from live URLs.
- [ ] The BYOK segment really runs on a visitor-supplied key, and the key is not shown on screen.
- [ ] The peer-site call is the real second origin, with the consent prompt visible for two seconds.
- [ ] Brand names blurred in the footage; the assistants' names stay readable.
- [ ] **Read the whole script through once at 150 words per minute and the total is ≤ 115 seconds** including pauses — that is the acceptance gate for the time budget, one second under the runtime and five seconds under the official limit.
- [ ] Spoken read-through measured with a stopwatch: under 118 s including pauses.
- [ ] `ffprobe` or the YouTube trim slider confirms the runtime is ≤ 1:58.
- [ ] Uploaded to YouTube and set to **public** before the link goes into the Devpost form.
- [ ] The safety take (unbroken, no retakes) is exported and kept as a fallback.
