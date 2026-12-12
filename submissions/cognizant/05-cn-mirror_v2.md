# GEO Answer Radar — v2 中文对照本（Eason 自用阅读 / 排练稿 · 不提交）

> **这是什么：** 这是 Eason 自己的中文对照阅读稿，对应 v2 这一套英文文件，**不作为参赛材料提交**，也不上传 Devpost。
> **提交口径：** 按官方规则，所有提交材料必须为英文（"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted"）——Devpost 上的文本描述、演示视频，以及答辩现场开口说的，全部是英文。本文件只服务 Eason 本人的阅读与排练。
> **权威版本：** 英文原稿为准。本中文文件与英文原稿如有任何出入，一律以英文原稿为准。
> **对应关系：** 一 ← `01-technical-proposal_v2.md`；二 ← `02-ppt-outline_v2.md`；三 ← `03-demo-video-script_v2.md`；四 ← `04-qa-answers_v2.md`；五 ← `06-submission-checklist_v2.md`；六 ← `07-v2-change-log.md`。所有数字的唯一来源是 `00-real-data-factsheet.md`。
> **占位符：** 英文原稿的 `[TBD: real value]` 在本文件中一律写作 `待填：真实数值`，位置与含义完全对应，**未作任何填写**。
> **官方规则引文：** 凡英文原稿中出现的官方规则原文与官方博客原文（如 "All Submission materials must be in English…"、"less than two (2) minutes"、"Judges are not required to watch beyond two minutes"、"Your demo video is often the first thing judges see, and sometimes the only thing."），本文件都在中文旁边保留英文原句，方便逐字对照官网核验。
> **两个外部链接（本轮核对过原文）：** Devpost 官方博客《How to make a winning hackathon demo video》→ https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ；Devpost 帮助中心 "Know Your Submission Steps" → https://help.devpost.com/article/126-know-your-submission-steps 。
> **他赛引文标注：** "Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**" 出自 **Codegeist 2026 官方规则 §6**（https://codegeist2026.devpost.com/rules ）——**那是另一场黑客松的评审维度，只作参照，不是本场规则**。

---

## 一、参赛技术方案文档 v2（中文对照）

> 对应原文：`01-technical-proposal_v2.md`

### 文首信息块（中文对照）

> **项目（Project）：** GEO Answer Radar
> **一句话（One-liner）：** 一个开放的智能体化网站，任何其他智能体化网站都可以向它查询品牌洞察——针对任意产品问题，它返回 AI 助手是怎么回答的、引用了哪些品牌，以及这些回答背后可追溯的真实评论证据，并附带平台、原始帖子与时间戳溯源。
> **只读动作（Read-only actions）：** `get_citation_matrix`、`get_geo_answers`、`get_review_evidence`
> **赛事（Competition）：** Open Agentic Web Challenge（Cognizant，托管于 Devpost）。提交截止 2027-01-11 8:00 am PT（16:00 UTC）；评审时间 2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT。
> **这份文档是什么（What this document is）：** 它既是 Devpost "text description"（文本描述）提交字段，也是书面技术方案。它用英文写成，是因为官方规则要求如此（"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted"）。
> **占位符（Placeholders）：** `待填：真实数值` 标记提交前必须实测或部署的产物；这里其他每一个数字都可追溯到真实产物，来源见 `00-real-data-factsheet.md`。**发送前必须解决每一个占位符。** **Devpost 文本描述提交字段用第 1–6 节（实测 2,779 词，按 raw `wc -w` 口径；含至少一个字母数字字符的空白分词为 2,663；每次改动后重量）；第 7–9 节是书面技术方案的附录。** **Devpost 官方帮助文档没有写描述字段的长度上限——登录后以输入框的实际提示为准（需登录确认）。** 如果描述字段因长度受限拒收，就提交第 1–6 节，其余部分作为书面技术方案保留。
> **闸门（Gate）：** `06-submission-checklist_v2.md`；**变更说明（change log）：** `07-v2-change-log.md`。

---

### 1. 问题，三句话（The problem, in three sentences）

如今 AI 助手同时替消费者和品牌方回答产品问题，但没有人能审计这些答案——因为一条 AI 答案到手就是一段散文，背后没有任何可用的溯源。品牌团队无法判断：答案里被点名的那个品牌，是否就是真实买家真正在讨论的品牌；而购物智能体也无法拿那条推荐"本应代表"的评论去核验这条推荐。GEO Answer Radar 把这一层审计能力发布为一个开放的智能体化网站：任何智能体站点都可以调用它，它返回助手的答案、它引用的品牌，以及这些引用背后的真实评论证据，并且每一条声明都带有平台、原始帖子与时间戳溯源。

---

### 2. 我们做了什么（What we built）

我们做了一个公开可访问的智能体化网站，它在两层数据集之上发布三个只读动作：一层是**助手答案层（assistant answer layer）**，另一层是**真实评论真值层（real-review ground-truth layer）**。

**助手答案层（The assistant answer layer）。** 我们向五个中文 AI 助手——doubao、yuanbao、qianwen、wenxin 和 deepseek——问了同一组 22 个关于蛋白粉与肌酸的产品问题（功效、剂量、时机、安全性、副作用、生命周期、人群适配）。我们在可能的 110 份中收集到 107 份答案记录与 107 份追问（缺三份：`q16` × qianwen 和 deepseek，`q22` × yuanbao），其中 85 份带有独立恢复出来的来源清单。这些答案引用了 974 条来源条目（其中 869 条带链接、105 条只有标题），去重后对应 497 个不同的来源链接、494 个不同的来源标题与 173 个来源域名；107 份答案中有 37 份（35%）点名了至少一个品牌，29 份点名了两个或更多，22 个问题中有 21 个产生了品牌引用，这些引用共涉及 24 个品牌。

**真实评论真值层（The real-review ground-truth layer）。** 我们在五个平台收集了 7,114 条真实用户评论——淘宝（33 个帖子，4,584 条评论）、京东（11 个帖子，231 条原始记录，跨 SKU 重复的同一条内联评论去掉后是 44 条唯一评论）、小红书（54 篇笔记，1,609 条评论）、知乎（54 个条目，829 条评论）、什么值得买（8 个条目，48 条评论）——共 160 份文档，其中 157 份带评论，构建于 2026-08-15。

**两层合在一起产出什么（What the two layers together produce）。** 助手引用的品牌并不是真实买家讨论的品牌，而且这种错配是双向的。核心论点是：**一条没有证据层支撑的 AI 答案，不是决策级（decision-grade）的**——而这个差距是可度量的，不是修辞。

#### 2.1 具名角色，与一个能叫停的席位（Named roles, and one seat that can veto）

这个智能体网络被写成一小组具名角色，并带有一项明确的"叫停"权限——因为一个主题就是信任的产品，必须展示信任是在哪里被强制执行的。

| 角色 | 网络智能体 | 职责 |
|---|---|---|
| **前台（The Desk）**（`front_man`） | 前置智能体 | 唯一与外部世界对话的智能体。它负责澄清、派发并返回答案；它不能单独断言一条声明。 |
| **采集员（The Collector）**（`retriever`） | 内部智能体 | 拉取某个问题的候选评论记录与助手答案。 |
| **矩阵分析师（The Matrix Analyst）**（`analyst`） | 内部智能体 | 构建引用矩阵：哪个助手引用了哪个品牌，以及引用了多少次。 |
| **报告员（The Reporter）**（`reporter`） | 内部智能体 | 渲染答案、矩阵与覆盖落差。 |
| **否决位（The Refuser）**（`verifier`） | 内部智能体 —— **审计席（the audit seat）** | 唯一拥有否决权的角色。它拦截任何无法对照可回溯原始帖子重新核验的声明、答案与跨源拉取；并且它负责用户会看到的两种拒绝状态：*refused* 与 *not covered*。 |

**否决位是一个访客能看懂的机制，而不是一个配置文件。** 站点渲染的每一张答案卡都带着否决位的判定——`verified`、`refused` 或 `not covered`——而一张拒绝卡会说明原因，以及究竟需要什么才能回答它。同一份判定随 API 数据载荷一起传递，因此调用本网站的智能体学到的是"这条声明被拒绝了"，而不只是它不存在。否决位还握有第二项否决权：在与任何其它源发生接触之前，对等策略会指明目标并要求批准，而被拒绝的源会产生一个可见的拒绝，而不是静默超时。

#### 2.2 数据可信度面板——把我们的证据做成界面（The data credibility panel — our evidence, shown as an interface）

证明一个实现是真实的，最快的方式是把自己的测量面公开出来。因此站点带有一个常驻的**数据可信度面板（data credibility panel）**，说明我们的数字意味着什么：

| 面板字段 | 它说明什么 |
|---|---|
| **快照日期（Snapshot dates）** | 助手答案是 **2026-08-16 至 2026-08-17** 的一张快照，评论语料是更早一次独立的采集，**2026-08-15**。两个日期都发布在公开 JSON 里——站点从不只用一个日期盖两层。 |
| **覆盖度（Coverage）** | 22 个问题 · 5 个助手 · 收集到 107 / 110 份答案 · 三个缺失槽位被点名，而不是被藏起来。 |
| **语料（Corpus）** | 7,114 条评论 · 160 份文档（157 份带评论）· 5 个平台，并按平台分别拆出计数。 |
| **引用矩阵方法（Citation-matrix method）** | 什么算一次引用（挂在答案上的来源条目；品牌按被引来源标题来匹配）、85 份答案另外带有一份独立恢复出来的来源清单、以及 40 份答案完全不含内联来源条目。 |
| **可复核的来源域名（Re-checkable source domains）** | 494 个不同的被引来源标题，带域名与计数，每一条都能回链到原始帖子；974 条引用条目里有 105 条只有标题、因此没有域名。 |
| **已知局限（Known limits）** | 京东覆盖是部分的——11 个帖子、231 条原始记录，去掉跨 SKU 重复的同一条内联评论后只有 44 条唯一评论；品牌匹配是基于字符串的，所以只以未登记写法出现的品牌仍可能漏掉；有三份答案缺失。 |

本提交材料里的数字，就是这个面板展示的数字：评委可以打开它，读到我们自己数据集的确切账目，并复核我们说可复核的来源。

#### 2.3 架构（Architecture）

这个站点是一个静态的开放智能体化 web 实现：一个已发布的纯数据智能体网络、一个加载它的浏览器运行时，以及一个人和其它智能体都会调用的交互界面。

- **智能体网络（纯数据）（Agent network, pure data）。** 上面的五个角色被组合成一个前置智能体加四个带委派规则的内部智能体，收在一个已解析的 JSON 网络文件里——一张组合出来的智能体图谱，而不是一个"外挂搜索框的提示词"。
- **三个只读动作（Three read-only actions）。** `get_citation_matrix` 返回每个助手是怎么回答一个问题的，以及每个答案引用了哪些品牌；`get_geo_answers` 返回原始答案及其恢复出来的引用；`get_review_evidence` 返回给定品牌、声明或引用背后的真实评论证据，每条记录都带平台、原始帖子引用、时间戳与判定。
- **发现面（Discovery surface）。** 站点发布 `agent-manifest.json`（描述该网络及其能力）、纯数据网络文件、用于对等网络映射的 `links.json`，以及 `.well-known/` 发现文件（按 spec §3.3 属**可选**），全部带宽松 CORS，因此其它智能体站点可以读取它们并加载该网络。URL：`待填：真实数值`。
- **可插拔推理（Pluggable inference）。** 站点有一条默认的、由发布方出资的推理路径，因此访客或评委完全不需要 API 密钥；同时也支持自带密钥（BYOK）路径。默认路由器与 BYOK 路由器是两个独立端点，并且访客的密钥绝不会到达对等站点。
- **跨源组合（Cross-origin composition）。** 第二个智能体站点可以在获得明确的用户同意、并指明目标源之后，按名称加载我们的网络，并把它运行在调用方自己的浏览器里。对等站点 URL：`待填：真实数值`。

---

### 3. 评审标准：技术实现（Judging criterion: Technological Implementation）

> 官方措辞（Official wording, Rules §6）：*"How well is the project built, and how effectively does it use the open agentic web specification?"*
> 中文：项目本身构建得如何，以及它多有效地使用了开放智能体化 web 规范？
>
> 这里所对应的门槛，引自**另一场黑客松**的官方规则——Codegeist 2026 §6（https://codegeist2026.devpost.com/rules ）——**只作参照，不是本场规则**：*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"*
> 中文：当它被测试时，这个应用是否像是一个真实、能工作、非平凡的实现，而不只是一个浅层的包装层**或一条写死的演示路径**？

