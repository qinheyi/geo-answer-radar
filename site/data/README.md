# GEO Answer Radar — dataset

This folder is the evidence behind every number the site shows and every answer the
agent gives. It is published with the site so a judge can check the claims instead of
taking them on trust.

## 0. Numbers in this project

**Every number in these documents comes from one generated source.** `data/metrics.json`
is written by `scripts/build_dataset.py` and asserted by **97 data-contract checks** in
`site/tests/data-contract.test.mjs`, so the figures the site publishes and the figures
the submission quotes cannot drift apart — the same build produces both, and a mismatch
fails the build. The table of record, with every definition, is section 0 below; every
value is re-derivable from it and from the published corpus.

**There is exactly one number per concept. Every document of this project — the site's
trust panel, this README, the write-up, the slides, the video script and the Q&A — must
use the values below.**

**The count is checked too.** The contract test reads the number written here back out
of this file and compares it with the number it actually runs, and the same guard covers
the canonical change list and the submission documents — so the number of checks cannot
drift either. `node site/scripts/sync-check-counts.mjs` writes the real number into every
document that states it.

### 0.1 The assistant-answer snapshot (the GEO layer)

Captured **2026-08-16 to 2026-08-17, Beijing time**.

| Metric | Value | Definition, and why this one |
|---|---|---|
| GEO questions | **22** | Distinct consumer questions in the snapshot. |
| AI assistants | **5** | Doubao, Yuanbao, Qianwen, Wenxin Yiyan, DeepSeek. |
| Answer records | **107** | Answer files actually captured. 3 of the 110 possible pairs produced no answer file; they are marked `missing` and listed in `meta.json`, never filled in. |
| Follow-up records | **107** | Second-turn answers captured for the same questions. |
| Answers with a recovered source list | **85** | Answers whose sources were recovered into their own `sources.json`. Wenxin returns none: its 22 answers came back with no source list at all, so its cells count 0 sources and 0 domains. |
| **Citation entries** | **974** | The distinct sources the assistants cited: the inline `sources` of `answer.json` merged with the recovered `sources.json`, de-duplicated inside each answer by link (by title when there is no link). This is what "N sources" means in the matrix. |
| Citation entries with a link | **869** | Of the 974, the ones whose source carried a url. |
| Citation entries without a link | **105** | The ones whose source carried only a title. Every one of them comes from Yuanbao, which returns citation titles without links. **They have no domain by nature** and are never counted as one. |
| Citation entries naming a source site | **87** | Of the 105, the ones whose title names the shopping site, for example `京东 · 维力维旗舰店`. Recorded as a source **site**, never as a domain. |
| Distinct source links | **497** | Distinct links behind the 869 linked entries. One page cited by five answers counts once here and five times in citation entries. |
| Distinct source titles | **494** | Distinct titles behind the 974 entries. A title and a domain are different things: one article can live on a domain with many other articles. |
| Distinct source domains | **173** | Distinct hosts behind the **869 linked entries**. Link-less entries are excluded, because a title without a link has no domain. |
| Answers citing a brand | **37** | Of the 107 answers, the ones whose cited sources name at least one brand. |
| Answers citing 2+ brands | **29** | Same. |
| Questions with a brand citation | **21 of 22** | Same. |
| Brands cited | **24** | Brands with at least one citation. |
| Brands without review coverage | **12** | Brands the corpus holds no user comment for. The site marks them **no coverage**, not zero. |

### 0.2 The review corpus (the evidence layer)

Captured **2026-08-15, Beijing time**.

| Metric | Value | Definition, and why this one |
|---|---|---|
| Corpus documents | **160** | Product pages, notes, answers and articles collected: Taobao 33, JD 11, Xiaohongshu 54, Zhihu 54, SMZDM 8. |
| Reviewed posts with comments | **157** | Distinct post urls behind the published comments. Three of the 160 documents carry no comment. |
| Comment records | **7,350** | Every comment record in the corpus files, before duplicates are removed. |
| **Unique real comments** | **7,114** | The published corpus: comment records with the exact duplicate of the same comment on the same post removed. Taobao 4,584, Xiaohongshu 1,609, Zhihu 829, JD 44, SMZDM 48. |
| Published reviews | **7,114** | How many comments `data/reviews.json` publishes. Equal to the line above by construction. |

