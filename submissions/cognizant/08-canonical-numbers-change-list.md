# Canonical numbers — change list for every submission document

**From:** 造物 (implementation) · **Date:** 2026-12-05 (rev. 4) · **Scope:** Cognizant Open Agentic Web submission
**Source of truth:** `scripts/build_dataset.py` → `data/meta.json`, `data/metrics.json`, asserted by
`site/tests/data-contract.test.mjs` (97 checks) and `site/tests/action-contract.test.mjs` (8 checks).
**Canonical table + definitions:** `data/README.md` section 0.

This revision supersedes the earlier one. Four defects were found in the data and fixed, and
each defect moved a number. **Rev. 4 is the only set of numbers to use.**

**Rev. 4 adds one more correction.** An independent audit against the **raw** corpus
(`scripts/verify_review_mentions.py`, report `data/review_mentions_audit.md`) re-searched every
brand alias by hand and found two spellings the matcher missed: reviewers write the domestic
brand as the bare **`ON`** and the imported brand as lower case **`swisse`**. Both are now in
the registry, and `ON 奥普帝蒙` carries an `exclude` for `ON海外` so the overseas listing is
not counted twice. That moved `ON 奥普帝蒙` from 11 to **13** cited answers and from 3 to
**10** comments, and `Swisse 斯维诗` from 0 to **1** comment on **1** product page.
Everything else in rev. 3 still stands.

---

## 0. What changed since the last revision, and why

1. **The brand set was incomplete.** The registry matched 14 brands; the snapshot actually
   names **24**. Missing: 元素力, 肌肉博士, 卓岳博士, 潘海威元, 训练怪兽, 同仁堂,
   雀巢健康科学, 雅培科学营养, plus spellings such as `myprotein`, `ALLMAX`, `Muscletech`,
   `DYMATIZE`. 训练怪兽 alone is cited in 6 answers and named in 120 comments. The registry now
   lists 26 brands and every alias in it really occurs in the material.
2. **Empty domains were published.** 105 citation entries carry no link (Yuanbao returns titles
   without links), so they had no domain and were written into the brand table as an empty
   domain. They are now counted separately as `citation_entries_without_link`, and their
   source site is read from the title (87 of them). **The 173 source domains did not change**:
   that figure was, and still is, computed over the entries that carry a link.
3. **The url cleaner was destroying the item identity.** Dropping the whole query string turned
   every Taobao product page into `detail.tmall.com/item.htm`, so 32 products shared one url,
   and the rebuilt links were malformed (`item.htm;id=...`). Only session and campaign
   parameters are dropped now. This moved citation entries 759 → **974**, distinct links
   379 → **497** and unique comments 7,028 → **7,114**.

**Also: 湃力维 and 维力维 are different brands**, not a typo of one another. The snapshot cites
them on different JD flagship stores (`京东 · SPARKLEVITA 湃力维旗舰店`, a creatine brand, versus
`京东 · 维力维旗舰店`, a whey protein brand). They are two rows in the brand truth table and
must stay two in every document. `ON 奥普帝蒙` and `ON海外` are likewise two rows on purpose.

---

## 1. Metric table — old value → new value → where it comes from

### 1.1 The assistant-answer layer

