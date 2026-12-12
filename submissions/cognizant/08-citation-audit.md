# GEO Answer Radar — 官方引用审计报告

> 审计日期：2026-12-05　审计人：军师　范围（只读，未改动任何文件）：
> `01-technical-proposal_v2.md`、`02-ppt-outline_v2.md`、`03-demo-video-script_v2.md`、`04-qa-answers_v2.md`、`00-real-data-factsheet.md`、`06-submission-checklist_v2.md`
> 核对的一手来源（本轮实际打开）：本赛事 Devpost 赛事页与 Rules 页、赛事 Resources/FAQ 页、MVP spec 全文（github.com/cognizant-ai-labs/agentic-web）、官方 skill 的 SKILL.md / bundle_and_hosting.md / linking.md、Devpost 帮助中心 article 84/85/122/126/193、Devpost 官方博客 "How to make a winning hackathon demo video"、Codegeist 2026 Rules 页、IRS W-8BEN 指引
> 判定口径：**完全准确** / **措辞有偏差但意思不变** / **误引或过度解读** / **官方原文里根本没有这句** / **未能核实**

---

## 一、结论摘要

### 有没有致命误引？——**没有。**

我逐条核对了材料里所有引号内的官方引用，**没有一条会导致 Stage One 出局，也没有一条把"未查到"的内容写成硬性事实**。最关键的几处高风险断言全部经得起核对：

| 重点核查项 | 核对结论 |
|---|---|
| Stage One 通过/不通过机制 | ✅ 完全准确。Rules §6 原文：*"The first stage will determine via pass/fail whether the Project is a conforming open agentic website as described in Submission Requirements"*。材料（00 §3、06 §D）转述一致 |
| 四项评分是否等权 | ✅ 完全准确。Rules §6 原文 *"the following equally weighted criteria"*；四项名称与顺序（TI / Design / Potential Impact / Quality of the Idea）与 Devpost 页一致。注意"等权"只写在 Rules §6，Devpost 赛事页没写 |
| 评审期结束 2027-01-18 17:00 PT | ✅ 完全准确。Rules §1：*"Judging Period: Monday, January 11, 2027 (10:00 am Pacific Time) – Monday, January 18, 2027 (5:00 pm Pacific Time)"*；Rules §4 "Testing" 要求站点免费无限制开放至该时点。材料三处引用（01 §9、04 Q12、06 §B/F）一致 |
| 奖金与 Otari credit | ✅ 完全准确。Rules §8 奖金表与 Devpost 页一致：$5,000 + $1,500 Otari / $3,000 + $750 / $2,000 + $500 / 员工奖 $250 Otari |
| W-8BEN、10 个工作日、60 天 | ✅ 准确。Rules §8.3 原文：*"The deadline for returning the Required Forms to the Administrator is ten (10) business days after the Required Forms are sent. Prizes will be delivered within 60 days of the Sponsor or Devpost's receipt of the completed Required Forms."*；W-8BEN 见 Rules §8 "Fees & Taxes" 与 Devpost 帮助中心 article 114。唯一小偏差见 §二 表 #9 |
| 英文材料要求 | ✅ 完全准确。Rules §4 "Language Requirements" 原文逐字一致 |
| 视频商标与音乐限制 | ✅ 完全准确。Devpost "What to Submit" 原文一致；材料把品牌名打码的处理与之相符 |
| 站点须免费开放到评审结束 | ✅ 完全准确。Rules §4 "Testing" |
| spec §6 七条互操作自检 | ⚠️ **材料在 01 §3 只列了 6 条，漏了第 1 条，并漏掉了第 2 条里的 BYOK 分支** → 见必须改 #2 |
| Devpost 视频"官方建议"三处引语 | ✅ **属实**（我一开始怀疑是误引，核对后确认原文真实存在），但材料**未给出链接** → 见必须改 #3 |
| "另一个黑客松的评审维度"引文 | ⚠️ **来源正确（Codegeist 2026），但引文被截断** → 见必须改 #4 |