A post and a comment are different things and are never added together. JD is the
thinnest of the five: 11 products yield 231 comment records but only **44** unique
comments once the same inline comment repeated across SKUs is removed.

### 0.3 The two dates, and why there are two

| Field | Value | Meaning |
|---|---|---|
| `snapshot_at` | **2026-08-16** | The first day of the **assistant-answer** capture. It describes the answer layer only. |
| `geo_captured_from` / `geo_captured_to` | 2026-08-16 / 2026-08-17 | The full capture window of the answer layer. |
| `corpus_captured_at` | **2026-08-15** | The capture day of the **review corpus**, one day earlier. |

The two collections were collected one day apart, so they carry two dates. The site shows
both, always labelled, and never prints one date for both layers.

### 0.4 The brand counts, kept apart

| Field | Definition |
|---|---|
| `cited_answers` | Answers whose cited sources name this brand. The headline number. |
| `cited_entries` | Citation entries that name this brand. One answer can contribute several entries, so this is larger than `cited_answers`. |
| `mentioned_answers` | Answers whose **text** names the brand. A mention is not a citation. |
| `review_mentions` | Comments whose **text** names the brand: users writing the brand name themselves. |
| `review_rows` | Comment rows that touch the brand: its text names it, **or** the comment sits on a product page of that brand. |
| `review_posts` | Distinct product pages of that brand in the corpus. |
| `review_coverage` | `covered` or `none`. A brand with no comment and no product page is marked **no coverage**, never reported as a measured zero. |

The comparison that carries the finding is `cited_answers` against `review_mentions`:
it shows where the AI citations and the real buyer discussion disagree.

| Brand | Cited answers | Comments naming it | Posts of it | Reading |
|---|---|---|---|---|
| 湃力维 Sparklevita | 17 | 0 | 0 | AI-cited, no coverage in the corpus we hold |
| 美嘉年 | 3 | 0 | 0 | same |
| ON海外 | 2 | 0 | 0 | same |
| 汤臣倍健 | 7 | 0 | 0 | same |
| 诺特兰德 | 5 | 35 | 4 | discussed by users, under-cited (7×) |
| 肌肉科技 | 7 | 31 | 0 | discussed by users, under-cited (4×) |
| foyes | 9 | 87 | 10 | discussed and cited |
| 康比特 | 21 | 133 | 13 | most cited and most discussed |
| ON 奥普帝蒙 | 13 | 10 | 2 | cited by Yuanbao, and named in reviews as "ON" |
| 训练怪兽 | 6 | 120 | 6 | discussed and cited |

**Twelve brands have no review coverage at all** and are labelled as such in the site:
湃力维, 汤臣倍健, 潘海威元, 美嘉年, ON海外, 元素力, 卓岳博士, 同仁堂, 康恩贝, 狄马泰斯,
雀巢健康科学, 雅培科学营养. For those the site never prints a zero that would read as
a measurement.

### 0.5 湃力维 and 维力维 are different brands

They look alike and share the characters 力维, so they are kept apart on purpose.
The snapshot cites them on **different JD flagship stores**:

- `京东 · SPARKLEVITA 湃力维旗舰店` — 湃力维, an imported creatine brand. 17 answers cite it,
  and the corpus holds **no** review of it.
- `京东 · 维力维旗舰店` — 维力维, a domestic whey protein brand. 7 answers cite it, and the
  corpus holds 1 comment that names it.

They are not the same brand and not shown as one. The same reasoning applies to
`ON 奥普帝蒙` and `ON海外`: two different spellings of an overseas listing, counted as two
rows on purpose.

### 0.6 What was corrected, and why

Four defects were found by an independent review of this data and fixed. Each one changed
a number, so each one changed the write-up too.

1. **The brand set was incomplete.** The registry matched 14 brands; the snapshot actually
   names **24**. Eight were missing: 元素力, 肌肉博士, 卓岳博士, 潘海威元, 训练怪兽, 同仁堂,
   雀巢健康科学 and 雅培科学营养, plus spellings such as `myprotein`, `ALLMAX` and `Muscletech`.
   训练怪兽 alone is cited in 6 answers and named in 120 comments. The registry now lists 26
   brands, and every alias in it really occurs in the material.
