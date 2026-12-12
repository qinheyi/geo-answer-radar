# GEO Answer Radar — v3 中文对照本（Eason 自用阅读 / 排练稿 · 不提交）

> **这是什么：** 这是 Eason 自己用的中文对照稿，对应 v3 这一整套英文文件，**不作为参赛材料提交**，也不上传 Devpost。
> **提交口径：** 按官方规则，所有提交材料必须为英文（*"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted."* — Rules §4，"Language Requirements"）——Devpost 上的文本描述、演示视频，以及答辩现场开口说的，全部是英文。本文件只服务 Eason 本人的阅读与排练。
> **权威版本：** 英文原稿为准。本中文文件与英文原稿如有任何出入，一律以英文原稿为准。
> **数字口径：** 本版数字已与 `data/metrics.json` 对齐（该文件由 `scripts/build_dataset.py` 生成，是唯一的数字真相来源；`data/README.md` §0 是它的可读版本）。本稿**没有改动任何英文文件**。
> **对应关系：** 一 ← `01_technical-proposal_v3.md`；二 ← `02_ppt-outline_v3.md`；三 ← `03_demo-video-script_v3.md`；四 ← `04_qa-answers_v3.md`；五 ← `06-submission-checklist_v3.md`；六 ← `07_v3-change-log.md`；七 ← `08-tbd-fill-sheet.md`。
> **占位符：** 英文原稿的 `TBD: real value` 在本文件中一律写作 `待填：真实数值`；原稿里具体的 TBD 描述（如 manifest 与网络 URL、evidence、decide 等）译成对应中文并保留原意。**本稿一个占位符也没有填写。**
> **官方引文：** 凡官方规则原文、官方博客原文与他赛评审原文，本文件都在中文旁边保留英文原句，方便逐字对照官网核验。
> **外部链接：** Devpost 官方博客《How to make a winning hackathon demo video》→ https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ；Codegeist 2026 规则 → https://codegeist2026.devpost.com/rules ；赛事页 → https://cognizant-agenticweb.devpost.com/ ；规则页 → /rules ；规范 → https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md
> **他赛引文标注：** "Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper or a single hardcoded demo path?" 出自 **Codegeist 2026 官方规则 §6**（https://codegeist2026.devpost.com/rules ）——**那是另一场黑客松的评审维度，只作参照，不是本场规则**。
> **角色口径：** 本稿里"五个角色"指的是**流程中的五个角色**；**实际发布的网络只有一个前置智能体 `geo_analyst`（manifest 里的 `front_man`）加三个只读工具**，不要在任何场合说成"四个内部 agent"。

---

## 一、参赛技术方案文档 v3（中文对照）

> 对应原文：`01_technical-proposal_v3.md`

### 文首信息块（中文对照）

> **项目（Project）：** GEO Answer Radar
> **一句话（One-liner）：** 一个开放的智能体化网站，任何其他智能体化网站都可以向它查询品牌洞察——针对任意产品问题，它返回 AI 助手是怎么回答的、引用了哪些品牌，以及这些回答背后可追溯的真实评论证据，并附带平台、原始帖子与时间戳溯源。
> **只读动作（Read-only actions）：** `get_citation_matrix`、`get_geo_answers`、`get_review_evidence`
> **赛事（Competition）：** Open Agentic Web Challenge（Cognizant，托管于 Devpost）。**官方截止时间：2027-01-11 8:00 am PT（16:00 UTC）。我们的目标提交时间：2027-01-04 8:00 PT**——至少提前一周，好让主办方跑一遍基线资格预检，并告诉我们哪些地方需要修改（Devpost 帮助文档 "Know Your Submission Steps"，第 6 步）。评审时间：2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT。
> **这份文档是什么（What this document is）：** 它既是 Devpost "text description"（文本描述）提交字段，也是书面技术方案。它用英文写成，是因为官方规则要求如此（"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted." — Rules §4，"Language Requirements"）。
> **长度（Length）：** 平台对描述字段没有给出长度上限，我们在 Devpost 帮助中心也没找到——第 122 与第 126 篇文章只是描述这个字段，没有字数或字符数上限——所以上限（若存在）以登录后表单的实际提示为准。**待填：登录确认字段上限。** 第 1–6 节是提交正文：**3,362 tokens**（同一切片的 raw `wc -w` 为 3,350），口径是「从 §1 标题到 §6 结束这一段的字母数字串（字母与数字连成的 token）」，不含本信息块与 §7 之后的内容；这也是清单与本对照稿引用的同一个数。第 7–9 节是书面方案附录。若字段因长度受限拒收，先压第 8 节的叙述，绝不动第 3–6 节——评委就是在那四节里找证据。
> **占位符（Placeholders）：** `待填：真实数值` 标记提交前必须实测或部署的产物。本文里每一个数字都是来自 `data/README.md` §0 的权威值，由 `scripts/build_dataset.py` 生成，并由项目自带的契约测试断言。**发送前必须解决每一个占位符。**
> **闸门（Gate）：** `06-submission-checklist_v3.md`；**占位符清单：** `08-tbd-fill-sheet.md`；**变更说明：** `07_v3-change-log.md`。

---

### 1. 问题，三句话（The problem, in three sentences）

如今 AI 助手同时替消费者和品牌方回答产品问题，但没有人能审计这些答案——因为一条 AI 答案到手就是一段散文，背后没有任何可用的溯源。品牌团队无法判断：答案里被点名的那个品牌，是否就是真实买家真正在讨论的品牌；而购物智能体也无法拿那条推荐"本应代表"的评论去核验这条推荐。GEO Answer Radar 把这一层审计能力发布为一个开放的智能体化网站：任何智能体站点都可以调用它，它返回助手的答案、它引用的品牌，以及这些引用背后的真实评论证据，并且每一条声明都带有平台、原始帖子与时间戳溯源。

---

### 2. 我们做了什么（What we built）

我们做了一个公开可访问的智能体化网站，它在两层数据集之上发布三个只读动作：一层是**助手答案层（assistant-answer layer）**，另一层是**真实评论证据层（real-review evidence layer）**。

**助手答案层（The assistant-answer layer）。** 我们把同一组 22 个关于蛋白粉与肌酸的消费者问题（功效、剂量、时机、安全性、副作用、生命周期、人群适配）问了五个中文 AI 助手——豆包 Doubao、元宝 Yuanbao、千问 Qianwen、文心一言 Wenxin Yiyan 与 DeepSeek——并在 110 组可能组合中收集到 **107 份答案记录与 107 份追问记录**；有三个槽位没有产出答案文件，它们在发布元数据里被标成 `missing`，而不是被补写。其中 85 份答案带有独立恢复出来的来源清单。这些答案总共引用了 **974 条来源条目**——869 条带链接，105 条只有标题（这 105 条全部来自元宝，它返回的是不带链接的引用标题）——对应 **497 个不同的来源链接、494 个不同的来源标题、173 个来源域名**。**107 份答案中有 37 份（35%）点名了至少一个品牌，29 份点名了两个或更多，22 个问题中有 21 个产生了品牌引用。** 这些答案是 **2026-08-16 至 2026-08-17**（北京时间）的一张快照。

**这 105 条是数据源的性质，不是我们丢了数据。** 只带标题的引用天生就没有域名，所以矩阵格直接在格面上标出来——一个可见的「without link」标记，而不是一个光秃秃的零——而这 105 条里有 87 条仍能从标题读出来源站点。两个数都公开发布：数据集 README 第 0 节的 `citation_entries_without_link` 与 `citation_entries_with_source_site`。

**真实评论证据层（The real-review evidence layer）。** 我们从 7,350 条评论记录中收集到 **7,114 条不重复的真实用户评论**，写在五个平台的 **160 个文档**上——淘宝 Taobao（33 个文档，4,584 条评论）、京东 JD（11 个文档，44 条评论）、小红书 Xiaohongshu（54 个文档，1,609 条评论）、知乎 Zhihu（54 个文档，829 条评论）与什么值得买 SMZDM（8 个文档，48 条评论）——其中 **157 个帖子带评论**。这份语料采集于 **2026-08-15**，是与答案层分开的、更早的一次采集；站点始终把两个日期分开显示，绝不把一个日期当成两个日期用。

**为什么京东是 231 条记录只贡献 44 条评论（Why JD contributes 44 comments from 231 records）。** 京东是这组平台里最薄的一个，而这个数字看起来偏小，直到你看到原因：同一条行内评论会在同一商品的多个 SKU 上重复出现，而我们每条评论只发布一次。231 条采集到的记录去重之后是 44 条不重复评论。我们用这种方式陈述，而不是引用更大的原始数字，因为已发布的语料里就是 44 条。

**两层合在一起产出什么（What the two layers together produce）。** 助手引用的品牌并不是真实买家讨论的品牌，而且这种错配是双向的。湃力维 Sparklevita 被 **17 份答案引用，而在我们持有的语料里没有任何评论覆盖**。诺特兰德 Nutrend 在 **35 条评论中被点名、被 5 份答案引用**——这是"被少引"的那一类。康比特 Comfit 被 **21 份答案引用，并在 13 个帖子中被 133 条评论点名**——这是"对齐"的那一类。有两个品牌在语料中被点名，却从未被任何助手引用：斯维诗 Swisse 与安利纽崔莱 Amway Nutrilite。核心论点是：**一条没有证据层支撑的 AI 答案，不是决策级（decision-grade）的**——而这个差距是可度量的，不是修辞。

**覆盖度是标出来的，不是零填充（Coverage is stated, not zero-filled）。** 24 个被引用品牌中有 12 个在我们持有的语料里没有任何用户评论。站点把这些品牌标为 **"no coverage"（无覆盖）**，而不是 0，因为诚实的说法是"我们持有的语料里没有这个品牌的评论"，而不是"这个品牌没有评论"。

**这 12 个里有 2 个是根词碰撞，而且我们拿得出证据。** 品牌被计数的条件是它的某个别名出现在评论里；被标记为属于另一个品牌的别名会被排除而不是计入，正因如此同一家品牌的国内与海外两个条目始终是两行。这 12 个里的两个，其根词确实出现在我们的语料中，但每次都是另一个含义，所以测得的 0 是实测值，而不是漏收：元素力的根词在 **5** 条评论里出现，讲的都是完全不同的概念（微量元素与多元素配方）；雀巢健康科学的根词在 **1** 条评论里出现，语境是非营养品类目的一次价格比较。这两种情况都记在品牌注册表的 `root_note` 字段里，而一次从原始语料独立复算能把已发布表格里的每个计数都复现出来。我们公开这套口径，因为"没有覆盖"只有在一审稿人能看到"为什么是 0"时才站得住。

#### 2.1 智能体网络，与那个能叫停的角色（The agent network, and the role that can veto）

发布的网络是一个前置智能体——`geo_analyst`，manifest 里的 `front_man`——配三个只读工具和一个渲染器。**五个角色**描述一个答案是怎么产生的，每一个都是真实实现，不是幻灯片上的说法：

| 角色 | 它在哪里 | 职责 |
|---|---|---|
| **前台（The Desk）**（`geo_analyst`，前置智能体） | `geo_radar.network.json` | 唯一与外部世界对话的智能体。它把访客的请求路由到正确的读取动作，给出答案，并且**不得**单独断言一条声明。 |
| **采集器（The Collector）** | 三个读取动作内部 | 拉取某个问题的候选评论记录与助手答案。 |
| **矩阵分析师（The Matrix Analyst）** | `get_citation_matrix` 内部 | 构建引用矩阵：哪个助手引用了哪个品牌，以及引用了多少次。 |
| **报告员（The Reporter）** | `render_cruse` | 把答案、矩阵与覆盖落差渲染成站点的图表与表格。 |
| **否决位（The Refuser）** | grounding 规则集，在工具里强制执行 | 那个能说"不"的角色。它拥有两条用户看得见的规则：一个品牌只有在工具结果把它列为"被引用"时才算**被引用**（助手只是口头点名一个品牌，报出来的是*被提及*，不是被引用）；一条没有可取回的原始帖子作为依据的声明，根本不会返回。 |

**否决位是一个访客能看懂的机制，而不是一个配置文件（The Refuser is a mechanism a visitor can watch, not a configuration file）。** 每一个答案都带着一个判定——`verified`、`refused`、`not covered`——而一次拒绝会说明原因，以及究竟需要什么才能回答它。这个判定随 API 数据载荷一起传递，因此调用方智能体学到的是"这条声明被拒绝了"，而不只是"它不存在"。第二项否决权在源头：在与任何其它源发生接触之前，对等策略会指明目标并要求批准，而被拒绝的源会产生一个可见的拒绝，而不是静默超时。

#### 2.2 数据可信度面板——把我们的证据做成界面（The data credibility panel — our evidence, shown as an interface）

证明一个实现是真实的，最快的方式是把自己的测量面公开出来。因此站点带有一个常驻的**数据可信度面板（data credibility panel）**，说明我们的数字意味着什么：

| 面板字段 | 它说明什么 |
|---|---|
| **快照日期（Snapshot dates）** | 两次独立采集，分开显示：答案 2026-08-16 至 2026-08-17，评论语料 2026-08-15。 |
| **覆盖度（Coverage）** | 22 个问题 · 5 个助手 · 收集到 107 / 110 份答案 · 三个缺失槽位被点名 · 107 份答案中有 37 份点名品牌 · 24 个被引用品牌 · 12 个品牌无评论覆盖。 |
| **语料（Corpus）** | 7,114 条不重复评论 · 去重前 7,350 条记录 · 160 个文档 · 157 个带评论的帖子 · 5 个平台，附各平台计数。 |
| **引用方法（Citation method）** | 什么算一次引用（某个品牌的别名出现在助手返回的某个来源标题里）、974 条条目如何按链接（无链接时按标题）在每个答案内去重、105 条只带标题因此没有域名，以及这 105 条中有 87 条指明了来源站点。 |
| **可复核的来源（Re-checkable sources）** | 494 个不同的来源标题与 173 个来源域名，带计数，每一条都能回链到原始帖子。 |
| **已知局限（Known limits）** | 京东 231 条记录只出 44 条不重复评论；基于别名的品牌匹配；一个品类、一个市场、一张快照。 |

本提交材料里的数字，就是这个面板展示的数字：评委可以打开它，读到我们自己数据集的确切账目，并复核我们说可复核的来源。

#### 2.3 架构与推理模式（Architecture and inference modes）

一个静态的开放智能体化 web 实现：一个已发布的纯数据智能体网络、一个加载它的浏览器运行时，以及一个人和其它智能体都会调用的交互界面。

- **智能体网络（纯数据）（Agent network, pure data）。** `geo_radar.network.json` 是已解析的网络文件——没有本地 include，没有环境变量替换——`geo_radar.hocon` 是它的源文件。manifest 指明网络、它的前置智能体，以及承载它的文件。
- **三个只读动作（Three read-only actions）。** `get_citation_matrix` 返回每个助手是怎么回答一个问题的、以及每个答案引用了哪些品牌；`get_geo_answers` 返回原始答案及其恢复出来的引用；`get_review_evidence` 返回给定品牌、声明或引用背后的真实评论证据，每条记录都带平台、原始帖子引用、时间戳与覆盖情况。
- **发现面（Discovery surface）。** `agent-manifest.json`、网络文件、`links.json` 与 `agent-mcp.json` 都以宽松 CORS 提供服务，因此另一个智能体化网站可以读取它们；`.well-known/nsdeploy.json` 与 `.well-known/nsdeploy-agent.json` 作为**可选**发现层发布——规范说明它们不是符合性的必需项，所以我们把它们当作额外赠送，而不是合规项。
- **三种推理模式，一个诚实的默认值（Three inference modes, one honest default）。** 网络与执行推理的服务无关：默认浏览器路径是在真实数据集上跑一个确定性的本地 stub，自带密钥（BYOK）路径让访客自己选路由器、模型与凭据，发布方出资路径则通过我们自控、带硬性花费上限与按 IP 限流的代理来服务访客。访客的密钥绝不会离开浏览器流向对等站点。线上 URL：**待填：真实数值。**
- **跨源组合（Cross-origin composition）。** 第二个智能体化网站可以在用户明确同意、并指明目标源之后，按名称加载我们的网络，并把它运行在调用方自己的浏览器里。对等站点 URL：**待填：真实数值。**

---

### 3. 评审标准：技术实现（Judging criterion: Technological Implementation）

> 官方措辞（Rules §6；Devpost 赛事页上这四条标准是略微精简的同文）：*"How well is the project built, and how effectively does it use the open agentic web specification?"*
> 中文：这个项目本身构建得如何，以及它多有效地使用了开放智能体化 web 规范？
>
> 这里对应的门槛，引自**另一场黑客松**已发布的评分表，**只作参照，不是本场规则**：*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper or a single hardcoded demo path?"*
> 中文：当它被测试时，这个应用是否像是一个真实、能工作、非平凡的实现，而不只是一个浅层的包装层或一条写死的演示路径？
> （Codegeist 2026 规则 §6 —— https://codegeist2026.devpost.com/rules ）被省略的那一半很关键：那份评分表比我们的实现更严，因为我们提供的是三种推理模式（本地 stub、BYOK、发布方出资），而不是一条写死的路径。

我们发布一个符合规范、公开可访问的 `.json`，描述该智能体网络及其能力；已解析的、纯数据的网络定义 JSON；`links.json`；以及一个可以运行该网络的浏览器 `runtime` 文件——这些公共文件都以宽松 CORS 提供服务，因此另一个源上的浏览器可以取到它们。部署路径：**待填：真实数值。**