我们在这里按对规范的符合度、以及评委实际能测到什么来得分，而且我们是照着规范自带的互操作性检查清单来设计的。

我们发布一个符合规范、公开可访问的 `.json`，描述该智能体网络及其能力；已解析的、纯数据的网络定义 JSON，没有本地 include，也没有环境变量替换；`links.json`；以及一个可以运行该网络的浏览器 `runtime` 文件——这些文件都以宽松 CORS 提供服务，因此另一个源上的浏览器可以取到它们。部署路径：`待填：真实数值`。

我们对着规范自带的**全部七条**互操作性检查做演示（spec §6）：(1) 从一个普通 HTTPS 主机发布双 agent 的 HOCON 网络与 manifest；(2) 在浏览器里用站点发布的默认路由器与默认模型加载并运行该网络——**而且因为我们提供 BYOK，还要演示用户自选路径**；(3) 通过一个注册过的站点动作调用一个内部智能体与至少一个可落地能力；(4) 在用户批准后，从第二个源加载一个名称精确匹配的网络，并在调用方浏览器中本地运行它；(5) 在用户 key 生效时，证明第二个站点既收不到该 key、也无法更改调用方的路由器；(6) 证明私有上下文不会到达对等方，除非某个具名字段被显式允许；(7) 展示对无效网络、组合循环、超预算请求与被拒绝的源都有可见错误。符合性运行结果：`待填：真实数值`。

**为什么我们在这里能拿分（Why we earn points here）。** 难的部分不是界面，而是证据层：我们在不使用任何厂商分析 API 的情况下，做出了 107 份助手答案记录与跨五个平台的 7,114 条真实评论，并把这套语料变成一个符合规范的、别的站点可以调用的可查询智能体网络。一个聊天机器人外壳可以展示同样的答案；但它没法把它们展示成跨源可携带的数据，同时强制执行密钥与私有上下文边界，带一个能拒绝声明的否决席，以及一个把我们自己的局限也发布出来的产品内面板。

---

### 4. 评审标准：设计（Judging criterion: Design）

> 官方措辞（Official wording, Rules §6）：*"Does the project deliver a complete, coherent product experience not just a technical proof of concept?"*
> 中文：项目是否交付了一个完整、连贯的产品体验，而不仅仅是一个技术概念验证？

这个产品是一段连贯的体验，服务两类受众——人类品牌分析师与调用方智能体——而两者从同样的三个动作里拿到同样的答案结构。

访客进来，不需要 API 密钥就能问一个真实的产品问题，并排看到助手答案、看到引用了哪些品牌、下钻到某条引用背后的真实评论证据、看着否决位拒掉一条无法落地的声明，并读到可信度面板，明白我们的数字究竟覆盖了什么。这条流程没有死路：超出我们覆盖范围的问题会返回明确的 "not covered"（未覆盖）并说明原因，而不是给出一个自信的猜测——因为一个会编造的产品，恰恰是本项目所反对的那个产品。

**界面与智能体 API 之间的一致性（Consistency between interface and agent API）。** 界面渲染的每一个答案，就是动作返回的那一份数据载荷，带着相同的溯源字段与相同的判定，因此做视觉检查的评委和做程序化检查的集成者，看到的都不是"低配版的事实"。

**自证即界面（Self-evidence as an interface）。** 可信度面板不是一个文档页——它是产品表面的一部分，从每一个答案都可以到达，并且把我们自己的局限与自己的数字并排放在一起。面对一个关于品牌声明的产品，评审者的第一反应是"谁说的？"；这个产品在这个问题被问出来之前就回答了它。

**诚实的失败状态（Honest failure states）。** 没有落地依据的声明会被拒绝；跨源拉取由一个指明目标源的同意提示把关；无效输入、预算超支与被拒绝的源都会产生可见错误，而不是沉默。我们还发布一个静态的、无 JavaScript 的报告页作为兜底，即使运行时加载失败，证据依然可达。实测的任务完成时间与引用矩阵回答延迟：`待填：真实数值`。

**演示展示的是东西在跑，而不是在录像（The demo shows the thing working, not a recording of it）。** 我们的演示视频是一段对已部署站点的单条连续屏幕录制，跑的是真实数据集——问题在镜头前现场输入，矩阵从实时数据里渲染出来，一次拒绝实时发生——因为看起来"非平凡"最快的方式，就是在镜头前真的非平凡。

---

### 5. 评审标准：潜在影响（Judging criterion: Potential Impact）

> 官方措辞（Official wording, Rules §6）：*"Does the project make a credible, specific case for solving a real problem for a real audience and does the solution actually address it based on what's demonstrated? Does it include any tools or services the Entrant built and shared with the community while creating the Project?"*
> 中文：项目是否为一个真实受众解决一个真实问题给出了可信、具体的论证，并且方案是否真的基于所展示的内容解决了它？项目是否包含参赛者在创建项目过程中构建并与社区共享的工具或服务？

**受众是具体的（The audience is specific）。** 品牌侧的内容与 GEO 团队，以及越来越多地横在消费者与购买之间的购物智能体。它们共享同一个具体痛点：它们把 AI 答案当作无法核实的散文消费掉。今天没有一个开放的、机器可调用的数据源能说出："助手就是这样回答问题 X 的，它们点名了这些品牌，而真实买家对这些品牌实际上就是这么说的。"

**问题是真实的，方案在证据上解决了它（The problem is real and the solution addresses it, on evidence）。** 在 107 份助手答案中，有 37 份引用了至少一个品牌；这些引用涉及的 24 个品牌，与真实讨论在两个方向上都背离——Sparklevita 被引用 17 次，在我们 7,114 条评论里**没有覆盖（no coverage）**（没有覆盖＝语料里没有提到它的评论，不是一个实测的零）；Nutrend 被 35 条评论提到，却只被 5 份答案引用（被低估 7 倍）；Muscletech 被 31 条评论提到、只有 7 份答案引用（低估 4 倍）；Comfit 被引用 21 次，出现 133 次；foyes 被引用 9 次、出现 87 次。一个只按 AI 答案行动的品牌，会行动在错误的品牌上；一个不附证据就复述答案的购物智能体，会给出与它声称代表的评论相悖的建议。

**我们与社区共享了什么（What we shared with the community）。** 我们发布的是自己构建的产物，而不只是演示：22 个问题 × 5 个助手的答案—引用矩阵，以开放 JSON 形式；去标识化的多平台评论语料，带平台、原始帖子与时间戳溯源；去标识化配方，以及一份说明抽样范围、时间窗口与许可证的数据声明；还有智能体网络、manifest，以及一个任何智能体站点都能直接引入的可复用证据 schema 组件。我们还会向官方 agentic-websites 索引提交一个 pull request，让其它智能体站点能主动发现我们，而不是等着被找到。官方规则指出，与社区共享的工具与服务"may be considered under the Potential Impact criterion"（可在"潜在影响"标准下被考量），而这些正是我们在创建项目过程中构建的工具。仓库地址：`待填：真实数值`；索引 PR：`待填：真实数值`。

**评审期内的触达（Reach during judging）：** 查询或加载过我们网络的不同智能体或智能体站点数量：`待填：真实数值`。

---

### 6. 评审标准：创意质量（Judging criterion: Quality of the Idea）

> 官方措辞（Official wording, Rules §6）：*"Is this a creative, non-obvious use of an open agentic website and does the team show genuine understanding of the problem space?"*
> 中文：这是不是对开放智能体化网站的一次有创意、非显而易见的使用，并且团队是否展现了对问题空间的真正理解？

**非显而易见的一步（The non-obvious move）。** 这个项目显而易见的版本是"一个关于我们品牌的聊天机器人"，而这样的东西网上已经多到数不清。我们做了相反的事：我们把 AI 答案当作*被审计的对象*，并把审计轨迹本身作为产品发布——一份"答案 + 引用"的矩阵，与真实评论连接起来，以一个其它智能体可以在自己工作流里调用的智能体网络形式提供。开放智能体化 web 上真正有意思的智能体，不是那个回答消费者的那个，而是那个在消费者被影响之前先去检查答案的那个；而这个检查者需要一个开放的、标准的、机器可读的事实来源。我们把那个来源建出来了。

**对问题空间的真正理解（Genuine understanding of the problem space）。** 开放智能体化 web 不只是关于智能体互相调用；它更关乎谁可以代表谁行动、以何种可见度行动。所以我们给网络设了一个具名的、能说"不"的席位——否决位——并给了它两项否决权：对无法重新核验的声明，以及对未获批准的源。规范里的治理条款由此变成产品特性，而不是合规负担：任何跨源拉取之前必须同意，并指明目标源；私有上下文默认拒绝，只通过被显式点名的字段传递；fail-closed（失败即拒绝）行为并给出可见错误；溯源作为一等输出数据携带，而不是脚注。我们的证据模型是同一个想法在数据层的体现——一条找不到可回溯原始帖子的声明，根本不会被返回。

**为什么这个想法难以被浅层复制（Why this is hard to copy shallowly）。** 容易模仿的版本是"搜索框后面放一个静态 JSON dump"。真正花功夫的是那个连接动作：把助手答案、它们的引用与恢复出来的来源标题，对齐到一套去标识化的多平台评论语料上，然后把背离度作为一等的产品输出报出来，并配一个声明级校验器，拒绝任何无法对照原始帖子重新核验的东西。

---

### 7. 数据、溯源、隐私与许可（Data, provenance, privacy and licensing）

**我们采集了什么（What we collected）。** 只采集上述五个平台上公开可见的用户生成内容，使用运营者自己的登录浏览器会话，并刻意压低请求频率；我们没有尝试绕过任何平台的反自动化风控，而且京东覆盖度明确是部分的（11 个帖子、231 条原始记录、跨 SKU 重复去掉后 44 条唯一评论）。语料采集时间戳：2026-08-15。

**去标识化（De-identification）。** 我们不发布任何账号昵称、头像 URL、订单号、电话或地址，也不发布任何精确到秒、可能重新识别发帖者的时间戳；时间戳在保留先后顺序的前提下被粗化，字段名在数据声明里都有文档说明。

**发布的摘录（Published excerpts）。** 站点发布的是短摘录，加上平台、原始帖子引用与时间戳，而不是全文转载。

**命名（Naming）。** 品牌名之所以出现，是因为这个产品的论点恰恰是"助手点名了哪些品牌"；站点带有一份事实性 / 指示性使用声明，并指向每一个原始帖子。演示视频里对品牌名做了模糊处理，因为官方规则限制视频提交中出现第三方商标。

**许可（Licensing）。** 项目许可证与随附运行时的许可证：`待填：真实数值`。

---

### 8. 我们事先声明的局限（Limitations we state up front）

1. **京东覆盖是部分的（JD coverage is partial）。** 京东有 11 个帖子：采集到 231 条评论记录，去掉跨 SKU 重复的同一条内联评论后只有 44 条唯一评论，所以"语料中不存在"不等于"市场中不存在"。本文档中每一条"缺失"结论，都只在我们持有的 7,114 条评论范围内成立；语料里完全没有评论的品牌标注为**没有覆盖（no coverage）**，而不是一个实测的零。
2. **110 份助手答案里缺三份（Three assistant answers are missing）**，因此按品牌统计的引用数是下界。
3. **引用是通过两条通道恢复出来的（Citations were recovered through two channels）。** 107 份答案中有 40 份不含内联来源条目；85 份答案有单独恢复出来的来源清单。引用数是"恢复出的来源数"，两条通道并不均匀。
4. **品牌匹配是基于字符串的（Brand matching is string-based）**，所以别名与中英文变体会互相低估；奥普帝蒙和 "ON海外" 在这里是分开计数的。
5. **一个品类，一个市场（One category, one market）。** 蛋白粉与肌酸、中文助手、中文平台。方法可以泛化，这套数据集不行。
6. **助手层是一张快照（The assistant layer is a snapshot）。** 助手答案会随版本与运行而漂移；我们的矩阵记录的是这五个助手在 2026-08-16 至 2026-08-17 说过的话，发布的 JSON 也带着这个时间戳。

这六条局限同时也展示在产品的可信度面板里，因此用户看到数字的同一刻，也看到这些局限。

---

### 9. 下一步（What comes next）

