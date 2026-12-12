# GEO Answer Radar — 2-Minute Demo Video Script (verbatim)

> **Official constraints this script is built to satisfy** (Devpost "What to Submit" / Rules §4):
> less than **two (2) minutes** — "Judges are not required to watch beyond two minutes"; footage must show
> the project running in a **web browser**; must include **the Entrant explaining the Project (not AI
> generated)** — so record your own voice, on camera or as a clear voice-over; must be uploaded to and
> publicly visible on **YouTube**; must not include third-party trademarks or copyrighted music without
> permission.
> **Runtime target: 118 seconds** (00:00–01:58), leaving margin under the 2-minute limit.
> **Narration budget: 289 spoken words ≈ 116 s at 150 wpm, ≈ 108 s at 160 wpm**, against a 118 s
> runtime — so read it at 150 wpm or faster and the visuals get the remaining 2–10 s. Read the script
> aloud with a stopwatch before recording; if you come in over 118 s, cut the line marked *(optional)*
> first, then tighten segment 5, then segment 2. Do not speed up the delivery beyond ~160 wpm.
> **Trademark mitigation:** brand names are **blurred in the video** (the site itself carries the full names
> with a factual / nominative-use notice). If you decide to show them unblurred, remove that decision from
> this script only after confirming the rule risk yourself. Keep the assistants identified by name — those
> are functional labels for the dataset.
> **No music.** Use no third-party audio. A silent recording with your voice is the lowest-risk choice.
> **Placeholders:** every `[TBD: real value]` must be replaced by a real URL before recording.

---

## Shot list

### 00:00 – 00:14 · Open the public site, ask a question
**Picture:** Browser, clean window, the live site loads — `[TBD: real value]`. Type one real question into
the input and submit. The answer appears with provenance badges on every claim.

> "Every AI answer about a product is unauditable prose. GEO Answer Radar publishes the audit layer — how
> assistants answered, which brands they cited, and the real reviews behind them. Here is my site, live."

*(Optional, only if the page loads fast — it is not counted in the 289-word budget: "You never entered an
API key, and neither did I.")*

### 00:14 – 00:32 · The citation matrix
**Picture:** Switch to the citation-matrix view for the same question. Show the five assistants side by
side, then the brands each one cited. Brand names blurred; the counts visible.

> "This is the citation matrix. The same twenty-two questions were put to five Chinese assistants —
> doubao, yuanbao, qianwen, wenxin and deepseek. Thirty-nine of the hundred and seven answers name at
> least one brand, and twenty-one of the twenty-two questions produced a brand citation."

### 00:32 – 00:50 · Cited sources and traceable evidence
**Picture:** Click one cited brand. Show the cited source list, then open one evidence card: platform,
original-post reference and timestamp. Then show the brand-level gap: cited count versus mentions in the
3,894 real reviews we collected.

> "Every citation opens into the evidence behind it — the platform, the original post, the timestamp. And
> because we also hold three thousand eight hundred and ninety-four real reviews, we can compare what the
> assistants cited against what buyers actually wrote about them."

### 00:50 – 01:06 · The manifest and the discovery files
**Picture:** New tab. Open `agent-manifest.json` — `[TBD: real value]` — then open the `.well-known/` file.
Keep the JSON readable in the recording; scroll slowly through the network name and the capabilities.

> "Any agentic site can find us. The manifest describes the network and its capabilities, the network is
> published as pure data, and the discovery files are served with permissive CORS. The last path segment
> is the published network name."

### 01:06 – 01:32 · Cross-site call proof
**Picture:** Switch to the peer site — `[TBD: real value]` — a different origin. The peer asks a question.
A consent prompt appears naming the destination origin. Approve. The result renders on the peer site.
Then open the network/console panel showing the request went to our site and that no key was sent.

> "Now the proof it is a real agentic web site. This is a different site, on a different origin, calling
> us. It asks a question, we get a consent prompt that names the destination, the visitor approves, and
> our network runs inside that page. And in the network panel you can see the visitor's key never leaves
> the browser — the peer site cannot replace the caller's router either."

### 01:32 – 01:48 · Open source and shared artifacts
**Picture:** Open the public repository — `[TBD: real value]`. Show the README, the data notice and the
licence, then the released data files: the answer-and-citation matrix, and the de-identified review corpus.

> "Everything is open source. We released the agent network, the manifest, and a reusable evidence schema —
> plus the answer-and-citation matrix and the de-identified review corpus, with a data notice stating the
> sampling scope, the time window and the licences."

### 01:48 – 01:58 · Impact and close
**Picture:** Return to the site's evidence view, or a clean title card with the site and repository URLs on
screen.

> "Brands and shopping agents cannot audit the answers they act on. Any agent can now ask — and get the
> real reviews behind the answer."

---

## Timing summary

| Segment | Duration | Cumulative | Judges see |
|---|---|---|---|
| Open + ask | 14 s | 0:14 | The product working, no key |
| Citation matrix | 18 s | 0:32 | The scale of the dataset |
| Sources + evidence | 18 s | 0:50 | Provenance, and the gap |
| Manifest / .well-known | 16 s | 1:06 | Machine-readable discovery |
| Cross-site call | 26 s | 1:32 | Interoperability, consent, key isolation |
| Open source | 16 s | 1:48 | Community contribution |
| Impact + close | 10 s | 1:58 | Why it matters |
| **Total** | **118 s** | | Under the 2-minute limit by 2 s |

## Recording checklist

- [ ] Live URL loads in under 3 seconds on a cold cache — record a take where it does not, and cut it.
- [ ] Read the script aloud with a stopwatch; total must be under 118 s including pauses.
- [ ] No API key entry appears anywhere on screen.
- [ ] The consent prompt is clearly visible for at least two full seconds — pause on it.
- [ ] The network panel showing the peer request is legible.
- [ ] Your own voice, no AI narration, no music.
- [ ] Brand names blurred in the footage; the assistants' names stay readable.
- [ ] Video is public on YouTube before you paste the link into Devpost.
- [ ] Runtime length is 1:58 or less — `ffprobe` or the YouTube trim slider will confirm it.