我们完整演示规范要求的**七条互操作性检查**：

1. **从一个普通 HTTPS 网络主机发布一个双智能体网络与一份 manifest。** — 待填：manifest 与网络 URL。
2. **在浏览器里用站点发布的默认路由器与模型加载并运行该网络；因为我们提供 BYOK，我们还演示用户自选路径。** — 待填：证明用户自选的路由器、模型与凭据路径端到端跑通的证据。
3. **通过 MCP 或一个注册过的本地站点动作，调用一个内部智能体和至少一项可落地能力。** — 待填：证据。
4. **在用户批准后，从第二个源加载一个名称精确匹配的网络，并在调用方浏览器中本地运行它。** — 待填：证据。
5. **在用户 key 生效时，证明第二个站点既收不到它、也无法更改调用方的路由器。** — 待填：证据。
6. **证明私有上下文不会到达对等方，除非某个具名字段被显式允许。** — 待填：证据。
7. **让无效网络、组合循环、超预算请求与被拒绝的源都以可见错误停下来。** — 待填：证据。

**为什么我们在这里能拿分（Why we earn points here）。** 规范要求产物是可携带的数据、在浏览器里执行；而这个项目难的部分不是界面，而是证据层：107 份助手答案记录与跨五个平台的 7,114 条不重复真实评论，在不使用任何厂商分析 API 的前提下组装出来，并做成一个符合规范的、可查询的智能体网络。一个聊天机器人外壳可以展示同样的答案；但它没法把它们展示成跨源可携带的数据，同时强制执行密钥与私有上下文边界，带一条能拒绝声明的否决规则，以及一个把我们自己的局限也发布出来的产品内面板。

---

### 4. 评审标准：设计（Judging criterion: Design）

> 官方措辞（Rules §6）：*"Does the project deliver a complete, coherent product experience not just a technical proof of concept?"*
> 中文：这个项目是否交付了一段完整、连贯的产品体验，而不仅仅是一个技术概念验证？

这个产品是一段连贯的体验，服务两类受众——人类品牌分析师与调用方智能体——而两者从同样的三个动作里拿到同样的答案结构。

访客进来，问一个真实的产品问题，并排看到助手答案，看到引用了哪些品牌，下钻到某条引用背后的真实评论证据，看着一条无法落地的声明被拒绝，并读到可信度面板，明白我们的数字究竟覆盖了什么。这里没有死路：超出我们覆盖范围的问题会返回明确的 "not covered"（未覆盖）并说明原因，而不是给出一个自信的猜测；而在我们语料里没有评论的品牌会被如实标注，而不是当成 0。

**界面与智能体 API 之间的一致性（Consistency between interface and agent API）。** 界面渲染的每一个答案，就是动作返回的那一份数据载荷，带着相同的溯源字段与相同的判定，因此做视觉检查的评委和做程序化检查的集成者，看到的都不是"低配版的事实"。

**自证即界面（Self-evidence as an interface）。** 可信度面板不是一个文档页——它是产品表面的一部分，从每一个答案都可以到达，并且把我们自己的局限与自己的数字并排放在一起。面对一个关于品牌声明的产品，评审者的第一反应是"谁说的？"；这个产品在这个问题被问出来之前就回答了它。

**诚实的失败状态（Honest failure states）。** 没有落地依据的声明会被拒绝；跨源拉取由一个指明目标源的同意提示把关；无效输入、预算超支与被拒绝的源都会产生可见错误，而不是沉默。一个静态的、无 JavaScript 的报告页作为兜底，即使运行时加载失败，证据依然可达。实测的任务完成时间与引用矩阵延迟：**待填：真实数值。**

**演示展示的是东西在跑，而不是在录像（The demo shows the thing working, not a recording of it）。** 我们的演示视频是一段对已部署站点的单条连续屏幕录制，跑的是真实数据集——问题在镜头前现场输入，矩阵从实时数据里渲染出来，一次拒绝实时发生，BYOK 路径用主讲自己选的密钥跑一遍——因为看起来"非平凡"最快的方式，就是在镜头前真的非平凡。

---

### 5. 评审标准：潜在影响（Judging criterion: Potential Impact）

> 官方措辞（Rules §6）：*"Does the project make a credible, specific case for solving a real problem for a real audience and does the solution actually address it based on what's demonstrated? Does the project include any tools or services the Entrant built and shared with the community while creating the Project?"*
> 中文：这个项目是否为解决一个真实受众的真实问题提出了可信而具体的理由，并且解决方案是否基于所展示的内容真的解决了它？这个项目是否包含参赛者在创建项目过程中构建并与社区共享的工具或服务？

**受众是具体的（The audience is specific）。** 品牌侧的内容与 GEO 团队，以及越来越多地站在消费者与购买之间的购物智能体。他们共享同一个具体的痛点：他们把 AI 答案当作无法核验的散文消费。没有任何一个开放的、可被机器调用的来源能说出"助手就是这样回答问题 X 的，它们点名了这些品牌，而真实买家对这些品牌实际上是这样说的"。

**问题是真实的，方案在证据上回应了它（The problem is real and the solution addresses it, on evidence）。** 107 份助手答案中有 37 份点名了至少一个品牌，而这些引用与真实讨论在两个方向上都有分歧——湃力维 Sparklevita 在 17 份答案里被引用，却在我们持有的 7,114 条评论里没有任何覆盖；诺特兰德 Nutrend 在 35 条评论中被点名、只在 5 份答案里被引用；康比特 Comfit 在 21 份答案里被引用、被点名 133 次。一个只依据 AI 答案行动的品牌会行动在错误的品牌上；一个在没有证据的情况下复述答案的购物智能体，会推荐与它声称代表的评论相反的东西。

**我们与社区共享了什么（What we shared with the community）。** 我们发布的不只是演示，而是我们做出来的产物：22 问题 × 5 助手的答案与引用矩阵，以开放 JSON 发布；去标识化的多平台评论语料，带平台、原始帖子与时间戳溯源；数据集 README，含权威数字表与每一个指标背后的定义；去标识化配方与一份数据声明，描述抽样范围、采集窗口与许可；以及其它智能体化网站可以采纳的智能体网络、manifest 与证据 schema。我们还向官方的 agentic-websites 索引提交一个 pull request——这是规范仓库文档记载的站点上架机制——这样别的智能体站点能发现我们，而不是等着被找到。官方规则说，与社区共享的工具与服务"may be considered under the Potential Impact criterion"（可能在 Potential Impact 标准下被考虑），而这些正是我们在创建项目时构建的工具。仓库：**待填：真实数值**；索引 PR：**待填：真实数值**。

**评审期间的触达（Reach during judging）：** 查询或加载过我们网络的不同智能体或智能体化站点数量：**待填：真实数值。**

---

### 6. 评审标准：创意质量（Judging criterion: Quality of the Idea）

> 官方措辞（Rules §6）：*"Is this a creative, non-obvious use of an open agentic website and does the team show genuine understanding of the problem space?"*
> 中文：这是不是一个有创意、不显而易见的开放智能体化网站用法，并且团队是否展现了对问题空间真正的理解？

**不显然的那一步（The non-obvious move）。** 这个项目的显然版本是"一个关于我们自己品牌的聊天机器人"，而这种东西网上已经多到泛滥。我们做了相反的事：我们把 AI 答案当作*被审计的对象*，并把审计轨迹作为产品发布——一个"答案 + 引用矩阵"与真实评论做连接，以其它智能体可以在自己工作流里调用的智能体网络提供服务。开放智能体化 web 上有意思的智能体，不是那个回答购物者的；而是那个在购物者被影响之前先检查答案的——而那个检查者需要一个开放的、标准化的、机器可读的事实来源。

**对问题空间真正的理解（Genuine understanding of the problem space）。** 开放智能体化 web 不只是关于智能体互相调用；它也关于谁可以代表谁行动、以及带着什么样的可见性。所以我们的网络里有一个能说"不"的角色，而这个角色握有两项否决权：对无法对照原始帖子重新核验的声明的否决权，以及对未获批准的源的否决权。规范里的治理条款变成了产品特性，而不是合规负担：任何跨源拉取前先取得同意并指明目标源、私有上下文默认拒绝且只能由具名字段显式放行、失败即关闭（fail-closed）并给出可见错误、以及把溯源当作一等输出数据。一条没有可取回原始帖子的声明，根本不会返回。

**为什么这件事很难被浅薄地复制（Why this is hard to copy shallowly）。** 容易模仿的版本是一个搜索框后面挂一份静态 JSON 导出。真正的工作在那个连接上：把助手答案、它们的引用与恢复出来的来源标题，对齐到一份去标识化的多平台评论语料，然后把两边的分歧——两个方向都要，而且"无覆盖"要与 0 区分开——作为一等产品输出报出来。

---

### 7. 数据、溯源、隐私与许可（Data, provenance, privacy and licensing）

**我们采集了什么（What we collected）。** 只采集公开可见的用户生成内容，来自上面列出的五个平台，用运营者自己已登录的浏览器会话、并以刻意压低的请求速率采集；我们没有尝试绕过任何平台的反自动化控制，而且京东覆盖被明确标注为部分覆盖——11 个文档、231 条记录、44 条不重复评论。采集日期：答案 2026-08-16 至 2026-08-17，语料 2026-08-15。

**去标识化（De-identification）。** 我们不发布任何账号昵称、头像 URL、订单号、手机号或地址，也不发布任何精确到秒、可能重新识别发帖人的时间戳；时间戳被粗化但保留先后顺序，字段名在数据集 README 里有文档。发布的摘录是短的，带平台、原始帖子引用与时间戳——不是全文转载。

**命名（Naming）。** 品牌名会出现，因为这个产品的主张就是"助手点名了哪些品牌"；站点带有一份事实性／指称性使用声明（factual / nominative-use notice），指向每一个原始帖子。演示视频里对画面中的品牌名做了模糊处理，因为官方规则专门在视频提交这一项上限制第三方商标，而对站点本身没有施加同等限制。

**许可（Licensing）。** 随包发布的运行时是官方参考实现，采用 Apache License 2.0，因此提交表单上的许可字段必须填 Apache-2.0。项目许可：**待填：真实数值。**

---

### 8. 我们事先声明的局限（Limitations we state up front）

1. **京东是最薄的平台。** 11 个文档、231 条采集记录，去掉在多个 SKU 上重复的同一条行内评论后，是 44 条不重复评论。
2. **三个答案槽位缺失**，在 110 组可能组合里；它们在发布元数据里被标成 `missing`，而不是被补写。
3. **两个引用通道，不是一个。** 974 条引用条目里有 105 条只带标题——全部来自元宝——所以它们天然没有域名，而它们中有 87 条指明了来源站点。那 173 个域名只按 869 条带链接的条目计算。
4. **品牌匹配是基于别名的**，所以写法不同的别名会让某个品牌被低估；一次针对原始语料的独立审计手工重搜了每一个别名，发现了匹配器漏掉的两种写法，这改变了两个品牌的计数。
5. **覆盖度不是 0。** 12 个被引用品牌在我们持有的语料里没有评论覆盖；我们把它们标为 "no coverage"，从不报成 0。
6. **一个品类，一个市场，一张快照。** 蛋白粉与肌酸、中文助手、中文平台、两个采集日期。方法可以推广，这份数据集不行。
7. **助手层是一张快照。** 助手答案在版本与运行之间会漂移；我们的矩阵记录的是这五个助手在 2026-08-16 至 2026-08-17 之间说了什么，而发布的 JSON 里带着这些日期。

这七条局限都显示在产品的可信度面板里，所以用户看到数字的同一时刻也看到它们。

---

### 9. 下一步（What comes next）

- **扩大语料（Grow the corpus）**：在我们最薄的那些平台上，用同样的去标识化流水线与同样的有文档记录的采集窗口去扩充。
- **把引用矩阵变成活的（Make the citation matrix live）：** 按计划重新跑这 22 个问题对五个助手，并发布增量，让矩阵成为 GEO 团队的一条趋势线，而不是一次性的审计。
- **把 schema 作为共享组件开放（Open the schema as a shared component）**——一套其它智能体化网站可以采纳的证据与引用矩阵 schema，让"被助手引用"与"被评论证实"在整个 web 上变得可比较。
- **把发布方出资路径作为一种开放模式发布（Publish the publisher-funded path as an open pattern）**，包括官方托管指引要求的硬性花费上限与按 IP 限流，让任何团队都能安全地运行一个零密钥的智能体化站点。
- **在评审期内运营这个站点（Operate the site through the judging period）。** 它保持公开可访问、免费且不受限制，直到评审期在 2027-01-18 5:00 pm PT 结束，而仓库 README 把这项承诺写在采集日期与去标识化方法旁边。

四条官方标准各自在哪里被证明——幻灯片、视频时间戳与公开产物——在 `06-submission-checklist_v3.md` 第 I 节里有映射。

---

## 二、PPT 大纲 v3（中文对照）

> 对应原文：`02_ppt-outline_v3.md`

### 文首信息块（中文对照）

> **形式（Format）：** 18 页幻灯片，英文，用于现场讲演。v1 与 v2 保留作对照。
> **每页结构（Per slide）：** 标题、三个要点、一句口播。
> **评分项标签（Criterion tags）：** `TI` Technological Implementation（技术实现）· `D` Design（设计）· `PI` Potential Impact（潜在影响）· `QI` Quality of the Idea（创意质量）。标 **★** 的页面决定评委的第一印象。
> **v3 相对 v2 的变化：** 权威数字已更新（974 条引用条目、497 个链接、494 个标题、173 个域名、107 份答案中 37 份点名品牌、7,114 条不重复评论、160 个文档、157 个帖子）；第 8 页是新增的，列出规范的七条互操作性检查并带上 BYOK 分支；第 14 页现在承载 BYOK 证据与三种推理模式；角色页重新锚定到真正发布的网络（一个前置智能体 `geo_analyst` 加三个只读工具）；收尾页上的提交日期是提前的那个。
> **每一个数字都是权威值**——来自 `data/README.md` §0，由 `scripts/build_dataset.py` 生成，并由项目的契约测试断言。`待填：真实数值` 必须在讲演前解决。

---

### Slide 1 — GEO Answer Radar ★ (QI)

- 一句话说明问题：关于产品的 AI 答案是一段没有溯源的散文，因此没有人能审计它。
- 谁有这个问题：品牌侧的 GEO 团队，以及横在消费者与购买之间的购物智能体。
- 我们发布什么：助手是怎么回答的、引用了哪些品牌，以及这些引用背后的真实评论。

> **口播（EN）：** "Every AI answer about a product is unauditable prose. We publish the audit layer as an open agentic web site that any agentic site can call."
> **口播（中）：** "关于产品的每一条 AI 答案都是无法审计的散文。我们把这一层审计能力发布成一个开放的智能体化网站，任何智能体化网站都能调用它。"

### Slide 2 — 差距，用数字说话 ★ (QI, PI)

- 107 份助手答案中有 37 份（35%）点名了至少一个品牌；22 个问题中有 21 个产生了品牌引用。
- 湃力维 Sparklevita：在 17 份答案中被引用，在我们持有的 7,114 条评论里**没有任何评论覆盖**；诺特兰德 Nutrend：在 35 条评论中被点名，被 5 份答案引用。
- 康比特 Comfit：被 21 份答案引用，并在 13 个帖子中被 133 条评论点名——这是"对齐"的那一类。

> **口播（EN）：** "The brands assistants cite and the brands buyers discuss are not the same brands — and we can measure the difference."
> **口播（中）：** "助手引用的品牌和买家讨论的品牌不是同一批品牌——而且这个差距我们可以量出来。"

### Slide 3 — 我们做了什么 (D, TI)

- 两层：助手答案层（22 个问题 × 5 个助手）与真实评论证据层（7,114 条不重复评论、160 个文档、5 个平台）。
- 这些答案引用了 974 条来源条目——869 条带链接、105 条只有标题（元宝只给标题不给链接）——对应 497 个不同链接、494 个标题与 173 个域名；每个格子都在自己脸上说明缺了什么。
- 一个界面：三个只读动作——`get_citation_matrix`、`get_geo_answers`、`get_review_evidence`。

> **口播（EN）：** "We built a two-layer evidence service and published it as a browser-runnable agent network, not a dashboard."
> **口播（中）：** "我们做了一个两层的证据服务，并把它发布成可在浏览器里运行的智能体网络，而不是一个仪表盘。"

### Slide 4 — 那 22 个问题 (QI)

- 真实类别：功效与见效时间（2）、剂量（5）、安全与副作用（6）、人群适配（4）、生命周期（2）、实操与储存（3）。
- 安全类问题占主导："does creatine cause hair loss"（肌酸会导致脱发吗）、"is protein powder bad for the kidneys"（蛋白粉伤肾吗）、"is creatine a steroid"（肌酸是类固醇吗）。
- 每个发布的问题都配一份英文释义，供非中文读者阅读。

> **口播（EN）：** "The questions are the ones real buyers type, and safety questions are the majority — which is exactly where an unverifiable answer does the most damage."
> **口播（中）：** "这些问题就是真实买家会敲进去的问题，而安全类问题占多数——这正是一个无法核实的答案伤害最大的地方。"

### Slide 5 — 五个角色，以及一个能说"不"的 ★ (TI, QI)