2. **Empty domains.** 105 citation entries have no link because Yuanbao returns titles
   without links. They were being written into the brand table as an empty domain. They are
   now counted as `citation_entries_without_link`, and their source site is read from the
   title when the title names one (87 of them). **The 173 source domains did not change**:
   that number was, and still is, computed over the entries that carry a link.
3. **The url cleaner was destroying the item identity.** Dropping the whole query string
   turned every Taobao product page into `detail.tmall.com/item.htm`, so 32 products shared
   one url, and the rebuilt links were malformed (`item.htm;id=...`). Only session and
   campaign parameters are dropped now; identity parameters such as the Taobao item id are
   kept. This moved citation entries from 759 to **974**, distinct links from 379 to **497**
   and unique comments from 7,028 to **7,114**, because posts that had collapsed into one
   another are distinct again.

4. **The brand matcher missed two spellings.** An independent audit against the raw corpus
   (`scripts/verify_review_mentions.py`, report `data/review_mentions_audit.md`) found that
   reviewers write the domestic brand as the bare `ON` and the imported brand as lower case
   `swisse`. Both aliases are in the registry now, and `ON 奥普帝蒙` excludes `ON海外` so the
   overseas listing is not counted twice. That moved `ON 奥普帝蒙` from 11 to 13 cited answers
   and from 3 to 10 comments, and `Swisse 斯维诗` from 0 to 1 comment on 1 product page. The
   audit re-derives every count from the raw corpus, so the published table and the corpus
   cannot drift apart.

An earlier version of the project material counted **123 citation entries** and **42 source
titles**. Those came from counting only one of the two file shapes the snapshot uses, and
they described a fragment of the snapshot rather than the snapshot.

## 1. What is in here

| File | What it holds |
|---|---|
| `meta.json` | Every published metric with its definition and provenance, the capture dates, the method, and the list of files missing from the snapshot. |
| `metrics.json` | The metric table on its own, plus the brand table and the per-platform corpus counts, for the documents. |
| `geo_answers.json` | One record per (question, assistant): the answer text, the sources it cited, the brands it cited and the brands it mentioned, and the provenance of the record. |
| `citation_matrix.json` | The matrix: one row per question, one cell per assistant, plus the brand totals. Every cell is computed from `geo_answers.json`. |
| `brands.json` | The brand truth table: every brand the material names, with the answers that cited it, the answers that mentioned it, the comments that mention it, the posts of its products, and the source domains and sites behind the citations. |
| `reviews.json` | The full desensitized review corpus: one record per unique comment, with its platform, post, url and date. |
| `review_evidence.json` | Two indexes into `reviews.json`: the comments that back each question, and the comments and posts that back each brand. No comment text is stored twice. |
| `geo_run_contract.md` / `geo_run_contract.json` | The audit of the raw snapshot: which file exists for which pair, which fields each file type carries, and how often a field is empty. |
| `review_mentions_audit.md` / `review_mentions_audit.csv` | The independent check of the brand to review evidence link: every brand searched again in the raw corpus, alias by alias, with the hits in the comment text, in the post titles and of the distinctive root of the name. This is the evidence behind every zero in the brand table. |

## 2. Where the data comes from

Two original collections, both made with our own tooling. No third-party dataset is
redistributed here, and no dataset is copied wholesale into this site.

1. **A public search snapshot (AI assistants).** 22 consumer questions about protein
   powder and creatine were put to 5 AI assistants used in China: Doubao, Yuanbao,
   Qianwen, Wenxin Yiyan and DeepSeek. For every question we captured the answer and the
   list of sources the assistant returned with it. Captured 2026-08-16 to 2026-08-17.
2. **A public review corpus (five platforms).** Product pages and notes on Taobao, JD,
   Xiaohongshu, Zhihu and SMZDM, with the comments users wrote on them. Captured
   2026-08-15. The corpus is the evidence layer: what real buyers actually said about
   the questions the assistants were asked.

Every review record keeps a link to the post it came from, so any quoted line can be
checked against its original page.

## 3. Desensitization

Only these four rules are applied, and no others:

1. **No nicknames.** The user, author and commenter name fields are dropped entirely.
2. **No avatar urls.** Any avatar or profile image address is dropped.
3. **No order numbers, phone numbers or addresses.** Matching strings are replaced with
   `[已脱敏]`.
4. **Dates keep day granularity.** A timestamp becomes a `YYYY-MM-DD` date, or a `MM-DD`
   date when the source carried no year; the time of day is dropped.