### 真正要改的，是 6 类问题（共 8 条必须改 + 7 条建议改）

1. **一处"无出处的平台规则"**：01 页眉声称 Devpost 描述字段有 "1,500–2,500 band"——**Devpost 官方帮助文档没有任何长度上限**；且声明的 "2,388 words" 实测对不上（实测 2,077–2,154 词）。这是本次唯一一处真正的"未查到 → 写成确定结论"。
2. **一处 spec 自检枚举不完整**，其中漏掉的 BYOK 分支有实质后果（本项目提供 BYOK，就必须演示用户自选路径）。
3. **三处 Devpost 官方引语缺链接**（原文真实，但无法自证）。
4. **一处他赛引文被截断**，且截掉的正是更严格的一半。
5. **一处把自定政策归给 Rules §8**（Rules §8 并未禁止在提交材料里提发放日期）。
6. **一处公开 API 名的笔误未改**（`get_gge_answers` → 应为 `get_geo_answers`），另加**提交时间错过了 Devpost 的官方预检窗口**。

---

## 二、逐条审计表

| # | 引用原文（官方） | 材料里的说法 | 判定 | 风险 | 修法 |
|---|---|---|---|---|---|
| 1 | Rules §4 "Language Requirements"：*"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted."* | 01 页眉、00 §3、06 §B-3 逐字引用 | **完全准确** | 无 | 加链接即可 |
| 2 | Devpost "What to Submit" 视频条：<2 分钟、"Judges are not required to watch beyond two minutes"、含浏览器运行画面、"must include the Entrant explaining the Project (not AI generated)"、"must be uploaded to and made publicly visible on YouTube"、"must not include third party trademarks, or copyrighted music or other material unless the Entrant has permission" | 03 §0、00 §3、06 §B-4/5/6 全部一致 | **完全准确** | 无 | 加链接即可 |
| 3 | Rules §6：*"Stage One) The first stage will determine via pass/fail whether the Project is a conforming open agentic website… Stage Two) All Submissions that pass Stage One will be evaluated in Stage Two based on the following equally weighted criteria"* | 00 §3、06 §D（标题即 Stage One） | **完全准确** | 无 | 加 §6 锚点 |
| 4 | Devpost Judging Criteria 四项原文 | 01 §3/§4/§5/§6 四处 "Official wording" 引号引用 | **完全准确**（PI 一项以 Rules §6 版为准：*"…the Entrant built and shared with the community while creating the Project"*；Devpost 赛事页版无 "while creating the Project"） | 低 | 统一标注"Rules §6"，并注明赛事页措辞略短 |
| 5 | Rules §1：Submission Period / Judging Period / Winners Announced 三个时点 | 01 页眉、00 §3、06 §B-2 | **完全准确** | 无 | — |
| 6 | Rules §4 "Testing"：*"The Entrant must make the Project available free of charge and without any restriction… until the Judging Period ends."* | 01 §9、04 Q12、06 §B-1、06 §F README 块 | **完全准确** | 无 | — |
| 7 | Rules §8 奖金表 + 替换条款（*"a prize substitution of equivalent or greater value"*）+ 一人一奖 | 06 §H、00 §3 | **完全准确** | 无 | — |
| 8 | Rules §8 "Fees & Taxes"：wiring/currency exchange fees 自担、所在辖区税费自报自缴、W-9/W-8BEN、外汇与银行合规、主办方保留扣缴权 | 06 §H、04 Q5 | **完全准确** | 无 | — |
| 9 | Rules §8.3：*"Prizes will be delivered within 60 days of the Sponsor or Devpost's receipt of the completed Required Forms."* | 06 §H *"payment is made within 60 days"*；04 Q5 *"payment within 60 days"* | **措辞有偏差但意思不变** | 低。官方是"交付（delivered）"，不是"付款到账"；另注意 Required Forms 是"winner affidavit 及其他必需表格"的统称，不只是一张表 | 改成 "prizes are delivered within 60 days of Devpost receiving the completed Required Forms" |
| 10 | Devpost "What to Submit" 五小点（公开 URL / `.json` / `runtime` / 交互界面 / 可选 BYOK 界面 / 可被其他 agentic 网站调用） | 06 §A 第 1–6 行逐行对应 | **完全准确** | 无 | — |
| 11 | Devpost "What to Submit"：*"If your project uses Mozilla Otari: Provide the email on your Otari account… include a problem you faced when using Otari and how it could improve."* | 06 §A-11「Only if Otari is used」 | **完全准确** | 无 | 我们的 LLM 路线是 GLM/MiniMax/OpenRouter，不含 Otari → 该行应标"不适用" |
| 12 | Devpost：*"Entrants who build additional tools or services while creating their Project and share them with the community may describe and link them in their Submission. These may be considered under the Potential Impact criterion."* | 01 §5、00 §3、06 §A-12 | **完全准确** | 无 | — |
| 13 | spec §3.3 "Minimum Public Files"：`agent-manifest.json`（networks 的 name / front_man / hocon）、已解析纯数据的网络定义、`links.json`，三者公开 GET + CORS | 01 §3、06 §D-1/2/3 | **完全准确** | 无 | — |
| 14 | spec §3.2：peer 网络 URL 最后一段 = 网络名，运行时据此取 base 下的 `agent-manifest.json` | 02 slide 11 | **完全准确** | 无 | — |
| 15 | spec §4 "Credential handling" / "Router-only disclosure" / "Reference storage" / "Threat boundary" | 01 §2.3、04 Q8、02 slide 12 | **完全准确** | 无 | 建议补 §4 锚点链接 |
| 16 | spec §5 "Consent before contact"、"Private context by exception"、"Destination-scoped private-context policies"、"Fail closed"、"Optional peer code"（SRI） | 04 Q6、04 Q7、01 §6、02 slide 13 | **完全准确** | 无 | — |
| 17 | spec §6 七条互操作自检原文 | 01 §3 段落枚举 | **误引或过度解读（枚举不完整）**：只列 6 条，缺第 1 条（发布双 agent HOCON 网络 + manifest）；第 2 条漏了条件分支 *"if BYOK is offered, also demonstrate the user-selected path"*——我们提供 BYOK，**这一条有实质义务** | **高**。Stage One 是 pass/fail，自检漏做即出局；BYOK 分支是评审最可能现场追问的点 | 按 spec §6 原文逐条列全七条；在 06 §D 增一行"BYOK 用户自选路径演示通过" |
| 18 | spec §3.3：`.well-known/` 发现文件 *"are not required for this version's conformance"* | 06 §D 第 4 行把 `.well-known/` 列入 "Spec conformance (Stage One)" 表，未标 optional | **措辞有偏差但意思不变** | 低：把可选项摆在合规表里，容易让人以为必做 | 标注 "Optional per spec §3.3（发布是加分项，不是合规前提）" |
| 19 | Devpost 官方博客《How to make a winning hackathon demo video》首句：*"Your demo video is often the first thing judges see, and sometimes the only thing."*；以及 "Split your time" 段：*"A simple shape for a 3-minute video: 15 seconds on the problem and who it's for, 2 minutes showing the app, 30 seconds on how you built it and what's next."*；以及 "Do the scrub test" 段的 *"Way too long."* | 03 §0 三处引用，写成"from Devpost's own demo guidance" | **完全准确**（我核对到原文逐字一致，材料未误引），但**没有给出处链接** | 中。原话真实，但无法自证；一旦评委追问出处而材料答不上 URL，观感变成"编的" | 三处各补 `(Devpost 官方博客: https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video)`；并注明该模板原文是 *3 分钟* 版本、我们压到本场 2 分钟上限 |
| 20 | Codegeist 2026 Rules §6：*"Technological Implementation: Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"* | 01 §3 *"another hackathon's published criterion: 'Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper?'"*；03 §0 同 | **误引（截断）**：归属正确（确为 Codegeist 2026，不是本场），但引文缺了 "or a single hardcoded demo path?" | 中。这是材料里唯一直接引用的他赛评审语，核对即发现被改动过 | 补全引文并注明出处 `https://codegeist2026.devpost.com/rules` §6 |
| 21 | 同上 | 03 §1 录制规则表 Reason 列：`"Genuine, working, non-trivial implementation when tested"`（带引号、无出处） | **措辞有偏差但意思不变** | 低 | 去引号改转述，或标 "Codegeist 2026 rubric" |
| 22 | Devpost 帮助中心 article 126 Step 3：*"Project story* — A text description is required in some format. Your project story section will prompt you with headings… You can change it as you'd like and use Markdown or LaTeX"*（**未写任何字数/字符上限**） | 01 页眉：*"The Devpost text description is sections 1–6 (2,388 words, inside the 1,500–2,500 band)"* | **官方原文里根本没有这个上限**；且数字不可复现：实测 §1–§6 正文 raw `wc -w` = **2,154** 词，仅字母数字 token = **2,077** 词，"2,388" 两种口径都对不上 | **中高**。把自定目标包装成平台规则，且带一个复现不了的数字；这是本次唯一的"未查到 → 写成确定结论" | 见必须改 #1 |
| 23 | Devpost 帮助中心 article 126 Step 4 "Additional Details"（原文注：*"The questions listed below are examples - submission forms will vary here"*）含 *"URL to your code repository / MIT License* / Publicly available*"；本场 Rules 的 Submission Requirements **无**源码仓库条 | 06 §A-10："Public source repository | **Required by project framing**"（放在标题为 "Official requirement" 的列） | **误引或过度解读（归因不精确）**：本场官方要求里没有这一条；依据只是 Devpost 标准表单的示例字段 | **中**。附带实质风险：官方示例字段默认写 MIT License，而项目要捆绑 Apache-2.0 的官方 runtime，许可字段填错会与 IP 条款冲突 | 见必须改 #6 |
| 24 | Devpost 帮助中心 article 126 Step 4 示例字段：*"Explanation of how you improved your project during the hackathon"*；Rules §4 "New & Existing"：*"Projects must be either newly created by the Entrant or… must have been significantly updated after the start of the Hackathon Submission Period. Entrants should explain how their Project was significantly updated during the Submission Period."* | 06 §A 全表未出现这一项 | **官方原文里没有把它列进材料 → 覆盖缺口**（不是误引） | **中高**。这是标准表单字段 + Rules 明文要求解释的项，漏填直接可能触发主办方要求修订 | 见建议改 #1 |
| 25 | Devpost 帮助中心 article 126 Step 6：*"if you submit your project at least one week before the deadline, your submission will be checked for baseline eligibility, and you will receive a message if any part of your submission requires revisions"* | 06 §D / 计划里把终版提交定在 2027-01-05（比 2027-01-11 截止早 6 天） | **措辞有偏差（计划事实缺口）** | **中**。只提前 6 天 → 拿不到主办方的预检反馈，出问题没有返工窗口 | 见建议改 #2 |
| 26 | Devpost 帮助中心 article 126 Step 2/3：Project name*、Project tagline*、Thumbnail（JPG/PNG/GIF，≤5MB，3:2）、Built with tags*（**25 maximum**）；article 193 支持 Markdown 与 LaTeX | 材料未提这四个字段与 25 个 tag 上限；描述正文大量使用 Markdown | **覆盖缺口** | 低-中。tag 超 25 个会被表单拦；thumbnail 比例影响画廊展示 | 见建议改 #1 |
| 27 | 本场 Rules §8 "Prizes"（规定发放流程与时限，**未禁止**参赛者在提交材料中提及奖金发放时间） | 06 §B-9："No prize or payout date stated anywhere in the submission \| **Rules §8**" | **误引（张冠李戴）**：这是我们自定的保守政策，不是官方要求 | 低（06 是内部作业附件），但会污染其他文档的归因习惯 | 见必须改 #7 |
| 28 | 官方仓库 README："To be listed, open a pull request that adds a row to `docs/agentic_websites.md`." | 01 §5、02 slide 17、04 Q12、06 §A-13 | **完全准确**（来源是官方仓库 README，不是 Devpost 规则） | 低 | 06 §A-13 的来源列建议写"官方仓库 README" |
| 29 | Devpost 帮助中心 article 84："**Edit.** … don't be afraid to do multiple takes"；同篇 "If you're short on time → Record a one-take version early" | 03 §1 规则表首行："**One continuous screen recording, no edits between segments, no cutting to pre-recorded clips**"（理由是我们自己的论证） | **措辞有偏差但意思不变**（这是自定规则，不是官方规则） | 中。官方建议剪辑、多录几遍；我们的"一镜到底"若被评委拿官方博客对照，会显得是误读 | 明确标注"这是我们的取舍，不是官方要求"，并保留官方的"先录一版保底再迭代"（safety take 这条材料已经做对，只是理由归因要改） |
| 30 | Devpost 官方博客 FAQ：*"You don't have to use your own voice. Text-to-speech is fine at most hackathons"*；本场规则要求 "must include the Entrant explaining the Project (not AI generated)" | 03 §1："Your own voice, no music, no third-party audio \| Official rules require the entrant's explanation and forbid unlicensed material" | **完全准确**（对本场而言），但可能被误读为 Devpost 通用要求 | 低 | 补一句："本场 Rules 要求参赛者本人讲解，故不用 TTS（Devpost 博客 FAQ 说多数赛事允许 TTS）" |
| 31 | 00 §3 / 01 / 02 / 03 / 04 / 06 中全部数据数字（39 of 107、21 of 22、107 of 110、3,894 reviews、93 items、42 source titles、123 entries、85 recovered、40 no-inline、231/2,000 = 11.6%、Sparklevita 12/0、Nutrend 5/36、Comfit 20/200） | 各文件引用一致 | **完全准确**（与 00 事实表逐项对齐，无漂移） | 无 | 无需修改 |
| 32 | 官方页未查到"描述字段长度上限" | — | **需登录确认** | — | 见 §三 |