- **前台（The Desk）**（`geo_analyst`，网络的前置智能体）——唯一与外部世界对话的智能体；它负责路由与作答，但不作断言。
- **采集器（The Collector）**——拉取候选评论与答案；**矩阵分析师（The Matrix Analyst）**——构建引用矩阵。
- **报告员（The Reporter）**（`render_cruse`）——渲染答案、矩阵与覆盖落差。
- **否决位（The Refuser）**——唯一能叫停一条声明、一个答案或一个源的角色。

> **口播（EN）：** "Five roles, one of which exists to say no — and you can watch it happen."
> **口播（中）：** "五个角色，其中一个的存在就是为了说「不」——而且你能亲眼看到它发生。"

### Slide 6 — 否决位：那个能说"不"的席位 ★ (TI, D, QI)

- 两项否决权：对无法对照原始帖子重新核验的声明，以及对未获批准的源。
- 一个品牌只有在工具结果把它列为"被引用"时才算**被引用**；助手只是口头点名一个品牌，报出来的是*被提及*，不是被引用。
- 每一个答案都带着一个判定——`verified`、`refused`、`not covered`——并附原因，而这个判定随 API 数据载荷一起传递。

> **口播（EN）：** "The Refuser can veto any claim and any origin — and every answer shows its verdict, with the reason."
> **口播（中）：** "否决位可以否决任何声明和任何源——而且每一个答案都展示它的判定，连同原因。"

### Slide 7 — 系统架构 (TI)

- 发布的网络是一个前置智能体加三个只读工具和一个渲染器；网络文件是已解析的纯数据，没有本地 include。
- manifest 指明网络、它的前置智能体与承载它的文件；对等 URL 约定让另一个站点能按名称加载它。
- 一种证据类型贯穿 UI、动作与 API，判定也包含在内。

> **口播（EN）：** "It is a composed agent graph, not a prompt with a search box — and one evidence type flows through the UI and the API."
> **口播（中）：** "它是一张组合出来的智能体图谱，不是一个外挂搜索框的提示词——而且一种证据类型贯穿 UI 与 API。"

### Slide 8 — 规范的七条互操作性检查 ★ (TI)

- ① 从一个普通 HTTPS 主机发布一个双智能体网络与一份 manifest · ② 在浏览器里用发布的默认路由器与模型运行它——**而且，因为我们提供 BYOK，还演示用户自选路径**。
- ③ 调用一个内部智能体与一项可落地能力 · ④ 获得批准后，从第二个源加载一个具名网络并在调用方浏览器里运行它。
- ⑤ 用户 key 生效时，第二个站点既收不到它，也无法更改调用方的路由器 · ⑥ 私有上下文除非具名字段被允许，否则始终保留。
- ⑦ 无效网络、组合循环、超预算请求与被拒绝的源都以可见错误停下来。

> **口播（EN）：** "These are the seven checks the specification asks for, we run all seven, and the BYOK branch is on camera."
> **口播（中）：** "这就是规范要求的七条检查，我们七条全跑，而且 BYOK 那条分支在镜头前。"

### Slide 9 — 证据与溯源模型 (TI, D)

- 每一条记录都带平台、原始帖子引用与时间戳；一条没有可取回来源的声明会被拒绝。
- 覆盖失败会返回明确的 "not covered"（未覆盖）；在我们语料里没有评论的品牌会被标注，绝不零填充。
- 时间戳被粗化以保护发帖人；昵称、头像、订单号、手机号与地址被移除。

> **口播（EN）：** "If we cannot re-check a claim against an original post, it does not come back."
> **口播（中）：** "如果我们无法对照原始帖子重新核验一条声明，它就不会被返回。"

### Slide 10 — 可信度面板：把我们的证据做成界面 ★ (TI, D, PI)

- 两个采集日期分开显示：答案 2026-08-16 至 2026-08-17，评论语料 2026-08-15。
- 覆盖度：22 个问题 · 5 个助手 · 107 / 110 份答案 · 37 份点名品牌 · 24 个被引用品牌 · 12 个无评论覆盖 · 7,114 条评论 · 160 个文档 · 157 个帖子。
- 方法与局限，**放在画面上而不是塞进页脚**：只带标题的引用在格面上带一个可见的「without link」标记，所以「4 sources · 0 domains」读起来是数据源的性质，不是我们丢了数据；京东 231 条记录去重后贡献 44 条评论。

> **口播（EN）：** "Our own accounting lives in the product: dates, coverage, method, and the limits — printed next to our numbers."
- **注释（本页脚注，不新增页）：** 12 个被标为 "no coverage" 的品牌里，有 2 个是根词碰撞——根词出现在我们的语料里，但每次都是另一个含义（元素力 5 条评论、雀巢健康科学 1 条非营养品类目的比价评论），记在注册表的 `root_note`。这个 0 是实测值，不是漏数。
> **口播（中）：** "我们自己的账目就住在产品里：日期、覆盖度、方法，以及局限——就印在我们的数字旁边。"

### Slide 11 — 三个动作 (TI, D)

- `get_citation_matrix`——每个助手是怎么回答一个问题的，以及每个答案引用了哪些品牌。
- `get_geo_answers`——原始助手答案，加上为那个问题恢复出来的引用。
- `get_review_evidence`——某个品牌、声明或引用背后的真实评论证据，带完整溯源与判定。

> **口播（EN）：** "Three read-only actions cover the matrix, the raw answers and the evidence, and they share one answer shape."
> **口播（中）：** "三个只读动作覆盖矩阵、原始答案与证据，而且它们共用同一种答案结构。"

### Slide 12 — 发现面 (TI)

- 以宽松 CORS 发布：`agent-manifest.json`、纯数据网络文件、`links.json`、`agent-mcp.json`。
- `.well-known/nsdeploy.json` 与 `.well-known/nsdeploy-agent.json` 作为**可选**发现层发布——不是符合性要求。
- 线上 URL：`待填：真实数值`。

> **口播（EN）：** "Any agentic site can read our manifest and load our network by name — that is the point of publishing it this way."
> **口播（中）：** "任何智能体化网站都能读我们的 manifest，并按名称加载我们的网络——这就是这样发布的意义所在。"

### Slide 13 — 跨源组合 ★ (TI)

- 第二个智能体化站点在明确同意、并指明目标源之后，加载我们的网络并在调用方浏览器里运行它。
- 对等方的 manifest 不能替换调用方的路由器；访客的密钥永远到不了对等站点。
- 私有上下文原地保留，除非某个具名字段被显式允许。

> **口播（EN）：** "Here is a different site loading our network inside its own browser — the consent names the destination, and the key never leaves."
> **口播（中）：** "这是一个不同的站点在它自己的浏览器里加载我们的网络——同意提示指明了目标，而密钥从不离开。"

### Slide 14 — 三种推理模式，以及镜头前的 BYOK 路径 ★ (TI, D)

- 网络与执行推理的服务无关：一个本地确定性 stub、一条自带密钥路径，以及一条带硬性花费上限的发布方出资路径。
- 因为我们提供 BYOK，我们在镜头前演示用户自选路径：访客挑选路由器、模型与凭据，而密钥留在浏览器里。
- 默认路由器与 BYOK 路由器是两个独立端点；无效网络、组合循环、超预算请求与被拒绝的源都会浮出错误。

> **口播（EN）：** "Three ways to run it — and here is the one the specification asks us to show, with my own key."
> **口播（中）：** "三种运行方式——这就是规范要求我们展示的那一种，用我自己的密钥。"

### Slide 15 — 设计：一个产品，两类受众 (D)

- 品牌分析师拿到一个可读的报告视图；智能体以程序方式拿到同一份数据载荷。
- 并排的助手答案、被引用的品牌、可下钻的证据，以及这个品类的覆盖落差。
- 一个静态、无 JavaScript 的报告页作为兜底，即使运行时加载失败，证据依然可达。

> **口播（EN）：** "A human and a calling agent get the same answer shape — the interface is not a lesser version of the API."
> **口播（中）：** "一个人和一个调用方智能体拿到的是同一种答案结构——界面不是 API 的低配版。"

### Slide 16 — 影响：具体的受众 (PI)

- 品牌侧的内容与 GEO 团队；站在消费者与购买之间的购物智能体。
- 没有证据层，品牌会行动在错误的品牌上，而购物智能体会推荐与它所引用的评论相反的东西。
- 评审期间的触达——查询或加载过我们网络的不同智能体或站点：`待填：真实数值`。

> **口播（EN）：** "Today a brand acting only on the AI answer would boost the wrong brand — we give both the brand and the shopping agent the missing half."
> **口播（中）：** "今天一个只依据 AI 答案行动的品牌，会去主推错误的品牌——我们把缺的那一半同时给了品牌方和购物智能体。"

### Slide 17 — 我们与社区共享了什么 (PI)

- 开放 JSON：答案与引用矩阵、7,114 条评论的语料（含溯源），以及带权威数字表的数据集 README。
- 开放组件：智能体网络、manifest、一套可复用的证据 schema——以及一个提给官方 agentic-websites 索引的 pull request，让别的智能体站点能找到我们。
- 去标识化配方、采集窗口与许可都随数据一起发布。

> **口播（EN）：** "We are not only shipping the demo — the matrix, the corpus and the schema are open, and we are putting ourselves in the official index."
> **口播（中）：** "我们交付的不只是演示——矩阵、语料与 schema 都是开放的，而且我们正把自己放进官方索引。"

### Slide 18 — 局限、下一步与收尾 ★ (PI, QI)

- 我们自己声明的局限：京东 11 个文档、44 条不重复评论，三个答案槽位缺失，基于别名的品牌匹配，12 个品牌无评论覆盖，一个品类、一个市场。
- 下一步：在我们薄弱的地方扩大语料，按计划重跑矩阵让它成为一条趋势线，并把 schema 作为共享标准开放。
- 我们在 **2027-01-04 08:00 PT** 提交，提前一周，好让主办方跑基线资格预检；站点保持公开且不受限制直到 **2027-01-18 5:00 pm PT**。站点：`待填：真实数值` · 仓库：`待填：真实数值` · 视频：`待填：真实数值`。

> **口播（EN）：** "Any agent can now ask how AI answered a product question — and get the real reviews behind the answer."
> **口播（中）：** "现在任何智能体都能问 AI 是怎么回答一个产品问题的——并拿到那个答案背后的真实评论。"

---

### 排练优先级（如果只排练四页）· Rehearsal priority (if you only rehearse four slides)

| 页 | 为什么它决定第一印象 | 必须无懈可击的部分 |
|---|---|---|
| 1 | 前 10 秒决定评委是否还在听 | 那句问题陈述与一句话简介，不要术语 |
| 2 | 唯一一个评委不可能在别处见过的发现 | 三个品牌案例，说成带分母的计数 |
| 8 | 把规范变成一张评委可以打勾的清单 | 七条检查，以及 BYOK 分支确实被演示过 |
| 18 | 评分前他们听到的最后一句话 | 一句话，加上屏幕上的两个日期与 URL |

### 与 2 分钟演示的对齐（让 deck 和视频在台上永不互相矛盾）· Alignment with the 2-minute demo

| 视频节拍 | 叠加口播的幻灯片 |
|---|---|
| 0:00–0:15 产品在跑，问题陈述 | 1 |
| 0:15–0:38 答案、溯源、引用矩阵 | 2, 3, 11 |
| 0:38–0:50 某条引用背后的真实评论 | 2, 9 |
| 0:50–1:10 否决位否决，可信度面板 | 6, 10, 15 |
| 1:10–1:26 发现机制，BYOK 路径 | 12, 14 |
| 1:26–1:34 跨源调用 | 13 |
| 1:34–1:58 它是怎么造的、开源、下一步 | 5, 7, 17, 18 |

---

## 三、2 分钟演示视频脚本 v3（中文对照）

> 对应原文：`03_demo-video-script_v3.md`

### 文首信息块（v3 变更 · 中文对照）

> **v3 变更：** 口播要重录，因为权威数字变了；新增一段 BYOK，因为规范的第二条互操作性检查要求我们演示用户自选路径；Devpost 的引语现在都带出处；我们自己的选择被标成我们自己的选择。v1 与 v2 原样保留作对照。
> **这个文件是 Eason 的制作文档，不是被提交的产物**——第 0 节与第 1 节是内部分析与录制规则；只有第 2 节是说出口的。

---

### 0. 为什么这个脚本是这个形状（Why this script is shaped the way it is）

**它必须满足的官方限制（Official constraints it must satisfy）**（Devpost "What to Submit" / Rules §4）：时长必须 **less than two (2) minutes**——*"Judges are not required to watch beyond two minutes"*（评委不必看到两分钟之后）；影像必须展示项目在 **web browser**（网页浏览器）中运行；必须包含 **the Entrant explaining the Project (not AI generated)**（参赛者本人讲解项目，非 AI 生成）；必须上传到 **YouTube** 并 **publicly visible**（公开可见）；不得包含第三方商标或未经许可的受版权保护的音乐。

**这里对应的评审门槛（The judging bar this answers to）。** 另一场黑客松的评分表把评委在看什么写得很清楚：*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper or a single hardcoded demo path?"*（当它被测试时，这个应用是否像是一个真实、能工作、非平凡的实现，而不只是一个浅层的包装层或一条写死的演示路径？）（Codegeist 2026 规则 §6 —— https://codegeist2026.devpost.com/rules ——**不是本场规则**，只作参照引用）。那句话的后半截比我们交付的更严：我们提供三种推理模式（本地确定性 stub、自带密钥路径、发布方出资路径），而不是一条写死的路径。一个包装层是拍不出"它在运行"的，所以本视频的中段就是已部署的站点，实时的，载着真实数据集。

**结构来自 Devpost 自己的演示指引（The structure, from Devpost's own demo guidance）。** *"Your demo video is often the first thing judges see, and sometimes the only thing."*（你的演示视频往往是评委看到的第一样东西，有时是唯一一样。）（Devpost 官方博客《How to make a winning hackathon demo video》—— https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ）同一篇文章给出的形状是 *"A simple shape for a 3-minute video: 15 seconds on the problem and who it's for, 2 minutes showing the app, 30 seconds on how you built it and what's next."*（3 分钟视频的一个简单形状：15 秒讲问题与面向谁，2 分钟展示应用，30 秒讲你怎么造的和下一步。）——那是一个 **3 分钟**的模板。本场赛事的上限是 2 分钟，所以形状保留、中段压缩：

| Devpost 模板（3 分钟版） | 本视频 | 为什么 |
|---|---|---|
| 15 s 问题与对象 | 0:00–0:15（15 s） | 原样保留 |
| 2 min 真实运行 | 0:15–1:34（79 s） | 压缩以适应官方 2 分钟上限 |
| 30 s 怎么造 + 下一步 | 1:34–1:58（24 s） | 原样保留 |

**产品必须在 10 秒内出现（The product must be visible inside 10 seconds）。** 录制以浏览器里打开的线上站点开场，光标已经停在输入框上，问题在镜头前输入，答案开始渲染——没有 logo，没有标题卡，没有启动屏。同一种失败模式，来自一次真实评审：*"Way too long."*（太长了。）——一个一分钟的开场却还没展示产品。

**口播字数预算（Narration budget）：**下面的脚本是 **252 个口播词**（第 4 段若用短版是 **232**）。按 150 词/分钟算是 **100.8 秒**口播，装进 **118 秒**的成片，总余量 **+17.2 秒**，而且**每一段的余量都不低于 1.0 秒**。第 3 节有逐段表与测算口径。

---

### 1. 录制规则（Recording rules）

| 规则 | 这是谁的规则 | 为什么 |
|---|---|---|
| **一条连续屏幕录制，段落之间不剪辑，不切到预录片段** | **我们自己的选择，不是官方规则。** Devpost 的博客明确写着 *"Edit… don't be afraid to do multiple takes"*（剪辑……不要害怕多拍几条），同一篇文章也建议尽早录一条一镜到底的版本作为兜底。我们保留一条不剪，是因为接片正是包装层被识破的方式；我们仍然先录那条兜底版。 | 我们的论证，加上官方那条安全版的建议 |
| **现场输入问题，光标可见** | 我们的规则，源自官方"用真实的演示内容"（*"Use realistic demo content"*）以及展示项目在浏览器里运行的要求 | 一条问"这个应用被测试时是否像真的"的评分项 |
| **镜头前用真实数据集——没有 mock 数据，没有 demo 模式** | 我们的规则；官方要求是视频要展示项目在运行 | 数据层是真的；只有 LLM 层有一个有文档记录的本地 stub |
| **展示真实延迟**——矩阵要渲染一会儿 | 我们的规则 | 一个瞬间渲染完的演示读起来像视频剪辑 |
| **不用静态截图，不用截图的图片** | **我们的规则**，源自官方用真实演示内容的建议；规则并没有字面禁止截图 | 这是包装层退而求其次会用的替代品 |
| **用自己的声音，不用音乐，不用第三方音频** | **本场赛事的规则。** 官方视频条目要求参赛者本人的讲解，并禁止未经许可的素材。注意 Devpost 博客的 FAQ 说多数黑客松可以用文字转语音——我们不用，因为本场要求参赛者本人讲解。 | Rules §4 与 Devpost "What to Submit" 那一条 |
| **镜头里的品牌名做模糊处理** | **我们自己的选择，有官方规则作为依据。** 商标限制写在视频提交条目里，而规则对站点内容没有施加同等限制，所以站点保留完整品牌名并附事实性／指称性使用声明，视频里则模糊掉。 | Devpost "What to Submit"，第 3 条 |
| **助手名称保持可读** | 我们的规则 | 它们是这份数据集的功能性标签 |
| **先录一条安全版（safety take）**——一遍不剪、不重录 | 与官方"尽早录一条一镜到底版本"的建议一致 | Devpost 博客，同一篇文章 |
| **镜头停在渲染出来的卡片上，不停在原始 JSON 上** | **我们自己的规则。** 工具结果现在渲染成卡片：问题行、英文结论行、五行对照表、折叠的「What each assistant answered」与来源链接；原始载荷在默认收起的「Tool call trace」里 | 评委该读的是答案，不是工具的线上格式 |
| **第 5 步那句必须是新会话的第一个问题** | **我们自己的规则，但被 mock 逼出来的。** mock 模式下 runtime 按注册顺序轮工具，第一个问题落到五助手对照，第二个落到下一个工具；之前问过别的就先点 **New chat** | 否则镜头拍到的是别的工具的输出，这一镜的意义就没了 |
| **发完等 3.5 秒，然后鼠标停在表格上别动** | 我们的规则，来自实测行为：mock 模式要跑三个工具卡片才出来，镜头要对准表，不能追着鼠标跑 | 卡片还在渲染时镜头就开始动，看起来像剪过 |
| **第 5 步只有一个终版画面——卡片** | 我们的规则。卡片本身就是产品界面；若当天卡片没渲染出来，兜底是同一页的 `q14` 矩阵行，绝不用截图 | 兜底也是真实产品界面，不是台本藏起来的替代物 |