- **补上京东缺口（Close the JD gap）**——京东只有 11 个帖子、44 条唯一评论，而平台目录大得多——并新增三个平台，沿用同一套去标识化流程与同一份有文档记录的抽样窗口。
- **让引用矩阵变成活的（Make the citation matrix live）**：按计划把 22 个问题重跑给五个助手，并发布增量，使矩阵成为 GEO 团队的一条趋势线，而不是一次性审计。
- **把 schema 作为共享组件开放（Open the schema as a shared component）**——一套其它智能体站点可以采用的证据与引用矩阵 schema，让"被助手引用"和"被评论证实"在整个 web 上变得可比较。
- **把发布方出资路径作为一种开放范式发布（Ship the publisher-funded path as an open pattern）**，包含官方托管指引所要求的硬性支出上限与按 IP 限流，让任何团队都能安全地跑一个零密钥的智能体化站点。
- **在评审期内运营这个站点（Operate the site through the judging period）。** 站点保持公开、免费且无限制运行，直到评审期在 2027-01-18 5:00 pm PT 结束；并且仓库 README 会写明这份运营承诺、数据快照日期与去标识化方法。

---

### 每一项标准如何被证明、在哪里能看见 —— 已移入提交清单第 I 节

> 四项官方标准分别由哪张幻灯片、哪一秒视频、哪个公开产物证明，映射表移入
> `06-submission-checklist_v2.md` 第 I 节（Criterion → proof → where a judge sees it），
> 本节中文对照见下方「五、提交清单 v2」的 I 节。

---

## 二、PPT 大纲 v2（中文对照）

> 对应原文：`02-ppt-outline_v2.md`

### 文首信息块（中文对照）

> **形式（Format）：** 18 页幻灯片，英文，用于现场讲演走查。旧的 16 页大纲保留在 `02-ppt-outline.md` 里作对照。
> **每页结构（Per slide）：** 标题、三个要点、一句口播。
> **评分项标签（Criterion tags）：** `TI` Technological Implementation（技术实现）· `D` Design（设计）· `PI` Potential Impact（潜在影响）· `QI` Quality of the Idea（创意质量）。带 **★** 的页面决定评委的第一印象。
> **v2 相对 v1 的变化：** 新增第 5 页（具名角色）、新增第 6 页（作为机制的否决位）、新增第 9 页（可信度面板——自证即界面），第 16 页加上社区索引 PR，第 18 页合并了局限、下一步与收尾，而排练优先级现在跟着视频新的 15 秒 / 现场 / 30 秒结构走。
> **每一个数字都是真实的**，可追溯到 `00-real-data-factsheet.md`；`待填：真实数值` 必须在讲这份 deck 之前解决。

---

### Slide 1 — GEO Answer Radar ★ (QI)

- 一句话说明问题：关于产品的 AI 答案是一段没有溯源的散文，因此没有人能审计它。
- 谁有这个问题：品牌侧的 GEO 团队，以及横在消费者与购买之间的购物智能体。
- 我们发布什么：助手是怎么回答的、引用了哪些品牌，以及这些引用背后的真实评论。

> **口播（EN）：** "Every AI answer about a product is unauditable prose. We publish the audit layer as an open agentic web site that any agentic site can call."
> **口播（中）：** "关于产品的每一条 AI 答案都是无法审计的散文。我们把这一层审计能力发布成一个开放的智能体化网站，任何智能体化网站都能调用它。"

### Slide 2 — 差距，用数字说话 ★ (QI, PI)

- 107 份助手答案中有 37 份（35%）点名了至少一个品牌，涉及 24 个品牌；22 个问题中有 21 个产生了品牌引用。
- Sparklevita：在 17 份答案中被引用，在我们持有的 7,114 条真实评论里没有覆盖（no coverage）——没有覆盖是指语料里没有提到它的评论，不是一个实测的零。
- Nutrend：35 条评论提到它，被 5 份答案引用（低估 7 倍）；Muscletech：31 条评论、7 份答案引用（低估 4 倍）；Comfit：被引用 21 次，出现 133 次；foyes：被引用 9 次、出现 87 次。

> **口播（EN）：** "The brands assistants cite and the brands buyers discuss are not the same brands — and we can measure the difference."
> **口播（中）：** "助手引用的品牌和买家讨论的品牌不是同一批品牌——而且这个差距我们可以量出来。"

### Slide 3 — 我们做了什么 (D, TI)

- 两层：助手答案层（22 个问题 × 5 个助手）与真实评论真值层（7,114 条评论，5 个平台）。
- 一个界面：三个只读动作——`get_citation_matrix`、`get_geo_answers`、`get_review_evidence`。
- 以符合规范的智能体化网站形式发布：manifest、纯数据网络、浏览器运行时、可跨源读取的发现文件。

> **口播（EN）：** "We built a two-layer evidence service and published it as a browser-runnable agent network, not a dashboard."
> **口播（中）：** "我们做了一个两层的证据服务，并把它发布成可在浏览器里运行的智能体网络，而不是一个仪表盘。"

### Slide 4 — 那 22 个问题 (QI)

- 真实类别：功效与见效时间（2）、剂量（5）、安全与副作用（6）、人群适配（4）、生命周期（2）、实操与储存（3）。
- 安全类问题占主导："does creatine cause hair loss"（肌酸会导致脱发吗）、"is protein powder bad for the kidneys"（蛋白粉伤肾吗）、"is creatine a steroid"（肌酸是类固醇吗）。
- 每个发布的问题都配一份英文释义，供非中文读者阅读。

> **口播（EN）：** "The questions are the ones real buyers type, and safety questions are the majority — which is exactly where an unverifiable answer does the most damage."
> **口播（中）：** "这些问题就是真实买家会敲进去的问题，而安全类问题占多数——这正是一个无法核实的答案伤害最大的地方。"

### Slide 5 — 团队：五个具名角色 ★ (TI, QI)

- **前台（The Desk）**（`front_man`）—— 唯一与外部世界对话的智能体；它负责派发与返回，但无法单独断言一条声明。
- **采集员（The Collector）**（`retriever`）—— 拉取候选评论与助手答案。
- **矩阵分析师（The Matrix Analyst）**（`analyst`）—— 构建引用矩阵：谁引用了哪个品牌。
- **报告员（The Reporter）**（`reporter`）与**否决位（The Refuser）**（`verifier`）—— 渲染答案；以及否决一切无依据的东西。

> **口播（EN）：** "Five named roles: a desk, a collector, a matrix analyst, a reporter, and one that says no."
> **口播（中）：** "五个具名角色：一个前台、一个采集员、一个矩阵分析师、一个报告员，还有一个说「不」的。"

### Slide 6 — 否决位：那个能说"不"的席位 ★ (TI, D, QI)

- 唯一拥有否决权的角色，而且它握有两次否决：对无法对照原始帖子重新核验的声明，以及对未获批准的源。
- 它是一个访客能看见的机制，而不是一个配置文件：每张答案卡都带着它的判定——`verified`、`refused`、`not covered`——并附原因。
- 同一份判定随 API 数据载荷一起返回，因此调用方智能体学到的是"这条声明被拒绝了"，而不只是"它不存在"。

> **口播（EN）：** "The Refuser can veto any claim and any origin — and you watch it happen, with the reason, on every answer."
> **口播（中）：** "否决位可以否决任何声明和任何源——而且你在每一张答案上都能看到它发生，连同原因。"

### Slide 7 — 系统架构 (TI)

- 五个角色被组合成一个前置智能体加四个带委派规则的内部智能体，收在一个已解析的纯数据 JSON 网络文件里。
- 没有本地 include，没有环境变量替换：网络以数据形式传播，并在调用方的浏览器里运行。
- 一种证据对象类型流经界面、动作与 API，判定也包含在内。

> **口播（EN）：** "It is a composed agent graph, not a prompt with a search box — and one evidence type flows through the UI and the API."
> **口播（中）：** "它是一张组合出来的智能体图谱，不是一个外挂搜索框的提示词——而且同一种证据类型同时流经界面和 API。"

### Slide 8 — 证据与溯源模型 (TI, D)

- 每条记录都带平台、原始帖子引用与时间戳；没有可回溯来源的声明会被拒绝。
- 覆盖失败返回明确的 "not covered"（未覆盖），绝不给一个自信的猜测。
- 时间戳被粗化以保护发帖者；昵称、头像、订单号、电话与地址全部移除。

> **口播（EN）：** "If we cannot re-check a claim against an original post, the Refuser stops it from being returned."
> **口播（中）：** "如果我们没法对照原始帖子重新核验一条声明，否决位就会阻止它被返回。"

### Slide 9 — 可信度面板：把我们的证据做成界面 ★ (TI, D, PI)

- 快照日期（助手答案 2026-08-16 至 2026-08-17，评论语料 2026-08-15）、覆盖度（22 个问题 · 5 个助手 · 107 / 110 份答案，三个缺失槽位被点名）、语料（7,114 条评论 · 160 份文档 · 157 个带评论的帖子 · 5 个平台）。
- 界面里的引用矩阵方法：什么算一次引用、85 份答案另外带有恢复出来的来源清单、40 份不含内联条目。
- 可复核的来源域名，以及印在我们数字旁边的已知局限——京东 11 个帖子、44 条唯一评论，基于字符串的品牌匹配。

> **口播（EN）：** "Our own accounting lives in the product: snapshot date, coverage, method, and the sources you can re-check yourself."
> **口播（中）：** "我们自己的账本就住在产品里：快照日期、覆盖度、方法，以及你自己就能复核的来源。"

### Slide 10 — 三个动作 (TI, D)

- `get_citation_matrix` —— 每个助手是怎么回答某个问题的，以及每个答案引用了哪些品牌。
- `get_geo_answers` —— 该问题的原始助手答案，以及它们恢复出来的引用。
- `get_review_evidence` —— 某个品牌、声明或引用背后的真实评论证据，带完整溯源与判定。

> **口播（EN）：** "Three read-only actions cover the matrix, the raw answers and the evidence, and they share one answer shape."
> **口播（中）：** "三个只读动作覆盖矩阵、原始答案和证据，而且它们共享同一种答案结构。"

### Slide 11 — 发现面 (TI)

- 已发布：`agent-manifest.json`、纯数据网络文件、`links.json`，以及 `.well-known/` 发现文件（按 spec §3.3 属可选），全部可跨源读取。
- 对等站点按名称加载我们的网络：最后一段路径就是已发布的网络名。
- 线上地址：`待填：真实数值`。

> **口播（EN）：** "Any agentic site can read our manifest and load our network by name — that is the whole point of publishing it this way."
> **口播（中）：** "任何智能体化网站都能读我们的 manifest、按名称加载我们的网络——这就是以这种方式发布的全部意义。"

### Slide 12 — 跨源组合 ★ (TI)

- 第二个智能体站点，在得到指明目标源的明确同意后，加载我们的网络并在调用方的浏览器里运行它。
- 对方的 manifest 无法替换调用方的路由器；访客的密钥不会到达对等站点。
- 私有上下文原地不动，除非某个具名字段被显式允许。

> **口播（EN）：** "Here is a different site loading our network inside its own browser — the consent names the destination, and our visitor's key never leaves."
> **口播（中）：** "现在这是另一个站点在它自己的浏览器里加载我们的网络——同意提示指明了目标，而我们访客的密钥从不离开。"

### Slide 13 — 可插拔推理 (TI, D)

- 发布方出资的默认路径：访客或评委完全不需要 API 密钥。
- BYOK 路径作为可选项；默认路由器与 BYOK 路由器是两个独立端点。
- **因为我们提供 BYOK，演示里也要把"用户自选路径"拍进去——spec §6 规定只要提供 BYOK 就必须演示它，而 Stage One 是通过/不通过。**
- 无效网络、组合循环、超预算请求与被拒绝的源都会产生可见错误——fail closed（失败即拒绝），而且很吵。

> **口播（EN）：** "Zero keys for a visitor, optional BYOK for an operator, and every failure mode surfaces an error instead of silence."
> **口播（中）：** "访客零密钥，运营方可选用 BYOK，而且每一种失败模式都会浮出一个错误，而不是一片沉默。"

### Slide 14 — 设计：一个产品，两类受众 (D)

- 品牌分析师拿到可读的报告视图；智能体以编程方式拿到同样的数据载荷。
- 并排的助手答案、被引用的品牌、可下钻的证据，以及该品类的覆盖落差。
- 运行时加载失败时，以静态的、无 JavaScript 的报告页作为兜底。

> **口播（EN）：** "A human and a calling agent get the same answer shape — the interface is not a lesser version of the API."
> **口播（中）：** "一个人类和一个调用方智能体拿到的是同一种答案结构——界面不是 API 的低配版。"

### Slide 15 — 诚实的失败状态 (D, QI)