Brand names inside review text and public platform content are kept: they are the
subject of the analysis, not personal data. Session and campaign query parameters are
stripped from every url (`xsec_token`, `utm_*`, share parameters), because a platform link
can carry a session token. Parameters that identify the item, such as the Taobao item id,
are kept: without them the published link would not point at the post.

The rules above are enforced by `site/tests/data-contract.test.mjs`, which fails if a
phone number, an order number, a nickname field, a session token, a mangled url or a
timestamp with a time of day appears in the published data.

## 4. How the citation matrix is computed

- A brand counts as **cited** for a (question, assistant) pair when one of the aliases in
  `scripts/brand_registry.json` appears in the title of a source that assistant returned.
- A brand counts as **mentioned** when its alias appears in the answer text. A mention is
  not a citation, and the site never reports one as the other.
- The sources of one answer are the inline `sources` of `answer.json` merged with the
  recovered `sources.json`, de-duplicated inside that answer by link, or by title when the
  source has no link.
- A pair with no captured answer file is shown as `status: "missing"`. Three of the 110
  pairs are missing and are listed in `meta.json` rather than filled in.
- The matrix in `citation_matrix.json` is generated from `geo_answers.json` by
  `scripts/build_dataset.py`. The test recomputes every cell and compares it, so the
  matrix cannot drift from the records it claims to summarize.

## 5. Field dictionary

### `meta.json`

| Field | Type | Meaning |
|---|---|---|
| `snapshot_at` | string | First day of the assistant-answer capture, Beijing time. |
| `geo_captured_from` / `geo_captured_to` | string | The capture window of the answer layer. |
| `corpus_captured_at` | string | Capture day of the review corpus. |
| `models` | string[] | Assistant ids: doubao, yuanbao, qianwen, wenxin, deepseek. |
| `model_labels` | object | Display name per assistant id. |
| `missing_files` | string[] | Pairs with no captured answer file. |
| `review_platforms` | object | Documents, comment records, unique comments and capture day per platform. |
| `metrics` | object | Every metric id to its value. |
| `metric_table` | object[] | Every metric with its label, definition and provenance. |
| `method` | object | How citation, mention, missing and desensitization are defined. |

### `geo_answers.json` → `answers[]`

| Field | Type | Meaning |
|---|---|---|
| `qid` | string | Question id, `q01` to `q22`. |
| `question` | string | The question as the assistant received it, for example 肌酸每日摄入量. |
| `aliases` | string[] | The everyday wording the same question was asked with, for example 肌酸一天吃多少. |
| `model` / `model_label` | string | Assistant id and its display name. |
| `answer_text` | string | The answer the assistant gave. |
| `answer_excerpt` | string | The first 500 characters of the answer. |
| `sources[]` | object[] | `{ title, url, domain, source_site }` for every cited source, merged and de-duplicated. `domain` is empty when the source has no link; `source_site` is set when the title names the site. |
| `cited_brands` | string[] | Brands found in the source titles. |
| `mentioned_brands` | string[] | Brands found in the answer text. |
| `followup` | object | The follow-up question and its answer excerpt, when captured. |
| `provenance` | object | `{ platform, original_post, timestamp, recovered_from, snapshot_at }`. |

### `citation_matrix.json` → `questions[]`

| Field | Type | Meaning |
|---|---|---|
| `qid`, `question`, `aliases`, `topics` | string, string, string[], string[] | The question, its everyday wording and its topic tags. |
| `cells[]` | object[] | One per assistant: `{ model, model_label, status, cited_brands, mention_brands, source_count, linked_count, domains, source_sites }`. |
| `status` | string | `ok` or `missing`. |

### `brands.json` → `brands[]`

| Field | Type | Meaning |
|---|---|---|
| `name` | string | Canonical brand name. |
| `aliases` | string[] | Strings that count as this brand; every one of them occurs in the material. |
| `category` | string | 运动营养 or 膳食补充. |
| `cited_answers` | number | Answers whose cited sources name this brand. |
| `cited_entries` | number | Citation entries that name this brand. |
| `mentioned_answers` | number | Answers whose text names this brand. |
| `review_mentions` | number | Comments whose text names this brand. |
| `review_rows` | number | Comment rows that name it or sit on its product page. |
| `review_posts` | number | Distinct product pages of this brand in the corpus. |
| `review_coverage` | string | `covered` or `none`. |
| `cited_in_questions` | string[] | Question ids where the brand was cited. |
| `cited_by_model` | object | Cited answers per assistant. |
| `source_domains` | object[] | Domains of the sources that carried the brand. Never an empty domain. |
| `source_sites` | object[] | Shopping sites of the citations that carried no link. |
| `citation_entries_without_link` | number | The brand's citations that carried no link, and therefore no domain. |

