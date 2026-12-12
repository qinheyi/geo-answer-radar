# GEO Answer Radar — v2 change log

> What changed from v1 to v2, and why. Driven by the champion playbook (`champions/playbook_v1.md`,
> 2026-12-04) and by the four instructions from Eason. The v1 files are kept unchanged for comparison.

## Files

| v2 file | Replaces | Purpose |
|---|---|---|
| `01-technical-proposal_v2.md` | `01-technical-proposal.md` | Rewritten: named roles + audit seat, credibility panel, criterion→evidence map |
| `02-ppt-outline_v2.md` | `02-ppt-outline.md` | 18 slides (was 16): new roles slide, Refuser slide, credibility panel slide, index-PR, close merged |
| `03-demo-video-script_v2.md` | `03-demo-video-script.md` | New timeline, live-run recording gate, real numbers re-measured |
| `04-qa-answers_v2.md` | `04-qa-answers.md` | 15 questions re-cut around the new angles (wrapper, panel, veto seat, 2-minute choice, availability) |
| `06-submission-checklist_v2.md` | `06-submission-checklist.md` | Adds credibility-panel spec, README ops block, video gate, prize-handling note |
| `05-cn-mirror_v2.md` | `05-cn-mirror.md` | Chinese parallel of the v2 set (Eason's own copy, not submitted) |
| `00-real-data-factsheet.md` | unchanged | The real numbers did not change; every figure in v2 still traces here |

## Change 1 — The video now proves the thing runs, instead of touring it

**Why.** The judging bar quoted in the playbook is *"Does the app feel like a genuine, working,
non-trivial implementation when tested, not just a shallow wrapper?"* A wrapper cannot be filmed running,
and the playbook's own failure cases are a one-minute intro that never showed the product and a demo whose
sample cards did not look like the real thing.

**What changed.** v1 ran the live segment as a fast tour and spent its last third on approach. v2 is one
continuous screen recording of the deployed site with the real dataset: the question is typed on camera,
the matrix renders from live data, real latency is left in, and the Refuser's refusal happens in real
time. The script now carries a nine-row recording gate (one continuous take, no splices, no static
screenshots, no mock mode on camera, cursor visible, plus a safety take exported first).

## Change 2 — Video structure follows Devpost's own template, compressed to the official cap

**Why.** Devpost's official guidance: *"Your demo video is often the first thing judges see, and sometimes
the only thing."* Their template is 15 s problem and subject → 2 min real running → 30 s how it was built and
what is next.

**What changed — and the one conflict I did not resolve silently.** That template totals 2:45, but this
challenge's rules cap the video at two minutes ("Judges are not required to watch beyond two minutes").
The template's *shape* is kept and its middle compressed: 0:00–0:15 problem and subject, 0:15–1:28 live
running (73 s), 1:28–1:58 how it was built and what is next. The 15-second opener and 30-second closer are
honoured almost exactly. The product is on screen by 0:08. The mapping table is in the script's §0 so the
judges' rule and the blog's structure never appear to contradict each other.

## Change 3 — Self-evidence became an interface, not a paragraph

**Why.** The playbook's shared winners' move is to make the system prove itself on screen — CoT
visualisation, rejection logs, progress UI, architecture diagrams. For us the equivalent is a permanent
**data credibility panel** in the product.

**What changed.** New §2.2 in the proposal and new slide 9 in the deck specify six fields: snapshot dates
(assistant answers 2026-08-16 to 2026-08-17, review corpus 2026-08-15), coverage (22 questions · 5
assistants · 107 of 110 answers, three missing slots named), corpus (7,114 reviews · 160 documents · 157
posts · 5 platforms), the citation-matrix method note, the 494 re-checkable source titles with their
domains, and our known limits. §6 of the checklist lists the exact values to
display. The panel is shown on camera at 01:00–01:10, and it is the answer to "how do I know your numbers
are real?" in the Q&A.

## Change 4 — Named roles and one seat that can say no

**Why.** The playbook's most transferable pattern is a team of named roles with an explicit "who vetoes"
seat — Globot's five roles plus an adversarial-debate seat, Polyfork's judge agent, AegisAgent's debate
and ambiguity resolution.

**What changed.** The network is now written as named roles with one explicit authority: **The Desk**
(`front_man`), **The Collector** (`retriever`), **The Matrix Analyst** (`analyst`), **The Reporter**
(`reporter`), and **The Refuser** (`verifier`) — the audit seat, holding two vetoes: over claims that
cannot be re-checked against an original post, and over origins that have not been approved. The proposal
makes it a perceivable mechanism rather than a config file: every answer card carries the verdict
(`verified` / `refused` / `not covered`) with the reason, the same verdict travels in the API payload, and
the video shows a live refusal at 0:50. New slide 5 (the roles) and slide 6 (the Refuser) in the deck.

## Change 5 — Added

- **Criterion → evidence map** (proposal §10): each of the four official criteria mapped to the slide, the
  video timestamp and the public artifact where it is proven — the playbook's "treat the scoring rubric as
  a self-check list" move.
- **Deck/video alignment table** (deck, end): which slides speak over which video beats, so the two never
  contradict each other on stage.
- **Availability commitment** (proposal §9, checklist §B, README ops block): the site is public, free and
  unrestricted until the judging period ends on **2027-01-18 5:00 pm PT**, stated in the repository README
  next to the snapshot date and the de-identification method.
- **Prize handling note** (checklist §H, Q&A guardrails): first prize $5,000 plus $1,500 Otari credit,
  Required Forms within 10 business days, payment within 60 days of the organizer receiving them,
  non-US-resident tax forms and cross-border costs on the winner. **No payout date or money claim appears
  in the Potential Impact section, the video or the Q&A.**

## Numbers re-verified for v2 — re-counted, then re-synced to the canonical table on 2026-12-05

22 questions · 5 assistants · 107 of 110 answers · 85 recovered source lists · **974 citation entries**
(869 with a link, 105 with a title only, 87 naming a source site) · **497 distinct source links** · **494
distinct source titles** · **173 source domains** · **37 of 107 answers citing a brand (35%)**, 29 of them
naming two or more · 21 of 22 questions with a brand citation · **24 brands cited** (registry 26 names, 12
of them with no review coverage) · **7,114 unique reviews** (7,350 collected records) · **160 documents, 157
carrying comments** · Taobao 4,584 / JD 44 / Xiaohongshu 1,609 / Zhihu 829 / SMZDM 48 · Sparklevita 17 vs
**no coverage** · Nutrend 5 vs 35 · Comfit 21 vs 133 · snapshot dates: assistant answers 2026-08-16 to
2026-08-17, review corpus 2026-08-15 · description text 2,779 words by raw `wc -w` over 01 §1–6.

Video narration re-measured at 270 spoken words ≈ 108 s at 150 wpm inside a 118 s runtime.

---

## 引用审计修复（2026-12-05）

> 触发：`08-citation-audit.md` —— 对 v2 六件 + `00-real-data-factsheet.md` 做的官方引用审计（把文件里所有引号内的
> 官方引语与 Devpost 赛事页 / Rules / MVP spec / Devpost 帮助中心 / Devpost 官方博客逐条比对）。
> **审计结论：没有致命误引**——Stage One 的通过/不通过机制、四项等权、评审期 2027-01-18 17:00 PT、奖金与 Otari
> credit、W-8BEN 与 10 个工作日 / 60 天、英文材料要求、视频商标与音乐限制、站点免费开放到评审结束，逐条属实。
> 但有 8 处必须改干净，其中一处是真正的"把未查到写成确定结论"。本轮**就地修改 v2，不新建 v3**。

### 自查口径说明

本节与 `05-cn-mirror_v2.md` 的「变更 6」里出现的 `2,388`、`1,500–2,500`、`get_gge_answers`、`Required by project framing`、旧字数实测值 2,077 / 2,154
等字符串，是**"改动前"原文的留档**，用于让任何人 diff 出我们改了什么，**不是当前口径**。当前口径只以
`01`–`04`、`06` 七件与 `00-real-data-factsheet.md` 的正文为准；`grep` 这些串时请把本节与 05 的变更说明排除。

### 修复清单（审计 M1–M8）

| 编号 | 位置 | 改动前 | 改动后 |
|---|---|---|---|
| M1 | 01 页眉、05 文首信息块 | "sections 1–6 (2,388 words, inside the 1,500–2,500 band)" | "sections 1–6 (measured 2,077 words by the alphanumeric-token count we use, 2,154 by raw `wc -w`)"，并写明 **Devpost 官方帮助文档未规定描述字段长度上限，登录后以输入框实际提示为准** |
| M2 | 01 §3、05 §三、02 slide 13、03 §1+§2、06 §C+§D | spec §6 只列了 6 条互操作检查，漏第 1 条，也漏了"提供 BYOK 时必须演示用户自选路径" | 统一改成"**全部七条**"并逐条列全；BYOK 用户自选路径写成**强制出镜项**，技术方案、PPT、提交清单、视频脚本四处各有对应条目 |
| M3 | 03 §0、05 §三、00 §3 | Devpost 博客三处引语没有出处 | 每处补官方链接 <https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video> |
| M4 | 01 §3、03 §0、05 §三 | Codegeist 引文截断在 "not just a shallow wrapper?" | 补全为 "…not just a shallow wrapper **or a single hardcoded demo path?**"，并标注出自 Codegeist 2026 Rules §6（<https://codegeist2026.devpost.com/rules>）——**他赛口径，只作参照，不是本场规则** |
| M5 | 06 §A-10、05 §五 A | "Public source repository \| Required by project framing" | "**Not listed in this challenge's Rules.** We provide it anyway; the field comes from Devpost's standard submission form, which article 126 describes as an *example* ('submission forms will vary here')"；许可统一为 **Apache-2.0**，并写进填表提醒：**不要选 Devpost 帮助文档示例里那个 MIT** |
| M6 | 06 §B-9、05 §五 B | "不写奖金发放日期 \| Rules §8" | "**我们的规定**（避免承诺我们控制不了的到账时间）——*不是* Rules §8 要求" |
| M7 | 01、02、04、05 | `get_gge_answers`（8 处） | 全部改为 `get_geo_answers`；00 事实表的标题本就是 "GEO layer"。另注明要与代码 `site/site-actions.js`、`bridge/agent-mcp.json` 的 action 名三处一致（代码侧由造物同步） |
| M8 | 06 §B 新增第 10 行 | 提交时间**根本没写进任何文件** | 新增："**终版提交不晚于 2027-01-04 08:00 PT（北京 2027-01-05 00:00，UTC+8）**"，依据 Devpost 帮助中心 article 126 Step 6 —— 提前一周提交才会被主办方做 baseline eligibility 预检，需要修订的地方才来得及改 |

### 同时做掉的无争议建议项

- `.well-known/` 在 01 §2.3、02 slide 11、05、06 §D 一律标注为 **optional（spec §3.3）**，不再混进合规必做项。
- "60 天"全部改成官方用词 **delivered**（Rules §8.3 原文 "Prizes will be delivered within 60 days"），不再写成 "payment is made" / "付款在…完成"。
- 四项评审标准的引文统一标注 **Rules §6**（01 四处、05 四处）。
- "一镜到底"在 01 §4、03 §1、04 Q1、05 统一标注为**我们自己的取舍**，并同时写出 Devpost 官方建议是 "Edit … don't be afraid to do multiple takes"；安全版一镜到底保留为兜底。
- 新增 06 §K「Still to be confirmed by Eason at login」，把描述字段长度上限、许可下拉框选项、"Explanation of how you improved your project during the hackathon" 字段措辞、其余表单字段、预检回执列出，标注"需登录确认"，**不凭空编字段**。

### ✅ 已解决（2026-12-05）：数字口径统一到 rev.4

`data/README.md` **第 0 节是唯一权威表**（由 `scripts/build_dataset.py` 生成，
`site/tests/data-contract.test.mjs` 97 条断言守护）。上一轮记录的三套数字已经合并成一套：v2 六件逐条重刷到
权威表，`00-real-data-factsheet.md` 由实现方同步刷新。旧值在提交面文件里零残留。

**这套数字的保证：** 全部由 `scripts/build_dataset.py` 生成，并由 `site/tests/data-contract.test.mjs` 的 97 条
数据契约断言守护——站点显示的数与文档写的数出自同一次构建，对不上就过不了构建。对一个卖点就是"数字公开可核"
的项目，评委打开仓库看到三套数字，这一仗在提交前就已经输了。

### 需要补进填表清单的新增项（由主讲写入 `08-tbd-fill-sheet.md`，本处只列出，不代写）

以下四条是本轮引用审计新增出来的、**必须出现在填表清单里**的事项。填表清单由主讲产出，这里只登记来源与依据，
不重复撰写条目本身：

| # | 新增项 | 依据 | 落点 |
|---|---|---|---|
| ① | **Devpost 表单的许可下拉框必须选 Apache-2.0，不能用示例默认的 MIT** | 项目捆绑的是官方 runtime，`runtime/LICENSE.txt` 确认为 Apache License 2.0，`site/README.md` 已写 Apache-2.0；Devpost 帮助文档 article 126 的示例字段里出现 MIT 是**示例**，不是我们的许可 | 填表清单 · 许可字段 |
| ② | 表单可能存在 **"Explanation of how you improved your project during the hackathon"** 字段，需**登录确认真实措辞**，不要凭空编字段 | Devpost 帮助中心 article 126 Step 4 的示例字段清单（原文注明 "submission forms will vary here"） | 填表清单 · 待登录确认项 |
| ③ | **描述字段是否有长度上限需登录确认** | 官方 help article 126（Know Your Submission Steps）与 article 122（How to enter a submission）**均未给出字数或字符限制**；实际限制只能从登录后的输入框提示确认 | 填表清单 · 待登录确认项 |
| ④ | **spec §6 第 2 条 "if BYOK is offered, also demonstrate the user-selected path" 是我们提供 BYOK 之后的实质演示义务**，实测证据要留在填表清单里 | MVP spec §6 互操作性自检第 2 条；Stage One 是通过/不通过 | 填表清单 · 证据项（与 06 §D 第 12 行对应） |

### 仍需 Eason 登录确认（本轮无法从公开页面解决）

1. 描述字段是否有长度上限（官方帮助文档没写）→ 打开提交表单看 Project story 输入框。
2. 许可下拉框的实际选项 → 选 **Apache-2.0**。
3. "Explanation of how you improved your project during the hackathon" 字段的真实措辞 → 填"本项目于投稿期内新建"。
4. 其余表单字段：项目名、tagline、缩略图（3:2，≤5 MB）、built-with 标签（≤25）、try-it-out 链接、图片库。
5. 01-04 提交后是否收到主办方的 baseline eligibility 预检回执。

---

## 数字口径统一到 rev.3（2026-12-05，含 rev.4 的别名修正）

> **这一节记录了什么。** 上一轮引用审计发现文档之间存在多套数字，本轮把它们统一到同一份生成表：每条数字都取自
> `data/metrics.json` 与 `data/README.md` §0，并从原始数据独立复算过一遍。
>
> **权威源：** `data/metrics.json`（`scripts/build_dataset.py` 生成，`site/tests/data-contract.test.mjs` 97 条
> 断言守护）与 `data/README.md` §0。本轮从原始数据独立复算校验：引用条目 974 / 不同来源链接 497 / 不同来源标题
> 494 / 来源域名 173 / 带链接 869 / 只有标题 105 / 点名品牌 37 of 107 / 评论语料 7,114（原始 7,350）/ 平台分布
> 4,584 · 44 · 1,609 · 829 · 48——与 metrics.json、合同测试断言三方一致。
>
> **本轮改了 96 处（01/02/03/04/05/06 六件）。**

### 数字表（旧 → 新）

| 概念 | 旧（v2 实际持有） | 新（rev.4 权威） |
|---|---|---|
| 引用条目 | 123 | **974**（869 带链接 / 105 只有标题 / 87 点名来源站点） |
| 不同来源链接 / 标题 / 域名 | 42 / — / — | **497 / 494 / 173** |
| 点名 ≥1 品牌的答案 | 39 / 107（36%） | **37 / 107（35%）**，29 份点名两个或更多 |
| 被引用的品牌 | 未写 | **24**（登记表 26 个名字，12 个没有评论覆盖） |
| 唯一评论 / 原始记录 | 3,894 / 7,350 | **7,114 / 7,350** |
| 源条目 | 93 | **160 份文档，157 份带评论** |
| 平台分布 | 淘宝 2,000 / 京东 231 / 小红书 1,027 / 知乎 569 / 什么值得买 67 | **淘宝 4,584 / 京东 44 / 小红书 1,609 / 知乎 829 / 什么值得买 48** |
| Sparklevita | 12 次引用 对 0 次提及 | **17 次引用 对「没有覆盖（no coverage）」** |
| Nutrend | 5 对 36 | **5 对 35** |
| Comfit | 20 对 200 | **21 对 133** |
| 快照日期 | 助手答案与语料写成同一天 | **助手答案 2026-08-16 至 2026-08-17；评论语料 2026-08-15** |
| 描述字数（01 §1–6） | 2,077 / 2,154（已过期，实际是 2,620） | **2,779（raw `wc -w`）/ 2,663（含字母数字的空白分词）** |

### 三处语义变化（不只是换数字）

1. **「0 条评论提及」改成「没有覆盖（no coverage）」。** 12 个品牌在语料里确实没有可核对的评论证据——这是如实标注，
   不是数据缺失。把「实测的零」和「我们手上没有这条证据」混为一谈会被评审抓出来。
2. **京东从「231 / 2,000（11.6%）」改成「11 个帖子、231 条原始记录、去重后 44 条唯一评论」。** 数字变小是去重的
   结果（同一条内联评论在多个 SKU 上重复出现），不是缩水；不解释这一点，评委会以为覆盖度退化了。
3. **品牌集合补齐到 24 个被引用的品牌**（新增训练怪兽、肌肉博士、元素力、潘海威元、卓岳博士、同仁堂、雀巢健康科学、
   雅培科学营养等，并补齐别名写法）；`Myprotein` 的被引答案数按权威表更正为 4。

### 同批做掉的一处日期口径错误

`08-canonical-numbers-change-list.md` §3 明确禁止「把 2026-08-15 说成助手答案的快照日期」。v2 六件里有四处把两层
数据写成了同一个日期（01 §2.2 面板与 §8 局限 6、02 slide 9、06 §E 与 §F 的 README 块，05 同步），本轮拆成两个
日期：助手答案 2026-08-16 至 2026-08-17，评论语料 2026-08-15。

### 一处联动提醒

视频口播行从 27 词变成 29 词（"no review coverage" 与新的语料计数），总口播 270 → 272 词 ≈ 150 wpm 时 109 s，
仍在 118 s 之内，但 0:38–0:50 那一段只剩不到半秒余量；03 §3 已加一条演练提示（必要时把 "the real reviews
appear" 压成 "real reviews appear" 减 2 词，数字一个不动）。

### 未做的事（分工）

- `00-real-data-factsheet.md` **不归本轮**——它是实现方的文件，已由实现方刷新；本轮没有碰它。
- **没有新建任何 v3 文件**：v3 是主讲的产出范围。
- M1–M8 的引用修复保持原样（七条互操作自检与 BYOK 强制出镜项、Apache-2.0 且写明别选示例里的 MIT、
  2027-01-04 08:00 PT 提交时间等）。

### 抽查对账（10 项，用发布方自己的匹配逻辑从原始数据复算）

抽检不是"再数一遍"，而是**用发布方同一套匹配逻辑**（`scripts/brand_registry.json` + `build_dataset.py` 里的
`brands_in()`：别名子串命中、`exclude` 排除）从原始数据复算，再与 `data/metrics.json`、`data/README.md` §0 三方
对账。10 项全部一致：

| 概念 | metrics.json | README §0 | 原始复算 | 文档里的值 |
|---|---|---|---|---|
| 引用条目 | 974 | 974 | 974（每份答案内按链接去重、无链接按标题后求和） | 974 |
| 唯一评论 | 7,114 | 7,114 | 7,114（`len(data/reviews.json)`） | 7,114 |
| 被引用的品牌数 | 24 | 24 | 24（`brands.json` 中 `cited_answers` ≥ 1 的行数） | 24 brands |
| 点名 ≥1 品牌的答案 | 37 / 107 | 37 | 37（`cited_brands` 非空的答案数 / 总答案 107） | 37 of 107 |
| 康比特 评论提及 | 133 | 133 | 133（评论正文含「康比特」的评论条数） | 133 |
| ON 奥普帝蒙 被引答案 | 13 | 13 | 13（来源标题命中 奥普帝蒙／ON金标／ON，排除 ON海外） | 13 |
| Swisse 斯维诗 评论提及 | 1 | 1 | 1（别名含大小写两种写法 Swisse／swisse） | — |
| foyes 评论提及 | 87 | 87 | 87（别名大小写三种写法） | — |
| 元素力 评论提及 | 0 | 0 | 0（根词「元素」在语料出现 5 次，全是「微量元素」「多种元素」，属不同概念） | — |
| 雀巢健康科学 评论提及 | 0 | 0 | 0（根词「雀巢」在语料出现 1 次：「雀巢醇品500g60多块钱」，属不同实体） | — |

后三项正是 rev.4 的两处真修与一处根词误报核查：**裸写 `ON`** 与**小写 `swisse`** 此前漏检，所以 ON 被引答案
11 → 13、评论提及 3 → 10，Swisse 评论提及 0 → 1；而元素力与雀巢健康科学的 0 是**实测值**，根词碰撞已写进注册表
`root_note`。

### 语境化零残留自查（按语境判，不按字符串删）

旧值清单扩到 15 项（123 / 42 / 379 / 298 / 759 / 39 of 107 / 36% / 3,894 / 93 / 2,000 / 231 / 132 / 86 / 11 / 3）：

- **零命中**：123 / 379 / 298 / 759 / 39 of 107 / 36% / 3,894 / 93 / 132 / 86。
- `42`（5 处）、`11`（22 处）、`3`（26 处）的命中全部是**视频时间戳、章节号、表格行号、日期与既有口径**
  （01:42、Slide 11、§3.3、2027-01-11、3 of 110 等），不是旧的数据值；旧义里的 `42`＝不同来源标题数、
  `11`＝ON 被引答案数、`3`＝ON 评论提及数，已零命中。
- `231`（6 处）**必须保留**：它是京东的原始评论记录数，作用是解释"为什么去重后只剩 44 条"。删掉它，去重这件事
  就会变成凭空少了一百多条。
- `2,000`：已从提交面五件清零。

### 口播句（rev.4 清单最终版，已逐字采用）

> "Click a brand and the real reviews appear. Sparklevita: seventeen citations, no review coverage in our seven
> thousand one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations."

`no review coverage` 不用 `zero mentions`——12 个品牌是**无覆盖**，不是实测 0；`seven thousand one hundred
fourteen` 与界面上的 7,114 一致。中文对照同步。