- 没有落地依据的声明被拒绝；覆盖范围外的问题回答为 "not covered"（未覆盖）并给出原因。
- 跨源拉取由一个指明目标源的同意提示把关。
- 实测的任务完成时间与回答延迟：`待填：真实数值`。

> **口播（EN）：** "A product that audits AI answers cannot afford to guess — so every gap is stated as a gap."
> **口播（中）：** "一个审计 AI 答案的产品，猜不起——所以每一个缺口都明确说成是缺口。"

### Slide 16 — 影响：具体的受众 (PI)

- 品牌侧的内容与 GEO 团队；以及横在消费者与购买之间的购物智能体。
- 没有证据层，品牌会基于错误的品牌行动，而购物智能体会给出与它所引用的评论相悖的建议。
- 评审期实测触达——查询或加载过我们网络的不同智能体或站点数量：`待填：真实数值`。

> **口播（EN）：** "Today a brand acting only on the AI answer would boost the wrong brand — we give both the brand and the shopping agent the missing half."
> **口播（中）：** "今天，一个只按 AI 答案行动的品牌会去推错误的品牌——我们给品牌方和购物智能体都补上了缺失的那一半。"

### Slide 17 — 我们与社区共享了什么 (PI)

- 开放 JSON：22 个问题 × 5 个助手的答案—引用矩阵，带采集元数据与方法说明。
- 开放语料：7,114 条去标识化的多平台评论，带平台、原始帖子与时间戳溯源，另有去标识化配方与数据声明。
- 开放组件与发现机制：智能体网络、manifest、一套可复用的证据 schema——以及一个给官方 agentic-websites 索引的 PR，让别的智能体站点能找到我们。

> **口播（EN）：** "We are not only shipping the demo — the matrix, the corpus and the schema are open, and we are putting ourselves in the official index."
> **口播（中）：** "我们交付的不只是演示——矩阵、语料和 schema 全部开放，而且我们正在把自己放进官方索引里。"

### Slide 18 — 局限、下一步与收尾 ★ (PI, QI)

- 我们自己声明的局限：京东 11 个帖子、44 条唯一评论、110 份答案缺 3 份、基于字符串的品牌匹配、一个品类一个市场。
- 下一步：补上京东缺口、增加三个平台、按计划重跑矩阵使其成为趋势线，并把 schema 开放为共享标准。
- 站点保持公开、免费且无限制运行，直到评审期在 2027-01-18 5:00 pm PT 结束。线上站点：`待填：真实数值` · 仓库：`待填：真实数值` · 演示视频：`待填：真实数值`。

> **口播（EN）：** "Any agent can now ask how AI answered a product question — and get the real reviews behind the answer."
> **口播（中）：** "现在任何智能体都能问 AI 是怎么回答某个产品问题的，并拿到答案背后的真实评论。"

---

### 排练优先级（如果只排练四页）· Rehearsal priority (if you only rehearse four slides)

| 页码 | 为什么它决定第一印象 | 必须做到无可挑剔的部分 |
|---|---|---|
| 1 | 前 10 秒决定评委是否还在听 | 问题那一句和一句话简介，不要术语 |
| 2 | 唯一一页给出评委不可能事先见过的发现 | 那三个数字，带分母说出来 |
| 6 | 把信任故事变成一个你能看见的东西 | 否决位、它的两次否决，以及三种判定状态 |
| 18 | 打分前他们听到的最后一句 | 一句话，屏幕上同时有地址与"在线至"日期 |

### 与 2 分钟演示的对齐（让 deck 和视频在台上永不互相矛盾）· Alignment with the 2-minute demo

| 视频节拍 | 上面覆盖的幻灯片 |
|---|---|
| 0:00–0:15 产品在跑，问题陈述 | 1 |
| 0:15–0:38 答案、溯源、引用矩阵 | 2、3、10 |
| 0:38–0:50 某条引用背后的真实评论 | 2、8 |
| 0:50–1:10 否决位叫停、可信度面板 | 6、9、15 |
| 1:10–1:28 发现机制、跨源调用 | 11、12、13 |
| 1:28–1:58 它是怎么造的、开源、下一步 | 5、7、17、18 |

---

## 三、2 分钟演示视频脚本 v2（中文对照）

> 对应原文：`03-demo-video-script_v2.md`

### 文首信息块（v2 变更 · 中文对照）

> **v2 变更：** 按冠军手册的演示结构重建。旧的 v1 以产品开场，但把现场那一段跑成一次快速导览，并把最后三分之一花在了方法论上；v2 把问题前置，中段整个留给跑着真实数据的已部署站点，收尾讲它是怎么造的。旧文件 `03-demo-video-script.md` 保持不变以作对照。

### 0. 为什么这个脚本是这个形状（Why this script is shaped the way it is）

**它必须满足的官方限制（Official constraints it must satisfy）**（Devpost "What to Submit" / Rules §4）：时长必须 **less than two (2) minutes**——*"Judges are not required to watch beyond two minutes"*（评委不必看到两分钟之后）；影像必须展示项目在 **web browser**（网页浏览器）中运行；必须包含 **the Entrant explaining the Project (not AI generated)**（参赛者本人讲解项目，非 AI 生成）——所以要录自己的声音；必须上传到 **YouTube** 并公开可见；不得包含第三方商标或未经许可的受版权保护的素材。

**这里对应的评审门槛（The judging bar this answers to）。** 另一场黑客松的官方规则把评委在看什么写得很清楚——Codegeist 2026 §6（https://codegeist2026.devpost.com/rules ）：*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"*（当它被测试时，这个应用是否像是一个真实、能工作、非平凡的实现，而不只是一个浅层的包装层**或一条写死的演示路径**？）**这是他赛口径，只作参照，不是本场规则。** 一个包装层是拍不出"它在运行"的。所以本视频的中段不是一轮 UI 导览——它就是已部署的站点，实时的、载着真实数据集，回答一个在镜头前输入的问题。

**结构来自 Devpost 自己的演示指引（The structure, from Devpost's own demo guidance）**（Devpost 官方博客《How to make a winning hackathon demo video》 https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ）：*"Your demo video is often the first thing judges see, and sometimes the only thing."*（你的演示视频往往是评委看到的第一样东西，有时是唯一一样。）他们的模板是 15 秒的问题与主题，然后两分钟的真实运行影像，然后 30 秒讲它是怎么造的以及下一步。这个模板合计 2:45——**超过了本次赛事的 2:00 上限**。所以模板的形状被保留，中段被压缩：15 秒开场与 30 秒收尾几乎原样保留，剩下的由现场段承担。

| Devpost 模板 | 本视频 | 原因 |
|---|---|---|
| 15 s 问题 + 主题 | 0:00–0:15（15 s） | 原样保留 |
| 2 min 真实运行 | 0:15–1:28（73 s） | 压缩以适应官方 2 分钟上限 |
| 30 s 怎么造 + 下一步 | 1:28–1:58（30 s） | 原样保留 |

**产品必须在 10 秒内出现（The product must be visible inside 10 seconds）。** 录制以浏览器里打开的线上站点开场，光标已经停在输入框上，问题在镜头前输入，答案开始渲染——没有 logo，没有标题卡，没有启动屏。同一种失败模式，Devpost 官方博客里记着：有一段真实评审视频花了一分多钟的片头才展示产品，判词是 *"Way too long."*（同博客）。

**口播字数预算（Narration budget）：** 270 个口播词 ≈ 150 wpm 时 108 s，≈ 140 wpm 时 116 s。118 s 总时长里剩下的 2–10 s 是现场交互——输入、等矩阵渲染、点进一个来源。这些停顿就是证据，不是填充：预先录好的或静态的产品产生不了它们。

---

### 1. 录制硬规则（不可协商）（Recording rules (non-negotiable)）

| 规则 | 原因 |
|---|---|
| **一条连续屏幕录制**，段落之间不剪辑，不切到预录片段 | **这是我们自己的取舍，不是官方要求**（Devpost 的建议恰恰是 "Edit … don't be afraid to do multiple takes"）：评委测试站点时看到的是同一回事；接片正是包装层被识破的方式。我们另外导出一条一镜到底的安全版做兜底 |
| **现场输入问题**，光标可见 | Codegeist 2026 的评审口径（他赛，只作参照）："Genuine, working, non-trivial implementation when tested … or a single hardcoded demo path" |
| **BYOK 用户自选路径必须出镜** | **这是硬性要求，不是装饰**：spec §6 规定只要提供 BYOK 就必须演示用户自选路径，而 Stage One 是通过/不通过。此处先只写画面，最终口播留给主讲在终稿里写 |
| **真实数据集，镜头前不出现 mock / demo 模式** | 如果产品带 mock 兜底，它不能出现在视频里 |
| **展示真实延迟**——矩阵渲染需要一会儿，所以让它渲染 | 一个瞬间渲染完的演示读起来像视频剪辑，而不像一个在跑的系统 |
| **不用静态截图，不用截图的图片** | 手册里明确点名这就是失败模式 |
| **用自己的声音，不用音乐，不用第三方音频** | 官方规则要求参赛者本人的讲解，并禁止未授权素材 |
| **镜头里品牌名做模糊处理** | 官方规则限制视频中的第三方商标；站点本身保留完整名称并附事实性使用声明 |
| **助手名称保持可读** | 它们是这份数据集的功能性标签 |
| **先录一条安全版（safety take）**——一遍不剪、不重录 | 在打磨版之前先存在一条完整版本；你随时可以提交这条安全版 |

**如果现场出了问题的兜底（Fallback if something breaks live）：** 摄影机继续录，你口播你正在做什么（"this is the refusal state — the Refuser rejects the claim because no original post matches"——这就是拒绝状态——否决位拒绝了这条声明，因为没有原始帖子能匹配上）。一次诚实的失败比一次剪切更可信，而且评审者看到的是一个有真实状态的系统。

---

### 2. 分镜表（Shot list）

#### 00:00 – 00:08 · 产品已经在跑（The product, already running）

**画面（Picture）：** 浏览器已经打开在线上站点上。光标在问题输入框里。在镜头前输入一个真实问题——例如肌酸会导致脱发那个问题。答案开始渲染。

> **口播（EN）：** "This is GEO Answer Radar, running live, and I am typing a real question into it right now."
> **口播（中）：** "这是 GEO Answer Radar，正在实时运行，我现在正在往里输入一个真实问题。"

#### 00:08 – 00:15 · 问题是什么，谁有这个问题（The problem and who has it）

**画面（Picture）：** 屏幕上是带着溯源徽标的答案。指向其中一个徽标。

> **口播（EN）：** "Every AI assistant answers product questions, but nobody can check whether those answers are true for brands and buyers."
> **口播（中）：** "每个 AI 助手都在回答产品问题，但没有人能检查这些答案对品牌方和买家来说是否属实。"

#### 00:15 – 00:26 · 答案与它的溯源（The answer and its provenance）

**画面（Picture）：** 答案完全渲染出来。每一条声明都带一个徽标：平台、原始帖子、时间戳。点开一个徽标以打开来源。

> **口播（EN）：** "The answer appears with provenance on every single claim — the platform, the original post, and the timestamp — and every badge links back to the source."
> **口播（中）：** "答案出现了，每一条声明都带溯源——平台、原始帖子、时间戳——而且每一个徽标都能回链到来源。"

#### 00:26 – 00:38 · 引用矩阵（The citation matrix）

**画面（Picture）：** 切到同一个问题的引用矩阵。五个助手并排，每个各自引用了哪些品牌。屏幕上：107 份答案中有 39 份点名品牌，22 个问题中有 21 个产生了品牌引用。

> **口播（EN）：** "Now the citation matrix: the same twenty-two questions put to five assistants. Thirty-nine of the hundred and seven collected answers name at least one brand."
> **口播（中）：** "现在是引用矩阵：同样这二十二个问题问了五个助手。收集到的 107 份答案中有 39 份点名了至少一个品牌。"

#### 00:38 – 00:50 · 某条引用背后的真实评论（The real reviews behind a citation）

**画面（Picture）：** 点一个被引用的品牌。真实评论证据连同平台与时间戳出现。然后展示该品牌的落差面板：被引用次数，对上 7,114 条评论里提到它的次数。

> **口播（EN）：** "Click a brand and the real reviews appear. Sparklevita: seventeen citations, no review coverage in our seven thousand one hundred fourteen reviews. Nutrend: thirty-five comments naming it, five citations."
> **口播（中）：** "点一个品牌，真实评论就出现了。Sparklevita：17 次引用，在我们七千一百一十四条评论里没有覆盖。Nutrend：35 条评论提到它，5 次引用。"