| Concept | Rev.2 | **Rev.3** | Definition (canonical) |
|---|---|---|---|
| GEO questions | 22 | **22** | unchanged |
| Assistants | 5 | **5** | unchanged |
| Answer records | 107 of 110 | **107 of 110** | unchanged |
| Missing records | 3 | **3** | unchanged (`q16`×qianwen, `q16`×deepseek, `q22`×yuanbao) |
| Follow-ups | 107 | **107** | unchanged |
| Answers with recovered source list | 85 | **85** | unchanged |
| **Citation entries** | 759 | **974** | distinct cited sources per answer, de-duplicated by link (by title when there is no link) |
| Citation entries with a link | (not stated) | **869** | of the 974, the ones that carry a url |
| Citation entries without a link | (not stated) | **105** | the ones that carry only a title, all from Yuanbao; no domain by nature |
| Citation entries naming a source site | (not stated) | **87** | of the 105, the ones whose title names 京东 and the like |
| Distinct source links | 379 | **497** | distinct links behind the 869 linked entries |
| Distinct source titles | 298 | **494** | distinct titles behind the 974 entries |
| Distinct source domains | 173 | **173** | distinct hosts behind the **869 linked entries**; unchanged |
| Answers naming a brand | 36 of 107 (34%) | **37 of 107 (35%)** | answers whose *cited sources* name a brand |
| Answers naming 2+ brands | 24 | **29** | same |
| Questions with a brand citation | 21 of 22 | **21 of 22** | unchanged |
| Brands cited | 14 | **24** | brands with at least one citation |
| Brands without review coverage | (not stated) | **12** | brands the corpus holds no comment for; the site marks them **no coverage** |

### 1.2 The review corpus

| Concept | Rev.2 | **Rev.3** | Definition (canonical) |
|---|---|---|---|
| **Unique real comments** | 7,028 | **7,114** | published corpus, `data/reviews.json` |
| Comment records before de-duplication | 7,350 | **7,350** | unchanged |
| Corpus documents | 160 | **160** | Taobao 33, JD 11, Xiaohongshu 54, Zhihu 54, SMZDM 8 |
| Reviewed posts with comments | (not stated) | **157** | three of the 160 documents carry no comment |
| Taobao | 4,498 | **4,584** | 33 posts |
| JD | 44 | **44** | 11 posts, 231 records, 44 unique |
| Xiaohongshu | 1,609 | **1,609** | 54 posts |
| Zhihu | 829 | **829** | 54 posts |
| SMZDM | 48 | **48** | 8 posts |
| Corpus capture date | 2026-08-15 | **2026-08-15** | unchanged, and it is *not* the answer layer's date |

### 1.3 Brand counts — rev.2 → rev.3

`cited answers` = answers whose cited sources name the brand. `comments naming it` = comments
whose **text** names the brand. `posts of it` = distinct product pages of that brand. **Never mix
the axes.**

| Brand | Cited answers | Comments naming it | Posts of it | Coverage | Note |
|---|---|---|---|---|---|
| 康比特 Comfit | 21 → **21** | 133 → **133** | 13 | covered | the aligned case |
| 湃力维 Sparklevita | 17 → **17** | 0 → **0** | 0 | **none** | AI-cited, no coverage in the corpus |
| 维力维 | 7 → **7** | 1 → **1** | 0 | covered | a different brand from 湃力维 |
| ON 奥普帝蒙 | 11 → **13** | 3 → **10** | 2 | covered | the bare `ON` spelling was missed; `ON海外` is excluded |
| foyes | 9 → **9** | 87 → **87** | 10 | covered | was counted once before |
| 汤臣倍健 BY-Health | 7 → **7** | 0 → **0** | 0 | **none** | was listed with 2 mentions |
| 肌肉科技 MuscleTech | 5 → **7** | 31 → **31** | 0 | covered | |
| 诺特兰德 Nutrend | 5 → **5** | 35 → **35** | 4 | covered | the under-cited case |
| 训练怪兽 | (missing) → **6** | (missing) → **120** | 6 | covered | **was missing from the project entirely** |
| 肌肉博士 | (missing) → **2** | (missing) → **15** | 2 | covered | **was missing** |
| Myprotein | 0 → **4** | 4 → **4** | 1 | covered | was wrongly stated as 7 citations |
| 纽特舒玛 | 4 → **4** | 1 → **1** | 0 | covered | |
| allmax | 3 → **3** | 26 → **26** | 1 | covered | |
| 潘海威元 | (missing) → **4** | 0 | 0 | **none** | **was missing** |
| 美嘉年 | 3 → **3** | 0 | 0 | **none** | |
| ON海外 | 2 → **2** | 0 | 0 | **none** | |
| 元素力 | (missing) → **2** | 0 | 0 | **none** | **was missing** |
| 卓岳博士 | (missing) → **1** | 0 | 0 | **none** | **was missing** |
| 同仁堂 | (missing) → **1** | 0 | 0 | **none** | **was missing** |
| 雀巢健康科学 | (missing) → **1** | 0 | 0 | **none** | **was missing** |
| 雅培科学营养 | (missing) → **1** | 0 | 0 | **none** | **was missing** |
| 狄马泰斯 Dymatize | 1 → **1** | 0 | 0 | **none** | |
| 康恩贝 | 1 → **1** | 0 | 0 | **none** | |
| Swisse 斯维诗 | 0 → **0** | 0 → **1** | 1 | covered (94 rows, 1 post) | the lower case `swisse` spelling was missed |
| 安利纽崔莱 | 0 → **0** | 1 → **1** | 0 | covered | named in a comment only |