### `reviews.json` → `reviews[]`

| Field | Type | Meaning |
|---|---|---|
| `id` | number | Position in the corpus; the evidence index points at it. |
| `platform` / `platform_label` | string | taobao, jd, xhs, zhihu or smzdm. |
| `keyword` | string | The search keyword the post was collected under. |
| `post_title`, `post_url`, `post_date` | string | The page the comment belongs to. |
| `comment`, `comment_date` | string | The comment text and its date, desensitized. |
| `topics` | string[] | Topic tags found in the comment. |
| `comment_brands` | string[] | Brands the reviewer names in the text. |
| `post_brands` | string[] | Brands the reviewed product page belongs to. |

### `review_evidence.json`

| Field | Type | Meaning |
|---|---|---|
| `questions[]` | object[] | Per question: `qid`, `question`, `aliases`, `topics`, `comment_ids`, `comment_count`. |
| `brands` | object | Per brand: `comment_ids` (comments that name it) and `post_ids` (comments on its product pages). |

## 6. Known gaps

- Three of the 110 (question, assistant) pairs have no captured answer file. They are
  marked `missing` and listed in `meta.json`.
- Wenxin returns no source list: its 22 answers came back without one, so its cells count
  0 sources and 0 domains. The cell says so on its own face (`no source list`), so a judge
  never has to guess whether the zero is a measurement or a gap. The answers themselves do
  carry their content — 180 to 894 characters of real text — just no reference list.
- Yuanbao returns citation titles without links, so its 105 entries have no domain. They
  are counted apart, and their site is read from the title where the title names one.
- **A zero domain count is explained on the cell that shows it.** No cell on the site
  prints a bare zero. In the transcript card the table keeps four columns (Assistant /
  Cited brands / Sources / Domains): a cell with no domain because every source was
  title-only carries an amber marker (`0 · 4 without link`), a cell with no domain because
  the answer came back with no source list carries a quiet marker (`0 · no source list`),
  and a cell that has domains but also title-only sources carries a quiet marker
  (`19 · 2 without link`). The citation matrix table on the page uses the same words
  (`6 sources · 0 domains · 6 without link`, `0 sources · 0 domains · no source list`).
  The counts behind those markers are the citation matrix cell's own
  `source_count − linked_count`, read from `data/citation_matrix.json`, not counted again
  by the page. A line under the table names each marker.
- Twelve brands have no user comment in the corpus. They are marked **no coverage**.
- The corpus is a snapshot from August 2026. Assistant answers change over time; the site
  always reports the capture date with a figure.
- The corpus covers one category (protein powder / creatine) and one market.

## 7. 中文说明（数据来源与口径）