**如果现场出了问题的兜底（Fallback if something breaks live）：**摄影机继续录，你口播你正在做什么（"this is the refusal state — the Refuser rejects the claim because no original post matches"——这就是拒绝状态——否决位拒绝了这条声明，因为没有原始帖子能匹配上）。一次诚实的失败比一次剪切更可信，而且它展示的是一个有真实状态的系统。

**录制前要做的那个决定（One decision to make before recording）：**站点的默认浏览器路径是在真实数据集上跑一个确定性的本地 stub。要么把站点按发布方出资路由器上线发布，这样镜头前的答案是一次真实的模型调用；要么保留 stub，并在口播里说明。两种都说得过去；什么都不说，说不过去。**待填：决定，并让口播与之匹配。**

---

### 2. 分镜表（Shot list）

#### 00:00 – 00:08 · 产品已经在跑（The product, already running）

**画面（Picture）：**浏览器已经打开在线上站点上。光标在问题输入框里。在镜头前输入一个真实问题——例如肌酸会导致脱发那个问题。答案开始渲染。

> **口播（EN）：** "This is GEO Answer Radar, running live, and I am typing a real question into it now."
> **口播（中）：** "这是 GEO Answer Radar，正在实时运行，我现在正在往里输入一个真实问题。"

#### 00:08 – 00:15 · 问题是什么，谁有这个问题（The problem and who has it）

**画面（Picture）：**屏幕上是带着溯源徽标的答案。指向其中一个徽标。

> **口播（EN）：** "Every AI assistant answers product questions, and nobody can check whether those answers are true."
> **口播（中）：** "每个 AI 助手都在回答产品问题，但没有人能检查这些答案对品牌方和买家来说是否属实。"

#### 00:15 – 00:26 · 答案与它的溯源（The answer and its provenance）

**画面（Picture）：**答案完全渲染出来。每一条声明都带一个徽标：平台、原始帖子、时间戳。点开一个徽标以打开来源。镜头停在渲染后的答案与徽标上——不要停在底层的原始 transcript JSON 上。

> **口播（EN）：** "The answer appears with provenance on every single claim — the platform, the original post, and the timestamp — and every badge links back to the source."
> **口播（中）：** "答案出现了，每一条声明都带溯源——平台、原始帖子、时间戳——而且每一个徽标都能回链到来源。"

#### 00:26 – 00:38 · 引用矩阵——一个问题，五个助手（The citation matrix — one question, five assistants）

**画面（Picture）：**在一个**新会话**里（如果之前问过别的，先点 **New chat**），在助手输入框里原样输入这句话：

```
肌酸一天吃多少？各 AI 助手引用了哪些品牌？
```

按**回车**（或点 **Send**），然后**等 3.5 秒**——mock 模式要跑三个工具卡片才出现。卡片出来后，**把鼠标停在表格上不动**，让镜头对着表。

**卡片从上到下会出现：**问题行 · 一行英文结论 · 五行对照表（Assistant / Cited brands / Sources / Domains）· 折叠的「What each assistant answered」区 · 一列可点的来源链接（search.xiaohe.cn、cnpp.cn、finance.yahoo.com…）。

**停留安排：**表格 **4 秒**（够读完五行）→ **下滚 2 秒**露出来源链接 → **回到表格**。

**元宝那一格必须自己能读懂。**它有来源却没有域名，因为元宝只给标题不给链接——这是数据源的性质，不是我们丢了数据——所以那一格要在格面上标出来（一个可见的「without link」标记），不能只写在脚注里。录之前先确认这个标记真的在画面上。

**口播（28 词，150 wpm 约 11 秒；按 210 wpm 正好 8 秒；必须压在 8 秒内就用短版）：**

> **口播（EN）：** "Same question, five assistants. Two of them cited a brand — Yuanbao cited four, Qianwen one. Doubao, Wenxin and DeepSeek cited nobody, even though DeepSeek pulled nineteen sources."
> **口播（中）：** "同一个问题，五个助手。其中两个点了品牌——Yuanbao 点了四个，Qianwen 一个。Doubao、Wenxin 和 DeepSeek 谁都没点，DeepSeek 还是拉了十九个来源。"

**短版（7 词，约 3 秒）：**

> **口播（EN）：** "One question, five assistants, two brands cited."
> **口播（中）：** "一个问题，五个助手，两个点了品牌。"

**镜头前不能讲错的三件事**
- **DeepSeek 是「引用了十九个来源但没引用任何品牌」，不是「没有来源」**；什么都没有的是 Wenxin（0 来源、0 品牌）。说成「其余三家没有来源」是错的，表格就在眼前。
- **计数可以念，品牌名不能念。** 官方商标限制针对影片，所以品牌名在画面上照旧打码；但「Yuanbao 引用了四个、Qianwen 一个」是计数，可以念出口。
- 卡片上真实的结论行是：*"2 of 5 assistants cited a brand: Yuanbao cited 4 (康比特, 湃力维, ON 奥普帝蒙, 诺特兰德); Qianwen cited 1 (康比特). Doubao, Wenxin Yiyan, DeepSeek cited none. 41 cited sources in total. Snapshot 2026-08-16."* 数字以屏幕为准；屏幕与这句话不一致时，以屏幕为准。
- **原始载荷不在画面上。**「Tool call trace — get_geo_answers（原始 JSON）」默认收起，最多展开一句带过："下面是完整的工具调用记录。"

**这一镜为什么长这样，留个记录：**runtime 的 mock 曾把工具结果截断到 1,200 字符，所以早先那版只露出一个助手加一大坨转义 JSON。现在 action 把对照与结论前置，页面把结果渲染成卡片。

#### 00:38 – 00:50 · 某条引用背后的真实评论（The real reviews behind a citation）

**画面（Picture）：**点一个被引用的品牌。真实评论证据连同平台与时间戳出现。然后展示该品牌的落差面板：被引用的答案数，对上点名它的评论数。

> **口播（EN）：** "Click the brand: the real reviews appear. Sparklevita: seventeen citations, no review coverage in seven thousand one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations."
> **口播（中）：** "点一个品牌，真实评论就出现了。Sparklevita：十七次引用，在我们七千一百一十四条评论里没有任何评论覆盖。Nutrend：三十五条评论点名它，五次引用。"

#### 00:50 – 01:00 · 否决位否决一条声明（The Refuser, vetoing a claim）

**画面（Picture）：**问一个语料无法落地的问题。响应可见地拒绝了，并给出原因。把拒绝画面整整留两秒。

> **口播（EN）：** "Now ask something we cannot ground, and the Refuser stops us and shows why. It can veto any claim in the network."
> **口播（中）：** "现在问一个我们无法落地的问题，否决位就拦下我们并说明原因。这个角色可以否决整个网络里的任何一条声明。"

#### 01:00 – 01:10 · 可信度面板（The credibility panel）

**画面（Picture）：**打开可信度面板。展示两个采集日期、覆盖度计数、引用方法说明、可复核的来源域名，以及局限——包括京东那一条。 231 → 44 的原因写在画面上（同一��内联评论在多个 SKU 上重复出现），数字念出来。

面板的覆盖度区会列出那 12 个 "no coverage" 品牌，其中 2 个带根词碰撞——根词出现在我们的语料里，但每次都是另一个含义（一个 5 条评论，另一个 1 条非营养品类目的比价评论），记在注册表的 `root_note`。**这一条只上画面、不念**——这一镜只剩 1.2 秒余量，不许再加词。

> **口播（EN）：** "The credibility panel: two capture dates, coverage, method. Some assistants return titles without links — the site marks those instead of hiding them."
> **口播（中）：** "这是可信度面板：日期、覆盖、口径。有些助手只给标题不给链接——我们把它标出来，而不是藏起来。京东的四十四条评论，来自二百三十一条记录。"

#### 01:10 – 01:18 · 机器可读的发现机制（Machine-readable discovery）

**画面（Picture）：**新标签页。打开 `agent-manifest.json`——**待填：真实数值**——然后打开一个 `.well-known/` 文件。滚动浏览网络名称与前置智能体。

> **口播（EN）：** "Any agentic site can find us: the manifest describes the network; the discovery files allow cross-origin reads."
> **口播（中）：** "任何智能体化网站都能找到我们：manifest 描述这个网络，网络是纯数据，发现文件允许跨源读取。"

#### 01:18 – 01:26 · BYOK 路径，用访客自己的密钥（The BYOK path, with the visitor's own key）

**画面（Picture）：**打开供应商设置，指向路由器与模型字段，把密钥粘贴进浏览器自己的存储——密钥从不离开浏览器。在这条路径上跑一个问题。

> **口播（EN）：** "The path the specification asks for: I bring my own key, and it never leaves the browser."
> **口播（中）：** "这就是规范要求的那条路径：我自带密钥，而且它从不离开这个浏览器。"

#### 01:26 – 01:34 · 另一个站点在调用我们（A different site calling us）

**画面（Picture）：**切到对等站点——**待填：真实数值**——另一个源。同意提示出现，指明目标源。点同意。结果渲染出来。快速展示网络面板。

> **口播（EN）：** "A different site, a different origin, loads our network after consent — and it runs in that page."
> **口播（中）：** "另一个站点，另一个源，在获得同意后加载我们的网络——而且它就跑在那个页面里。"

#### 01:34 – 01:58 · 它是怎么造的、什么是开放的、下一步是什么（How it is built, what is open, what is next）

**画面（Picture）：**回到站点。然后打开公开仓库——**待填：真实数值**——展示 README、数据集表、数据声明与许可。最后停在线上站点上，屏幕上同时有站点 URL 与仓库 URL。

> **口播（EN）：** "Under the hood: a front desk, a collector, a matrix analyst, a reporter, and one seat that can say no. Everything is open source — the network, the manifest, the matrix, the corpus. Next we re-run this on a schedule, so the matrix becomes a trend line."
> **口播（中）：** "底下是这样：一个前台、一个采集器、一个矩阵分析师、一个报告员，还有一个能说「不」的席位。一切都是开源的——网络、manifest、矩阵、语料。下一步我们按计划重跑一遍，让矩阵变成一条趋势线。"

---

### 3. 时长与词数表（Timing and word budget）

| 段落 | 时长 | 累计 | 口播词数 | 150 wpm 需时 | 余量 | 评委看到什么 |
|---|---|---|---|---|---|---|
| 产品已经在跑 | 8 s | 0:08 | 17 | 6.8 s | +1.2 s | 已部署的站点，问题现场输入 |
| 问题与对象 | 7 s | 0:15 | 15 | 6.0 s | +1.0 s | 带着溯源徽标的答案 |
| 答案 + 溯源 | 11 s | 0:26 | 25 | 10.0 s | +1.0 s | 徽标回链到来源 |
| 引用矩阵 | 12 s | 0:38 | 27 —— 短版 7 词 | 10.8 s（2.8 s） | +1.2 s（+9.2 s） | 卡片：问题行、英文结论行、五行对照表、来源链接 |
| 某条引用背后的评论 | 12 s | 0:50 | 27 | 10.8 s | +1.2 s | 真实证据、双向落差 |
| 否决位否决 | 10 s | 1:00 | 22 | 8.8 s | +1.2 s | 一次带原因的现场拒绝 |
| 可信度面板 | 10 s | 1:10 | 22 | 8.8 s | +1.2 s | 两个采集日期、我们自己的账目、只给标题那句 |
| 机器可读的发现机制 | 8 s | 1:18 | 17 | 6.8 s | +1.2 s | manifest 与 .well-known |
| BYOK 路径 | 8 s | 1:26 | 17 | 6.8 s | +1.2 s | 镜头前选定的密钥，留在浏览器里 |
| 另一个站点调用我们 | 8 s | 1:34 | 17 | 6.8 s | +1.2 s | 同意提示、对等站点上的结果 |
| 怎么造 + 开放 + 下一步 | 24 s | 1:58 | 46 | 18.4 s | +5.6 s | 具名角色、仓库、路线图 |
| **合计** | **118 s** | | **252**（短版 232） | **100.8 s** | **+17.2 s** | 比 2 分钟上限少 2 s |

**测算口径。** 一个词 = 0.4 秒，即 150 词/分钟——这个脚本就是按这个语速写的。每段余量 = 该段时长 − 该段口播词数 × 0.4 秒。**验收口径是每一段都留至少 1.0 秒余量**，这样一次停顿或一个念慢的词都不会把视频顶出官方两分钟上限。最紧的是「问题与对象」与「答案 + 溯源」，正好 +1.0 秒；其余更宽。

**第 4 段的短版。** 如果当天卡片慢，用 7 词那句——「One question, five assistants, two brands cited.」——只要 2.8 秒，那一段还剩 +9.2 秒余量，够你起手更从容或再看一眼表格。**短版是替换长版，不是追加。**

**唯一一处必须刻意卡时间的重叠。** 3.5 秒渲染等待落在引用矩阵这一段里。把开头半句——「Same question, five assistants.」——压在那段等待上念，后半句落在卡片上。这就是 10.8 秒的口播能塞进 12 秒镜头的原因。

### 4. 上传前最终检查表（Final checklist before upload）

- [ ] 视频以跑起来的站点开场，产品在 00:08 之前可见。
- [ ] 问题是镜头前输入的；光标可见；答案渲染出来之前不剪。
- [ ] 镜头上的数据集是真实数据集——没有 mock 数据，没有静态截图。
- [ ] 00:50 处的那次拒绝来自真实系统。
- [ ] 可信度面板展示的是真实数字、两个采集日期与京东那一条说明。
- [ ] `agent-manifest.json` 与 `.well-known/` 那个文件是从线上 URL 打开的。
- [ ] BYOK 那段真的跑在访客自带的密钥上，而且密钥没有出现在画面里。
- [ ] 对等站点调用是在真实的第二个源上，同意提示可见两秒。
- [ ] 镜头里品牌名做模糊处理；助手名称保持可读。
- [ ] **按 150 词/分钟把整段读一遍，全程 ≤ 115 秒**（含停顿）——这是时间预算的验收闸门，比成片少一秒、比官方上限少五秒。
- [ ] 用秒表实测口播通读：含停顿总时长低于 118 s。
- [ ] `ffprobe` 或 YouTube 的裁剪滑块确认成片时长 ≤ 1:58。
- [ ] 已上传到 YouTube 并设为 **public（公开）**，之后链接才贴进 Devpost 表单。
- [ ] 安全版（不剪、不重录）已导出并保留作为兜底。

---

## 四、答辩问答 15 题 v3（中文对照）

> 对应原文：`04_qa-answers_v3.md`

### 文首信息块（中文对照）

> **用法：** 四个类别，每个答案大约 30 秒讲完。下面的要点是节拍，不是逐字稿——把它们说成一小段话。"可能追问"是通常紧跟着来的问题，附一个你可以立刻用上的简短回答。
> **这个文件是 Eason 的准备文档，不是被提交的产物。** 标着"a note for us"（给我们自己的备注）的段落和末尾那份清单是给自己的指令——不要念出来。
> **每一个数字都是权威值**——来自 `data/README.md` §0。凡是还没有实测的，就是 `待填：真实数值`，必须填上，不能临场编。
> **评委（官方页面）：** Babak Hodjat（Cognizant 首席 AI 官）、Ramesh Raskar（MIT Research 教授、Project NANDA 创始人）、Risto Miikkulainen（UT Austin 计算机科学教授）。

---

### A. 技术细节（Technical detail，5 题）

#### Q1. 这只是一个浅层的包装层吗？我怎么判断？

- 三件事把它与包装层区分开，而且这三件事在公开站点上都看得见，不只是在仓库里。
- 第一，**这个网络是可携带的数据**：一个前置智能体加三个只读工具和一个渲染器，由浏览器运行时加载并执行，所以另一个站点可以自己跑它。
- 第二，**否决位能否决**一条无法对照原始帖子重新核验的声明，而且拒绝是实时展示的，附原因。
- 第三，**证据层是真实且被核对过的**：107 份助手答案记录与跨五个平台的 7,114 条不重复真实评论，账目印在产品的可信度面板里。
- **可能追问——"那你就给我们看它跑起来。"** 演示视频是对已部署站点的一段连续录制，用的是真实数据集：问题在镜头前输入，矩阵从实时数据渲染出来，一次拒绝实时发生，BYOK 路径用镜头前选的密钥跑一遍。里面没有一张静图。

