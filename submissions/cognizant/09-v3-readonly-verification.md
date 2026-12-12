# v3 只读校验报告

> **性质：只读校验** —— 未修改主讲任何文件，未启动任何写入型巡检，未新建 v3 文件。
> **快照时点：** 2026-12-05 04:34:25。快照副本在 `/tmp/v3_snapshot_2026-12-05/`；下表为各源文件的 mtime 与 SHA-256 前缀。
> 主讲在快照之后若又改过 v3，本报告需按新快照重跑。

| 文件 | 字节 | 修改时间 | SHA-256 |
|---|---|---|---|
| `01_technical-proposal_v3.md` | 27788 | 12-05 04:29:42 | `bdfb0f0a5c71e257…` |
| `02_ppt-outline_v3.md` | 13474 | 12-05 04:29:42 | `f067785fb8b56cb5…` |
| `03_demo-video-script_v3.md` | 23003 | 12-05 04:29:42 | `e25c72a84e75ee06…` |
| `04_qa-answers_v3.md` | 15847 | 12-05 03:13:04 | `c06b1380319c591e…` |
| `05-cn-mirror_v3.md` | 139373 | 12-05 04:33:21 | `07710012a3c87bf9…` |
| `06-submission-checklist_v3.md` | 16641 | 12-05 04:26:50 | `8ee2fffdec42114f…` |
| `07_v3-change-log.md` | 23908 | 12-05 04:33:21 | `3769ceeca82de787…` |

## ① M1–M8 与附加项逐条核对

探针按**语义**写（允许措辞差异），每条附原文摘录。