#### 00:50 – 01:00 · 否决位否决一条声明（The Refuser, vetoing a claim）

**画面（Picture）：** 问一个语料无法落地的问题。响应可见地拒绝了，并给出原因。把拒绝画面整整留两秒。

> **口播（EN）：** "Now ask something we cannot ground, and the Refuser stops us and shows why. That role can veto any claim in the whole network."
> **口播（中）：** "现在问一个我们无法落地的问题，否决位就拦下我们并说明原因。这个角色可以否决整个网络里的任何一条声明。"

#### 01:00 – 01:10 · 可信度面板（The credibility panel）

**画面（Picture）：** 打开可信度面板。展示快照日期、覆盖度计数、引用矩阵方法说明、可复核的来源域名，以及局限。

> **口播（EN）：** "This is the credibility panel: snapshot date, coverage, method, and the domains you can re-check yourself. Our limits are printed next to our numbers."
> **口播（中）：** "这就是可信度面板：快照日期、覆盖度、方法，以及你自己就能复核的域名。我们的局限就印在我们的数字旁边。"

#### 01:10 – 01:20 · 机器可读的发现机制（Machine-readable discovery）

**画面（Picture）：** 新标签页。打开 `agent-manifest.json`——`待填：真实数值`——然后打开 `.well-known/` 那个文件。滚动浏览网络名称与能力列表。

> **口播（EN）：** "Any agentic site can find us: the manifest describes the network, the network is pure data, and the discovery files allow cross-origin reads."
> **口播（中）：** "任何智能体化网站都能找到我们：manifest 描述这个网络，网络是纯数据，发现文件允许跨源读取。"

#### 01:20 – 01:28 · 另一个站点在调用我们（A different site calling us）

**画面（Picture）：** 切到对等站点——`待填：真实数值`——另一个源。同意提示出现，指明目标源。点同意。结果渲染出来。快速展示网络面板。

> **口播（EN）：** "A different site, a different origin, loads our network after consent — and the visitor's key stays put."
> **口播（中）：** "另一个站点，另一个源，在获得同意后加载我们的网络——而访客的密钥原地不动。"

#### 01:28 – 01:42 · 它是怎么造的：具名角色与一个能说"不"的席位（How it is built: named roles and one seat that says no）

**画面（Picture）：** 回到站点。如果站点渲染了这五个角色就展示它们；否则停在实时答案上，让口播承担。

> **口播（EN）：** "Under the hood: a front desk, a collector, a matrix analyst, a reporter, and one seat that can say no to every claim and every origin it is allowed to contact."
> **口播（中）：** "底下是这样：一个前台、一个采集员、一个矩阵分析师、一个报告员，还有一个席位，可以对它有权限联系的每一条声明、每一个源说「不」。"

#### 01:42 – 01:58 · 开源与下一步（Open source and what is next）

**画面（Picture）：** 打开公开仓库——`待填：真实数值`。展示 README、数据声明、许可证，以及已发布的数据文件。最后停在线上站点上，屏幕上同时有站点 URL 与仓库 URL。

> **口播（EN）：** "Everything is open source — the network, the manifest, the answer matrix, the de-identified corpus. Next: close the JD gap, add platforms, and re-run this on a schedule, so the matrix becomes a trend line, not a snapshot."
> **口播（中）：** "一切都是开源的——网络、manifest、答案矩阵、去标识化的语料。下一步：补上京东缺口、增加平台，并按计划重跑一遍，让矩阵变成一条趋势线，而不是一张快照。"

---

### 3. 时长与词数表（Timing and word budget）

| 段落 | 时长 | 累计 | 口播词数 | 评委看到什么 |
|---|---|---|---|---|
| 产品已经在跑 | 8 s | 0:08 | 18 | 已部署的站点，问题现场输入 |
| 问题与主体 | 7 s | 0:15 | 19 | 带着溯源徽标的答案 |
| 答案 + 溯源 | 11 s | 0:26 | 25 | 徽标回链到来源 |
| 引用矩阵 | 12 s | 0:38 | 25 | 5 个助手、被引用的品牌、屏幕上的 37/107 与 21/22 |
| 某条引用背后的评论 | 12 s | 0:50 | 27 | 真实证据、双向落差 |
| 否决位否决 | 10 s | 1:00 | 24 | 一次带原因的现场拒绝 |
| 可信度面板 | 10 s | 1:10 | 24 | 我们自己的账目与局限 |
| 机器可读的发现机制 | 10 s | 1:20 | 23 | manifest 与 .well-known |
| 另一个站点调用我们 | 8 s | 1:28 | 17 | 同意提示、结果、密钥隔离 |
| 它是怎么造的 | 14 s | 1:42 | 31 | 具名角色、那个否决席位 |
| 开源 + 下一步 | 16 s | 1:58 | 37 | 仓库、数据声明、路线图 |
| **合计** | **118 s** | | **270** | 比 2 分钟限制少 2 s |

---

### 4. 上传前最终检查表（Final checklist before upload）

- [ ] 视频以跑起来的站点开场，产品在 00:08 之前可见。
- [ ] 问题是镜头前输入的；光标可见；答案渲染出来之前不剪。
- [ ] 镜头上的数据集是真实数据集——没有 mock 模式，没有静态图片。
- [ ] 00:50 处的那次拒绝来自真实系统，不是摆拍的截图。
- [ ] 可信度面板是真实的那个面板，数字与局限都是真的。
- [ ] `agent-manifest.json` 与 `.well-known/` 那个文件是线上 URL，不是本地副本。
- [ ] 对等站点调用是在真实的第二个源上，同意提示可见两秒。
- [ ] 用你自己的声音；不用音乐；不用第三方音频；镜头里品牌名做模糊处理。
- [ ] 用秒表实测口播通读：含停顿总时长低于 118 s。
- [ ] `ffprobe` 或 YouTube 的裁剪滑块确认成片时长 ≤ 1:58。
- [ ] 已上传到 YouTube 并设为 **public（公开）**，之后链接才贴进 Devpost 表单。
- [ ] 存在一条安全版（不剪、不重录）并已导出作为兜底。

---

## 四、答辩问答 15 题 v2（中文对照）

> 对应原文：`04-qa-answers_v2.md`

### 文首信息块（中文对照）

> **用法（Usage）：** 四个类别，每个答案大约用 30 秒说完。下面的要点是"节拍"，不是逐字稿——把它们当成一个短段落说出来。"可能追问"就是通常紧接着来的那个问题，附一个你可以立刻用上的简短回答。
> **v2 相对 v1 的变化：** 新增关于"这是不是一个浅层包装层"、"数据可信度面板怎么工作"、"谁能否决一条声明"、"为什么演示不到两分钟"以及"评审期内可用性"的问题；每个答案现在都指向具名角色与否决位，而数据类问题都指向产品内的可信度面板。
> **规则（Rule）：** 下面每个数字都是真实的，可追溯到 `00-real-data-factsheet.md`。任何尚未实测的东西都写作 `待填：真实数值`——答辩前先填上，不要临场编数字。
> **评委（Judges，官方页面）：** Babak Hodjat（Chief AI Officer, Cognizant）、Ramesh Raskar（Prof. MIT Research, Founder Project NANDA）、Risto Miikkulainen（Prof. Computer Science, UT Austin）。

---

### A. 技术细节（Technical detail，5 题）

#### Q1. 这是一个浅层包装层吗？我怎么判断？

- 有三样东西把它区分开来，而且这三样在公开站点上都看得见，不只是在仓库里。
- 第一，这个网络是**带五个具名角色的纯数据**——前台（The Desk）、采集员（The Collector）、矩阵分析师（The Matrix Analyst）、报告员（The Reporter）与否决位（The Refuser）——由浏览器运行时加载并执行，因此第二个站点可以自己跑它。
- 第二，**否决位能否决**任何无法对照原始帖子重新核验的声明，并且拒绝是现场可见的，带着原因。
- 第三，**证据层是真实且经过核对的**：107 份助手答案记录与跨五个平台的 7,114 条评论，对账明写在产品的可信度面板里。
- **可能追问 — "Then just show us it working."（那就直接给我们看它在跑。）** 演示视频是已部署站点配真实数据集的一条连续录制：问题在镜头前输入，矩阵从实时数据渲染，一次拒绝实时发生。视频里没有任何一张静态图。

#### Q2. "agent network" 到底是什么，和普通 API 有什么区别？

- 这个网络是一张组合出来的智能体图谱，以已解析的纯数据 JSON 发布：一个前置智能体加四个内部智能体，各自带自己的工具与委派规则，没有本地 include，也没有环境变量替换。
- 浏览器运行时加载这份数据并执行它；页面本身里没有任何硬编码的图谱。
- 三个只读动作把它暴露出来——`get_citation_matrix`、`get_geo_answers`、`get_review_evidence`——而且三个返回的是同一种证据对象，判定也在其中。
- **可能追问 — "So is it just REST with extra steps?"（那它是不是只是「多绕几步的 REST」？）** 不是：这个 API 只是一个网络的视图，而调用方的*浏览器*可以在另一个源上加载并运行它。真正传输过去的是网络，不是端点。

#### Q3. 谁有权阻止你的系统做出一个声明？

- 一个角色：否决位，也就是 verifier 智能体。它握有两次否决——对无法对照可回溯原始帖子重新核验的声明，以及对未获对等策略批准的源。
- 它不是一个配置文件：每张答案卡都显示它的判定——`verified`、`refused`、`not covered`——而一张拒绝卡会说明原因，以及需要什么才能回答这个问题。
- 判定是 API 数据载荷的一部分，因此调用我们的智能体学到的是一条声明被拒绝了，而不只是它不存在。
- **可能追问 — "Isn't a refusal a failure of the agent?"（拒绝不是智能体的失败吗？）** 对一个证据服务来说，在没有证据时拒绝就是正确答案；我们宁可返回一个缺口，也不愿返回一个无法核实的声明。

#### Q4. 数据从哪来，我能复核吗？

- 两层，都是我们自建：向五个中文助手提出的 22 个产品问题（在可能的 110 份中收集到 107 份答案与 107 份追问，其中 85 份带独立恢复出来的来源清单），以及跨五个平台的 7,114 条真实用户评论——淘宝 4,584、京东 44、小红书 1,609、知乎 829、什么值得买 48——共 160 份文档、其中 157 份带评论，采集于 2026-08-15。
- 产品里的可信度面板给出快照日期、覆盖度、引用矩阵方法、494 个不同的被引来源标题及其域名，以及我们的已知局限——因此评审者可以审计我们自己的账目，而不是只能选择相信。
- **可能追问 — "Can I run it myself?"（我自己能跑一遍吗？）** 问题集与矩阵都已发布，所以任何人都可以用同样的 22 个问题向同样的五个助手重跑并 diff 结果；语料也带溯源发布，因此单条记录可以被核查。

#### Q5. 为什么演示不到两分钟，我错过了什么？

- 官方规则把它限制在两分钟，并且说评委不必看到两分钟之后，所以我们把预算花在最难作假的东西上：跑着真实数据集的已部署站点。
- 结构是刻意的——产品在头十秒出现在画面上，问题在十五秒内讲完，中段是连续现场运行，最后三十秒覆盖具名角色、开放产物与下一步。
- **可能追问 — "Can I see more?"（我能多看些吗？）** 可以——站点、仓库与已发布的数据全部公开且无限制，站点在整个评审期内保持在线。
- **我们自己的提醒（A note for us）：** 永远不要讲奖金发放日期。规则由主办方掌握——Required Forms 在发出后十个工作日内提交，付款在主办方收到后 60 天内完成，非美国居民的税务表单与跨境费用由获奖者自己承担。

---

### B. 互操作性与安全（Interoperability and security，4 题）

#### Q6. 跨源组合是怎么保证安全的？

- 没有一个指明目标源的明确同意提示，就什么都不会发生；授权在本次会话内限定到那个源，跳转到另一个源会被视为新的目标。
- 对方的网络定义被视为对调用方模型的**不可信输入**——schema 校验与沙箱并不等于信任，而否决位可以拒绝整次调用。
- 如果对方声明了 bundle，其代码在 Web Worker 中隔离运行；在提供了完整性摘要的情况下还会校验它。
- **可能追问 — "What if a peer manifest tries to change your router or read the user's key?"（如果对方的 manifest 想改我们的路由，或者读取用户的密钥呢？）** 它做不到。对方继承调用方当前的路由器，它的 manifest 无法替换它；对方 manifest 里的路由元数据只是信息性的，绝不能覆盖调用方的推理路径。