#### Q2. 这个智能体网络到底是什么？它跟普通 API 有什么不同？

- 这个网络是一个前置智能体——`geo_analyst`，manifest 里的 `front_man`——加三个只读工具和一个渲染器，以已解析的纯数据 JSON 发布：没有本地 include，没有环境变量替换。
- 运行时加载那份数据并执行它；页面本身不持有写死的图谱。
- 三个动作把它暴露出来——`get_citation_matrix`、`get_geo_answers`、`get_review_evidence`——而且三者返回同一种证据对象，包含判定。
- **可能追问——"所以这不就是多绕几步的 REST？"** 不是：这个 API 是一个网络的视图，而那个网络可以被*调用方的浏览器*在另一个源上加载并运行。传出去的是网络，不是端点。

#### Q3. 谁有权让你们的系统停止作出声明？

- 一个角色：否决位。它握有两项否决权——对无法对照可取回的原始帖子重新核验的声明的否决权，以及对未获对等策略批准的源的否决权。
- 它不是一个配置文件：每个答案都展示它的判定——`verified`、`refused`、`not covered`——而一次拒绝会说明原因，以及究竟需要什么才能回答这个问题。
- 它还把*被引用*与*被提及*分开：只有当工具结果把某个品牌列为被引用时，它才算被引用，所以助手在散文里点名一个品牌，永远不会变成一次引用。
- **可能追问——"拒绝算不算 agent 的一种失败？"** 对一个证据服务来说，当不存在证据时，拒绝就是正确答案。我们宁愿返回一个缺口，也不愿返回一个无法核验的声明。

#### Q4. 数据从哪来？我能自己复核吗？

- 两层，都是我们自己的：22 个产品问题问了五个中文助手——110 组可能组合中拿到 107 份答案与 107 份追问，其中 85 份带有独立恢复出来的来源清单——以及从 7,350 条采集记录里得到的、跨五个平台的 7,114 条不重复真实用户评论：淘宝 33 个文档、4,584 条评论，京东 11 个文档、44 条评论，小红书 54 个文档、1,609 条评论，知乎 54 个文档、829 条评论，什么值得买 8 个文档、48 条评论；共 160 个文档，其中 157 个带评论。
- 产品里的可信度面板把两个采集日期分开说明——答案 2026-08-16 至 2026-08-17，语料 2026-08-15——还有覆盖度、引用方法、494 个不同的来源标题与 173 个来源域名，以及我们已知的局限，这样评审者是审计我们的账目，而不是相信它。
- **可能追问——"我能自己跑一遍吗？"** 问题集与矩阵都已发布，所以任何人都可以拿同样的 22 个问题去问同样的五个助手并比对结果；语料也带溯源发布，所以单条记录都能被核对。

#### Q5. 演示为什么不到两分钟？我是不是漏看了什么？

- 官方规则把它限制在两分钟，并说评委不必看到那之后，所以我们把预算花在最难看假的东西上：已部署站点跑着真实数据集。
- 结构是刻意设计的——产品在十秒内上屏，问题在十五秒内讲完，中段是连续的真实运行，其中包括规范要求的 BYOK 分支，最后一段覆盖角色、开放产物与下一步。
- **可能追问——"我能看更多吗？"** 可以——站点、仓库与已发布的数据都是公开且不受限制的，站点会一直开到评审期结束。
- **给我们自己的备注（A note for us）：**永远不要给出奖金到账日期。规则是这么管的——Required Forms 在发出后 10 个工作日内交回，奖金在 Devpost 收到表单后 60 天内*交付*，税务表格与跨境成本由获奖者自己承担。这是我们的政策，不是官方禁止。

---

### B. 互操作性与安全（Interoperability and security，4 题）

#### Q6. 跨源组合是怎么保证安全的？

- 任何事情发生之前，都有一个明确指出目标源的同意提示；授权只对该源、本次会话有效，跳转到另一个源就是新的目标，需要重新授权。
- 对等的网络定义被当作**不可信输入**交给调用方的模型——schema 校验与沙箱不是信任，而调用方的否决位可以拒绝整次调用。
- 对等代码（如果有声明 bundle）在 Web Worker 里隔离运行，并在提供时校验完整性摘要。
- **可能追问——"如果对等方的 manifest 想改你的路由器或读用户的密钥呢？"** 它做不到。对等方继承调用方当前激活的路由器，它的 manifest 不能替换它；对等 manifest 里的路由器元数据只是信息性的，不能覆盖调用方的推理路径。

#### Q7. 跨站点边界时，私有上下文怎么处理？

- 私有上下文默认拒绝，只有在某个具名字段被显式允许时才通过，而且权限绑定到某个具体的目标网络身份，而不是整个域名——同一个源上的两个网络各自保持独立的信任策略。
- 委托出去的请求文本是目标网络的普通输入，不按私有上下文过滤。
- **可能追问——"所以对等方能看到我的问题？"** 它看得到请求文本和你显式允许的字段。你的密钥、你其它的私有上下文、你没有点名的东西，都看不到。

#### Q8. 访客的 API 密钥怎么保证安全？

- 密钥留在调用方浏览器里，只附加到发往所选路由器的模型请求上。它绝不会被放进 URL、manifest、网络文件、提示词、动作参数、追踪、分析或发往对等站点的请求。
- 因为我们提供 BYOK，规范要求我们演示用户自选路径——我们在演示里用镜头演示：密钥进入浏览器，然后从不离开它。
- 我们还提供一条本地确定性路径和一条带硬性花费上限与按 IP 限流的发布方出资路径，所以多数访客根本不需要持有密钥。
- **可能追问——"它存在哪儿？"** 存在按源隔离的本地存储里，用户可以删除。我们公开的诚实保留意见是：BYOK 把日常的凭据保管从发布方的服务器上移走了，但它并不能把密钥与调用方源上运行的其他 JavaScript 隔离开。

#### Q9. 你们的站点是公开的、基于抓取的。隐私与限流口径是什么？

- 我们只采集公开可见的内容，以刻意压低的请求速率，用运营者自己的浏览器会话；我们不尝试绕过反自动化控制，而且京东覆盖被刻意留为部分覆盖，而不是去压一个我们自己都不舒服的速率。
- 京东是看起来最小的平台，这一点值得解释：231 条采集记录去重后是 44 条不重复评论，因为同一条行内评论会在一个商品的多个 SKU 上重复出现，而我们每条评论只发布一次。
- 发布的记录不带昵称、头像 URL、订单号、手机号或地址，时间戳被粗化但保留顺序，所以发帖人无法从我们的数据里被重新识别。
- **可能追问——"44 条是不是太少，撑不起一个结论？"** 它确实不足以刻画京东——我们也这么说。我们关于品牌的结论只在我们持有的语料范围内，而我们持有零条评论的品牌被标为 "no coverage"，而不是被计成 0。

---

### C. 影响（Impact，3 题）

#### Q10. 用户是谁？他们拿这个做什么决定？

- 品牌侧的内容与 GEO 团队决定要谈什么，以及购物智能体决定要不要推荐某个品牌——两者都需要知道关于产品的 AI 答案是否与真实买家说过的话一致。
- 得到的不是"一条 AI 答案"；而是答案本身、它点名的品牌、这些品牌背后的评论、两者之间的分歧，以及否决位的判定。
- **可能追问——"谁来付钱？"** 站点对任何人——人或智能体——都是免费公开的；资金路径是一条带硬性上限的发布方出资推理代理，这也是我们发布出来供别人复制的模式。

#### Q11. 这个问题值得解决的真实证据是什么？

- 我们 107 份助手答案中有 37 份（35%）点名了至少一个品牌，22 个问题中有 21 个产生了品牌引用——所以这种行为是普遍的，不是孤例。
- 引用与真实讨论在两个方向上都分歧：Sparklevita 在 17 份答案里被引用，在我们持有的 7,114 条评论里没有任何覆盖；Nutrend 在 35 条评论里被点名、在 5 份答案里被引用；Comfit 在 21 份答案里被引用、被点名 133 次。
- 两个品牌在语料里被点名，却从未被任何助手引用——Swisse 与 Amway Nutrilite——这是从另一侧看到的同一个错配。
- **可能追问——"缺失覆盖会不会只是抽样造成的假象？"** 可能是，我们也这么说：我们的结论只在我们持有的语料范围内，12 个被引用品牌被标为 "no coverage" 而不是 0，而另一个方向上的 Nutrend 落差不是由覆盖稀薄解释的。

#### Q12. 你们为社区做了什么？评委去看的时候站点还在线吗？

- 为社区做的：其它智能体化网站可以采纳的智能体网络、manifest 与一套可复用的证据 schema；以开放 JSON 发布的答案与引用矩阵；带平台、原始帖子与时间戳溯源的 7,114 条评论去标识化语料；含权威数字表与每一个指标定义的数据集 README；去标识化配方与数据声明；以及一个提给官方 agentic-websites 索引的 pull request，让别的智能体化网站能找到我们。
- 关于可用性：站点是公开、免费且不受限制的，并保持到评审期在 2027-01-18 5:00 pm PT 结束。这项承诺写在仓库 README 里，就在采集日期与去标识化方法旁边。
- **可能追问——"如果评审期间它挂了呢？"** 语料与矩阵是已发布的开放数据，比站点活得久；唯一的在线依赖是那条推理代理，它有硬性花费上限与按 IP 限流，而且站点有一个静态的无 JavaScript 兜底页。

---

### D. 原创性与数据合规（Originality and data compliance，3 题）

#### Q13. 这不就是官方示例站换个内容吗？

- 官方示例是单一域名的预订或点单数据。我们发布的是跨平台的证据层：22 个问题 × 5 个助手，连接到来自五个平台的 7,114 条真实评论，并产出品牌级落差分析与一套一等输出的拒绝机制。
- 难的部分是那个连接、那条落地规则与那种治理行为，而不是界面；没有任何官方示例覆盖"助手答案审计"或"引用与现实的背离"。
- **可能追问——"这里面多少是官方运行时？"** 运行时与构建工具来自官方的开源参考实现，用它自己的许可；网络设计、数据、动作、否决位与证据 schema 是我们的。

#### Q14. 抓来的数据发布合法吗？品牌名有问题吗？

- 我们只发布公开可见的用户生成内容，已去标识化，以短摘录形式发布，带平台、原始帖子引用与时间戳——不是全文转载——并配一份描述抽样范围、采集窗口与许可的数据声明，项目的许可也在仓库里写明。
- 品牌名会出现，因为这个产品的主张恰恰就是助手点名了哪些品牌；那是事实性的、指称性的引用，而且站点链接到每一个原始帖子。
- 在演示视频里我们对品牌名做模糊处理，因为官方的商标限制写在视频提交条目里，而规则对站点自身内容没有施加同等限制。
- **可能追问——"如果某个品牌提出异议？"** 每一次引用都指向该平台自己的页面，所以把某个品牌从我们的索引里移除，只是移除一个指向已存在页面的链接；而且我们在数据声明里发布了下架通道。

#### Q15. 这里真正新的东西是什么？凭什么该相信你们的数字？

- 我们把 AI 答案当作被审计的对象，并把审计轨迹作为产品发布：答案、被引用的品牌、恢复出来的引用与真实评论证据，每一条声明都带溯源与判定，可被其它智能体调用。
- 关于信任：这些数字不是在提交表单里断言出来的。它们由一个脚本生成，写进数据集的元数据，被项目自带的契约测试逐条断言，并显示在产品的可信度面板里，紧挨着产生它们的方法与限定它们的局限。评委可以读我们的账目，并复核我们说可复核的来源。
- **可能追问——"这个发现是新的，还是别人已经发表过？"** 具体数字是我们自己的、是在我们自己的数据上新测的；方法对任何人都可用，这正是我们发布矩阵、语料与 schema、而不是把它们留在手里的原因。

---

### 我们不能给出的答案（Answers we must not give）

- 不许临场编数字。如果某个数字既不是权威值、也没有实测，就说："I have that as `待填：真实数值` — I would rather check than guess."（这个数字我记的是 `待填：真实数值`——我宁愿去查，而不是猜。）这个回答的代价比一个错的答案小。
- 不许声称我们没有的覆盖度："我们持有来自 160 个文档的 7,114 条评论"是安全的；"我们分析了全部评论"不安全。
- 不许零填充。一个在我们语料里没有评论的品牌是**无覆盖**，不是 0。
- 不许声称数据集可以推广：一个品类，一个市场，两个采集日期。
- 不许绝对化的安全声明：密钥永不到达对等站点、私有上下文不经点名不通过——我们不能说密钥与调用方源上的所有 JavaScript 隔离。
- 不许承诺奖金或到账时间，也不要提任何到账日期。规则是这么管的：Required Forms 在 10 个工作日内交回，奖金在 Devpost 收到表单后 60 天内*交付*，税务表格与跨境成本由获奖者承担。

---

## 五、提交清单 v3（中文对照）

> 对应原文：`06-submission-checklist_v3.md`

### 文首信息块（中文对照）

> `01_technical-proposal_v3.md` 的配套文件。**这是一份内部工作文档，不是被提交的产物。** 每一个 `待填：真实数值` 都必须在 Devpost 表单提交前解决；汇总的占位符清单是 `08-tbd-fill-sheet.md`。
> **归属规则（Attribution rule）：**凡标着"verbatim"（逐字引用）的内容都带官方链接；凡是属于我们自己的政策或推断，都标成我们的。永远不要把我们自设的规则说成主办方的规则。

### A. 提交材料（Submission artifacts，Devpost "What to Submit" / Rules §4）

| # | 材料 | 官方要求 | 值 / 链接 | 完成 |
|---|---|---|---|---|
| 1 | 公开的智能体化站点 URL | 必交 | `待填：真实数值` | ☐ |
| 2 | 描述该智能体网络及其能力的、符合规范的公开 `.json` | 必交 | `待填：真实数值` | ☐ |
| 3 | 可以运行该网络的浏览器 `runtime` 文件 | 必交 | `待填：真实数值` | ☐ |
| 4 | 供用户或智能体与该网络交互的界面 | 必交 | `待填：真实数值` | ☐ |
| 5 | 用于配置 LLM 与密钥的可选界面 | 可选 | `待填：真实数值` | ☐ |
| 6 | 能与站点交互、并能被其它智能体化站点调用的网络 | 必交 | `待填：真实数值` | ☐ |
| 7 | 文本描述 | 必交 | `01_technical-proposal_v3.md` §1–§6 | ☐ |
| 8 | 演示视频——不超过 2 分钟、浏览器影像、参赛者本人旁白、YouTube 公开 | 必交 | `待填：真实数值` | ☐ |
| 9 | 一张或多张截图 | 必交 | `待填：真实数值` | ☐ |
| 10 | 公开源码仓库 | **本场赛事官方没有列出这一项。** Devpost 标准表单第 4 步里有一个仓库 URL 字段，但那是一个示例字段，各表单不同。我们无论如何都发布仓库。 | `待填：真实数值` | ☐ |
| 11 | Otari 账号邮箱 + 遇到的一个 Otari 问题 | 仅在使用 Otari 时适用。**我们的 LLM 路由是 GLM / MiniMax / OpenRouter——不使用 Otari，所以这一行不适用。** | 不适用 | ☐ |
| 12 | 描述并链接已共享的社区工具 | 可选；规则说这些"may be considered under the Potential Impact criterion"（可能在 Potential Impact 标准下被考虑） | `待填：真实数值` | ☐ |
| 13 | 提给官方 agentic-websites 索引的 pull request | 可选；这个机制记载在官方仓库 README 里，不在赛事规则里 | `待填：真实数值` | ☐ |

#### A-2. 必须填写的表单字段（Devpost 帮助文章 126，第 2–4 步）

| # | 字段 | 要求 | 值 | 完成 |
|---|---|---|---|---|
| 1 | 项目名称 | 必填 | GEO Answer Radar | ☐ |
| 2 | 项目标语 / 一句话介绍 | 必填 | `待填：真实数值` | ☐ |
| 3 | 缩略图 | JPG/PNG/GIF，≤5 MB，3:2 | `待填：真实数值` | ☐ |
| 4 | Built-with 标签 | 必填，**最多 25 个** | `待填：真实数值` | ☐ |
| 5 | "Explanation of how you improved your project during the hackathon"（你如何在黑客松期间改进了项目） | 标准表单上有这一项；Rules §4 "New & Existing" 要求参赛者说明项目在提交期内是如何被显著更新的。**我们的项目是在提交期内创建的——登录后确认这一项的确切措辞，然后写真实的答案。** | `待填：真实数值` | ☐ |
| 6 | 提交者类型、居住国家、类别 | 标准表单项 | `待填：真实数值` | ☐ |
| 7 | **许可下拉框** | **必须选 Apache-2.0。** 标准表单预填的是另一个宽松许可；但我们随包发布了官方参考运行时，它的 `runtime/LICENSE.txt` 是 Apache License 2.0，提交示例许可会与知识产权条款相矛盾。 | Apache-2.0 | ☐ |
| 8 | 描述字段长度上限 | **没有文档说明**——帮助文章 122 与 126 没有给出字数或字符数上限。以表单上的实际显示为准。 | `待填：真实数值` | ☐ |