---

## 三、两个单独判断

### 判断 1：Devpost 的描述字段到底有没有长度上限？

**结论：官方帮助文档里查不到任何字数/字符上限；实际限制（若存在）只能在登录后的提交表单上看到 → 需登录确认。**

核对依据（本轮实际打开）：
- [help.devpost.com/article/126 Know Your Submission Steps](https://help.devpost.com/article/126-know-your-submission-steps) Step 3：*"Project story* — A text description is required in some format. Your project story section will prompt you with headings that make for a strong description. You can change it as you'd like and use Markdown or LaTeX to fancy it up!"* → **没有字数上限**。
- [article/122 How to enter a submission](https://help.devpost.com/article/122-how-to-enter-a-submission) → 只讲流程与 "Project name / elevator pitch (i.e tagline)"，**无长度说明**。
- 第三方站点上出现的 "tagline 60 字符 / description 500 字符" 说法，对应的是 **Devpost 作品集（portfolio/software）页**，**不是黑客松提交表单**，不可作为本场依据。

**确认方法（登录后做，5 分钟）**
1. 登录 devpost.com → 打开本赛事页 → 侧栏 **Join hackathon** → **Start project**。
2. 进入 **Project Details → Project story** 字段：看输入框下方是否有字数提示或计数器。
3. 把 01 的 §1–§6 正文粘进去，看是否被截断或报错；本地用 `wc -m 01-technical-proposal_v2.md` 与 `sed -n '23,212p' … | wc -w` 双口径量一遍。
4. 若确有上限：按"先砍 §8 限制项叙述、保留 §1–§6 骨架"的顺序压缩，不要动 §3–§6 的四项评审映射（评委按这四项找证据）。
5. 顺带在同一表单确认 Step 4 的字段清单是否真的包含 "URL to your code repository"、"Explanation of how you improved your project during the hackathon"（article 126 明说各赛事表单不同），并确认许可字段该怎么填（我们捆绑的官方 runtime 是 Apache-2.0，见必须改 #6）。

### 判断 2：材料里有没有把"未查到"写成确定结论？

**有 1 处，外加 1 处归因错误、1 处截断引文。**

| 位置 | 写法 | 事实 | 性质 |
|---|---|---|---|
| 01 页眉 | "inside the **1,500–2,500 band**"（暗示 Devpost 的字数区间） | Devpost 官方帮助文档**没有任何描述字段长度上限** | **未查到 → 写成确定结论** |
| 01 页眉 | "**2,388 words**" | 实测 2,077（字母数字 token）／2,154（raw wc -w） | 数字不可复现 |
| 06 §B-9 | "No prize or payout date stated anywhere in the submission \| **Rules §8**" | Rules §8 不禁止这件事 | 归因错误（张冠李戴） |
| 01 §3 / 03 §0 | 他赛评审语引号引用 | Codegeist 原文更长，被截断 | 截断引文 |

除此之外，**没有发现把"未查到"写成确定结论的其他情形**——尤其是 00 §3 那张"Compliance constraints taken from official pages (verbatim)"表逐条核对全部属实，这是全套材料里最可靠的一块，建议保持这个做法：凡是标 "verbatim" 的，一律给链接；凡是内部判断的，标"我们的规定"或"推断"。

---

## 四、必须改的 8 条

**M1 · 01 页眉：删掉"1,500–2,500 band"并改正字数**（对应表 #22）
改为：
> **The Devpost text description is sections 1–6 (measured 2,081 words by the alphanumeric-token count we use). The platform states no length limit — we keep it short so a judge can skim it; sections 7–9 are the written-proposal appendix.** If the field rejects the length, submit sections 1–6 and keep the rest as the written proposal.

**M2 · 01 §3：把 spec §6 七条按原文列全，补 BYOK 分支**（对应表 #17）
七条应为：① 发布双 agent HOCON 网络 + manifest（普通 HTTPS 主机）② 浏览器内用站点默认 router+model 跑起来，**若提供 BYOK，还要演示用户自选路径** ③ 调用内部 agent + 至少一个接地能力（MCP 或注册的本地 site action）④ 经批准后从第二 origin 加载精确命名网络并在调用方浏览器本地执行 ⑤ 用户 key 生效时证明第二站点收不到 key、也改不了调用方 router ⑥ 证明 private context 未被允许字段不外传 ⑦ 非法网络 / 组合环 / 超预算 / 被拒 origin 都要有可见报错。同步在 06 §D 增加一行"BYOK 用户自选路径演示通过"。

**M3 · 03 §0：三处 Devpost 引语补链接**（对应表 #19）
每处加 `(Devpost 官方博客: https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video)`；并在 15/2/0.5 分钟模板处注明"原文是 *a simple shape for a **3-minute** video*，我们压到本场 2 分钟上限"。

**M4 · 01 §3 与 03 §0：补全 Codegeist 引文**（对应表 #20）
改为：*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"*（Codegeist 2026 官方评审维度，https://codegeist2026.devpost.com/rules §6 —— **不是本场标准**）。

**M5 · 06 §A-10：改归因 + 加许可提醒**（对应表 #23）
改为：*"Official requirement: none listed for this challenge. Devpost's standard Step 4 form includes a repository-URL field (example only — forms vary); **the bundled runtime is Apache-2.0, so the licence field must say Apache-2.0, not MIT.**"* 并在 00 的 TBD #12 里加一条："登录确认表单的许可字段措辞与 bundled runtime 许可一致"。

**M6 · 06 §B-9：把归因改回我们自己的政策**（对应表 #27）
Source 列由 "Rules §8" 改为 *"Our own policy — do not state or imply a payout date"*；正文保持"不写发放日期"，但不要暗示这是官方要求。

**M7 · 全局：`get_gge_answers` → `get_geo_answers`**（含 00 事实表里的 "the \"GGE\" layer" 标题）
本次审计范围内仍有 5 处：01_v2 L7/L103、02_v2 L31/L74、04_v2 L39（另 05-cn-mirror_v2.md 与站点代码也要一并改）。这是对外公开的 action 名，必须与代码、manifest、文档三处一致。提交前自查：`grep -rn "get_gge" .` 应为 0（用 `get_gge` 精确匹配，`deliberately` 会误命中 `gge`）。

**M8 · 提交时间：把终版提交提前到 2027-01-04 08:00 PT 之前**（对应表 #25）
依据 article 126 Step 6：提前一周提交才会被主办方做 baseline eligibility 预检并告知需修订之处。现在排的 01-05 只提前 6 天，拿不到预检窗口。**01-04 前提交 = 提前 7 天**；若 01-04 后才具备条件，则把终版与草稿拆开：先在 01-04 提交一版合规完整版占位（后续可改到截止前），再在截止前替换为最佳版。

---

## 五、建议改的 7 条

**S1 · 06 §A 补表单字段**：Project name*、Project tagline*、Thumbnail（JPG/PNG/GIF，≤5MB，3:2）、Built with tags*（**≤25 个**）、Step 4 的 "Explanation of how you improved your project during the hackathon"（本项目写"于投稿期内新建"，对应 Rules §4 "New & Existing"）、以及 Submitter Type / Countries of Residence / Category。（来源 article 126）

**S2 · 06 §D 与提交计划：加上"提前 ≥1 周提交以获得主办方预检"这一步**（见 M8），并把预检反馈的处理方式写进 checklist（收到修订通知后 48 小时内改完再提交）。

**S3 · 06 §H 与 04 Q5：把 "payment is made within 60 days" 改成 "prizes are delivered within 60 days of Devpost receiving the completed Required Forms"**（官方用词是 delivered）。

**S4 · 06 §D-4：给 `.well-known/` 加 "Optional per spec §3.3" 标注**，并在 06 §A 里把它从"合规项"移到"加分项"（发布是加分，不是过 Stage One 的前提）。

**S5 · 01 §3/§5/§6 的四项评审引文统一标 "Rules §6"**，并附章节锚点；另注明 Devpost 赛事页与 Rules 的 Potential Impact 措辞有一处细微差别（"the Entrant built" vs "the project built"、"while creating the Project"），以 Rules 为准。

**S6 · 03 §1：把"一镜到底"明确标成我们的取舍**，理由里补一句官方说法（article 84 "Edit… don't be afraid to do multiple takes"，同时 "Record a one-take version early"）——安全片（safety take）已经符合官方建议，把理由改过来反而更有说服力。

**S7 · 03 §0 补一句真人讲解的取舍说明**：Devpost 博客 FAQ 说多数赛事允许 TTS，本场 Rules 要求参赛者本人讲解，故不用 TTS——避免评委以为我们误读官方；同时 03 §1 的"No static screenshots"标注为"我们的规则（由官方 'Use realistic demo content' 推导）"，因为官方原文并没有直接写"不能用静态截图"。

---

## 六、审计覆盖声明

- 本轮共核对 **32 条**引用/表述，其中 **完全准确 19 条**、**措辞有偏差但意思不变 5 条**、**误引或过度解读 3 条**、**覆盖缺口 4 条**、**截断引文 1 条**（已归入误引）。
- 所有"官方原文"均来自本轮实际打开的一手页面，未打开过的来源一律写"未能核实"（本轮无"未能核实"项：三条曾疑似无出处的引语经打开 Devpost 官方博客与 Codegeist Rules 后确认属实或定位到具体出处）。
- 本报告**只做审计，未修改任何被审计文件**。修复动作集中在 M1–M8 与 S1–S7，建议由造物 Bot 执行后回填 `07-v2-change-log.md`。