---

## 2. Per-file actions

Target the `_v2` files; the plain `01…07` files are the superseded first draft and must not be
submitted.

### `01-technical-proposal_v2.md`

| Line | Rev.2 wording | Rev.3 wording |
|---|---|---|
| 44-45 | "cite 759 source entries resolving to 379 distinct source links and 298 distinct source titles across 173 domains; 36 of 107 answers (34%) name at least one brand, 24 name two or more" | "cite **974** source entries — **869** with a link, **105** with only a title — resolving to **497** distinct source links, **494** distinct source titles and **173** source domains; **37** of 107 answers (**35%**) name at least one brand, **29** name two or more" |
| 48-51 | "7,028 unique real user comments (from 7,350 collected records) across 160 posts — Taobao (33 posts, 4,498), JD (11 posts, 44), Xiaohongshu (54 posts, 1,609), Zhihu (54 posts, 829) and SMZDM (8 posts, 48) — collected on 2026-08-15" | keep the structure; **Taobao 4,584** (not 4,498); add "**157** of the 160 posts carry comments" |
| 84 | "assistant answers are a snapshot of 2026-08-16 to 2026-08-17; the review corpus was collected on 2026-08-15" | unchanged |
| 86 | "7,028 unique reviews · 160 posts · 5 platforms" | "**7,114** unique reviews · **160** documents · **157** posts · 5 platforms" |
| 88 | "The 298 distinct cited source titles and 173 source domains" | "The **494** distinct cited source titles and **173** source domains; **105** citations carry a title only and therefore no domain" |
| 89, 212, 232-233, 249 | "JD is the thinnest of the five: 11 posts, 231 comment records but only 44 unique comments once the same inline comment repeated across SKUs is removed" | unchanged |
| 139, 193-195 | "7,028 unique reviews … 36 cite … Sparklevita cited in 17 answers, present 0 times … Nutrend discussed 35 times, cited in 5 answers; Comfit cited in 21 answers, present 132 times" | "**7,114** unique reviews … **37** cite … Sparklevita cited in **17** answers, **no review coverage** … Nutrend discussed **35** times, cited in **5** answers; Comfit cited in **21** answers, present **133** times" |
| 243, 276 | "records what these five assistants said on 2026-08-16 to 2026-08-17" | unchanged |

### `02-ppt-outline_v2.md`

| Line | Rev.2 | Rev.3 |
|---|---|---|
| 24 | "36 of 107 assistant answers (34%) name at least one brand" | "**37** of 107 (**35%**)" |
| 25 | "Sparklevita: cited in 17 answers, 0 mentions in the 7,028 real reviews we hold" | "Sparklevita: cited in **17** answers, **no review coverage** in the **7,114** real reviews we hold" |
| 30 | "real-review ground-truth layer (7,028 unique reviews, 160 posts, 5 platforms)" | "(**7,114** unique reviews, **157** posts, 5 platforms)" |
| 67 | "corpus (7,028 unique reviews · 160 posts · 5 platforms), 759 citation entries across 173 domains" | "corpus (**7,114** unique reviews · **157** posts · 5 platforms), **974** citation entries across **173** domains" |
| 116 | "7,028 de-identified multi-platform reviews" | "**7,114**" |