### B. 不可协商的运营条件（Non-negotiable operating conditions）

| # | 条件 | 来源 | 核对 |
|---|---|---|---|
| 1 | 站点公开可访问、免费、不受限制，直到评审期结束 | Rules §4 "Testing" | ☐ |
| 2 | **评审在 2027-01-18 5:00 pm PT 结束——那天站点必须仍然在线，并且要一直保持在线** | Rules §1 | ☐ |
| 3 | 所有提交材料均为英文 | Rules §4 "Language Requirements" | ☐ |
| 4 | 视频不含第三方商标，也不含受版权保护的音乐 | Devpost "What to Submit"，视频条目 | ☐ |
| 5 | 视频旁白是参赛者本人的声音，不是 AI 生成 | Devpost "What to Submit"，视频条目（"must include the Entrant explaining the Project (not AI generated)"） | ☐ |
| 6 | 视频展示项目在网页浏览器中运行 | Devpost "What to Submit"，视频条目 | ☐ |
| 7 | 站点符合开放智能体化 web 规范 | Devpost "Requirements" | ☐ |
| 8 | 第三方数据与 SDK 均在获得授权的前提下使用；遵守开源许可 | Rules §4 "Intellectual Property" 与 "Third Party Integrations" | ☐ |
| 9 | 提交材料任何地方都不出现奖金或到账日期 | **这是我们自己的政策**，不是官方禁止——Rules §8 规范的是奖金发放流程，并没有禁止参赛者提及它 | ☐ |
| 10 | `.well-known/` 发现文件已发布 | **按规范 §3.3 属可选**——"not required for this version's conformance"（本版本符合性并不要求）。是额外赠送，不是合规项 | ☐ |

### C. 演示视频闸门（Demo video gate）

| # | 检查项 | 状态 |
|---|---|---|
| 1 | 一条连续录制；无接片、无预录片段（**我们自己的选择**——Devpost 的博客明确允许剪辑与多条 take；我们仍然先导出一镜到底的安全版） | ☐ |
| 2 | 问题在镜头前输入，光标可见 | ☐ |
| 3 | 镜头前是真实数据集——没有 mock 数据，没有静态截图（**我们自己的规则**，源自官方"用真实演示内容"的建议） | ☐ |
| 4 | 产品在 00:08 前可见；问题在 00:15 前讲完 | ☐ |
| 5 | 00:50 处出现现场拒绝，原因可见两秒 | ☐ |
| 6 | 可信度面板展示真实数字、两个采集日期与京东那一条说明 | ☐ |
| 7 | `agent-manifest.json` 与一个 `.well-known/` 文件从线上 URL 打开 | ☐ |
| 8 | **01:18 处的 BYOK 段展示访客自带的密钥驱动出真实答案，而密钥从不离开浏览器** | ☐ |
| 9 | 对等站点调用在真实的第二个源上，同意提示可见 | ☐ |
| 10 | 运行时长 ≤ 1:58，用 `ffprobe` 或 YouTube 的裁剪滑块核对 | ☐ |
| 11 | 链接贴进 Devpost 之前，已在 YouTube 设为公开 | ☐ |
| 12 | 安全版（不剪、不重录）已导出作为兜底 | ☐ |

### D. 规范符合性——七条互操作性检查（规范 §6）

| # | 检查项 | 状态 |
|---|---|---|
| 1 | 从一个普通 HTTPS 网络主机发布一个双智能体网络与一份 manifest | `待填：真实数值` |
| 2 | 在浏览器里用发布的默认路由器与模型加载并运行该网络 | `待填：真实数值` |
| 2b | **因为我们提供 BYOK：还要演示用户自选路径**（访客挑选路由器、模型与凭据；密钥留在浏览器里） | `待填：真实数值` |
| 3 | 通过 MCP 或一个注册过的本地站点动作，调用一个内部智能体与至少一项可落地能力 | `待填：真实数值` |
| 4 | 在用户批准后，从第二个源加载一个名称精确匹配的网络，并在调用方浏览器中本地运行它 | `待填：真实数值` |
| 5 | 用户 key 生效时，第二个站点既收不到它，也无法更改调用方的路由器 | `待填：真实数值` |
| 6 | 私有上下文不会到达对等方，除非某个具名字段被显式允许 | `待填：真实数值` |
| 7 | 可见错误：无效网络、组合循环、超预算请求、被拒绝的源 | `待填：真实数值` |
| 8 | `.well-known/` 发现文件已发布——**按规范 §3.3 属可选**，是额外赠送而非符合性要求 | `待填：真实数值` |
| 9 | 运行中的站点上能看到否决位的拒绝状态与未覆盖状态 | `待填：真实数值` |

### E. 数据可信度面板——面板必须展示的字段

| # | 字段 | 要展示的值 |
|---|---|---|
| 1 | 采集日期 | 答案 2026-08-16 至 2026-08-17；评论语料 2026-08-15——作为两个独立日期展示 |
| 2 | 覆盖度 | 22 个问题 · 5 个助手 · 107 / 110 份答案 · 点名 3 个缺失槽位 · 107 份答案中 37 份点名品牌 · 29 份点名两个或更多 · 22 个问题中 21 个 · 24 个被引用品牌 · 12 个无评论覆盖 |
| 3 | 语料 | 7,114 条不重复评论 · 去重前 7,350 条记录 · 160 个文档 · 157 个带评论的帖子 · 5 个平台（淘宝 33/4,584 · 京东 11/44 · 小红书 54/1,609 · 知乎 54/829 · 什么值得买 8/48） |
| 4 | 引用方法 | 974 条条目 = 869 条带链接 + 105 条只有标题（全部来自元宝，天然无域名，其中 87 条指明来源站点）→ 497 个不同链接 · 494 个不同标题 · 173 个域名；当某个品牌的别名之一出现在助手返回的某个来源标题里时，这个品牌才算被引用 |
| 5 | 可复核的来源 | 494 个不同的来源标题与 173 个来源域名，带计数，可回链到原始帖子 |
| 6 | 已知局限 | 京东 231 条记录只出 44 条不重复评论；基于别名的品牌匹配（第一版匹配器漏掉了两种写法）；12 个品牌无覆盖；一个品类、一个市场、两个采集日期 |

### F. README 运营段落（贴进仓库 README）

> **中文说明：** 下面这个代码块是要**原样**贴进仓库 README 的英文内容——README 属于英文仓库的一部分，所以这里保持英文、不做翻译。代码块里有两处尖括号占位符（`<URL>` 与 `<PROJECT_LICENSE>`）需要在部署之后替换成真实值；两个日期（2027-01-18 5:00 pm PT、2026-08-16 至 2026-08-17 与 2026-08-15）是既定值，不要改动。

```markdown
## Operations and availability

- **Live site:** <URL> — publicly accessible, free of charge and without any restriction, continuously
  available from the submission date until the judging period ends on **2027-01-18 5:00 pm PT**, and
  best-effort afterwards.
- **Two capture dates, always shown separately:** the assistant answers were captured **2026-08-16 to
  2026-08-17** (Beijing time); the review corpus was captured **2026-08-15**. The dataset README, section 0,
  holds the canonical number table and the definition behind every metric.
- **De-identification:** no account nicknames, avatar URLs, order numbers, phone numbers or addresses are
  published, and timestamps are coarsened while preserving ordering. See `data/README.md` for the method and
  the field-by-field mapping.
- **Coverage is marked, not zero-filled:** twelve cited brands have no user comment in the corpus we hold.
  They are reported as "no coverage", never as zero.
- **Licensing:** the bundled official reference runtime is used under the Apache License 2.0
  (`runtime/LICENSE.txt`); the project licence is <PROJECT_LICENSE>.
```

### G. 权威数字——绝不能漂移的值（Canonical numbers — the values that must not drift）

真相来源：`data/README.md` §0，由 `scripts/build_dataset.py` 生成，并由项目自带的契约测试断言。如果某份文档与站点不一致，以站点与数据集 README 为准。

| 概念 | 值 |
|---|---|
| GEO 问题数 | 22 |
| AI 助手数 | 5 |
| 答案记录 / 追问记录 | 107 / 107（110 组中有 3 组缺失，已标记） |
| 带有恢复出来的来源清单的答案 | 85 |
| 引用条目 | 974（869 条带链接、105 条只有标题、其中 87 条指明来源站点） |
| 不同来源链接 / 标题 / 域名 | 497 / 494 / 173 |
| 点名品牌的答案 / 点名两个或以上 | 107 份中的 37 份（35%）/ 29 |
| 产生品牌引用的问题 | 22 个中的 21 个 |
| 被引用品牌 / 无评论覆盖的品牌 | 24 / 12 |
| 不重复评论 / 记录 / 文档 / 帖子 | 7,114 / 7,350 / 160 / 157 |
| 淘宝 · 京东 · 小红书 · 知乎 · 什么值得买 | 33 个文档、4,584 · 11 个文档、44 · 54 个文档、1,609 · 54 个文档、829 · 8 个文档、48 |
| 湃力维 Sparklevita | 17 份答案被引用，无评论覆盖 |
| 诺特兰德 Nutrend | 5 份答案被引用，35 条评论点名它，4 个帖子 |
| 康比特 Comfit | 21 份答案被引用，133 条评论，13 个帖子 |
| 被引用但从未在评论里被点名的品牌 | Swisse 斯维诗（1 条评论，1 个帖子）、安利纽崔莱（1 条评论） |

**已作废、不得再出现的值。** 完整的作废计数清单、作废的动作名与作废的层名，在 `08-canonical-numbers-change-list.md` §3 与 `07_v3-change-log.md` §3 —— 去那里读，不要抄进任何文档。已作废的包括：修正前的语料规模与分平台计数、修正前的引用条目与来源计数、修正前的品牌引用比例、修正前的京东覆盖口径表述。另外作废的还有：把某品牌的语料提及数报成修正前那个更低数字的写法、别名修复前 ON 奥普帝蒙 的引用数、Swisse 完全没有评论的说法，以及任何把湃力维与维力维当成同一个品牌的说法。

### H. 奖金处理（仅供我们自己参考——绝不进提交材料）

- 一等奖是 **$5,000 现金加 $1,500 的 Mozilla Otari 额度**；规则里还列了二等奖、三等奖以及一个单独的员工奖。
- 潜在获奖者必须在表单发出后 **10 个工作日**内交回 Required Forms，奖金在主办方收到那些表单后 60 天内**交付**。规则里的用词是 *delivered*（交付），不是 *paid into your account*（打进你的账户）。
- 非美国居民通常需要一份 **W-8BEN**；跨境转移成本与税由获奖者自己承担。
- **绝不在提交材料、视频或问答里说出任何到账日期**，也绝不能暗示奖金是有保证的。这是我们自己的保守政策，不是赛事规则里的条款。

### I. 标准 → 证据 → 评委在哪里看见（Criterion → proof → where a judge sees it）

| 官方标准 | 证据 | 幻灯片 | 视频时间戳 | 公开产物 |
|---|---|---|---|---|
| Technological Implementation（技术实现） | 符合规范的 manifest、纯数据网络、浏览器运行时、可跨源读取的公开文件；全部七条规范检查（含 BYOK 分支）；带同意的跨源加载；密钥永不到达对等方；私有上下文保留；无效输入大声失败 | 7, 8, 12–14 | 01:10–01:34 | 线上站点、manifest URL、网络 URL |
| Design（设计） | 人类与智能体共用一个界面，共享数据载荷与判定，拒绝与未覆盖状态，可信度面板，静态兜底 | 6, 9, 10, 15 | 00:50–01:10 | 线上站点、无 JS 兜底页 |
| Potential Impact（潜在影响） | 107 份答案中 37 份点名品牌；与 7,114 条评论的背离；开放产物与索引 pull request | 16, 17 | 01:34–01:58 | 仓库、数据集 README、索引 PR |
| Quality of the Idea（创意质量） | 审计层而不是又一个聊天机器人；五个角色其中一个有否决权；把治理条款做成产品特性 | 2, 5, 6, 18 | 01:34–01:58 | 线上站点、已发布的矩阵 |

**交叉核对（Cross-check）：**`02_ppt-outline_v3.md` 末尾的对齐表必须与 `03_demo-video-script_v3.md` 的时间线一致（0:00–0:15 问题、0:15–1:34 现场运行、1:34–1:58 建造与下一步）。任何一次改动之后都要重新核对两处。

### J. 提交时间与主办方的预检（Submission timing and the organiser's pre-check）

| # | 事项 | 细节 | 完成 |
|---|---|---|---|
| 1 | 官方截止时间 | **2027-01-11 8:00 am PT（16:00 UTC）**——Devpost 页面与 Rules §1 | ☐ |
| 2 | 我们的目标提交时间 | **2027-01-04 8:00 PT**（北京时间 2027-01-05 00:00，UTC+8）——至少提前一周，好让主办方跑一遍基线资格预检并告诉我们哪些地方需要修改（Devpost 帮助文章 126 第 6 步：至少提前一周提交，可获得一次基线资格检查；若有需要修改之处你会收到消息） | ☐ |
| 3 | 如果 01-04 前还没准备好 | 在 01-04 提交一个合规、完整的占位版本，然后在截止前替换成最好的版本 | ☐ |
| 4 | 修改周转时间 | 如果预检消息到了，48 小时内改完并重新提交 | ☐ |
| 5 | 评审期 | 2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT——站点在整个评审期内保持在线 | ☐ |

### K. 登录后确认项（5 分钟，在写任何别的东西之前先做）

| # | 要确认什么 | 怎么做 | 结果 |
|---|---|---|---|
| 1 | 描述字段有长度上限吗？ | 打开提交表单，看 Project story 字段下方有没有计数器或提示 | `待填：真实数值` |
| 2 | 许可字段提供哪些选项，Apache-2.0 选得到吗？ | 同一个表单；示例里预填的是另一个许可 | `待填：真实数值` |
| 3 | 表单里真的有 "Explanation of how you improved your project during the hackathon" 吗？确切措辞是什么？ | 同一个表单——不要臆测；文章 126 说各表单不同 | `待填：真实数值` |
| 4 | 这个表单允许多少个 built-with 标签？ | 同一个表单；标准表单说最多 25 个 | `待填：真实数值` |
| 5 | 表单里有哪些仓库 URL 与视频 URL 字段？ | 同一个表单 | `待填：真实数值` |

---

## 六、v3 变更说明（中文对照）

> 对应原文：`07_v3-change-log.md`
>
> ### 这一节怎么读（留档口径提示）
>
> 下面各表里引用的那些字符串——改动前的原文、已作废的数字、旧措辞——是**"改动前"原文的留档**，留着是为了让
> 任何人能 diff 出我们到底改了什么。**它们不是当前口径。** 当前口径只以 `01`–`04`、`06` 与
> `00-real-data-factsheet.md` 的正文为准；`grep` 这些串时，请把本节与 `07_v3-change-log.md` 排除掉。
>
> 其中两处最容易被人当成活口径：
>
> - **"payment is made within 60 days"（款项在 60 天内支付）是已作废的旧措辞。** 规则的用词是 Devpost 收到
>   填好的 Required Forms 后 60 天内 **delivered**（交付，Rules §8.3）——这与"到账时间"不是一回事，我们全篇
>   不给任何到账日期。
> - **"01-05" 是已作废的旧目标提交日期**，各处已统一换成 **2027-01-04 08:00 PT**；"2027-01-05" 现在只作为该
>   PT 目标时间的北京时间换算存在。

### 文首信息块（中文对照）

> 从 v2 到 v3 改了什么，以及为什么。改动由两个权威输入和 2026-12-05 的明确指令驱动：引用审计 `08-citation-audit.md`（核对了 32 处引语，M1–M8 为必做项，S1–S7 为建议项）、权威数字变更清单 `08-canonical-numbers-change-list.md`（第 4 版），以及 `data/metrics.json` 这一机器可读的真相来源。**在变更清单与 `metrics.json` 冲突的地方，以 `metrics.json` 为准**——它是更新的产物，也是站点自带的契约测试所断言的对象。
> **v1 与 v2 的文件未被改动**，保留作对照；它们已被取代，不得提交。

### 文件（Files）

| v3 文件 | 取代 | 用途 |
|---|---|---|
| `01_technical-proposal_v3.md` | `01-technical-proposal_v2.md` | 权威数字、七条规范检查、以代码为锚的角色、修正后的文首 |
| `02_ppt-outline_v3.md` | `02-ppt-outline_v2.md` | 18 页：新增第 8 页（七条检查）、重写的角色页、BYOK 页、更新的数字 |
| `03_demo-video-script_v3.md` | `03-demo-video-script_v2.md` | 重录的口播、新增的 BYOK 段、带链接的引语、修正的归属 |
| `04_qa-answers_v3.md` | `04-qa-answers_v2.md` | 基于权威数字的 15 题，答清了京东与覆盖度语义 |
| `05-cn-mirror_v3.md` | `05-cn-mirror_v2.md` | 整套 v3 的中文对照本 |
| `06-submission-checklist_v3.md` | `06-submission-checklist_v2.md` | 表单字段、修正的归属、带 BYOK 一行的七条检查、登录确认项、提交时间 |
| `08-tbd-fill-sheet.md` | — | 每一个占位符及其文件、行号、来源与验证方式，外加最终闸门 |

---

### 1. 引用审计 M1–M8——八项全部落实