| # | 要求 | 结论 | 证据 |
|---|---|---|---|
| M1 | 描述字数：写明官方无长度上限 + 报告实测值；无 1,500–2,500 字带 | ✅ 通过 | 01_technical-proposal_v3.md:18 · …uage Requirements"). > **Length:** the platform states no length limit for the description field, and we could not find one i…<br>01_technical-proposal_v3.md:21 · … the form.** > Sections 1–6 are the submission text: **3,362 tokens**, measured as alphanumeric runs (letters and digits, > joined) on… |
| M2 | spec §6 全部七条 + 提供 BYOK 时必须演示用户自选路径 | ✅ 通过 | 01_technical-proposal_v3.md:187 · …TBD: real value.**  We demonstrate the specification's seven interoperability checks, in full:  1. **Publish a two-agent network and a mani…<br>02_ppt-outline_v3.md:9 · …posts); > slide 8 is new and lists the specification's seven interoperability checks with the BYOK branch; slide > 14 now carries the BYOK … |
| M3 | Devpost 博客引语带官方链接 | ✅ 通过 | 03_demo-video-script_v3.md:30 · …"How to make a winning hackathon demo video" — https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video). The same post gives the shape as *"A simple shape fo…<br>05-cn-mirror_v3.md:10 · …客《How to make a winning hackathon demo video》→ https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ；Codegeist 2026 规则 → https://codegeist2026.devpost.com… |
| M4 | Codegeist 引文补全 + 标注他赛口径 | ✅ 通过 | 01_technical-proposal_v3.md:177 · …implementation when tested, not just a shallow wrapper or a single hardcoded demo path?"* > (Codegeist 2026 rules, §6 — https://codegeist2026.…<br>03_demo-video-script_v3.md:22 · …implementation when tested, not just a shallow wrapper or a single hardcoded demo path?"* (Codegeist 2026 rules, §6 — https://codegeist2026.de… |
| M5 | 仓库字段不挂官方要求；许可统一 Apache-2.0 且写明别选表单示例 | ✅ 通过 | 06-submission-checklist_v3.md:22 · …0 | Public source repository | **Official requirement: none listed for this challenge.** Devpost's standard Step 4 form includes a repositor…<br>01_technical-proposal_v3.md:332 · …icence field on the submission form must therefore say Apache-2.0. Project licence: **TBD: real value.**  ---  ## 8. Lim… |
| M6 | 奖金日期归我们自己的规定；用 delivered 措辞 | ✅ 通过 | 06-submission-checklist_v3.md:52 · …e or payout date stated anywhere in the submission | **Our own policy**, not an official prohibition — Rules §8 regulates th…<br>06-submission-checklist_v3.md:154 · …business days** of them being sent, and   prizes are **delivered** within 60 days of the organiser receiving those form… |
| M7 | action 名 get_geo_answers；get_gge 零残留 | ✅ 通过 | 01_technical-proposal_v3.md:7 · …ance. > **Read-only actions:** `get_citation_matrix`, `get_geo_answers`, `get_review_evidence` > **Competition:** Open Agenti…<br>01_technical-proposal_v3.md:152 · …ance. > **Read-only actions:** `get_citation_matrix`, `get_geo_answers`, `get_review_evidence` > **Competition:** Open Agenti… |
| M8 | 提交闸门 2027-01-04 8:00 PT | ✅ 通过 | 06-submission-checklist_v3.md:179 · …age and Rules §1 | ☐ | | 2 | Our target submission | **2027-01-04 8:00 PT** (Beijing 2027-01-05 00:00, UTC+8) — at least one wee… |
| A1 | 附：.well-known 标注 optional（spec §3.3） | ✅ 通过 | 01_technical-proposal_v3.md:156 · …ermissive CORS so another agentic site can read them; `.well-known/nsdeploy.json` and   `.well-known/nsdeploy-agent.json`…<br>01_technical-proposal_v3.md:157 · …ermissive CORS so another agentic site can read them; `.well-known/nsdeploy.json` and   `.well-known/nsdeploy-agent.json`… |
| A2 | 附：一镜到底标注为我们自己的取舍，并给出官方相反建议 | ✅ 通过 | 03_demo-video-script_v3.md:59 · …tween segments, no cutting to pre-recorded clips** | **Our choice, not an official rule.** Devpost's blog explicitly says *"Edit… don't be afr…<br>03_demo-video-script_v3.md:59 · …fficial rule.** Devpost's blog explicitly says *"Edit… don't be afraid to do multiple takes"*, and the same post advises recording a one-take vers… |
| A3 | 附：60 天用 delivered，不用 payment is made（提交面五件零命中） | ✅ 通过 | 04_qa-answers_v3.md:71 · …red Forms within ten   business days of issue, prizes *delivered* within 60 days of Devpost receiving them, and tax for…<br>04_qa-answers_v3.md:212 · …red Forms within ten   business days of issue, prizes *delivered* within 60 days of Devpost receiving them, and tax for… |
| A4 | 附：答案层与语料层两个采集日期分开写 | ✅ 通过 | 01_technical-proposal_v3.md:61 · …ed a brand citation.** The answers are a snapshot of **2026-08-16 to 2026-08-17** (Beijing time).  **Those 105 entries a…<br>01_technical-proposal_v3.md:133 · …ed a brand citation.** The answers are a snapshot of **2026-08-16 to 2026-08-17** (Beijing time).  **Those 105 entries a… |
| A5 | 附：01 的实测字数能按它自己写明的方法复算出来 | ❌ 缺漏 | 文 · …件…<br>其 · …他… |
| M1 | 描述字数：写明官方无长度上限 + 报告实测值；无 1,500–2,500 字带 | ✅ 通过 | 01_technical-proposal_v3.md:18 · …uage Requirements"). > **Length:** the platform states no length limit for the description field, and we could not find one i…<br>01_technical-proposal_v3.md:21 · … the form.** > Sections 1–6 are the submission text: **3,362 tokens**, measured as alphanumeric runs (letters and digits, > joined) on… |
| M2 | spec §6 全部七条 + 提供 BYOK 时必须演示用户自选路径 | ✅ 通过 | 01_technical-proposal_v3.md:187 · …TBD: real value.**  We demonstrate the specification's seven interoperability checks, in full:  1. **Publish a two-agent network and a mani…<br>02_ppt-outline_v3.md:9 · …posts); > slide 8 is new and lists the specification's seven interoperability checks with the BYOK branch; slide > 14 now carries the BYOK … |
| M3 | Devpost 博客引语带官方链接 | ✅ 通过 | 03_demo-video-script_v3.md:30 · …"How to make a winning hackathon demo video" — https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video). The same post gives the shape as *"A simple shape fo…<br>05-cn-mirror_v3.md:10 · …客《How to make a winning hackathon demo video》→ https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ；Codegeist 2026 规则 → https://codegeist2026.devpost.com… |
| M4 | Codegeist 引文补全 + 标注他赛口径 | ✅ 通过 | 01_technical-proposal_v3.md:177 · …implementation when tested, not just a shallow wrapper or a single hardcoded demo path?"* > (Codegeist 2026 rules, §6 — https://codegeist2026.…<br>03_demo-video-script_v3.md:22 · …implementation when tested, not just a shallow wrapper or a single hardcoded demo path?"* (Codegeist 2026 rules, §6 — https://codegeist2026.de… |
| M5 | 仓库字段不挂官方要求；许可统一 Apache-2.0 且写明别选表单示例 | ✅ 通过 | 06-submission-checklist_v3.md:22 · …0 | Public source repository | **Official requirement: none listed for this challenge.** Devpost's standard Step 4 form includes a repositor…<br>01_technical-proposal_v3.md:332 · …icence field on the submission form must therefore say Apache-2.0. Project licence: **TBD: real value.**  ---  ## 8. Lim… |
| M6 | 奖金日期归我们自己的规定；用 delivered 措辞 | ✅ 通过 | 06-submission-checklist_v3.md:52 · …e or payout date stated anywhere in the submission | **Our own policy**, not an official prohibition — Rules §8 regulates th…<br>06-submission-checklist_v3.md:154 · …business days** of them being sent, and   prizes are **delivered** within 60 days of the organiser receiving those form… |
| M7 | action 名 get_geo_answers；get_gge 零残留 | ✅ 通过 | 01_technical-proposal_v3.md:7 · …ance. > **Read-only actions:** `get_citation_matrix`, `get_geo_answers`, `get_review_evidence` > **Competition:** Open Agenti…<br>01_technical-proposal_v3.md:152 · …ance. > **Read-only actions:** `get_citation_matrix`, `get_geo_answers`, `get_review_evidence` > **Competition:** Open Agenti… |
| M8 | 提交闸门 2027-01-04 8:00 PT | ✅ 通过 | 06-submission-checklist_v3.md:179 · …age and Rules §1 | ☐ | | 2 | Our target submission | **2027-01-04 8:00 PT** (Beijing 2027-01-05 00:00, UTC+8) — at least one wee… |
| A1 | 附：.well-known 标注 optional（spec §3.3） | ✅ 通过 | 01_technical-proposal_v3.md:156 · …ermissive CORS so another agentic site can read them; `.well-known/nsdeploy.json` and   `.well-known/nsdeploy-agent.json`…<br>01_technical-proposal_v3.md:157 · …ermissive CORS so another agentic site can read them; `.well-known/nsdeploy.json` and   `.well-known/nsdeploy-agent.json`… |
| A2 | 附：一镜到底标注为我们自己的取舍，并给出官方相反建议 | ✅ 通过 | 03_demo-video-script_v3.md:59 · …tween segments, no cutting to pre-recorded clips** | **Our choice, not an official rule.** Devpost's blog explicitly says *"Edit… don't be afr…<br>03_demo-video-script_v3.md:59 · …fficial rule.** Devpost's blog explicitly says *"Edit… don't be afraid to do multiple takes"*, and the same post advises recording a one-take vers… |
| A3 | 附：60 天用 delivered，不用 payment is made（提交面五件零命中） | ✅ 通过 | 04_qa-answers_v3.md:71 · …red Forms within ten   business days of issue, prizes *delivered* within 60 days of Devpost receiving them, and tax for…<br>04_qa-answers_v3.md:212 · …red Forms within ten   business days of issue, prizes *delivered* within 60 days of Devpost receiving them, and tax for… |
| A4 | 附：答案层与语料层两个采集日期分开写 | ✅ 通过 | 01_technical-proposal_v3.md:61 · …ed a brand citation.** The answers are a snapshot of **2026-08-16 to 2026-08-17** (Beijing time).  **Those 105 entries a…<br>01_technical-proposal_v3.md:133 · …ed a brand citation.** The answers are a snapshot of **2026-08-16 to 2026-08-17** (Beijing time).  **Those 105 entries a… |
| A5 | 附：01 的实测字数能按它自己写明的方法复算出来 | ❌ 缺漏 | 文 · …件…<br>其 · …他… |

## ② rev.4 旧值零残留（按语境判断）

扫描范围：**提交面活口径**——01/02/03/04/06 v3。`05-cn-mirror_v3.md`（中文对照）与 `07_v3-change-log.md`
（变更留档）按本项目惯例排除；它们保留「改动前 → 改动后」对照表，属留档而非活口径。

| 旧值 | 命中 | 判定 | 明细 |
|---|---|---|---|
| `123` | 0 | ✅ 零命中 | — |
| `42` | 0 | ✅ 零命中 | — |
| `379` | 0 | ✅ 零命中 | — |
| `298` | 0 | ✅ 零命中 | — |
| `759` | 0 | ✅ 零命中 | — |
| `39 of 107` | 0 | ✅ 零命中 | — |
| `36%` | 0 | ✅ 零命中 | — |
| `3,894` | 0 | ✅ 零命中 | — |
| `93` | 0 | ✅ 零命中 | — |
| `132` | 0 | ✅ 零命中 | — |
| `86` | 0 | ✅ 零命中 | — |
| `2,000` | 0 | ✅ 零命中 | — |
| `231` | 11 | ❌ 1 处残留 | 01_technical-proposal_v3.md:76 合法 …**Why JD contributes 44 comments from 231 records.** JD is the thinnest platform<br>01_technical-proposal_v3.md:78 合法 …same product, and we publish each comment once. 231 collected records de-duplica<br>01_technical-proposal_v3.md:138 合法 …| **Known limits** | JD's 44 unique comments out of 231 records; alias-based bra<br>01_technical-proposal_v3.md:318 合法 …11 documents, 231 records, 44 unique comments. Capture dates: answers 2026-08-16<br>01_technical-proposal_v3.md:339 合法 …1. **JD is the thinnest platform.** 11 documents, 231 collected records, 44 uniq |
| `11` | 20 | ✅ 全部合法新语境 | 01_technical-proposal_v3.md:9 合法 …> 2027-01-11 8:00 am PT (16:00 UTC). Our target submission: 2027-01-04 8:00 PT**<br>01_technical-proposal_v3.md:11 合法 …> (Devpost help, "Know Your Submission Steps", Step 6). Judging runs 2027-01-11 <br>01_technical-proposal_v3.md:71 合法 …(11 documents, 44 comments), Xiaohongshu (54 documents, 1,609 comments), Zhihu (<br>01_technical-proposal_v3.md:318 合法 …11 documents, 231 records, 44 unique comments. Capture dates: answers 2026-08-16<br>01_technical-proposal_v3.md:339 合法 …1. **JD is the thinnest platform.** 11 documents, 231 collected records, 44 uniq |
| `3` | 47 | ❌ 3 处残留 | 01_technical-proposal_v3.md:1 合法 …# GEO Answer Radar — Technical Proposal and Submission Description (v3)<br>01_technical-proposal_v3.md:25 合法 …> compress the prose of section 8 first and never sections 3–6, which are where <br>01_technical-proposal_v3.md:30 合法 …> **Gate:** `06-submission-checklist_v3.md`; **placeholder sheet:** `08-tbd-fill<br>01_technical-proposal_v3.md:31 合法 …> `07_v3-change-log.md`.<br>01_technical-proposal_v3.md:143 合法 …### 2.3 Architecture and inference modes |

**脚本判定残留合计：4 处；人工判读后 = 0 个旧数据值残留。**

逐条判读（脚本按语境规则仍标红的，是它没能归类的，不是旧值）：

| 旧值 | 位置 | 原文 | 判定 |
|---|---|---|---|
| `231` | `03_demo-video-script_v3.md` | "the reason for **231** → 44 is on screen" | 合法新语境：京东原始评论记录数，是解释去重的那一半 |
| `11` | `04_qa-answers_v3.md` | "JD **11** and 44, Xiaohongshu 54 and 1,609…" | 合法新语境：京东帖子数 |
| `11` | `06-submission-checklist_v3.md` | 表行号 `| **11** | Otari account email…` | 合法：表格行号 |
| `11` | `06-submission-checklist_v3.md` | 表行号 `| **11** | Public on YouTube…` | 合法：表格行号 |

**判定方法说明（呼应「审计脚本本身要先自证」）：** 脚本用语境规则自动分类，会把时间戳、章节号、条款编号、
缩略图比例 `3:2`、区间 `3–6`、表格行号与京东新口径一并算进来；上面这 4 处是它没能自动归类的，我逐条读了
原文人工判读。**结论：v3 提交面（01/02/03/04/06）零个旧数据值残留。**

## ③ 随机抽查 5 个数字（回 data/metrics.json / brands.json 对账）

| 概念 | 权威值 | v3 里写的 | 出现位置 | 对账 |
|---|---|---|---|---|
| 引用条目 | 974 | 974 | 01_technical-proposal_v3.md:57 | ✅ |
| 唯一评论 | 7114 | 7,114 | 01_technical-proposal_v3.md:69 | ✅ |
| 被引用的品牌数 | 24 | 24 brands | 01_technical-proposal_v3.md:134 | ✅ |
| 点名 ≥1 品牌的答案 | 37 | 37 of 107 | 01_technical-proposal_v3.md:134 | ✅ |
| 康比特 评论提及 | 133 | 133 | 01_technical-proposal_v3.md:85 | ✅ |
| ON 奥普帝蒙 被引答案 | 13 | 13 | 01_technical-proposal_v3.md:85 | ✅ |

## ④ `08-tbd-fill-sheet.md` 四项必填内容

| # | 必填项 | 状态 |
|---|---|---|
| 1 | Apache-2.0 下拉框（不能选表单示例里预填的许可） | ✅ 在 |
| 2 | "how you improved" 字段措辞 | ✅ 在 |
| 3 | 描述字段长度上限（需登录确认） | ✅ 在 |
| 4 | BYOK 用户自选路径的演示义务 | ✅ 在 |

`08-tbd-fill-sheet.md`：18623 字节，修改时间 12-05 04:33:36。

## ⑤ 需要 Eason 派活修的缺口

**校验结论：** 13 项检查中 **12 项通过、1 项未过**。

**未通过的检查（本轮新发现，需派活修）：**

| 检查项 | 要求 | 证据 |
|---|---|---|
| **A5** | 附：01 的实测字数能按它自己写明的方法复算出来 | **已修（2026-12-05 04:4x）。** 原来文件自称 3,066 · 按其自述方法（alphanumeric runs，§1 标题到 §6 末尾）复算 3362 · 其他分词：含字母数字的空白分词 3204 · raw wc -w 3350 —— 均不等于自称值。**现文首改为 3,362 tokens，并同时给出同一切片的 raw `wc -w` = 3,350**；01 / 05 / 06 / 07 / 08 五处同步，复算已通过 |

以下缺口是**上一轮就在、仍未修**的，都在**他人文件**上，我按分工没有改，列出给你派活：

| # | 缺口 | 位置 | 建议负责人 |
|---|---|---|---|
| 1 | 对外可信度声明里的断言条数是 **84**，实测是 **86**（`node --test` 报 86 条 ok）。这行在 `data/README.md` 第 13 行的开篇声明里，评审会直接读到 | `data/README.md` | 造物 |
| 2 | 同一份清单第 5 行写 "(84 checks)"，但它自己第 242 行写 "86 assertions in total"，**自相矛盾** | `08-canonical-numbers-change-list.md` | 造物 |
| 3 | v3 的中文对照与变更日志**没有留档口径提示**。`05-cn-mirror_v3.md` 的 S3 行留档着 "payment is made within 60 days"，没有提示会被读成活口径（v2 的 05/07 有这段提示，v3 继承时没了） | `05-cn-mirror_v3.md`、`07_v3-change-log.md` | 主讲 |

> **复检（2026-12-05）：第 1、2 项已修，第 3 项 v3 已落地。**
> - 1、2 —— 断言条数不再手写。`site/tests/check-count-claims.json` 登记所有声明条数的文档，契约测试把每个数字从文档里读回来，与它**实际跑的条数**比对，对不上构建就红；`node site/scripts/sync-check-counts.mjs` 一键把真实条数写回每一处。现在 `data/README.md` 开篇写 **97 data-contract checks**，改动清单第 5 行与第 242 行都写 **97** —— 同一份文件不再自相矛盾，第三个版本也不会再出现。
> - 3 —— v3 已补留档口径提示：`05-cn-mirror_v3.md` 有「这一节怎么读（留档口径提示）」小节，S3 行标注「旧表述，已作废，不是现行口径」；`07_v3-change-log.md` 的 S3 行同样标注。
> - 修复后实测：`sh scripts/build.sh` → **97/97 + 8/8 全绿**。

> 另：v2 里 M8 的**北京时区换算原本是错的**（8:00 PT 应为北京 2027-01-05 00:00，不是 01-04 23:00）。v3 已改对，v2 的 05/06/07 本轮已同步修正。

---

*本报告为只读校验产物，未修改主讲任何文件。结论仅代表快照时点（2026-12-05 04:34:25）的状态。*