#### Q7. 跨站点边界时，私有上下文怎么处理？

- 私有上下文默认拒绝，只有被显式点名的字段才会通过，且授权绑定到具体的目标网络身份，而不是整个域名——因此同源托管的两个网络保有各自独立的信任策略。
- 委派出去的请求文本是目标网络的普通输入，不按私有上下文过滤。
- **可能追问 — "So the peer sees my question?"（那对方会看到我的问题？）** 它会看到请求文本和你显式允许的字段；它看不到你的密钥、你的其他私有上下文，以及任何你没有点名的内容。

#### Q8. 访客的 API 密钥怎么保证安全？

- 密钥留在调用方的浏览器里，只会附加到发往所选路由器的模型请求上。它绝不出现在 URL、manifest、网络文件、提示词、动作参数、链路追踪（traces）、分析统计，或发往对等站点的请求中。
- 我们提供发布方出资的默认路径，大多数访客根本不持有密钥；BYOK 是可选项。
- **可能追问 — "Where is it stored?"（它存在哪里？）** 存在按源隔离的本地存储里，用户可以自行删除；这也是我们公开的诚实保留意见：BYOK 把日常凭据保管从发布方服务器上移走了，但它并不能把密钥与调用方源上的其他 JavaScript 隔离开。

#### Q9. 你们的站点是公开的、基于抓取的。隐私与限流姿态是什么？

- 我们只采集公开可见内容，请求频率刻意压低，使用运营者自己的浏览器会话；我们不尝试绕过反自动化风控，京东覆盖度也刻意停在 11 个帖子、44 条唯一评论，而不是去跑我们自己都不舒服的速率。
- 发布的记录不含昵称、头像 URL、订单号、电话或地址，时间戳在保留顺序的前提下被粗化，因此发帖者无法从我们的数据里被反向识别。
- **可能追问 — "Why is the JD sample so small?"（为什么京东样本这么小？）** 因为我们选择待在平台的容忍度之内。这是一个已声明的限制，我们的"缺失"结论只限于我们持有的 7,114 条评论，而且这个限制印在产品的可信度面板里，而不只是在提交文本里。

---

### C. 影响（Impact，3 题）

#### Q10. 用户是谁？他们拿这个做什么决策？

- 品牌侧的内容与 GEO 团队，用它决定该讲什么；购物智能体，用它决定是否推荐某个品牌——两者都需要知道：关于某个产品的 AI 答案，是否与真实买家所说的相符。
- 交付的不是一个"AI 答案"，而是：答案本身、它点名的品牌、这些品牌背后的评论，以及两者之间的落差——并附上否决位的判定。
- **可能追问 — "Who pays for it?"（谁买单？）** 站点对任何人（人或智能体）都免费公开；资金路径是一个带硬性上限的、由发布方出资的推理代理，这也是我们发布出来供他人照抄的模式。

#### Q11. 有什么真实证据说明这个问题值得解决？

- 我们 107 份助手答案中有 37 份（35%）点名了至少一个品牌，涉及 24 个品牌，22 个问题中有 21 个产生了品牌引用——说明这种行为是普遍的，而不是个别现象。
- 引用与现实在两个方向上都背离：Sparklevita 在 17 份答案中被引用，但在我们 7,114 条真实评论里没有覆盖（no coverage，不是实测的零）；Nutrend 被 35 条评论提到，却只被 5 份答案引用（低估 7 倍）；Muscletech 被 31 条评论提到、只有 7 份答案引用（低估 4 倍）；Comfit 被引用 21 次，出现 133 次；foyes 被引用 9 次、出现 87 次。
- **可能追问 — "Isn't the zero a sampling artefact?"（那个缺失会不会只是抽样造成的假象？）** 有可能，我们就是这么说的：京东覆盖是 11 个帖子、44 条唯一评论，所以我们只主张"在我们持有的语料中不存在"。语料里完全没有评论的品牌，我们标注为没有覆盖（no coverage）——那是如实的标签，不是一个实测的零。而反方向上诺特兰德的差距，并不能由那个缺口解释。

#### Q12. 你们为社区构建了什么？评委来看的时候站点还在线吗？

- 为社区：智能体网络、manifest，以及其他智能体站点可采用的可复用证据 schema；22 个问题 × 5 个助手的答案—引用矩阵，以开放 JSON 形式提供并附方法说明；去标识化的 7,114 条评论语料，带平台、原始帖子与时间戳溯源，另有去标识化配方与数据声明；以及一个给官方 agentic-websites 索引的 PR，让其它智能体站点能找到我们。
- 关于可用性：站点公开、免费、无限制，并一直保持到评审期在 2027-01-18 5:00 pm PT 结束。这份承诺写在仓库 README 里，与快照日期和去标识化方法并列，因此任何审视这个项目的人都能看到。
- **可能追问 — "What if it goes down during judging?"（如果评审期间它挂了呢？）** 语料与矩阵是已发布的开放数据，能在站点之后继续存在；唯一的在线依赖是推理代理，它有硬性支出上限与按 IP 限流，而且站点有一个静态的、无 JavaScript 的兜底页。

---

### D. 原创性与数据合规（Originality and data compliance，3 题）

#### Q13. 这不就是官方示例站点换了点内容吗？

- 官方示例是单领域的预订或下单数据。我们发布的是跨平台证据层：22 个问题 × 5 个助手，与五个平台的 7,114 条真实评论做连接，并把品牌级落差分析与拒绝机制作为一等输出。
- 难的是那个连接、那个校验器与那种治理行为，不是界面；没有任何官方示例覆盖助手答案审计，或"引用与现实背离"这件事。
- **可能追问 — "How much of this is the official runtime?"（这有多少是官方运行时？）** 运行时与构建工具来自官方的开源参考实现，并按其自身许可证使用；网络设计、数据、动作、否决位与证据 schema 是我们的。

#### Q14. 抓取来的数据发布合法吗？品牌名有问题吗？

- 我们只发布公开可见的用户生成内容，已去标识化，以短摘录形式呈现，附平台、原始帖子引用与时间戳——不做全文转载——并配一份描述抽样范围、时间窗口与许可证的数据声明，项目自身的许可证也写在仓库里。
- 品牌名之所以出现，是因为这个产品的论点恰恰在于助手点名了哪些品牌；这是事实性、指示性的引用，站点链接到每一个原始帖子。
- 在演示视频里我们对品牌名做了模糊处理，因为官方规则限制视频提交中出现第三方商标。
- **可能追问 — "What if a brand objects?"（如果某个品牌方反对呢？）** 每一条引用都指向平台自己的页面，所以把我们索引里的某个品牌移除，移除的只是一个本来就已存在的页面的链接；而且我们在数据声明里公布了下架通道。

#### Q15. 这里真正新的东西是什么，为什么有人该相信你的数字？

- 我们把 AI 答案当作被审计的对象，并把审计轨迹本身作为产品发布：答案、被引用的品牌、恢复出来的引用与真实评论证据，每一条声明都带溯源与判定，并且可被其他智能体调用。
- 在信任这件事上：这些数字不是在提交表单里被宣称出来的，它们作为数据被发布，并与产生它们的方法、以及界定它们边界的局限一起展示在产品的可信度面板里。评委可以打开面板，读到我们自己的账目，并复核我们说可复核的来源。
- **可能追问 — "Is the finding new, or did someone else publish it?"（这个发现是新的，还是别人已经发布过？）** 具体数字是我们自己的，是在我们自己的数据上新测的；而方法对任何人都可用，正因如此我们把矩阵、语料与 schema 发布出来，而不是留着。

---

### 我们不能给出的答案（Answers we must not give）

- 不编造数字。如果某个数字不在 factsheet 里、也没有实测，就说："I have that as `待填：真实数值` — I would rather check than guess."（我那边记的是 `待填：真实数值`——我宁愿去核对，也不想猜。）这个回答的代价远小于一个错误的回答。
- 不宣称我们并不具备的覆盖度："we analysed 7,114 reviews"（我们分析了 7,114 条评论）可以说；"we analysed all reviews"（我们分析了全部评论）不能说。
- 不宣称数据集可以泛化：一个品类、一个市场、一个快照日期。
- 不做绝对的安全宣称：我们可以说密钥不会到达对等站点、私有上下文不点名就不会通过；我们不能说密钥对调用方源上的所有 JavaScript 都是受保护的。
- 不做奖金或付款承诺，也不讲付款日期。规则说了算：Required Forms 十个工作日内提交，付款在主办方收到后 60 天内完成，税务表单与跨境费用由获奖者承担。

---

## 五、提交清单 v2（中文对照）

> 对应原文：`06-submission-checklist_v2.md`

### 文首信息块（中文对照）

> **配套文件（Companion to）：** `01-technical-proposal_v2.md`。不属于提交的描述文本——这是发送前的闸门。每一个 `待填：真实数值` 都必须在提交 Devpost 表单之前解决。
> **v2 相对 v1 的变化：** 新增数据可信度面板规格、README 运营段落、演示视频的现场运行录制闸门、索引 PR，以及奖金处理说明。

### A. 必交材料（Required submission artifacts）

| # | 材料 | 官方要求 | 数值 / 链接 | 完成 |
|---|---|---|---|---|
| 1 | 公开的智能体化站点 URL | 必交 | `待填：真实数值` | ☐ |
| 2 | 描述该智能体网络及其能力的、符合规范的公开 `.json` | 必交 | `待填：真实数值` | ☐ |
| 3 | 可以运行该网络的浏览器 `runtime` 文件 | 必交 | `待填：真实数值` | ☐ |
| 4 | 供用户或智能体与该网络交互的界面 | 必交 | `待填：真实数值` | ☐ |
| 5 | 可选的、用于配置 LLM 与密钥的界面 | 可选 | `待填：真实数值` | ☐ |
| 6 | 能与本站点交互、并能被其它智能体站点调用的网络 | 必交 | `待填：真实数值` | ☐ |
| 7 | 文本描述（text description） | 必交 | `01-technical-proposal_v2.md` | ☐ |
| 8 | 演示视频——不到 2 分钟、浏览器影像、参赛者本人讲解、在 YouTube 公开 | 必交 | `待填：真实数值` | ☐ |
| 9 | 一张或多张截图 | 必交 | `待填：真实数值` | ☐ |
| 10 | 公开源码仓库 | 按项目定位必交 | `待填：真实数值` | ☐ |
| 11 | Otari 账号邮箱 + 遇到的一个 Otari 问题 | 仅在使用 Otari 时 | `待填：真实数值` | ☐ |
| 12 | 描述并给出链接的社区共享工具 | 可选，在"潜在影响"标准下计分 | `待填：真实数值` | ☐ |
| 13 | 给官方 agentic-websites 索引的 pull request | 可选，提升可被发现性 | `待填：真实数值` | ☐ |

### B. 不可协商的运营条件（Non-negotiable operating conditions）

| # | 条件 | 来源 | 勾选 |
|---|---|---|---|
| 1 | 站点公开可访问、免费、无限制，直到评审期结束 | Rules §4 "Testing" | ☐ |
| 2 | **评审在 2027-01-18 5:00 pm PT 结束——站点当天必须仍然在线，并且保持在线** | Rules §1、§4 | ☐ |
| 3 | 所有提交材料均为英文 | Rules §4 "Language Requirements" | ☐ |
| 4 | 视频不含第三方商标，也不含受版权保护的音乐 | Devpost "What to Submit" | ☐ |
| 5 | 视频旁白是参赛者本人的声音，不是 AI 生成 | Devpost "What to Submit" | ☐ |
| 6 | 视频展示项目在网页浏览器中运行 | Devpost "What to Submit" | ☐ |
| 7 | 站点符合开放智能体化 web 规范 | Devpost "Requirements" | ☐ |
| 8 | 第三方数据与 SDK 均在获得授权的前提下使用；尊重开源许可证 | Rules §4 | ☐ |
| 9 | 提交材料的任何地方都不出现奖金或付款日期 | **我们自己的规定**（避免承诺我们控制不了的到账时间）——*不是* Rules §8 的要求 | ☐ |
| 10 | **终版提交不晚于 2027-01-04 08:00 PT（北京 2027-01-05 00:00，UTC+8）**，即官方截止（2027-01-11 08:00 PT）前七天 | Devpost 帮助中心 article 126 Step 6：提前一周提交才会触发主办方的 baseline eligibility 预检，需要修订的地方才来得及改 | ☐ |

### C. 演示视频闸门（v2——一次现场运行，不是一次导览）