### `03-demo-video-script_v2.md`

| Line | Rev.2 | Rev.3 |
|---|---|---|
| 92 | "36 of 107 answers name a brand" | "**37** of 107 answers name a brand" |
| 99 | "cited count against mentions in the 7,028 reviews" | "cited count against comments naming it in the **7,114** reviews" |
| 156 | "36/107 and 21/22 on screen" | "**37/107** and 21/22 on screen" |

**Re-record the spoken line** (rev.3 wording): old *"Sparklevita: twelve citations, zero mentions in
our three thousand eight hundred and ninety-four reviews. Nutrend: thirty-six mentions, five
citations."* → new: **"Sparklevita: seventeen citations, no review coverage in our seven thousand
one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations."**
The gap is the punchline and survives; the wording now matches the site exactly.

### `04-qa-answers_v2.md`

| Line | Rev.2 | Rev.3 |
|---|---|---|
| 28, 56-58 | "7,028 unique reviews (160 posts) … Taobao 4,498, JD 44, Xiaohongshu 1,609, Zhihu 829, SMZDM 48" | "**7,114** unique reviews (**157** posts of **160** documents) … Taobao **4,584**, JD **44**, Xiaohongshu **1,609**, Zhihu **829**, SMZDM **48**" |
| 60 | "the 298 distinct cited source titles across 173 domains" | "the **494** distinct cited source titles across **173** domains; **105** citations carry no link and therefore no domain" |
| 118, 200 | "scoped to the 7,028 reviews we hold" | "**7,114**" |
| 135 | "36 of our 107 assistant answers (34%)" | "**37** of our 107 assistant answers (**35%**)" |
| 137-138 | "Sparklevita cited in 17 answers but appears 0 times in 7,028 real reviews; Nutrend appears 35 times … Comfit is cited in 21 answers and appears 132 times" | "Sparklevita cited in **17** answers but has **no review coverage** in the **7,114** real reviews; Nutrend appears **35** times … Comfit is cited in **21** answers and appears **133** times" |
| 147, 163 | "7,028-review corpus" | "**7,114**-review corpus" |

### `05-cn-mirror_v2.md` (Chinese mirror — same changes, plus wording)

| Line | Rev.2 | Rev.3 |
|---|---|---|
| 38 | "引用了 759 条来源条目，去重后对应 379 个不同来源链接、298 个不同来源标题、173 个来源域名；107 份答案中有 36 份（34%）点名了至少一个品牌，24 份点名了两个或更多" | "引用了 **974** 条来源条目（其中 **869** 条带链接、**105** 条只有标题），去重后对应 **497** 个不同来源链接、**494** 个不同来源标题、**173** 个来源域名；107 份答案中有 **37** 份（**35%**）点名了至少一个品牌，**29** 份点名了两个或更多" |
| 40 | "7,028 条去重后的真实用户评论（原始记录 7,350 条）——淘宝（33 个帖子，4,498 条）、京东（11 个帖子，44 条）、小红书（54 个帖子，1,609 条）、知乎（54 个帖子，829 条）、什么值得买（8 个帖子，48 条）——共 160 个源帖子，采集于 2026-08-15" | "**7,114** 条去重后的真实用户评论（原始记录 7,350 条）——淘宝（33 个帖子，**4,584** 条）、京东（11 个帖子，44 条）、小红书（54 个帖子，1,609 条）、知乎（54 个帖子，829 条）、什么值得买（8 个帖子，48 条）——共 160 份文档、**157** 个有评论的帖子，采集于 2026-08-15" |
| 64, 66, 68, 69 | 见上一版对应行 | 同上替换；「42 个标题 / 173 个域名」→ 「**494** 个标题 / **173** 个域名，另有 **105** 条无链接因而没有域名」 |
| 129, 221-222 | "36 份引用了至少一个品牌…Sparklevita 被引用 17 次…7,028 条评论中出现 0 次；Nutrend 被讨论 35 次，被引用 5 次；Comfit 被引用 21 次，出现 132 次" | "**37** 份引用了至少一个品牌…Sparklevita 被引用 **17** 次、**语料无覆盖**…**7,114** 条评论…Nutrend 被讨论 **35** 次，被引用 **5** 次；Comfit 被引用 **21** 次，出现 **133** 次" |
| 152, 166, 171, 179 | 京东 44 条无覆盖 | unchanged |
| 229, 284, 286, 357, 365, 474, 598-599, 634, 636, 651-652, 656, 666, 688 | all occurrences of 7,028 / 759 / 379 / 298 / 36 / 132 / 4,498 | apply the substitutions above |
| 476-477 | 口播 | "Sparklevita: seventeen citations, no review coverage in our seven thousand one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations." / 「Sparklevita：17 次引用，在我们七千一百一十四条评论里没有覆盖。Nutrend：35 条评论提到它，5 次引用。」 |