| # | 是什么 | 在哪里 | 怎么修的 |
|---|---|---|---|
| **M1** | 文首声称有一个字数区间，而任何 Devpost 文件都没这么说过；还声称了一个无法复现的字数 | `01_technical-proposal_v3.md` 文首 | 区间删除。现在是：官方帮助文档没有写长度上限，上限以登录后表单提示为准，提交正文按**实测**报出——**3,362 tokens**，口径是 §1–§6 切片的字母数字串，方法写在文首，清单与中文对照稿用的是同一个数；并点名第 8 节是超长时第一个压缩的地方，第 3–6 节绝不动 |
| **M2** | 规范的 §6 自检被列成六项；第 1 项缺失，第 2 项的 BYOK 分支被丢掉 | `01` §3、`02` 第 8 页、`03` 01:18–01:26、`06` §D | 七条检查现在逐字列在技术方案里、作为一页幻灯片、作为一张清单表、作为一段视频。因为我们提供 BYOK，检查 2 的条件分支就是一项真正的义务：用户自选的路由器／模型／凭据路径必须被演示。它有自己的视频段和自己的清单行（2b）。 |
| **M3** | 三处 Devpost 引语没有来源链接 | `03` §0 | 现在每处都带上 Devpost 博客链接（https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video），而 15 秒 / 2 分钟 / 30 秒的形状被描述成它本来的那个 **3 分钟**模板，我们把它压缩到本场赛事的 2 分钟上限。 |
| **M4** | 另一场黑客松的评审维度被以截断形式引用 | `01` §3、`03` §0 | 现在完整引用——"…not just a shallow wrapper **or a single hardcoded demo path?**"——并附上来源（Codegeist 2026 规则 §6，https://codegeist2026.devpost.com/rules ）与明确说明：这**不是**本场规则，只是参照。我们也指出被截断的那一半比我们交付的更严：我们提供三种推理模式，不是一条写死的路径。 |
| **M5** | 清单把"公开源码仓库"放在了一个标题为"官方要求"的列下面 | `06` §A 第 10 行 | 重新归属：本场赛事没有任何官方要求列出它；Devpost 标准表单第 4 步里的仓库字段是作为**示例**出现的（文章 126 说表单不同）。另外加上了许可陷阱：随包发布的官方运行时是 Apache-2.0，所以许可字段不能选表单示例里预填的那个许可。 |
| **M6** | "不得出现奖金或到账日期"被归到 Rules §8，而规则并没有禁止它 | `06` §B 第 9 行、`04` Q5 | 重新归属为**我们自己的政策**，同时保持规则的原始措辞准确：奖金在 Devpost 收到填好的 Required Forms 后 60 天内*交付*。 |
| **M7** | 动作名中间两个字母顺序颠倒 | 所有 v3 文件 | 改名为 **`get_geo_answers`**，与实现侧已经改好的代码一致（`site/site-actions.js`、`bridge/agent-mcp.json`），也与动作契约测试钉住的名称一致。**这是修错字，不是风格选择**：一个看起来像拼错的公开 API 名字，会白白在技术实现这项上扣分。 |
| **M8** | 原计划的最终提交时间离截止只有六天 | `06` §J、`02` 第 18 页、`01` 文首 | 目标提交时间提前到 **2027-01-04 08:00 PT**，比官方的 2027-01-11 8:00 am PT 截止至少早一周，因为 Devpost 帮助文章 126 第 6 步说至少提前一周提交可获得一次基线资格预检，并在有需要修改处收到消息。兜底也写下来了：如果 01-04 前没准备好，就在那天提交一个合规完整的占位版本，并在截止前替换。 |

### 2. 无争议的建议项——也都落实了（Recommended items with no dispute — also implemented）

| 编号 | 改动 | 在哪里 |
|---|---|---|
| S1 | 新增表单字段：项目名称、标语、缩略图（≤5 MB，3:2）、built-with 标签（≤25）、改进说明、提交者类型、国家、类别 | `06` §A-2 |
| S2 | 新增"至少提前一周提交以获得预检"这一步，以及 48 小时的修改周转时间 | `06` §J |
| S3 | ~~"payment is made within 60 days"（款项在 60 天内支付）~~（**旧表述，已作废，不是现行口径**）→ "prizes are **delivered** within 60 days of Devpost receiving the completed Required Forms"（奖金在 Devpost 收到填好的 Required Forms 后 60 天内**交付**；**现行口径**） | `06` §H、`04` Q5 |
| S4 | `.well-known/` 标为**按规范 §3.3 属可选**，并移出符合性表 | `01` §2.3、`06` §B 第 10 行与 §D 第 8 行 |
| S5 | 四条评审维度引语现在都标为 **Rules §6**，并附注：赛事页上 Potential Impact 的措辞略短 | `01` §3–§6、`02` |
| S6 | "一条连续录制"现在标为**我们自己的选择，不是官方要求**，并与官方"可以剪辑、可以多拍几条、尽早录一条一镜到底版本"的建议并列——我们的安全版已经照此执行 | `03` §1 |
| S7 | 新增：Devpost 博客的 FAQ 允许在多数黑客松用文字转语音，这正是我们这里不用的原因（本场要求参赛者本人讲解）；以及"不用静态截图"是我们源自官方"用真实演示内容"建议的规则，而不是字面规则 | `03` §1 |

### 3. 权威数字——一个来源，处处适用（Canonical numbers — one source, applied everywhere）

现在每一个数字都来自 `data/metrics.json` 与 `data/README.md` §0 的权威表，并由项目自带的契约测试逐条断言。

| 概念 | 已作废 | v3 |
|---|---|---|
| 引用条目 | 123 | **974**（869 条带链接、105 条只有标题、其中 87 条指明来源站点） |
| 不同来源链接 / 标题 / 域名 | 42 个标题 | **497** 个链接 · **494** 个标题 · **173** 个域名 |
| 点名品牌的答案 | 107 份中的 39 份（36%） | **107 份中的 37 份（35%）**，29 份点名两个或更多 |
| 已发布评论 | 修正前的语料规模 | **7,114** 条不重复（来自 7,350 条记录） |
| 语料范围 | 93 个条目 | **160** 个文档、**157** 个带评论的帖子 |
| 京东 | 修正前的覆盖口径表述 | **11 个文档、231 条记录、44 条不重复评论** |
| 采集日期 | 一个日期 | **两个**：答案 2026-08-16 → 2026-08-17，语料 2026-08-15 |

**京东的缺口是被解释的，不是被藏起来的。** 231 条采集记录去重后是 44 条不重复评论，因为同一条行内评论会在一个商品的多个 SKU 上重复出现；我们每条评论只发布一次。说清楚这一点，好过引用更大的原始数字——而已发布的语料里并没有那个数字。

**覆盖度是标出来的，绝不零填充。** 24 个被引用品牌里有 12 个在我们持有的语料里没有用户评论；站点把它们标为 "no coverage"，各份文档也用同样的措辞。诚实的说法是"我们持有的语料里没有这个品牌的评论"，而不是"这个品牌没有评论"。

**在 `metrics.json` 与变更清单不一致的地方，`metrics.json` 赢了**——这次 v3 用的数字，就是站点实际对外提供的那些数字。

### 4. 变更清单没覆盖、建 v3 时发现的两件事（Two things the change list did not cover, found while building v3）

**这个网络发布的是一个前置智能体，不是五个（The network publishes one front agent, not five）。** v2 描述的是"一个前置智能体加四个内部智能体"。实际发布的网络是单个智能体——`geo_analyst`，manifest 里的 `front_man`——配三个只读工具和一个渲染器。因此 v3 把五个角色的故事锚定到真实存在的东西上：这些角色命名的是流水线的各个步骤（前台 / 采集器 / 矩阵分析师 / 报告员 / 否决位），每一个都 tied 到它的真实实现上，其中否决位就是那套 grounding 规则集，它判定*被引用*与*被提及*，并拒绝那些无法重新核验的声明。冠军手册里的那个叙事装置活下来了；关于代码的那句主张不再成立。

**默认浏览器路径是一个确定性本地 stub（The default browser path is a deterministic local stub）。** manifest 发布的是 `llm_router.base_url = browser://mock`，同时提供一条 BYOK 路由器和一条发布方出资路径。数据层是真的；推理层有一个有文档记录的默认值。这是正当的——要求是一个非平凡的实现，不是一个托管模型——但必须明说，所以视频脚本现在带了一个决策点：要么把站点按发布方出资路由器上线发布，让镜头前的答案是一次真实的模型调用；要么保留 stub，并在口播里说明。两种都说得过去；什么都不说，说不过去。

### 5. 商标决策——已确认，并附来源（Trademark decision — confirmed, with its source）

**决策（Eason 已确认）：视频里对品牌名做模糊处理；站点保留完整品牌名，并附一份指向每个原始帖子的事实性／指称性使用声明。**

来源：Devpost "What to Submit" 关于视频的那一条写着 *"must not include third party trademarks, or copyrighted music or other material unless the Entrant has permission to use such material."*（不得包含第三方商标、受版权保护的音乐或其它素材，除非参赛者有权使用这些素材。）Rules §4 对站点自身的内容没有施加同等限制。把真实品牌名暴露出来的项目决策适用于站点与数据，不适用于影片。此前那条"Eason 待确认这个分界"的备注，现在是一条已执行的决策，连同它的权限一起记录在这里。

### 5.5 卡片现在会解释那个 0（2026-12-05）

**原来错在哪。** 同一张表里有两个缺陷，演示画面上都看得见。

1. **数字是错的。** 对照卡片的域名数取自它展示的那 6 条来源，而不是该答案的完整来源清单。**107 份答案里有 26 份显示的域名数小于引用矩阵同一格的域名数**——q01 豆包在卡片上读作"2 个域名"，在矩阵里却是"19 个域名"。同一页面上，同一个问题有两个答案。
2. **那个 0 看起来像"没测出来"。** 卡片把 Sources 与 Domains 渲染成裸数字，所以元宝那一行读作"4 sources · 0 domains"，格面上什么都没有。技术方案、deck 第 10 页与视频脚本都写着：只带标题的条目要在**格面上可见地标出来**，而不是写在脚注里——而对照行当时连每行的仅标题条目数都没有（105 只存在于全局 meta）。

**改了什么。**

- `site/radar-data.js`：计数一律取自完整来源清单，每个对照行携带 `linked_count`、`without_link_count` 与 `domain_count`；引用矩阵动作也带上同样这三个数。
- `site/transcript.js`：Domains 格在它要解释的那个 0 旁边渲染一个可见的琥珀色 **without link** 标记，表下方一行说明这个标记的含义；结论行补上"N 条只有标题、天然没有域名"。
- `site/styles.css`：标记与说明各有自己的样式。
- `site/tests/data-contract.test.mjs`：新增四条断言——对照行按完整来源清单计数且与矩阵格一致、对照行如实报告无链接的来源、仅标题的行正好是快照说的 21 行，以及 **README 写的断言条数必须等于本文件实际跑的条数**，条数再也不会漂。**86 → 90 条。**

**浏览器实测**（线上站点，问"肌酸一天吃多少"即 q14）：卡片渲染出完整五行，元宝那一行读作 4 个来源、0 个域名，**标记就在格面上**；豆包 14 / 1、千问 4 / 4、文心 0 / 0、DeepSeek 19 / 16——每一行现在都与 `data/citation_matrix.json` 的 q14 一致。实拍：`site/docs/screenshot-transcript-after.png`。

### 5.6 每一个 0 都自己解释自己（2026-12-05，第二遍）

**还差什么。** §5.5 修好了元宝那一行，但还有两处没到位。

1. **数还是页面自己数的。** 对照行的来源数取自答案记录自己的来源清单。这 107 份答案的数字恰好与引用矩阵同一格一致，但那是巧合不是构造：卡片在读自己那份清单，矩阵在发布权威计数。
2. **文心那一行仍是一个裸 0。** 文心根本不给来源清单，所以它的 22 格读作"0 sources · 0 domains"，格面上什么都没有——和元宝那一行同一种毛病，只是隔了一行。页面上的引用矩阵表解释了"只有标题"这一种，没解释"没有来源清单"这一种。

**改了什么。**

- `site/radar-data.js`：对照行的 `source_count`、`linked_count`、`without_link_count` 一律**取自引用矩阵同一 (问题, 助手) 的那一格**。页面不重数；那一格就是这些计数的发布处。
- `site/transcript.js`：标记由一个纯函数 `domainMarker()` 决定，卡片与测试读同一条规则。域名为 0 且来源全是只有标题的格子 → 琥珀 **"N without link"** 标记；域名为 0 且这次回答压根没带来源清单的格子 → 安静的 **"no source list"** 标记；域名有数但仍含只有标题来源的格子 → 安静的 **"N without link"** 标记，所以完整的格子不会抢戏。表下方一行把三种标记都说明。表格仍是四列。
- `site/site.js`：引用矩阵表用同一套词——`6 sources · 0 domains · 6 without link`、`0 sources · 0 domains · no source list`——两张表读起来一致。
- `site/tests/data-contract.test.mjs`：卡片现在在一个小 DOM 替身上真渲染一遍，断言读的是**评委看到的卡片**，不是渲染器的源码：每个域名为 0 的格子都有标记、完整的格子没有标记、标记写的数与数据一致、完整格子永远拿不到响的那个标记、标记轻重随情形、表下说明只在有标记时出现、每个仅标题的行报的就是矩阵格自己的数。**90 → 97 条。**
- **这些断言的条数本身也有守卫。** `site/tests/check-count-claims.json` 列出所有声明了条数的文档；契约测试把每个数字从文档里读回来，与它实际跑的条数比对，所以条数一旦漂了，构建就红，评委看不到。`node site/scripts/sync-check-counts.mjs` 可一键把真实条数写回每一处。这正是此前只读校验报出的那两个缺陷的修法——改动清单头部手写的「(84 checks)」与同一份文件里手写的另一个条数：现在不可能再出现第三个版本（当前口径的声明有守卫；变更日志里的「→ N 条」是历史留档）。
- `data/README.md`：文心那条 known gap 改准（它的格子是空的，不是"更薄"）、标记词汇写进文档、断言条数同步。

**浏览器实测**（本地站点，问"肌酸一天吃多少"即 q14）：卡片渲染出完整五行——元宝 4 个来源、0 个域名，**琥珀标记"4 without link"就在格面上**；文心一言 0 个来源、0 个域名，**安静的"no source list"就在格面上**；豆包 14 / 1、千问 4 / 4、DeepSeek 19 / 16——每一行都与 `data/citation_matrix.json` 的 q14 一致。表下一行把两个标记都说明。实拍：`site/docs/screenshot-transcript-after.png`。

### 6. 本次修订所做的自查（Self-check performed on this revision）

> 本节点名的那些字符串就是上面「留档口径提示」里列出的已作废串——它们是改动前原文的留档，不是当前口径。

- 作废的双字母动作名——在整套 v3 里零出现。
- 表单示例里预填的那个宽松许可——从不作为项目许可使用；Apache-2.0 的要求写在技术方案 §7 与清单 §A-2 / §K。
- 凭空自设的字数区间与无法复现的字数——已删除；改为实测计数与"没有记录在案的上限"这一表述。
- `01-05`——在所有地方都换成了 2027-01-04 08:00 PT 这个目标时间。
- 权威变更清单里列出的每一个作废计数——在整套 v3 里零出现。
- 每一个数字都与 `data/metrics.json` 交叉核对过。
- 七条规范检查出现在四个地方：技术方案 §3、deck 第 8 页、清单 §D 与视频分镜表。
- "4 sources · 0 domains" 这个案例不只是被写下来，而是**被展示出来**：可见的「without link」标记已经上线在卡片的 Domains 格里，浏览器实测通过（见 §5.5）。
- 数据契约断言数为 97，README 与测试现在互相校验，两者不会再不一致。
- Potential Impact 一节不含任何金钱、奖金发放或奖金时间的表述。

---

## 七、占位符填充清单（中文对照）

> 对应原文：`08-tbd-fill-sheet.md`

### 文首信息块（中文对照）

> **这是提交前所有还缺的东西的唯一一份清单。** v3 文档里的每一个占位符都在这里列出了：它在哪个文件、哪一行、那里要填什么、值从哪来，以及之后怎么核对。
> **规则：带着任何一个占位符的提交都不是提交。除非第 4 节全部打勾，什么都不发。**
> **范围：** 只包括 v3 文档（`01_technical-proposal_v3`、`02_ppt-outline_v3`、`03_demo-video-script_v3`、`04_qa-answers_v3`、`05-cn-mirror_v3`、`06-submission-checklist_v3`）。已被取代的 v1/v2 文件保留作对照，不提交。

---

### 1. 占位符表（The placeholder table）

> **说明：** 本表"占位符"一列用中文表述，与本中文对照稿里的写法一致；英文原稿在该行的写法是 `TBD: real value`（在本稿中统一显示为 `待填：真实数值`）或一条具体描述。"文件"与"行号"两列指向英文原稿的确切位置。