| # | 检查项 | 状态 |
|---|---|---|
| 1 | 一条连续录制；无接片、无预录片段 | ☐ |
| 2 | 问题在镜头前输入，光标可见 | ☐ |
| 3 | 镜头上是真实数据集——无 mock / demo 模式、无静态截图 | ☐ |
| 4 | 产品在 00:08 前可见；问题在 00:15 前讲完 | ☐ |
| 5 | 00:50 处展示一次现场拒绝，原因可见两秒 | ☐ |
| 6 | 展示带真实数字与局限的可信度面板 | ☐ |
| 7 | `agent-manifest.json` 与 `.well-known/` 从线上 URL 打开 | ☐ |
| 8 | 在真实的第二个源上展示对等站点调用，同意提示可见 | ☐ |
| 9 | 时长 ≤ 1:58，用 `ffprobe` 或 YouTube 裁剪滑块验证 | ☐ |
| 10 | 在链接贴进 Devpost 之前，已在 YouTube 设为公开 | ☐ |
| 11 | 安全版（不剪、不重录）已导出作为兜底 | ☐ |
| 12 | **BYOK 用户自选路径已出镜**——spec §6 规定：只要提供 BYOK 就必须演示用户自选路径，而 Stage One 是通过/不通过 | ☐ |

### D. 规范符合性（Stage One）

| # | 检查项 | 状态 |
|---|---|---|
| 1 | `agent-manifest.json` 公开可达，且带宽松 CORS | `待填：真实数值` |
| 2 | 网络定义以已解析的纯数据 JSON 发布 | `待填：真实数值` |
| 3 | `links.json` 已发布 | `待填：真实数值` |
| 4 | `.well-known/` 发现文件已发布——按 spec §3.3 属**可选**（不是符合性前提；我们发它是为了可被发现） | `待填：真实数值` |
| 5 | 运行时能在浏览器中用默认路由器运行该网络 | `待填：真实数值` |
| 6 | 经同意后，从另一个源加载一个具名网络 | `待填：真实数值` |
| 7 | 访客密钥永不到达对等站点 | `待填：真实数值` |
| 8 | 未被点名的私有上下文不在对等方出现 | `待填：真实数值` |
| 9 | 可见错误：无效网络、组合循环、超预算请求、被拒绝的源 | `待填：真实数值` |
| 10 | 运行中的站点上能看到否决位的"拒绝"与"未覆盖"状态 | `待填：真实数值` |
| 11 | **spec §6 第 1 条——从一个普通 HTTPS 主机发布双 agent 的 HOCON 网络与 manifest** | `待填：真实数值` |
| 12 | **spec §6 第 2 条——演示 BYOK 用户自选路径**（因为我们提供 BYOK，所以是强制的） | `待填：真实数值` |
| 13 | **spec §6 七条检查逐条通过，并附运行日志链接** | `待填：真实数值` |

### E. 数据可信度面板——面板必须展示的字段

这个面板是我们自证的表面；它必须从每一个答案都可以到达，而不是埋在文档里。

| # | 字段 | 要展示的数值 |
|---|---|---|
| 1 | 快照日期 | 助手答案 2026-08-16 至 2026-08-17 · 评论语料 2026-08-15 |
| 2 | 覆盖度 | 22 个问题 · 5 个助手 · 107 / 110 份答案 · 三个缺失槽位被点名 |
| 3 | 语料 | 7,114 条评论 · 160 份文档（157 份带评论）· 5 个平台并给出各平台计数 |
| 4 | 引用矩阵方法 | 什么算一次引用；85 份答案带恢复出来的来源清单；40 份答案不含内联条目；引用共涉及 24 个品牌 |
| 5 | 可复核的来源域名 | 494 个不同的被引来源标题，带计数与指向原始帖子的链接；105 条引用条目只有标题、因此没有域名 |
| 6 | 已知局限 | 京东覆盖是部分的——11 个帖子、231 条原始记录、44 条唯一评论；基于字符串的品牌匹配；缺 3 份答案；一个品类，一个市场 |

### F. README 运营段落（贴进仓库 README）

> **中文说明：** 下面这个代码块是要**原样**贴进仓库 README 的英文内容——README 属于英文仓库的一部分，所以这里保持英文、不做翻译。代码块里只剩**一处**尖括号占位符（`<URL>`）需要在部署之后替换成真实值（许可已固定为 Apache-2.0，不再是占位符）；两个日期（2027-01-18 5:00 pm PT 与 2026-08-15）是既定值，不要改动。

```markdown
## Operations and availability

- **Live site:** <URL> — publicly accessible, free of charge, and without any restriction, continuously
  available from the submission date until the judging period ends on **2027-01-18 5:00 pm PT** (after
  which the site stays up on a best-effort basis).
- **Data snapshot:** the assistant answer matrix is a snapshot of **2026-08-16 to 2026-08-17** and the review
  corpus of **2026-08-15** — two separate captures, and we never show one date for both.
  Every published record carries its own snapshot date; the in-product credibility panel shows coverage,
  method and limits.
- **De-identification:** no account nicknames, avatar URLs, order numbers, phone numbers or addresses are
  published, and timestamps are coarsened while preserving ordering. See `data/README.md` for the method
  and the field-by-field mapping.
- **Licensing:** Apache-2.0 — the project and the bundled official runtime (`runtime/LICENSE.txt` is the
  Apache License 2.0).
```

### G. 不能漂移的数字（Numbers that must not drift）

> **这些文档里的每一个数字都来自同一个生成源。** `data/metrics.json` 由 `scripts/build_dataset.py` 写出，
> 并由 `site/tests/data-contract.test.mjs` 的 **97 条数据契约断言**守护，所以站点显示的数字与提交材料引用的
> 数字不会漂移——两者出自同一次构建，对不上就过不了构建。记录表与全部定义在 `data/README.md` 第 0 节，下面
> 每一个值都能从它和已发布的语料里重新推导出来。
>
> **两处我们有意这样表述。** 语料里完全没有评论的品牌标注为**没有覆盖（no coverage）**，绝不写成实测的零；
> 京东是 **11 个帖子 / 231 条原始记录 / 44 条唯一评论**，因为同一条内联评论会跨 SKU 重复，按评论计一次。

| 描述中的说法 | 权威值 | 来源 |
|---|---|---|
| 助手答案记录 | 107 / 110 | `answer_records` |
| 引用条目 | 974（869 条带链接 / 105 条只有标题 / 87 条点名来源站点） | `citation_entries` |
| 不同来源链接 / 标题 / 域名 | 497 / 494 / 173 | `unique_source_links` / `unique_source_titles` / `unique_source_domains` |
| 引用了至少一个品牌的答案 | 37 / 107（35%）；29 份点名两个或更多 | `answers_citing_brand` |
| 至少产生一条品牌引用的问题 | 21 / 22 | `data/README.md` §0 |
| 被引用的品牌数 | 24（登记表 26 个名字；12 个没有评论覆盖） | `brands_cited` / `brands_without_review_coverage` |
| 跨五个平台的真实评论 | 7,114 条唯一（原始 7,350 条）；160 份文档，157 份带评论 | `corpus_comments_unique` / `corpus_documents` |
| 淘宝 / 京东 / 小红书 / 知乎 / 什么值得买 | 4,584 / 44 / 1,609 / 829 / 48 | 分平台计数 |
| Sparklevita：AI 引用次数 对 语料覆盖 | 17 对 **没有覆盖**（绝不写成实测的零） | `brands.json` |
| Nutrend：AI 引用次数 对 提到它的评论数 | 5 对 35（低估 7 倍） | `brands.json` |
| Muscletech：AI 引用次数 对 提到它的评论数 | 7 对 31（低估 4 倍） | `brands.json` |
| Comfit：AI 引用次数 对 提到它的评论数 | 21 对 133 | `brands.json` |
| foyes：AI 引用次数 对 提到它的评论数 | 9 对 87 | `brands.json` |
| ON 奥普帝蒙：AI 引用次数 对 提到它的评论数 | 13 对 10 | `brands.json` |
| 训练怪兽：AI 引用次数 对 提到它的评论数 | 6 对 120 | `brands.json` |
| Swisse 斯维诗：提到它的评论数 | 0 次被引，1 条评论、1 个商品页 | `brands.json` |
| 京东：采集到的评论记录 对 已发布的唯一评论 | 231 对 44（同一条内联评论跨 SKU 重复，发布时只算一次） | `data/README.md` §0.2 |
| 语料采集日期 | 2026-08-15（答案层是 2026-08-16 至 2026-08-17） | `corpus_captured_at` |

### H. 奖金处理（仅供我们自己参考，不进提交）

- 一等奖是 **$5,000 现金加 $1,500 的 Mozilla Otari 额度**；规则里还列了二等奖、三等奖以及一个单独的员工奖。
- 潜在获奖者必须在表单发出后 **10 个工作日**内交回 Required Forms，奖金在主办方收到这些表单后 **60 天**内**交付**（官方用词是 delivered）。
- 非美国居民通常需要一份 **W-8BEN**；跨境汇款成本与税费由获奖者自己承担。
- **永远不要在提交材料、视频或问答里讲付款日期**，也永远不要暗示奖金是有保证的。潜在影响部分不做任何金钱声明。

### I. 标准 → 证据 → 评委在哪里看见（Criterion → proof → where a judge sees it）

把评分表当自检清单用：每一项官方标准都必须有一个活的产物和一个评委能看见的具体位置。哪一行是空的，就说明还不能发。

| 官方标准 | 证据 | 幻灯片 | 视频时间点 | 公开产物 |
|---|---|---|---|---|
| Technological Implementation（技术实现） | 符合规范的 manifest、纯数据网络、浏览器运行时、可跨源读取的发现文件；经同意后的跨源加载；密钥永不到达对等方；私有上下文不外流；无效输入大声失败 | 7、11–13 | 01:10–01:28 | 线上站点、manifest URL |
| Design（设计） | 人类与智能体共用一个界面、共享数据载荷与判定、拒绝与未覆盖状态、可信度面板、静态兜底页 | 6、9、14、15 | 00:50–01:10 | 线上站点、无 JS 兜底页 |
| Potential Impact（潜在影响） | 107 份答案中 37 份引用品牌；与 7,114 条评论的背离；四项共享的开放产物加索引 PR | 16、17 | 01:42–01:58 | 仓库、索引 PR |
| Quality of the Idea（创意质量） | 审计层而非又一个聊天机器人；带否决席的具名角色；治理条款变成产品特性 | 2、5、6、18 | 01:28–01:42 | 线上站点、已发布矩阵 |

**幻灯片—视频交叉校验：** `02-ppt-outline_v2.md` 末尾的对齐表必须与 `03-demo-video-script_v2.md` 的时间线一致
（0:00–0:15 问题、0:15–1:28 现场运行、1:28–1:58 做法与下一步）。任何一次改动后都要重新核这两处。

---

## 六、v2 变更说明（中文对照）

> 对应原文：`07-v2-change-log.md`

### 文首信息块（中文对照）

> 什么从 v1 变到了 v2，以及为什么。驱动因素是冠军手册（`champions/playbook_v1.md`，2026-12-04）与 Eason 的四条指示。v1 的文件保持不变以作对照。

### 文件（Files）

| v2 文件 | 替换了 | 用途 |
|---|---|---|
| `01-technical-proposal_v2.md` | `01-technical-proposal.md` | 重写：具名角色 + 审计席、可信度面板、标准 → 证据映射表 |
| `02-ppt-outline_v2.md` | `02-ppt-outline.md` | 18 页（原本 16 页）：新增角色页、否决位页、可信度面板页、索引 PR、合并收尾 |
| `03-demo-video-script_v2.md` | `03-demo-video-script.md` | 新时间线、现场运行的录制闸门、真实数字重新测量 |
| `04-qa-answers_v2.md` | `04-qa-answers.md` | 15 题按新角度重切（包装层、面板、否决席位、2 分钟的选择、可用性） |
| `06-submission-checklist_v2.md` | `06-submission-checklist.md` | 新增可信度面板规格、README 运营段落、视频闸门、奖金处理说明 |
| `05-cn-mirror_v2.md` | `05-cn-mirror.md` | v2 这一套的中文对照本（Eason 自用副本，不提交） |
| `00-real-data-factsheet.md` | 未改动 | 2026-12-05 已按权威表重刷；v2 六件的数字现在与它、以及 `data/metrics.json` 完全一致 |

### 变更 1 —— 视频现在证明东西在跑，而不是在导览它（Change 1）