### `00-real-data-factsheet.md` (working annex)

Refreshed by the implementation side on 2026-12-05 to the current numbers (rev.4: rev.3 plus
the `ON` and `swisse` alias fix). Its §1 heading says *"the 'GEO' layer"*, never GGE, the
BLOCKING note is replaced by a resolved status line, and it points at `data/metrics.json` as the
single source of truth. Keep it that way: refresh it by concept from `data/README.md` §0, never
by line number from another document.

### `06-submission-checklist_v2.md` and `07-v2-change-log.md`

Check for the same figures; `07` should gain a line recording this correction ("brand set
completed to 24 brands, link-less citations counted apart, url cleaner rebuilt to keep item
identity; citation entries 759 → 974, unique comments 7,028 → 7,114").

---

## 2b. The audit that produced rev. 4

`data/review_mentions_audit.md` is the evidence file for every review number in the table
above. It lists, per brand, the aliases that were searched, the raw hits in the comment
text, the raw hits in the post titles and the hits of the distinctive root of the name. It
reads the raw corpus directly, not the published dataset, so it is an independent check.

The twelve brands with no coverage are confirmed zeros, not gaps. Two of them have a root
that occurs in the corpus for a different concept, and the registry says so in
`root_note`: 元素力 (the root 元素 also occurs in 微量元素, trace elements) and 雀巢健康科学
(the root 雀巢 also occurs in 雀巢咖啡, Nescafe). For the other ten the root has zero hits.
If a write up names one of those brands, the honest phrasing is "no review of this brand in
the corpus we hold", not "no review exists".

## 3. Things that must not appear in the final documents

- `3,894` / `93` / `2,000` / `1,027` / `569` (the old corpus scope)
- `123` / `42` as citation-entry or source-title counts
- `759` / `379` / `298` / `7,028` (rev.2 numbers)
- `ON 奥普帝蒙` with 11 cited answers or 3 comments, or `Swisse 斯维诗` with no review at all
- `39 of 107` / `36%` / `24 name two or more`
- `GGE` / `get_gge_answers` (the action is `get_geo_answers`)
- "JD 231 of 2,000 (11.6%)" as a coverage statement
- A claim that 湃力维 and 维力维 are one brand
- A brand table without a coverage column, or a brand with no coverage shown as a measured zero
- Any date statement that assigns 2026-08-15 to the assistant answers
- Any claim of "all reviews" — the corpus is a snapshot of one category in one market

## 4. How to re-verify before submitting

```shell
cd /Users/qhy/Desktop/ai-comp/site && sh scripts/build.sh
```

The pipeline asserts all 20 canonical metrics, recomputes every matrix cell, checks that no
brand row holds an empty domain, checks that the brand to review-evidence links are intact,
**re-derives every review mention count from the published comment text**, checks that
brands without coverage are marked rather than zero-filled, re-runs the desensitization
rules, and pins the three action names. 97 assertions in total. If a document and the site disagree, the site and
`data/README.md` §0 are right.