- **来源**：① 公开检索快照 —— 22 个蛋白粉 / 肌酸类消费问题，在豆包、元宝、千问、文心一言、DeepSeek 五个助手上的提问与引用来源，采集于 2026-08-16 至 2026-08-17（北京时间）；② 公开评论语料 —— 淘宝、京东、小红书、知乎、什么值得买五个平台的商品页 / 笔记页下的真实用户评论，采集于 2026-08-15。两份数据均由自研工具自行采集，未整包转载任何第三方数据集。
- **唯一口径**：所有数字由 `scripts/build_dataset.py` 生成，写入 `data/meta.json` 与 `data/metrics.json`，并由 `site/tests/data-contract.test.mjs` 逐条断言（97 项），数字一变测试即红；**连断言条数本身也有守卫** —— 契约测试把各文档里写的条数读回来，与它实际跑的条数逐一比对，对不上构建就红，`node site/scripts/sync-check-counts.mjs` 可一键把真实条数写回每一个声明处。引用条目 **974**（其中 **869** 条带链接、**105** 条只有标题因而没有域名，来源域名 **173** 只统计带链接的条目）；不同链接 **497**、不同标题 **494** —— **条目 / 链接 / 标题 / 域名四者绝不混用**；评论语料 **160** 份文档、**157** 个有评论的帖子、**7,114** 条去重后真实评论。
- **两个日期**：助手答案采集于 2026-08-16 至 08-17，评论语料采集于 2026-08-15，相差一天，故 `snapshot_at` = 2026-08-16 专指答案快照层，站点始终同时标注两个日期。
- **品牌表六个计数**：被引用的答案数 / 引用条目数 / 答案正文提及数 / 评论正文提及数 / 涉及帖子数 / 覆盖状态。前三者来自助手层，后三者来自评论层，**不混用**；没有覆盖的品牌标 **no coverage**，不用 0 冒充实测值。
- **湃力维 ≠ 维力维**：二者共享「力维」二字但是两个品牌 —— 快照分别引自 `京东 · SPARKLEVITA 湃力维旗舰店`（进口肌酸，17 份答案引用，语料 0 覆盖）与 `京东 · 维力维旗舰店`（国产乳清，7 份答案引用，语料 1 条提及），因此分两行计。
- **脱敏**：只做四项 —— 去昵称、去头像 URL、去订单号 / 手机号 / 地址、时间戳只保留到日期（无年份的来源保留 MM-DD）。评论正文里的品牌名保留（它就是分析对象）；URL 只剥会话与推广参数（`xsec_token`、`utm_*`、分享参数），**保留身份参数**（如淘宝的 `?id=`），否则链接指不回原帖。
- **本轮修正（四处）**：① 品牌集不全 —— 注册表只认 14 个，快照实际出现 **24** 个品牌，补入 元素力 / 肌肉博士 / 卓岳博士 / 潘海威元 / 训练怪兽 / 同仁堂 / 雀巢健康科学 / 雅培科学营养 及 myprotein、ALLMAX、Muscletech 等写法；② 105 条无链接引用（全部来自元宝）曾被写成空域名，现单列统计，来源站点从标题读取（87 条），**173 个来源域名不变**；③ URL 清洗曾把整段查询串剥掉，导致 32 个淘宝商品页塌成一个 URL、链接变成 `item.htm;id=...`，现只剥会话参数，引用条目 759 → **974**、不同链接 379 → **497**、去重评论 7,028 → **7,114**；④ **匹配器漏了两个写法** —— 用户在评论里把奥普帝蒙写成裸的 `ON`、把 Swisse 写成小写 `swisse`，独立抽检（`scripts/verify_review_mentions.py` → `data/review_mentions_audit.md`）从原始语料直接搜出来并补进注册表；`ON 奥普帝蒙` 用 exclude 规则排除 `ON海外`，故 ON 从 11 条被引答案 / 3 条评论提及升到 **13 / 10**，Swisse 从 0 升到 **1 条评论、1 个商品页**。
- **零值要有证据**：`data/review_mentions_audit.md` 给出每个品牌的「搜了哪些别名 / 评论正文命中多少 / 帖子标题命中多少 / 根词命中多少（其中多少已被其它品牌解释）」。12 个零覆盖品牌里，元素力与雀巢健康科学的根词命中分别是「微量元素」「雀巢咖啡」这两个**不同概念**，已写进注册表的 `root_note`；其余品牌的根词命中为 0 —— 这些 0 是实测值，不是缺口。
- **0 必须自己解释自己**：站点上没有一个裸露的 0。转录卡的表格仍是四列（Assistant / Cited brands / Sources / Domains），Domains 列的 0 一定带标记 —— 元宝那类「来源只有标题、没有链接」的格子标琥珀 **4 without link**，文心那类「这次回答根本没带来源清单」的格子标安静的 **no source list**，表下一行说明每个标记的意思。页面上的引用矩阵表用同一套词（`6 sources · 0 domains · 6 without link`、`0 sources · 0 domains · no source list`）。标记里的数字就是引用矩阵 cell 自己的 `source_count − linked_count`，直接读 `data/citation_matrix.json`，页面不另算一遍；「不另算」这条也写进了 `site/tests/data-contract.test.mjs` 的断言。
- **独立复核**：`scripts/verify_review_mentions.py` 不走构建管线，直接读原始语料逐品牌重搜一遍，与发布值逐一对照，当前 26 个品牌**零不符**。