**为什么（Why）。** 手册里引用的评审门槛出自 **Codegeist 2026 官方规则 §6**（https://codegeist2026.devpost.com/rules ，**他赛口径，只作参照，不是本场规则**）：*"Does the app feel like a genuine, working, non-trivial implementation when tested, not just a shallow wrapper **or a single hardcoded demo path?**"* 一个包装层是拍不出"它在运行"的，而手册自身的失败案例是一段一分钟却始终没展示产品的开场，以及一次样本卡片看起来不真实的演示。

**改了什么（What changed）。** v1 把现场那一段跑成一次快速导览，并把最后三分之一花在了方法论上。v2 是对已部署站点配真实数据集的一条连续屏幕录制：问题在镜头前输入，矩阵从实时数据渲染，真实延迟被保留下来，否决位的拒绝实时发生。脚本现在带一张十二行的录制闸门（一条连续拍摄、不接片、不用静态截图、镜头前不用 mock 模式、光标可见，另外先导出一条安全版，并且**BYOK 用户自选路径必须出镜**）。

### 变更 2 —— 视频结构遵循 Devpost 自己的模板，压缩到官方上限（Change 2）

**为什么（Why）。** Devpost 官方博客《How to make a winning hackathon demo video》（https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video ）：*"Your demo video is often the first thing judges see, and sometimes the only thing."* 他们的模板是 15 秒问题与主题 → 2 分钟真实运行 → 30 秒它是怎么造的与下一步。

**改了什么——以及那个我没有默默消解的冲突。** 那个模板合计 2:45，但本次赛事的规则把视频限制在两分钟（"Judges are not required to watch beyond two minutes"）。模板的*形状*被保留、中段被压缩：0:00–0:15 问题与主题，0:15–1:28 现场运行（73 s），1:28–1:58 它是怎么造的与下一步。15 秒开场与 30 秒收尾几乎原样保留。产品到 0:08 就出现在画面上。映射表放在脚本的 §0，这样评委的规则与博客的结构在台面上永远不会显得互相矛盾。

### 变更 3 —— 自证变成一个界面，而不是一段话（Change 3）

**为什么（Why）。** 手册里获奖者的共同动作是让系统在屏幕上自证——思维链可视化、拒绝日志、进度 UI、架构图。对我们来说，等价物是产品里一个常驻的**数据可信度面板**。

**改了什么（What changed）。** 方案书里新增 §2.2，deck 里新增第 9 页，规定六个字段：快照日期（助手答案 2026-08-16 至 2026-08-17，评论语料 2026-08-15）、覆盖度（22 个问题 · 5 个助手 · 107 / 110 份答案，三个缺失槽位被点名）、语料（7,114 条评论 · 160 份文档 · 157 个带评论的帖子 · 5 个平台）、引用矩阵方法说明、494 个可复核的来源标题及其域名，以及我们的已知局限。清单的 §6 列出要展示的确切数值。面板在 01:00–01:10 被拍进视频，并且它是问答里"我怎么知道你的数字是真的"这一问的答案。

### 变更 4 —— 具名角色，与一个能说"不"的席位（Change 4）

**为什么（Why）。** 手册里最可迁移的模式是一组具名角色加一个明确的"谁否决"席位——Globot 的五个角色加一个对抗辩论席位、Polyfork 的 judge 智能体、AegisAgent 的辩论与歧义消解。

**改了什么（What changed）。** 网络现在被写成具名角色，并带一项明确的权限：**前台（The Desk）**（`front_man`）、**采集员（The Collector）**（`retriever`）、**矩阵分析师（The Matrix Analyst）**（`analyst`）、**报告员（The Reporter）**（`reporter`），以及**否决位（The Refuser）**（`verifier`）——审计席，握有两次否决：对无法对照原始帖子重新核验的声明，以及对未获批准的源。方案书把它写成一个可感知的机制，而不是一个配置文件：每张答案卡都带着判定（`verified` / `refused` / `not covered`）与原因，同一份判定随 API 数据载荷一起传递，视频在 0:50 展示一次现场拒绝。deck 里新增第 5 页（角色）与第 6 页（否决位）。

### 变更 5 —— 新增（Change 5）

- **标准 → 证据映射表**（方案书 §10）：四项官方标准各自映射到它在哪里被证明——幻灯片、视频时间戳与公开产物——这是手册里"把评分表当成自查清单"的招式。
- **Deck / 视频对齐表**（deck 末尾）：哪些幻灯片压在哪些视频节拍上讲述，让两者在台上永不互相矛盾。
- **可用性承诺**（方案书 §9、清单 §B、README 运营段落）：站点公开、免费、无限制，直到评审期在 **2027-01-18 5:00 pm PT** 结束，写在仓库 README 里，与快照日期和去标识化方法并列。
- **奖金处理说明**（清单 §H、问答护栏）：一等奖 $5,000 加 $1,500 的 Otari 额度，Required Forms 十个工作日内提交，奖金在主办方收到后 60 天内**交付**（官方用词 delivered），非美国居民的税务表单与跨境费用由获奖者承担。**潜在影响部分、视频与问答里都不出现付款日期或任何金钱声明。**

### 变更 6 —— 引用审计修复（2026-12-05）

**为什么（Why）。** 对 v2 六件 + 00 事实表做了一次"官方引用审计"（`08-citation-audit.md`）：把文件里所有引号内的官方引语与官方页面逐条比对。结论是**没有致命误引**，但有 8 处必须改干净（其中一处是"把未查到写成确定结论"），另有几处无争议的建议项一并做掉。审计只改引用，**不新建 v3**，本轮就地修改。

**自查口径：** 本节里出现的 `1,500–2,500`、`get_gge_answers`、旧字数实测值 2,077 / 2,154 等字符串是**"改动前"原文的留档**，不是当前口径；当前口径以英文六件与 00 事实表正文为准。

**改了什么。** ① 删掉"描述字段有 1,500–2,500 词上限"的断言（Devpost 官方帮助文档从未规定长度上限），字数改为实测值 2,077（字母数字 token 口径）/ 2,154（raw `wc -w`）；② spec §6 的互操作检查统一改为**全部七条**并补回第 1 条，且把"提供 BYOK 时必须演示用户自选路径"写成强制项，技术方案、PPT、提交清单、视频脚本四处各有对应条目；③ Devpost 官方博客三处引语补链接；④ Codegeist 引文补全为 "…not just a shallow wrapper **or a single hardcoded demo path?**" 并标注是他赛口径；⑤ 公开源码仓库改为"本场 Rules 未列此项，依据是 Devpost 标准表单的示例字段"，许可统一为 Apache-2.0 并写进填表提醒（不要选示例里的 MIT）；⑥ "不写奖金发放日期"改为**我们自己的规定**，不再挂在 Rules §8 名下；⑦ `get_gge_answers` 全部改为 `get_geo_answers`；⑧ 新增"终版提交不晚于 2027-01-04 08:00 PT（北京 2027-01-05 00:00，UTC+8）"，依据 Devpost 帮助中心 article 126 Step 6——提前一周提交才会触发主办方的 baseline eligibility 预检。

**同时做掉的无争议建议项。** `.well-known/` 统一标注为 optional（spec §3.3）；"60 天"统一改成官方用词 delivered；四项评审引文统一标注 Rules §6；"一镜到底"统一标注为我们自己的取舍，并同时写出 Devpost 官方建议是 "Edit … don't be afraid to do multiple takes"；新增清单 §K 列出仍需 Eason 登录确认的项。

**数字口径已统一（2026-12-05）。** v2 六件、00 事实表与站点的数字现在同源于 `data/metrics.json`（由
`scripts/build_dataset.py` 生成，97 条数据契约断言守护），记录表与定义见 `data/README.md` §0。本次统一的
全过程记录在本文件第六节「数字口径统一到 rev.3」与 `07-v2-change-log.md` 的同名章节。

### 需要补进填表清单的新增项（由主讲写入 `08-tbd-fill-sheet.md`，本处只列出，不代写）

本轮引用审计新增出来的、**必须出现在填表清单里**的四条（填表清单由主讲产出，这里只登记来源与依据）：

| # | 新增项 | 依据 | 落点 |
|---|---|---|---|
| ① | **Devpost 表单的许可下拉框必须选 Apache-2.0，不能用示例默认的 MIT** | 项目捆绑的是官方 runtime，`runtime/LICENSE.txt` 确认为 Apache License 2.0，`site/README.md` 已写 Apache-2.0；article 126 示例里的 MIT 只是**示例** | 填表清单 · 许可字段 |
| ② | 表单可能存在 **"Explanation of how you improved your project during the hackathon"** 字段，需**登录确认真实措辞**，不要凭空编字段 | article 126 Step 4 示例字段清单（原文注明 "submission forms will vary here"） | 填表清单 · 待登录确认项 |
| ③ | **描述字段是否有长度上限需登录确认** | article 126 与 article 122 **均未给字数或字符限制**，实际限制只能登录看输入框提示 | 填表清单 · 待登录确认项 |
| ④ | **spec §6 第 2 条 "if BYOK is offered, also demonstrate the user-selected path" 是我们提供 BYOK 之后的实质演示义务**，实测证据要留在填表清单里 | MVP spec §6 互操作性自检第 2 条；Stage One 通过/不通过 | 填表清单 · 证据项（对应 06 §D 第 12 行） |

### 为 v2 重新核对过的数字（与 v1 相同，重新从源头计数）

22 个问题 · 5 个助手 · 107 / 110 份答案 · 85 份恢复出来的来源清单 · 974 条引用条目（869 带链接 / 105 只有标题）· 497 个不同的来源链接 · 494 个不同的来源标题 · 173 个来源域名 · 107 份答案中有 37 份引用了品牌（35%）· 29 份点名两个或更多 · 22 个问题中有 21 个产生了品牌引用 · 24 个品牌被引用 · 7,114 条唯一评论（原始 7,350 条）· 160 份文档 / 157 份带评论 · 淘宝 4,584 / 京东 44 / 小红书 1,609 / 知乎 829 / 什么值得买 48 · Sparklevita 17 对「没有覆盖」· Nutrend 5 对 35 · Comfit 21 对 133 · 快照日期：助手答案 2026-08-16 至 2026-08-17，评论语料 2026-08-15。

视频口播重新测量：272 个口播词 ≈ 150 wpm 时 109 s，落在 118 s 的总时长之内。

### 变更 7 —— 数字口径统一到 rev.3（2026-12-05，含 rev.4 的别名修正）

> **这一节记录了什么。** 上一轮引用审计发现文档之间存在多套数字，本轮把它们统一到同一份生成表：每条数字都取自
> `data/metrics.json` 与 `data/README.md` §0，并从原始数据独立复算过一遍。
>
> **权威源：** `data/metrics.json`（`scripts/build_dataset.py` 生成，`site/tests/data-contract.test.mjs` 97 条断言
> 守护）与 `data/README.md` §0。本轮从原始数据独立复算校验：引用条目 974 / 不同来源链接 497 / 不同来源标题 494 /
> 来源域名 173 / 带链接 869 / 只有标题 105 / 点名品牌 37 of 107 / 评论语料 7,114（原始 7,350）/ 平台分布
> 4,584 · 44 · 1,609 · 829 · 48——与 metrics.json、合同测试断言三方一致。
>
> **六件共改 96 处。**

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

**三处语义变化。** ① 「0 条评论提及」改成「没有覆盖（no coverage）」——12 个品牌在语料里确实没有可核对的评论证据，
这是如实标注而不是数据缺失；② 京东从「231 / 2,000（11.6%）」改成「11 个帖子、231 条原始记录、去重后 44 条唯一
评论」，变小是去重的结果（同一条内联评论在多个 SKU 上重复出现），不是缩水，不解释就会被当成覆盖度退化；
③ 品牌集合补齐到 24 个被引用的品牌，`Myprotein` 的被引答案数按权威表更正为 4。

**同批做掉的一处日期口径错误。** `08-canonical-numbers-change-list.md` §3 禁止把 2026-08-15 说成助手答案的快照
日期；v2 六件里有四处把两层数据写成同一天，本轮拆成两个日期。

**一处联动提醒。** 视频口播行 27 → 29 词，总口播 270 → 272 词 ≈ 150 wpm 时 109 s，仍在 118 s 之内，但
0:38–0:50 那一段余量不足半秒，03 §3 已加演练提示。

**未做（分工）。** `00-real-data-factsheet.md` 不归本轮（实现方的文件，已由实现方刷新）；**没有新建任何 v3 文件**；
M1–M8 的引用修复保持原样。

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