| # | 文件 | 行号 | 占位符 | 要填什么 | 值从哪来 | 怎么验证 |
|---|---|---|---|---|---|---|
| 1 | `01_technical-proposal_v3.md` | 20 | `待填：在表单上确认字段长度上限` | Devpost 描述字段实际强制执行的长度上限，或者"未显示任何上限"。要贴的正文是第 1–6 节，目前 **3,362 tokens**（口径见方案书文首） | 登录后的提交表单（帮助文章 122 与 126 都没有记录上限） | 把 §1–§6 粘进字段；如果出现计数器，记下数字并优先压缩 §8 的行文 |
| 2 | `01_technical-proposal_v3.md` | 163 | `Live URLs: **待填：真实数值**`（推理模式） | 线上站点 URL、发布方出资代理 URL 与在用的 BYOK 路由器 | 部署（Netlify / Cloudflare Pages）与 Cloudflare Worker | `curl -sI <site>/agent-manifest.json` 返回 200 且带 `Access-Control-Allow-Origin` |
| 3 | `01_technical-proposal_v3.md` | 166 | `**待填：真实数值**`（对等站点 URL） | 跨源演示用的第二个源 | 第二处部署 | 在浏览器里打开，确认源与第一个不同 |
| 4 | `01_technical-proposal_v3.md` | 185 | `Deployed paths: **待填：真实数值**` | `agent-manifest.json`、网络文件、`links.json`、`agent-mcp.json` 与运行时 bundle 的线上路径 | 部署 | 对每个路径跑 `curl -sI`；确认每个公开产物都有 CORS |
| 5 | `01_technical-proposal_v3.md` | 189 | `待填：manifest 与网络 URL` | 证明检查 1（双智能体网络 + manifest 在一个普通 HTTPS 主机上）的两个 URL | 部署 | 不带任何 key 在浏览器里把两个都打开 |
| 6 | `01_technical-proposal_v3.md` | 191 | `待填：用户自选路径的证据` | 检查 2 的 BYOK 分支的证据 | BYOK 运行：屏幕录制 + 站点自己的日志 | key 在浏览器里输入，且从不出现在发往其它任何源的请求里 |
| 7 | `01_technical-proposal_v3.md` | 194 | `待填：证据`（检查 3） | 证据：一个内部智能体与一项可落地能力确实被调用了 | 规范符合性运行日志 | 运行日志里能看到内部智能体调用与可落地能力调用 |
| 8 | `01_technical-proposal_v3.md` | 196 | `待填：证据`（检查 4） | 证据：获得批准后从第二个源加载了具名网络 | 跨源运行 | 对等页面显示具名网络正在调用方浏览器里运行 |
| 9 | `01_technical-proposal_v3.md` | 198 | `待填：证据`（检查 5） | 证据：对等方收不到 key，也无法更改路由器 | BYOK 运行时的网络面板 | 检查请求头：没有发给对等方的凭据；调用方路由器未变 |
| 10 | `01_technical-proposal_v3.md` | 199 | `待填：证据`（检查 6） | 证据：私有上下文除非具名字段被允许，否则不会传过去 | 私有上下文运行 | 对等方只收到具名字段 |
| 11 | `01_technical-proposal_v3.md` | 201 | `待填：证据`（检查 7） | 证据：四种可见错误状态 | 错误运行 | 触发四种失败各一次并抓下可见错误 |
| 12 | `01_technical-proposal_v3.md` | 239 | `实测任务完成时间与引用矩阵延迟：**待填：真实数值**` | 两个实测数字 | 一次计时运行：问一个问题，计时到第一个答案渲染出来；计时到矩阵渲染出来 | 跑十次，报中位数，并把方法写进填表清单 |
| 13 | `01_technical-proposal_v3.md` | 277–278 | `Repository: **待填：真实数值**；index PR: **待填：真实数值**` | 公开仓库 URL 与已合并的 pull request URL | GitHub | 两个 URL 无需登录即可公开打开 |
| 14 | `01_technical-proposal_v3.md` | 281 | `Reach during judging: **待填：真实数值**` | 有多少个不同的智能体或智能体化站点调用了这个网络 | 站点自己的计数器 / 日志 | 数出不同的调用方；如果没有，就写"尚未被对等站点调用" |
| 15 | `01_technical-proposal_v3.md` | 333 | `Project licence: **待填：真实数值**` | 项目自己的许可 | 仓库的 LICENSE 文件 | 提交表单上的许可字段必须与这个文件一致 |
| 16 | `02_ppt-outline_v3.md` | 90 | `Live URLs: [待填：真实数值]` | 与第 2 行同一个站点 URL | 部署 | 与第 2 行相同 |
| 17 | `02_ppt-outline_v3.md` | 114 | `Reach during judging: [待填：真实数值]` | 与第 14 行同一个计数器 | 站点的计数器 / 日志 | 与第 14 行相同 |
| 18 | `02_ppt-outline_v3.md` | 126 | 收尾页上的 Site / Repository / Video 三个 URL | 三个公开 URL | 部署与 YouTube 上传 | 三个都公开可打开；视频是 public，不是 unlisted |
| 19 | `03_demo-video-script_v3.md` | 95 | `待填：决定，并让口播与之匹配` | 关于镜头前展示哪种推理模式的决定 | 部署：发布方出资路由器上线，或本地 stub | 口播与镜头里出现的东西一致；如果跑的是 stub，口播要说明 |
| 20 | `03_demo-video-script_v3.md` | 205 | `agent-manifest.json — **待填：真实数值**` | manifest 的线上 URL | 部署 | 不带 key 在浏览器里可打开 |
| 21 | `03_demo-video-script_v3.md` | 217 | `peer site — **待填：真实数值**` | 第二个源的 URL | 第二处部署 | 与第一个源不同 |
| 22 | `03_demo-video-script_v3.md` | 223 | `public repository — **待填：真实数值**` | 仓库 URL | GitHub | 公开可打开 |
| 23 | `06-submission-checklist_v3.md` | 13–18 | 第 1–6 行：站点 URL、符合规范的 `.json`、runtime 文件、界面、LLM/密钥界面、可调用性 | 六个线上产物 | 部署 | 逐个 `curl -sI`；每个返回 200，并在规范要求处带 CORS |
| 24 | `06-submission-checklist_v3.md` | 20–21 | 演示视频 URL 与截图 | 公开的 YouTube URL 与截图文件 | 录制与表单上传 | YouTube 视频是 public 且 ≤ 1:58 |
| 25 | `06-submission-checklist_v3.md` | 22 | 仓库 URL | 公开仓库 | GitHub | 公开可打开；许可与 LICENSE 文件一致 |
| 26 | `06-submission-checklist_v3.md` | 24–25 | 共享的社区工具与索引 pull request | 共享产物的链接与 PR | 仓库与 GitHub | 两者都公开可打开 |
| 27 | `06-submission-checklist_v3.md` | 32–36 | 标语、缩略图、built-with 标签、改进说明、提交者信息 | 这些表单字段的真实值 | 提交表单 | 填一次，从保存的草稿里读回来 |
| 28 | `06-submission-checklist_v3.md` | 38 | 描述字段长度上限 | 字段实际强制执行的上限（如果有） | 提交表单 | 见第 1 行 |
| 29 | `06-submission-checklist_v3.md` | 76–85 | 七条规范检查、BYOK 那一行、可选的 `.well-known/` 那一行、拒绝状态那一行 | 每一行的通过 / 不通过结果与证据指针 | 规范符合性运行 | 每一行都带上指向自己日志或录像的链接 |
| 30 | `06-submission-checklist_v3.md` | 197–201 | 五项登录确认 | 来自表单的五个答案 | 提交表单 | 截表单的图；把值记录在这里 |
| 31 | `04_qa-answers_v3.md` | 204 | 回答"我漏掉了什么"那句台词里的 `[待填：真实数值]` | 我们唯一没有的那个数字 | 评审时看它适用在哪里 | 如果到时仍然没有，这句台词就说成"I would rather check than guess"（我宁愿去查而不是猜）——绝不用估计值填上 |
| 32 | `03_demo-video-script_v3.md` | 120 | **已解决——路径 A：五助手对照。** 渲染层已上线并在浏览器实测通过：卡片正常渲染出完整五行，实拍在 `site/docs/screenshot-transcript-after.png`；矩阵格与 `data/citation_matrix.json` 的 q14 逐格一致（Doubao 14 源 / 0 品牌、Yuanbao 4 源 / 4 品牌（无链接）、Qianwen 4 源 / 1 品牌、Wenxin 0 / 0、DeepSeek 19 / 0） | **镜头实际走的是哪条路径**——路径 A，或兜底的路径 B | 线上站点，加上录好的那条片子 | 记录镜头走了哪条。**路径 B 保留在脚本里当兜底**：mock 的工具轮转把问题交给别的工具、或当天网络出状况时，往回滚到同一页的 `q14` 矩阵行。**两条路径都成立的硬规则：数字照着页面读，只念看得见的；页面与权威矩阵不一致时以页面为准。** |
| 33 | `01_technical-proposal_v3.md` + `02_ppt-outline_v3.md` | §2 方法段、第 10 页 | 只带标题的引用有没有可见的 「without link」标记 | **已于 2026-12-05 解决。** 对照行现在自带每行的"仅标题条目数"（`without_link_count`），Domains 格在它要解释的那个 0 旁边渲染一个可见的琥珀色 **without link** 标记，表下方另有一行说明这个标记是什么意思。浏览器实测：q14 卡片里元宝那一行读作 4 个来源、0 个域名，**标记就在格面上** | **没有要填的东西。** 录之前照旧打开站点确认一次标记还在格面上；若以后改动弄坏了它，就在口播里说明，不要假装卡片已经解释了它 | 线上站点，以及 `site/docs/screenshot-transcript-after.png` 这张实拍 |

**计数：5 个文件里共 31 处占位符位置。** 中文对照本 `05-cn-mirror_v3.md` 以中文承载同样的占位符，并在同一轮里用同样的值填掉。

---

### 2. 简报里点名的四件事——它们在哪里（The four items called out in the brief — where they live）

| 事项 | 在哪里 | 必须发生什么 |
|---|---|---|
| **许可下拉框必须是 Apache-2.0，而不是表单示例里预填的许可** | `06-submission-checklist_v3.md` §A-2 第 7 行、§K 第 2 行 | 项目随包发布了官方参考运行时，它的 `runtime/LICENSE.txt` 是 Apache License 2.0。选示例许可会与知识产权条款相矛盾。确认表单里 Apache-2.0 可选，并让仓库的 LICENSE 与之一致。 |
| **"Explanation of how you improved your project during the hackathon"（你如何在黑客松期间改进了项目）** | `06-submission-checklist_v3.md` §A-2 第 5 行、§K 第 3 行 | 这一项可能存在于标准表单上，而 Rules §4 "New & Existing" 要求参赛者说明项目在提交期内是如何被显著更新的。我们的项目是在提交期内创建的——登录后确认确切措辞，然后写真实的答案。不要臆造这一项或它的措辞。 |
| **描述字段长度上限** | `01_technical-proposal_v3.md` 第 20 行、`06-submission-checklist_v3.md` §A-2 第 8 行与 §K 第 1 行 | 帮助文章 122 与 126 都没有记录上限。以表单上的实际显示为准；文档文首已经写明上限就是表单显示的那个。如果存在上限，先压缩 §8 的行文，绝不压缩 §3–§6。 |
| **BYOK 用户自选路径的证据（规范 §6 检查 2）** | `01_technical-proposal_v3.md` 第 172 行、`02_ppt-outline_v3.md` 第 14 页、`03_demo-video-script_v3.md` 01:18–01:26、`06-submission-checklist_v3.md` §D 第 2b 行 | 我们提供 BYOK，所以检查 2 的条件分支是一项真正的义务。演示那一段必须展示访客自带的密钥驱动出真实答案，且密钥从不离开浏览器。把证据（录制 + 日志）留在清单那一行里。 |

---

### 3. 什么*不是*占位符（What is *not* a placeholder）

这些都已经决定，最后一轮里不要再翻动：

| 事项 | 决定 | 为什么 |
|---|---|---|
| 视频是否模糊品牌名 | **视频里模糊，站点上保留全名** | 官方的商标限制写在视频提交条目里；规则对站点内容没有施加同等限制，而项目决策是在站点与数据里暴露真实品牌名。 |
| 项目是否说明奖金到账日期 | **永远不说** | 我们自己的保守政策。Rules §8 规范的是奖金发放流程；它并不禁止参赛者提及它。 |
| 演示是否一条连续录制 | **是，我们自己的选择** | Devpost 的博客明确允许剪辑与多条 take；我们仍然先导出一镜到底的安全版。 |
| 是否使用文字转语音旁白 | **不用** | 本场要求参赛者本人讲解，尽管 Devpost 博客的 FAQ 说多数黑客松可以用 TTS。 |
| 权威数据集数字 | **固定** | 由 `scripts/build_dataset.py` 生成进 `data/meta.json` 与 `data/metrics.json`，并由项目的契约测试断言。如果某份文档与站点不一致，以站点为准。 |
| 提交日期 | **目标 2027-01-04 08:00 PT**；官方截止 2027-01-11 8:00 am PT | 至少提前一周，换来主办方的基线资格预检（Devpost 帮助文章 126，第 6 步）。 |

---

### 4. 最终闸门——每一行不打勾，什么都不发（Final gate — nothing ships until every line is ticked）

**内容完整性**
- [ ] 第 1 节里的每一个占位符都填上了真实、有来源的值——没有估计值，没有"大约"，没有残留的占位符。
- [ ] 中文对照本承载的是同样这些填好的值；中文里也不残留任何占位符。
- [ ] 31 处位置全部核对过；每一行"怎么验证"那一步确实跑了，而且通过了。

**数字**
- [ ] 每一份文档里的每一个数字都与 `data/README.md` §0（或 `data/metrics.json`）完全一致。
- [ ] `08-canonical-numbers-change-list.md` §3 列出的每一个作废值零出现——修正前的语料规模与分平台计数、修正前的引用与来源计数、修正前的品牌引用比例、修正前的京东覆盖口径、作废的动作名与作废的层名。
- [ ] 作废的动作名与作废的层名零命中：`grep -rniE "get_g+ge|[^a-z]g+ge layer" 0*_v3.md` 不返回任何东西。
- [ ] 任何标题都没有使用作废的层名。

**表单**
- [ ] 许可下拉框 = **Apache-2.0**，与仓库 LICENSE 及随包运行时的许可一致。
- [ ] 描述字段长度已确认（或确认没有限制），并对提交的文本重新测量。
- [ ] "Explanation of how you improved your project during the hackathon" 按字段的真实措辞作答。
- [ ] 项目名称、标语、缩略图（≤5 MB，3:2）、built-with 标签（≤25）、提交者类型、国家、类别全部填好。
- [ ] 视频 URL 在 YouTube 上是公开的；截图已附上；仓库 URL 已粘贴。
- [ ] 草稿已保存，然后在 **2027-01-04 08:00 PT** 之前提交，以触发基线资格预检。

**符合性与可用性**
- [ ] 七条规范检查全部通过，包括 BYOK 分支，每一条在 §D 里都链上证据。
- [ ] 站点公开可达、免费、不受限制，每个公开产物都带 CORS。
- [ ] 站点一直在线到 **2027-01-18 5:00 pm PT**；README 写明这项承诺。
- [ ] 演示视频 ≤ 1:58，展示带真实数据的真实站点，且安全版已归档。
- [ ] **第 5 步是在新会话里录的**——这句是第一个问题，所以 runtime 调的是五助手对照。
- [ ] **卡片出来了**：问题行、英文结论行、五行表格、折叠的「What each assistant answered」、来源链接；鼠标在停留期间一直停在表格上。
- [ ] **停留守住了**：表格 4 s → 下滚 2 s 到来源链接 → 回表格。
- [ ] **念出来的事实与卡片一致**：DeepSeek 十九个来源、零品牌；Wenxin 什么都没有；只念计数，品牌名打码。
- [ ] **没有任何一个镜头停在原始 JSON 上**：工具调用 trace 默认收起；即使展开，也只念一句"下面是完整的工具调用记录"。
- [ ] **元宝那一格的「without link」标记在画面上可见**——镜头里不会只剩一句「4 sources · 0 domains」孤零零地摆着。
- [ ] **面板上京东那一行在镜头里看得清**——「11 个文档 · 231 条记录 · 44 条不重复评论（同一条内联评论在多个 SKU 上重复出现）」；这一镜的口播预算给了方法那句，所以京东是「展示」而不是「念出」。

---

### 5. 复核命令（Re-verification commands）

```shell
# rebuild the dataset and re-assert every canonical number
cd /Users/qhy/Desktop/ai-comp/site && sh scripts/build.sh

# placeholder sweep across the v3 set
cd /Users/qhy/Desktop/ai-comp/submissions/cognizant
grep -n "TBD" 01_technical-proposal_v3.md 02_ppt-outline_v3.md 03_demo-video-script_v3.md \
             04_qa-answers_v3.md 05-cn-mirror_v3.md 06-submission-checklist_v3.md

# typo and superseded-number sweep
# 笔误扫描——写法刻意不直接拼出被禁字符串，同时排除只是恰好含同样字母的普通词
grep -rniE "get_g+ge|[^a-z]g+ge layer" 0*_v3.md

# 作废值扫描——黑名单以权威变更清单为准，不在此处复制
sed -n '/^## 3\. Things that must not appear/,/^## 4\./p' 08-canonical-numbers-change-list.md \
  | grep '^- ' | sed 's/^- //' > /tmp/retired-tokens.txt
while IFS= read -r s; do
  [ -z "$s" ] && continue
  grep -rniF -- "$s" 0*_v3.md && echo "HIT: $s"
done < /tmp/retired-tokens.txt
# public artefacts must answer with CORS
curl -sI -H "Origin: https://judge.example" <SITE>/agent-manifest.json
curl -sI -H "Origin: https://judge.example" <SITE>/.well-known/nsdeploy.json
```
