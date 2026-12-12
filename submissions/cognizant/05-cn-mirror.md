# GEO Answer Radar — 中文对照本（Eason 自用阅读 / 排练稿 · 不提交）

> **这是什么：** 这是 Eason 自己的中文对照阅读稿，用于本人阅读、排练与口径核对，**不作为参赛材料提交**，也不上传 Devpost。
> **提交口径：** 按官方规则，所有提交材料必须为英文（"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted"）——Devpost 上的文本描述、演示视频，以及答辩现场开口说的，仍然全部是英文。
> **权威版本：** 英文原稿为准。本中文文件与英文原稿如有任何出入，一律以英文原稿为准；本文件只用于理解与排练。
> **对应关系：** 一 ← `01-technical-proposal.md`；二 ← `02-ppt-outline.md`；三 ← `03-demo-video-script.md`；四 ← `04-qa-answers.md`；附录 ← `00-real-data-factsheet.md`（所有数字的唯一来源）。
> **占位符：** 英文原稿的 `[TBD: real value]` 在本文件中一律写作 `待填：真实数值`，位置与含义完全对应，**未作任何填写**。
> **官方规则引文：** 凡英文原稿中出现的官方规则原文（如评审标准措辞、"less than two (2) minutes"、"All Submission materials must be in English..."），本文件在中文旁边保留英文原句，方便逐字对照官网核验。

---

## 一、参赛技术方案文档（中文对照）

> 对应原文：`01-technical-proposal.md`

### 文首信息块（中文对照）

> **项目（Project）：** GEO Answer Radar
> **一句话（One-liner）：** 一个开放的智能体化网站，任何其他智能体化网站都可以向它查询品牌洞察——针对任意产品问题，它返回 AI 助手是怎么回答的、引用了哪些品牌，以及这些回答背后可追溯的真实评论证据，并附带平台、原始帖子与时间戳溯源。
> **只读动作（Read-only actions）：** `get_citation_matrix`、`get_gge_answers`、`get_review_evidence`
> **赛事（Competition）：** Open Agentic Web Challenge（Cognizant，托管于 Devpost）。提交截止 2027-01-11 8:00 am PT（16:00 UTC）；评审时间 2027-01-11 10:00 am PT → 2027-01-18 5:00 pm PT。
> **这份文档是什么（What this document is）：** 它既是 Devpost "text description"（文本描述）提交字段，也是书面技术方案。它用英文写成，是因为官方规则要求如此（"All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted"）。
> **占位符（Placeholders）：** `待填：真实数值` 标记提交前必须实测或部署的产物；这里其他每一个数字都可追溯到真实产物，来源见 `00-real-data-factsheet.md`。**发送前必须解决每一个占位符。** 如果 Devpost 描述字段因长度受限拒收，就提交第 1–6 节，其余部分作为书面技术方案保留。
> **提交闸门（Submission gate）：** 见 `06-submission-checklist.md`。

### 1. 问题，三句话（The problem, in three sentences）

AI 助手如今同时为消费者和品牌方回答产品问题，但没有人能审计这些答案——因为一条 AI 答案到手就是一段散文，背后没有任何可用的溯源。品牌团队无法判断：答案里被点名的那个品牌，是否就是真实买家真正在讨论的品牌；而购物智能体也无法拿那条推荐"本应代表"的评论去核验这条推荐。GEO Answer Radar 把这一层审计能力发布为一个开放的智能体化网站：任何智能体站点都可以调用它，它返回助手的答案、它引用的品牌，以及这些引用背后的真实评论证据，并且每一条声明都带有平台、原始帖子与时间戳溯源。

### 2. 我们做了什么（What we built）

我们做了一个公开可访问的智能体化网站，它在两层数据集之上发布三个只读动作：一层是**助手答案层（assistant answer layer）**，另一层是**真实评论真值层（real-review ground-truth layer）**。

**助手答案层（The assistant answer layer）。** 我们向五个中文 AI 助手——doubao、yuanbao、qianwen、wenxin、deepseek——问了同一组 22 个关于蛋白粉与肌酸的产品问题，覆盖功效、剂量、时机、安全性、副作用、生命周期与人群适配。我们在可能的 110 份中收集到 107 份答案记录与 107 份追问记录（缺三份：`q16` × qianwen 和 deepseek，`q22` × yuanbao），其中 85 份带有独立恢复出来的来源清单。在这些答案中，助手一共引用了 123 条来源条目，去重后对应 42 个不同的来源标题；107 份答案中有 39 份（36%）点名了至少一个品牌，其中 20 份点名了两个或更多品牌；22 个问题中有 21 个至少产生了一条品牌引用。

**真实评论真值层（The real-review ground-truth layer）。** 我们在五个平台收集了 3,894 条真实用户评论——淘宝（20 个商品，2,000 条评论）、京东（11 个商品，231 条评论）、小红书（30 篇笔记，1,027 条评论）、知乎（26 个条目，569 条评论）、什么值得买（6 个条目，67 条评论）——共 93 个源条目，构建于 2026-08-15。

**两层合在一起产出什么（What the two layers together produce）。** 把它们连接起来，得到了一份本项目之前并不存在的引用矩阵与落差分析：助手引用的品牌并不是真实买家讨论的品牌，而且这种错配是双向的。Sparklevita（湃力维）在 12 份助手答案中被引用，却在我们持有的 3,894 条评论中出现 0 次；Nutrend（诺特兰德）在真实评论中出现 36 次，却只被 5 份答案引用；Comfit（康比特）是唯一一个对齐的例子，被 20 份答案引用，同时出现在 200 条评论中。这就是本项目的核心论点：**一条没有证据层支撑的 AI 答案，不是决策级（decision-grade）的**——而这个差距是可度量的，不是修辞。

#### 2.1 架构（Architecture）

这个站点是一个静态的开放智能体化 web 实现：一个已发布的纯数据智能体网络、一个加载它的浏览器运行时，以及一个人和其它智能体都会调用的交互界面。

- **智能体网络（纯数据）（Agent network, pure data）。** 一个前置智能体（front agent）编排四个内部智能体——检索器（retriever）、分析器（analyst）、报告器（reporter）、校验器（verifier）——因此这个网络是一张组合出来的智能体图谱，而不是一个"外挂搜索框的提示词"。网络返回的任何声明，都必须先通过校验器对照一条真实评论记录完成落地。
- **三个只读动作（Three read-only actions）。** `get_citation_matrix` 针对一个产品问题，返回每个助手是怎么回答的、每个答案引用了哪些品牌。`get_gge_answers` 返回该问题的原始助手答案，以及它们恢复出来的引用。`get_review_evidence` 返回给定品牌、声明或引用背后的真实评论证据，每条记录都带平台、原始帖子引用与时间戳。
- **溯源模型（Provenance model）。** 三个动作共享同一个证据对象类型，因此一个在界面上阅读的人类和一个调用端点的智能体，拿到的是同样的答案结构：声明、品牌、助手、平台、原始帖子引用、时间戳。
- **发现面（Discovery surface）。** 站点发布 `agent-manifest.json`（描述该智能体网络及其能力）、纯数据网络文件、用于对等网络映射的 `links.json`，以及 `.well-known/` 发现文件，全部以宽松 CORS 提供服务，其它智能体站点可以读取它们并加载该网络。线上地址：`待填：真实数值`。
- **可插拔推理（Pluggable inference）。** 站点发布一条默认的、由发布方出资的推理路径，因此访客或评委完全不需要 API 密钥；同时也支持自带密钥（BYOK）路径。默认路由器与 BYOK 路由器是两个独立端点，并且访客的密钥绝不会到达对等站点。
- **跨源组合（Cross-origin composition）。** 第二个智能体站点可以在获得明确的用户同意、并指明目标源之后，按名称加载我们的网络，并把它运行在调用方自己的浏览器里。对等站点 URL：`待填：真实数值`。

### 3. 评审标准：技术实现（Judging criterion: Technological Implementation）

> 官方措辞（Official wording）：*"How well is the project built, and how effectively does it use the open agentic web specification?"*
> 中文：项目本身构建得如何，以及它多有效地使用了开放智能体化 web 规范？

我们在这里按"对规范的符合度"来得分，而不是按表面规模，并且我们是对着规范自己的互操作性检查清单设计的。

**我们发布什么（What we publish）。** 一个符合规范、公开可访问的 `.json`，描述该智能体网络及其能力；已解析的、纯数据的网络定义 JSON，没有本地 include，也没有环境变量替换；`links.json`；以及一个可以运行该网络的浏览器 `runtime` 文件——这些公开文件都以宽松 CORS 提供服务，因此另一个源上的浏览器可以取到它们。部署路径：`待填：真实数值`。

**我们演示什么（What we demonstrate）。** 我们对着规范的互操作性检查做演示：在站点默认路由器与默认模型上发布并在浏览器中运行该网络；通过一个注册过的站点动作调用一个内部智能体和一个可落地能力；在用户批准后从第二个源加载一个具名网络，并在调用方浏览器中本地运行它；证明第二个站点既收不到访客的密钥，也无法更改调用方的路由器；证明私有上下文不会跨界传给对等方，除非某个具名字段被显式允许；并展示对无效网络、组合循环、超预算请求与被拒绝的源都给出可见错误。符合性运行结果：`待填：真实数值`。

**为什么这是我们最强的一项（Why this is our strongest criterion）。** 规范要求这个产物是"可携带的数据，并在浏览器中执行"，而我们项目里难的部分不是界面，而是证据层：我们在不使用任何厂商分析 API 的情况下，做出了 107 份助手答案记录与跨五个平台的 3,894 条真实评论，并把这套语料变成一个符合规范的、可查询的智能体网络。一个聊天机器人外壳可以展示同样的答案；但它没法把它们展示成一个"跨源、可被别的站点调用"的智能体网络，同时强制执行密钥与私有上下文边界。

### 4. 评审标准：设计（Judging criterion: Design）

> 官方措辞（Official wording）：*"Does the project deliver a complete, coherent product experience not just a technical proof of concept?"*
> 中文：项目是否交付了一个完整、连贯的产品体验，而不仅仅是一个技术概念验证？

这个产品是一段连贯的体验，服务两类受众——人类品牌分析师与调用方智能体——而两者从同样的三个动作里拿到同样的答案结构。

**完整而非局部的体验（A complete, not partial, experience）。** 访客进来，不需要 API 密钥就能问一个真实的产品问题，并排看到助手答案、看到引用了哪些品牌、下钻到某条引用背后的真实评论证据，并看到这个品类的覆盖落差。这条流程没有死路：超出我们覆盖范围的问题会返回明确的 "not covered"（未覆盖）并说明原因，而不是给出一个自信的猜测——因为一个会编造的产品，恰恰是本项目所反对的那个产品。

**界面与智能体 API 之间的一致性（Consistency between interface and agent API）。** 界面渲染的每一个答案，就是动作返回的那一份数据载荷，带着相同的溯源字段，因此做视觉检查的评委和做程序化检查的集成者，看到的都不是"低配版的事实"。

**诚实的失败状态（Honest failure states）。** 没有落地依据的声明会被拒绝；跨源拉取由一个指明目标源的同意提示把关；无效输入、预算超支与被拒绝的源都会产生可见错误，而不是沉默。我们还发布一个静态的、无 JavaScript 的报告页作为兜底，即使运行时加载失败，证据依然可达。实测的任务完成时间与引用矩阵回答延迟：`待填：真实数值`。

### 5. 评审标准：潜在影响（Judging criterion: Potential Impact）

> 官方措辞（Official wording）：*"Does the project make a credible, specific case for solving a real problem for a real audience and does the solution actually address it based on what's demonstrated? Does it include any tools or services the Entrant built and shared with the community while creating the Project?"*
> 中文：项目是否为一个真实受众解决一个真实问题给出了可信、具体的论证，并且方案是否真的基于所展示的内容解决了它？项目是否包含参赛者在创建项目过程中构建并与社区共享的工具或服务？

**受众是具体的（The audience is specific）。** 品牌侧的内容与 GEO 团队，以及越来越多地横在消费者与购买之间的购物智能体。它们共享同一个具体痛点：它们把 AI 答案当作无法核实的散文消费掉。今天没有一个开放的、机器可调用的数据源能说出："助手就是这样回答问题 X 的，它们点名了这些品牌，而真实买家对这些品牌实际上就是这么说的。"

**问题是真实的，方案在证据上解决了它（The problem is real and the solution addresses it, on evidence）。** 我们自己的语料表明这个差距不是理论上的：在 107 份助手答案中，有 39 份引用了至少一个品牌，而这些引用与真实讨论在两个方向上都背离——Sparklevita 被引用 12 次，在我们 3,894 条评论中出现 0 次；Nutrend 被讨论 36 次，被引用 5 次；Comfit 被引用 20 次，出现 200 次。一个只按 AI 答案行动的品牌，会行动在错误的品牌上；一个不附证据就复述答案的购物智能体，会给出与它声称代表的评论相悖的建议。我们的动作为两类受众都补上了缺失的那一半，并且带溯源。

**我们与社区共享了什么（What we shared with the community）。** 我们发布的是自己构建的产物，而不只是演示：22 个问题 × 5 个助手的答案—引用矩阵，以开放 JSON 形式；去标识化的多平台评论语料，带平台、原始帖子与时间戳溯源；去标识化配方，以及一份说明抽样范围、时间窗口与许可证的数据声明；还有智能体网络、manifest，以及一个任何智能体站点都能直接引入的可复用证据 schema 组件。官方规则指出，与社区共享的工具与服务"may be considered under the Potential Impact criterion"（可在"潜在影响"标准下被考量），而这些正是我们在创建项目过程中构建的工具。仓库地址：`待填：真实数值`。

**评审期内的触达（Reach during judging）：** 查询或加载过我们网络的不同智能体或智能体站点数量：`待填：真实数值`。

### 6. 评审标准：创意质量（Judging criterion: Quality of the Idea）

> 官方措辞（Official wording）：*"Is this a creative, non-obvious use of an open agentic website and does the team show genuine understanding of the problem space?"*
> 中文：这是不是对开放智能体化网站的一次有创意、非显而易见的使用，并且团队是否展现了对问题空间的真正理解？

**非显而易见的一步（The non-obvious move）。** 这个项目显而易见的版本是"一个关于我们品牌的聊天机器人"，而这样的东西网上已经多到数不清。我们做了相反的事：我们把 AI 答案当作*被审计的对象*，并把审计轨迹本身作为产品发布——一份"答案 + 引用"的矩阵，与真实评论连接起来，以一个其它智能体可以在自己工作流里调用的智能体网络形式提供。开放智能体化 web 上真正有意思的智能体，不是那个回答消费者的那个，而是那个在消费者被影响之前先去检查答案的那个；而这个检查者需要一个开放的、标准的、机器可读的事实来源。我们把那个来源建出来了。

**对问题空间的真正理解（Genuine understanding of the problem space）。** 开放智能体化 web 不只是关于智能体互相调用；它更关乎谁可以代表谁行动、以何种可见度行动。我们的设计把规范里的治理条款当成产品特性，而不是合规负担：任何跨源拉取之前必须同意，并指明目标源；私有上下文默认拒绝，只通过被显式点名的字段传递；fail-closed（失败即拒绝）行为并给出可见错误；溯源作为一等输出数据携带，而不是脚注。我们的证据模型是同一个想法在数据层的体现——一条找不到可回溯原始帖子的声明，根本不会被返回。

**为什么这个想法难以被浅层复制（Why this is hard to copy shallowly）。** 容易模仿的版本是"搜索框后面放一个静态 JSON dump"。真正花功夫的是那个连接动作：把助手答案、它们的引用与恢复出来的来源标题，对齐到一套去标识化的多平台评论语料上，然后把背离度作为一等的产品输出报出来，并配一个声明级校验器，拒绝任何无法对照原始帖子重新核验的东西。

### 7. 数据、溯源、隐私与许可（Data, provenance, privacy and licensing）

**我们采集了什么（What we collected）。** 只采集上述五个平台上公开可见的用户生成内容，使用运营者自己的登录浏览器会话，并刻意压低请求频率；我们没有尝试绕过任何平台的反自动化风控，而且京东覆盖度明确是部分的（231 / 2,000 条评论目标）。语料采集时间戳：2026-08-15。

**去标识化（De-identification）。** 我们不发布任何账号昵称、头像 URL、订单号、电话或地址，也不发布任何精确到秒、可能重新识别发帖者的时间戳；时间戳在保留先后顺序的前提下被粗化，字段名在数据声明里都有文档说明。

**发布的摘录（Published excerpts）。** 站点发布的是短摘录，加上平台、原始帖子引用与时间戳，而不是全文转载。

**命名（Naming）。** 品牌名之所以出现，是因为这个产品的论点恰恰是"助手点名了哪些品牌"；站点带有一份事实性 / 指示性使用声明，并指向每一个原始帖子。演示视频里对品牌名做了模糊处理，因为官方规则限制视频提交中出现第三方商标。

**许可（Licensing）。** 项目许可证与随附运行时的许可证：`待填：真实数值`。

### 8. 我们事先声明的局限（Limitations we state up front）

1. **京东覆盖是部分的（JD coverage is partial）。** 计划的 2,000 条评论里只完成了 231 条（11.6%），所以"语料中不存在"不等于"市场中不存在"。本文档中每一条"缺失"结论，都只在我们持有的 3,894 条评论范围内成立。
2. **110 份助手答案里缺三份（Three assistant answers are missing）**，因此按品牌统计的引用数是下界。
3. **引用是通过两条通道恢复出来的（Citations were recovered through two channels）。** 107 份答案中有 40 份不含内联来源条目；85 份答案有单独恢复出来的来源清单。引用数是"恢复出的来源数"，两条通道并不均匀。
4. **品牌匹配是基于字符串的（Brand matching is string-based）**，所以别名与中英文变体会互相低估；奥普帝蒙与 "ON海外" 在这里是分开计数的。
5. **一个品类，一个市场（One category, one market）。** 蛋白粉与肌酸、中文助手、中文平台。方法可以泛化，这套数据集不行。
6. **助手层是一张快照（The assistant layer is a snapshot）。** 助手答案会随版本与运行而漂移；我们的矩阵记录的是这五个助手在 2026-08-15 说过的话，发布的 JSON 也带着这个时间戳。

### 9. 下一步（What comes next）

- **补上京东缺口（Close the JD gap）**，做到 2,000 条评论目标，并新增三个平台，沿用同一套去标识化流程与同一份有文档记录的抽样窗口。
- **让引用矩阵变成活的（Make the citation matrix live）**：按计划把 22 个问题重跑给五个助手，并发布增量，使矩阵成为 GEO 团队的一条趋势线，而不是一次性审计。
- **把 schema 作为共享组件开放（Open the schema as a shared component）**——一套其它智能体站点可以采用的证据与引用矩阵 schema，让"被助手引用"和"被评论证实"在整个 web 上变得可比较。
- **把发布方出资路径作为一种开放范式发布（Ship the publisher-funded path as an open pattern）**，包含官方托管指引所要求的硬性支出上限与按 IP 限流，让任何团队都能安全地跑一个零密钥的智能体化站点。

---

## 二、PPT 大纲（中文对照）

> 对应原文：`02-ppt-outline.md`

### 文首信息块（中文对照）

> **形式（Format）：** 16 页幻灯片，英文，用于现场讲演或录播走查。
> **每页结构（Per slide）：** 标题、三个要点、一句口播（口播那句就是你实际说出口的话）。
> **评分项标签（Criterion tags）：** `TI` Technological Implementation（技术实现）· `D` Design（设计）· `PI` Potential Impact（潜在影响）· `QI` Quality of the Idea（创意质量）。
> 带 **★** 的页面决定评委的第一印象——这几页要练到不假思索，并在删减时保护它们的时间。
> 下面每一个数字都是真实的，可追溯到 `00-real-data-factsheet.md`。标记 `待填：真实数值` 的位置，必须在讲这份 deck 之前解决。
> **讲者备注（Speaker note）：** 16 句口播的总时长大约是连续讲 2 分钟，因此这份 deck 同时也能当作那份"不到 2 分钟"的演示视频的语音轨。

---

### Slide 1 — GEO Answer Radar ★ (QI)

- 一句话：一个开放的智能体化网站，任何其他智能体化网站都能向它查询可审计的品牌洞察。
- 受众痛点：AI 答案无法审计；它们到手就是散文，没有任何可用的溯源。
- 我们发布什么：助手是怎么回答的、引用了哪些品牌，以及这些引用背后的真实评论证据。
- **口播（EN）：** "Every AI answer about a product is unauditable prose. We publish the audit layer as an open agentic web site that any other agentic site can call."
- **口播（中）：** "关于产品的每一条 AI 答案都是无法审计的散文。我们把这一层审计能力发布成一个开放的智能体化网站，任何其他智能体化网站都能调用它。"

### Slide 2 — 差距，用数字说话 ★ (QI, PI)

- 107 份助手答案中有 39 份（36%）点名了至少一个品牌；22 个问题中有 21 个产生了品牌引用。
- Sparklevita：被 12 份答案引用，在我们持有的 3,894 条真实评论中出现 0 次。
- Nutrend：真实提及 36 次，被 5 份答案引用；Comfit：被引用 20 次，出现 200 次。
- **口播（EN）：** "The brands assistants cite and the brands buyers discuss are not the same brands — and we can measure the difference."
- **口播（中）：** "助手引用的品牌和买家讨论的品牌不是同一批品牌——而且这个差距我们可以量出来。"

### Slide 3 — 我们做了什么 (D, TI)

- 两层：助手答案层（22 个问题 × 5 个助手）与真实评论真值层（3,894 条评论，5 个平台）。
- 一个产品界面：三个只读动作——`get_citation_matrix`、`get_gge_answers`、`get_review_evidence`。
- 以符合规范的智能体化网站形式发布：manifest、纯数据网络、浏览器运行时、可跨域读取的发现文件。
- **口播（EN）：** "We built a two-layer evidence service and published it as a browser-runnable agent network, not a dashboard."
- **口播（中）：** "我们做了一个两层的证据服务，并把它发布成可在浏览器里运行的智能体网络，而不是一个仪表盘。"

### Slide 4 — 那 22 个问题 ★ (QI)

- 真实类别：功效与见效时间（2）、剂量（5）、安全与副作用（6）、人群适配（4）、生命周期（2）、实操与储存（3）。
- 安全类问题占主导："does creatine cause hair loss"（肌酸会导致脱发吗）、"is protein powder bad for the kidneys"（蛋白粉伤肾吗）、"is creatine a steroid"（肌酸是类固醇吗）。
- 每个发布的问题都配一份英文释义，供非中文读者阅读。
- **口播（EN）：** "The questions are the ones real buyers type, and safety questions are the majority — which is exactly where an unverifiable answer does the most damage."
- **口播（中）：** "这些问题就是真实买家会敲进去的问题，而安全类问题占多数——这正是一个无法核实的答案伤害最大的地方。"

### Slide 5 — 系统架构 (TI)

- 前置智能体编排检索器、分析器、报告器与校验器；每一条声明都必须通过校验器、对照一条真实评论记录。
- 纯数据网络文件：已解析的 JSON，没有本地 include，没有环境变量替换。
- 共享的证据对象类型，因此人类界面与智能体 API 返回完全相同的答案结构。
- **口播（EN）：** "It is a composed agent graph, not a prompt with a search box — and one evidence type flows through both the UI and the API."
- **口播（中）：** "它是一张组合出来的智能体图谱，不是一个外挂搜索框的提示词——而且同一种证据类型同时流经界面和 API。"

### Slide 6 — 证据与溯源模型 (TI, D)

- 每条记录都带平台、原始帖子引用与时间戳；没有可回溯来源的声明会被拒绝。
- 覆盖失败返回明确的 "not covered"（未覆盖），绝不给一个自信的猜测。
- 时间戳被粗化以保护发帖者；昵称、头像、订单号、电话与地址全部移除。
- **口播（EN）：** "If we cannot re-check a claim against an original post, the network refuses to return it."
- **口播（中）：** "如果我们没法对照原始帖子重新核验一条声明，这个网络就拒绝返回它。"

### Slide 7 — 三个动作 (TI, D)

- `get_citation_matrix` —— 每个助手是怎么回答某个问题的，以及每个答案引用了哪些品牌。
- `get_gge_answers` —— 该问题的原始助手答案，以及它们恢复出来的引用。
- `get_review_evidence` —— 某个品牌、声明或引用背后的真实评论证据，带完整溯源。
- **口播（EN）：** "Three read-only actions cover the matrix, the raw answers and the evidence, and they share one answer shape."
- **口播（中）：** "三个只读动作覆盖矩阵、原始答案和证据，而且它们共享同一种答案结构。"

### Slide 8 — 发现面 ★ (TI)

- 已发布：`agent-manifest.json`、纯数据网络文件、`links.json`，以及 `.well-known/` 发现文件，全部可跨域读取。
- 对等站点按名称加载我们的网络：最后一段路径就是已发布的网络名。
- 线上地址：`待填：真实数值`。
- **口播（EN）：** "Any agentic site can read our manifest and load our network by name — that is the whole point of publishing it this way."
- **口播（中）：** "任何智能体化网站都能读我们的 manifest、按名称加载我们的网络——这就是以这种方式发布的全部意义。"

### Slide 9 — 跨源组合 ★ (TI)

- 第二个智能体站点，在得到指明目标源的明确同意后，加载我们的网络并在调用方的浏览器里运行它。
- 对方的 manifest 无法替换调用方的路由器；访客的密钥不会到达对等站点。
- 私有上下文原地不动，除非某个具名字段被显式允许。
- **口播（EN）：** "Here is a different site loading our network inside its own browser — the consent names the destination, and our visitor's key never leaves."
- **口播（中）：** "现在这是另一个站点在它自己的浏览器里加载我们的网络——同意提示指明了目标，而我们访客的密钥从不离开。"

### Slide 10 — 可插拔推理 (TI, D)

- 发布方出资的默认路径：访客或评委完全不需要 API 密钥。
- BYOK 路径作为可选项；默认路由器与 BYOK 路由器是两个独立端点。
- 无效网络、组合循环、超预算请求与被拒绝的源都会产生可见错误——fail closed（失败即拒绝），而且很吵。
- **口播（EN）：** "Zero keys for a visitor, optional BYOK for an operator, and every failure mode surfaces an error instead of silence."
- **口播（中）：** "访客零密钥，运营方可选用 BYOK，而且每一种失败模式都会浮出一个错误，而不是一片沉默。"

### Slide 11 — 设计：一个产品，两类受众 (D)

- 品牌分析师拿到可读的报告视图；智能体以编程方式拿到同样的数据载荷。
- 并排的助手答案、被引用的品牌、可下钻的证据，以及该品类的覆盖落差。
- 运行时加载失败时，以静态的、无 JavaScript 的报告页作为兜底。
- **口播（EN）：** "A human and a calling agent get the same answer shape — the interface is not a lesser version of the API."
- **口播（中）：** "一个人类和一个调用方智能体拿到的是同一种答案结构——界面不是 API 的低配版。"

### Slide 12 — 诚实的失败状态 (D, QI)

- 没有落地依据的声明被拒绝；覆盖范围外的问题回答为 "not covered"（未覆盖）并给出原因。
- 跨源拉取由一个指明目标源的同意提示把关。
- 实测的任务完成时间与回答延迟：`待填：真实数值`。
- **口播（EN）：** "A product that audits AI answers cannot afford to guess — so every gap is stated as a gap."
- **口播（中）：** "一个审计 AI 答案的产品，猜不起——所以每一个缺口都明确说成是缺口。"

### Slide 13 — 影响：具体的受众 ★ (PI)

- 品牌侧的内容与 GEO 团队；以及横在消费者与购买之间的购物智能体。
- 没有证据层，品牌会基于错误的品牌行动，而购物智能体会给出与它所引用的评论相悖的建议。
- 评审期实测触达——查询或加载过我们网络的不同智能体或站点数量：`待填：真实数值`。
- **口播（EN）：** "Today a brand acting only on the AI answer would boost the wrong brand — we give both the brand and the shopping agent the missing half."
- **口播（中）：** "今天，一个只按 AI 答案行动的品牌会去推错误的品牌——我们给品牌方和购物智能体都补上了缺失的那一半。"

### Slide 14 — 我们与社区共享了什么 (PI)

- 开放 JSON：22 个问题 × 5 个助手的答案—引用矩阵。
- 开放语料：3,894 条去标识化的多平台评论，带平台、原始帖子与时间戳溯源。
- 开放组件：智能体网络、manifest，以及任何智能体站点都可采用的可复用证据 schema。
- **口播（EN）：** "We are not only shipping the demo — the matrix, the corpus and the schema are all open for other builders."
- **口播（中）：** "我们交付的不只是演示——矩阵、语料和 schema 全部对其他建设者开放。"

### Slide 15 — 局限与下一步 (PI, QI)

- 部分京东覆盖（231 / 2,000）、110 份答案中缺 3 份、基于字符串的品牌匹配、一个品类一个市场。
- 下一步：补上京东缺口、增加平台、按计划重跑矩阵使其成为趋势线，并把 schema 开放为共享标准。
- 发布许可证与运行时许可证：`待填：真实数值`。
- **口播（EN）：** "Here is exactly where our data is thin — and closing those gaps is the first thing on our roadmap."
- **口播（中）：** "这就是我们数据薄弱的确切位置——而补上这些缺口是我们路线图上的第一件事。"

### Slide 16 — 收尾 (QI)

- 一句话：任何智能体都能问"AI 助手是怎么回答某个产品问题的"，并拿到背后的真实评论。
- 公开站点：`待填：真实数值` · 仓库：`待填：真实数值` · 演示视频：`待填：真实数值`。
- **口播（EN）：** "Any agent can now ask how AI answered a product question — and get the real reviews behind the answer."
- **口播（中）：** "现在任何智能体都能问 AI 是怎么回答某个产品问题的，并拿到答案背后的真实评论。"

---

### 排练优先级（如果只排练四页）· Rehearsal priority (if you only rehearse four slides)

| 页码 | 为什么它决定第一印象 | 必须做到无可挑剔的部分 |
|---|---|---|
| 1 | 前 10 秒决定评委是否还在听 | 一句话和问题那一句，不要术语 |
| 2 | 唯一一页给出评委不可能事先见过的发现 | 那三个数字，带分母说出来 |
| 9 | 最有力地证明这真的是一个智能体化网站 | 同意提示可见、密钥未泄漏可见 |
| 16 | 打分前他们听到的最后一句 | 一句话，屏幕上同时有站点与仓库地址 |

---

## 三、2 分钟演示视频脚本（中文对照）

> 对应原文：`03-demo-video-script.md`

### 文首信息块（中文对照）

> **本脚本为满足的官方限制**（Devpost "What to Submit" / Rules §4）：时长必须 **less than two (2) minutes**（"Judges are not required to watch beyond two minutes"）；影像必须展示项目在 **web browser**（网页浏览器）中运行；必须包含 **the Entrant explaining the Project (not AI generated)**（参赛者本人讲解项目，非 AI 生成）——所以要录自己的声音，可以出镜，也可以是清晰的旁白；必须上传到 **YouTube** 并公开可见；不得包含第三方商标或未经许可的受版权保护的素材。
> **目标时长：118 秒**（00:00–01:58），在 2 分钟限制之下留出余量。
> **口播字数预算：289 词，150 wpm 时约 116 s，160 wpm 时约 108 s**，成片总长 118 s——所以按 150 wpm 或更快来读，画面还能拿到 2–10 s。录制前先拿秒表把脚本读一遍；如果读下来超过 118 s，先砍掉标着 *(optional)*（可选）的那句，然后收紧第 5 段，再收紧第 2 段；不要超过约 160 wpm 去赶。
> **商标风险处理：** 品牌名在视频里**做模糊处理**（站点本身保留完整品牌名，并附事实性 / 指示性使用声明）。如果你决定不模糊，那么在你自行确认规则风险之后，只把这项决定从本脚本里去掉。保留助手名称——它们是这份数据集的功能性标签。
> **不要配乐。** 不使用任何第三方音频。无声录制加上自己的声音是风险最低的选择。
> **占位符：** 每一个 `待填：真实数值` 都必须在录制前替换为真实 URL。

---

### 00:00 – 00:14 · 打开公开站点，提问（Open the public site, ask a question）

**画面（Picture）：** 浏览器，窗口干净，线上站点加载出来——`待填：真实数值`。在输入框里敲一个真实问题并提交。答案出现，每条声明上都有溯源徽标。

> **口播（EN）：** "Every AI answer about a product is unauditable prose. GEO Answer Radar publishes the audit layer — how assistants answered, which brands they cited, and the real reviews behind them. Here is my site, live."
>
> **口播（中）：** "关于产品的每一条 AI 答案都是无法审计的散文。GEO Answer Radar 发布的就是这一层审计——助手是怎么回答的、引用了哪些品牌、以及它们背后的真实评论。这就是我的站点，实时的。"

*(可选，仅在页面加载够快时——它不计入 289 词预算：*(Optional, only if the page loads fast — it is not counted in the 289-word budget: "You never entered an API key, and neither did I.")* — "你从来没有输入过 API key，我也没有。")*

### 00:14 – 00:32 · 引用矩阵（The citation matrix）

**画面（Picture）：** 切到同一个问题的引用矩阵视图。先并排展示五个助手，再展示每个助手引用了哪些品牌。品牌名做模糊处理；计数保持可见。

> **口播（EN）：** "This is the citation matrix. The same twenty-two questions were put to five Chinese assistants — doubao, yuanbao, qianwen, wenxin and deepseek. Thirty-nine of the hundred and seven answers name at least one brand, and twenty-one of the twenty-two questions produced a brand citation."
>
> **口播（中）：** "这是引用矩阵。同样这 22 个问题问了五个中文助手——doubao、yuanbao、qianwen、wenxin 和 deepseek。107 份答案中有 39 份点名了至少一个品牌；22 个问题中有 21 个产生了品牌引用。"

### 00:32 – 00:50 · 被引用的来源与可追溯的证据（Cited sources and traceable evidence）

**画面（Picture）：** 点开一个被引用的品牌。展示被引用的来源列表，然后打开一张证据卡：平台、原始帖子引用与时间戳。接着展示品牌级落差：被引用次数与我们收集的 3,894 条真实评论里的提及次数。

> **口播（EN）：** "Every citation opens into the evidence behind it — the platform, the original post, the timestamp. And because we also hold three thousand eight hundred and ninety-four real reviews, we can compare what the assistants cited against what buyers actually wrote about them."
>
> **口播（中）：** "每一条引用都能展开成它背后的证据——平台、原始帖子、时间戳。而且因为我们还持有三千八百九十十四条真实评论，我们就能把助手引用的东西和买家实际写的关于它们的评价做对比。"

### 00:50 – 01:06 · manifest 与发现文件（The manifest and the discovery files）

**画面（Picture）：** 新开标签页。打开 `agent-manifest.json` —— `待填：真实数值` —— 然后打开 `.well-known/` 那个文件。录制时保证 JSON 可读；缓慢滚动经过网络名与能力列表。

> **口播（EN）：** "Any agentic site can find us. The manifest describes the network and its capabilities, the network is published as pure data, and the discovery files are served with permissive CORS. The last path segment is the published network name."
>
> **口播（中）：** "任何智能体化网站都能找到我们。manifest 描述这个网络及其能力，网络以纯数据形式发布，发现文件以宽松 CORS 提供服务。最后一段路径就是已发布的网络名。"

### 01:06 – 01:32 · 跨站调用证明（Cross-site call proof）

**画面（Picture）：** 切到对等站点 —— `待填：真实数值` —— 另一个源。对方向一个问题。弹出一个指明目标源的同意提示。点同意。结果渲染在对方站点上。然后打开网络/控制台面板，显示请求发到了我们的站点，并且没有发送任何密钥。

> **口播（EN）：** "Now the proof it is a real agentic web site. This is a different site, on a different origin, calling us. It asks a question, we get a consent prompt that names the destination, the visitor approves, and our network runs inside that page. And in the network panel you can see the visitor's key never leaves the browser — the peer site cannot replace the caller's router either."
>
> **口播（中）：** "现在是它确实是一个智能体化网站的证明。这是另一个站点，在另一个源上，调用我们。它发起了一个问题，我们弹出指明目标的同意提示，访客同意，于是我们的网络就在那个页面里跑起来了。而在网络面板里你可以看到，访客的密钥从不离开浏览器——对方站点也无法替换调用方的路由器。"

### 01:32 – 01:48 · 开源与共享的产物（Open source and shared artifacts）

**画面（Picture）：** 打开公开仓库 —— `待填：真实数值`。展示 README、数据声明与许可证，然后展示已发布的数据文件：答案—引用矩阵，以及去标识化的评论语料。

> **口播（EN）：** "Everything is open source. We released the agent network, the manifest, and a reusable evidence schema — plus the answer-and-citation matrix and the de-identified review corpus, with a data notice stating the sampling scope, the time window and the licences."
>
> **口播（中）：** "一切都是开源的。我们发布了智能体网络、manifest 和一套可复用的证据 schema——还有答案—引用矩阵与去标识化的评论语料，并附上一份说明抽样范围、时间窗口与许可证的数据声明。"

### 01:48 – 01:58 · 影响与收尾（Impact and close）

**画面（Picture）：** 回到站点的证据视图，或者用一张干净的标题卡，屏幕上放着站点与仓库地址。

> **口播（EN）：** "Brands and shopping agents cannot audit the answers they act on. Any agent can now ask — and get the real reviews behind the answer."
>
> **口播（中）：** "品牌方与购物智能体无法审计他们据以行动的答案。现在任何智能体都可以问——并拿到答案背后的真实评论。"

---

### 时长汇总（Timing summary）

| 段落 | 时长 | 累计 | 评委看到什么 |
|---|---|---|---|
| 开场 + 提问 | 14 s | 0:14 | 产品在真实运行，不需要密钥 |
| 引用矩阵 | 18 s | 0:32 | 数据集的规模 |
| 来源 + 证据 | 18 s | 0:50 | 溯源，以及落差 |
| manifest / .well-known | 16 s | 1:06 | 机器可读的发现机制 |
| 跨站调用 | 26 s | 1:32 | 互操作性、同意机制、密钥隔离 |
| 开源 | 16 s | 1:48 | 对社区的贡献 |
| 影响 + 收尾 | 10 s | 1:58 | 为什么重要 |
| **合计** | **118 s** | | 比 2 分钟限制少 2 s |

### 录制检查表（Recording checklist）

- [ ] 线上 URL 在冷缓存下 3 秒内加载完——如果有一条录像是超过的，把它剪掉。
- [ ] 拿秒表把脚本读一遍，含停顿的总时长必须低于 118 s。
- [ ] 屏幕上任何位置都没有出现 API key 输入。
- [ ] 同意提示清晰可见至少整整两秒——在它上面停一下。
- [ ] 显示对等请求的网络面板是可读的。
- [ ] 用你自己的声音，不要 AI 配音，不要配乐。
- [ ] 影像里品牌名做模糊处理；助手名称保持可读。
- [ ] 视频在你把链接贴进 Devpost 之前，已经在 YouTube 上公开。
- [ ] 成片时长不超过 1:58——`ffprobe` 或 YouTube 的裁剪滑块可以确认。

---

## 四、答辩问答 15 题（中文对照）

> 对应原文：`04-qa-answers.md`

### 文首信息块（中文对照）

> **用法（Usage）：** 四个类别，每个答案大约用 30 秒说完。下面的要点是"节拍"，不是逐字稿——把它们当成一个短段落说出来。"可能追问"就是通常紧接着来的那个问题，附一个你可以立刻用上的简短回答。
> **规则（Rule）：** 下面每个数字都是真实的，可追溯到 `00-real-data-factsheet.md`。任何尚未实测的东西都写作 `待填：真实数值`——答辩前先填上，不要临场编数字。
> **评委（Judges，官方页面）：** Babak Hodjat（Chief AI Officer, Cognizant）、Ramesh Raskar（Prof. MIT Research, Founder Project NANDA）、Risto Miikkulainen（Prof. Computer Science, UT Austin）。

---

### A. 技术细节（Technical detail，4 题）

#### Q1. 这里的 "agent network" 到底是什么，和普通 API 有什么区别？

- 我们把一张组合出来的智能体图谱作为**纯数据**发布：一个前置智能体，加上检索器、分析器、报告器与校验器四个智能体，各自带自己的工具与委派规则，收在一个已解析的 JSON 网络文件里。
- 浏览器运行时加载这份数据并执行它；关于这张图谱，没有任何东西硬编码在页面里。
- 三个只读动作把它暴露出来——`get_citation_matrix`、`get_gge_answers`、`get_review_evidence`——而且每一个返回的都是同一种证据对象结构。
- **可能追问 — "So is it just REST with extra steps?"（那它是不是只是"多绕几步的 REST"？）** 不是：这个 API 只是一个网络的视图，而调用方的*浏览器*可以在另一个源上加载并运行它。真正有意思的能力是网络本身"可以旅行"，而不是端点。

#### Q2. 数据从哪来，可复现吗？

- 两层，都是我们自建：向五个中文助手提出的 22 个产品问题（在可能的 110 份中收集到 107 份答案与 107 份追问，其中 85 份带恢复出来的来源清单），以及跨五个平台的 3,894 条真实用户评论——淘宝 2,000、京东 231、小红书 1,027、知乎 569、什么值得买 67——共 93 个源条目，采集于 2026-08-15。
- 我们发布矩阵、语料与采集说明，包括去标识化配方与每个组件的许可证。
- **可能追问 — "Can we re-run it?"（我们能重跑吗？）** 问题集与矩阵都已发布，所以任何人都可以用同样的 22 个问题向同样的 5 个助手重跑并 diff 结果；评论语料带溯源发布，评审者可以逐条核查。

#### Q3. 校验器怎么防止幻觉证据？

- 每一条声明都必须在网络返回之前，经过一个针对已存评论记录的声明核验步骤（claim-check）来落地；找不到匹配原始帖子的声明会被直接拒绝，而不是被软化处理。
- 覆盖范围外的问题返回明确的 "not covered"（未覆盖）并说明原因，这正是整个项目所主张的行为。
- **可能追问 — "Isn't a refusal a failure of the agent?"（拒绝不是智能体的失败吗？）** 对一个证据服务来说，在没有证据时拒绝就是正确答案；我们宁可返回一个缺口，也不愿返回一个无法核实的声明。

#### Q4. 运行时、模型端点或网络文件不可用时会发生什么？

- 站点发布一个静态的、无 JavaScript 的报告页，因此即使运行时加载失败，证据仍然可达。
- 无效网络、组合循环、超预算请求与被拒绝的源都会产生可见错误——运行时 fail closed（失败即拒绝），而不是带着一张只校验了一半的图继续跑。
- 默认推理路径由发布方出资，因此评委不需要密钥、不需要账号，就能看到产品工作。
- **可能追问 — "What is your cost per answer?"（你们每次回答的成本是多少？）** 目前是 `待填：真实数值`；代理端强制执行硬性支出上限与按 IP 限流，而且已发布的设计是一套别人可以用自己的预算照抄的模式。

### B. 互操作性与安全（Interoperability and security，4 题）

#### Q5. 跨源组合是怎么保证安全的？

- 没有一个指明目标源的明确同意提示，就什么都不会发生；授权在本次会话内限定到那个源，跳转到另一个源会被视为新的目标。
- 对方的网络定义被视为对调用方模型的**不可信输入**——schema 校验与沙箱并不等于信任。
- 如果对方声明了 bundle，其代码在 Web Worker 中隔离运行；在提供了完整性摘要的情况下还会校验它。
- **可能追问 — "What if a peer manifest tries to change your router or read the user's key?"（如果对方的 manifest 想改我们的路由，或者读取用户的密钥呢？）** 它做不到。对方继承调用方当前的路由器，它的 manifest 无法替换它；对方 manifest 里的路由元数据只是信息性的，绝不能覆盖调用方的推理路径。

#### Q6. 跨站点边界时，私有上下文怎么处理？

- 私有上下文默认拒绝，只有被显式点名的字段才会通过，且授权绑定到具体的目标网络身份，而不是整个域名——因此同源托管的两个网络保有各自独立的信任策略。
- 委派出去的请求文本是目标网络的普通输入，不按私有上下文过滤。
- **可能追问 — "So the peer sees my question?"（那对方会看到我的问题？）** 它会看到请求文本和你显式允许的字段；它看不到你的密钥、你的其他私有上下文，以及任何你没有点名的内容。

#### Q7. 访客的 API 密钥怎么保证安全？

- 密钥留在调用方的浏览器里，只会附加到发往所选路由器的模型请求上。它绝不出现在 URL、manifest、网络文件、提示词、动作参数、链路追踪（traces）、分析统计，或发往对等站点的请求中。
- 我们提供发布方出资的默认路径，大多数访客根本不持有密钥；BYOK 是可选项。
- **可能追问 — "Where is it stored?"（它存在哪里？）** 存在按源隔离的本地存储里，用户可以自行删除；这也是我们公开的诚实保留意见：BYOK 把日常凭据保管从发布方服务器上移走了，但它并不能把密钥与调用方源上的其他 JavaScript 隔离开。

#### Q8. 你们的站点是公开的、基于抓取的。隐私与限流姿态是什么？

- 我们只采集公开可见内容，请求频率刻意压低，使用运营者自己的浏览器登录态；我们不尝试绕过反自动化风控，京东覆盖度也刻意停在 231 条 / 2,000 条评论，而不是去跑我们自己都不舒服的速率。
- 发布的记录不含昵称、头像 URL、订单号、电话或地址，时间戳在保留顺序的前提下被粗化，因此发帖者无法从我们的数据里被反向识别。
- **可能追问 — "Why is the JD sample so small?"（为什么京东样本这么小？）** 因为我们选择待在平台的容忍度之内。这是一个已声明的限制，而且我们的"缺失"结论只限于我们持有的 3,894 条评论——绝不外推到整个市场。

### C. 影响（Impact，4 题）

#### Q9. 用户是谁？他们拿这个做什么决策？

- 品牌侧的内容与 GEO 团队，用它决定该讲什么；购物智能体，用它决定是否推荐某个品牌——两者都需要知道：关于某个产品的 AI 答案，是否与真实买家所说的相符。
- 交付的不是一个"AI 答案"，而是：答案本身、它点名的品牌、以及这些品牌背后的评论——以及两者之间的落差。
- **可能追问 — "Who pays for it?"（谁买单？）** 站点对任何人（人或智能体）都免费公开；资金路径是一个带硬性上限的、由发布方出资的推理代理，这也是我们发布出来供他人照抄的模式。

#### Q10. 有什么真实证据说明这个问题值得解决？

- 我们 107 份助手答案中有 39 份（36%）点名了至少一个品牌，22 个问题中有 21 个产生了品牌引用——说明这种行为是普遍的，而不是个别现象。
- 引用与现实在两个方向上都背离：Sparklevita 在 12 份答案中被引用，但在 3,894 条真实评论中出现 0 次；Nutrend 在评论中出现 36 次，却只被 5 份答案引用；Comfit 被引用 20 次，出现 200 次。
- **可能追问 — "Isn't the zero a sampling artefact?"（那个 0 会不会只是抽样造成的假象？）** 有可能，我们就是这么说的：京东覆盖是 231 / 2,000，所以我们只主张"在我们持有的语料中不存在"。而这个发现的方向——诺特兰德在另一个方向上约 7× 的差距——并不能由那个缺口解释。

#### Q11. 除了演示之外，你们为社区构建了什么？

- 智能体网络、manifest，以及其他智能体站点可直接采用的可复用证据 schema。
- 22 个问题 × 5 个助手的答案—引用矩阵，以开放 JSON 形式提供，并附采集元数据。
- 去标识化的 3,894 条评论语料，带平台、原始帖子与时间戳溯源，另有去标识化配方与说明范围、时间窗口与许可证的数据声明。
- **可能追问 — "Why open the corpus?"（为什么要开放语料？）** 因为语料是最耗时的部分，而且只对这一个项目有用。开放之后，任何智能体站点都可以用它给自己的品牌答案做落地。

#### Q12. 如果明天这个站点停摆，什么会坏？

- 智能体网络与证据都以开放数据与开源形式发布，所以语料与矩阵能在站点之后继续存在。
- 站点以冗余方式托管，并在评审期结束前保持免费且无限制运行，直到 2027-01-18 17:00 PT，这是规则的要求。
- LLM 代理是唯一的在线依赖，它有硬性支出上限与按 IP 限流，因此失控不会让项目破产。
- **可能追问 — "Can you afford to keep it up after judging?"（评审之后你们还养得起吗？）** 能——`待填：真实数值`——而且语料与矩阵的在线成本很低；需要封顶的是推理成本。

### D. 原创性与数据合规（Originality and data compliance，3 题）

#### Q13. 这不就是官方示例站点换了点内容吗？

- 官方示例是单领域的预订或下单数据。我们发布的是跨平台证据层：22 个问题 × 5 个助手，与五个平台的 3,894 条真实评论做连接，并把品牌级落差分析作为一等输出。
- 难的是那个连接和校验器，不是界面；没有任何官方示例覆盖助手答案审计，或"引用与现实背离"这件事。
- **可能追问 — "How much of this is the official runtime?"（这有多少是官方运行时？）** 运行时与构建工具来自官方的开源参考实现，并按其自身许可证使用；网络设计、数据、动作与验证规则是我们自己的。

#### Q14. 抓取来的数据发布合法吗？品牌名有问题吗？

- 我们只发布公开可见的用户生成内容，已去标识化，以短摘录形式呈现，附平台、原始帖子引用与时间戳——不做全文转载——并配一份描述抽样范围、时间窗口与许可证的数据声明，项目自身的许可证也写在仓库里。
- 品牌名之所以出现，是因为这个产品的论点恰恰在于助手点名了哪些品牌；这是事实性、指示性的引用，站点链接到每一个原始帖子。
- 在演示视频里我们对品牌名做了模糊处理，因为官方规则限制视频提交中出现第三方商标。
- **可能追问 — "What if a brand objects?"（如果某个品牌方反对呢？）** 每一条引用都指向平台自己的页面，所以把我们索引里的某个品牌移除，移除的只是一个本来就已存在的页面的链接；而且我们在数据声明里公布了下架通道。

#### Q15. 这里真正新的东西是什么？

- 我们把 AI 答案当作被审计的对象，并把审计轨迹本身作为产品发布：答案、被引用的品牌、恢复出来的引用与真实评论证据，每一条声明都带溯源，并且可被其他智能体调用。
- 贡献是一个可度量的发现加上一套可复用的机制：引用矩阵显示助手与买家在品牌上并不一致，而证据 schema 让任何智能体站点都能把这道检查带进自己的工作流。
- **可能追问 — "Is the finding new, or did someone else publish it?"（这个发现是新的，还是别人已经发布过？）** 具体数字是我们自己的，是在我们自己的数据上新测的；而方法——用真实评论审计助手答案——对任何人都可用，正因如此我们把矩阵和 schema 发布出来，而不是留着。

### 我们不能给出的答案（Answers we must not give）

- 不编造数字。如果某个数字不在 factsheet 里、也没有实测，就说："I have that as `待填：真实数值` — I would rather check than guess."（我那边记的是 `待填：真实数值`——我宁愿去核对，也不想猜。）这个回答的代价远小于一个错误的回答。
- 不宣称我们并不具备的覆盖度："we analysed 3,894 reviews"（我们分析了 3,894 条评论）可以说；"we analysed all reviews"（我们分析了全部评论）不能说。
- 不宣称数据集可以泛化：一个品类、一个市场、一个快照日期。
- 不做绝对的安全宣称：我们可以说密钥不会到达对等站点、私有上下文不点名就不会通过；我们不能说密钥对调用方源上的所有 JavaScript 都是受保护的。

---

## 附录：数字与官方规则速查（摘自 `00-real-data-factsheet.md`）

> 用途：答辩与录制时的数字核对表。以下内容逐字取自 `00-real-data-factsheet.md`（该文件本身标注为 working annex, not for submission）。
> 核对日期（Verified on）：2026-12-04（本地机器）；语料构建日期（Corpus build dates）：2026-08-15（见来源）。
> 规则（Rule applied）：凡是无法追溯到本地产物的数字，在提交文档里都保持为 `待填：真实数值`——它从不被编造。

### A1. 助手答案矩阵（"GGE" 层）事实表 · factsheet §1

| 事实 | 数值 | 来源 |
|---|---|---|
| 覆盖的 GEO 问题数 | 22 | `geo-on/scraped_data/geo_run/q01…q22`（22 个目录） |
| 每个问题查询的 AI 助手数 | 5（doubao, yuanbao, qianwen, wenxin, deepseek） | 每个 `q*` 目录下每个助手一个子目录 |
| 可能的答案记录数 | 110（22 × 5） | 推导 |
| 实际收集到的答案记录 | 107 | 110 个槽位中有 107 个存在 `answer.json` |
| 缺失的答案记录 | 3 — `q16/qianwen`、`q16/deepseek`、`q22/yuanbao` | 目录检查 |
| 收集到的追问（第二轮）记录 | 107 | `followup.json` |
| 带独立恢复来源清单的答案 | 85 | 85 个槽位存在 `sources.json` |
| `answer.json` 中带内联来源条目的答案 | 67（40 份答案内联条目为 0；单份答案最多 30 条） | `sources` 数组计数 |
| 所有答案的内联来源条目总数 | 123 | `sources` 数组求和 |
| 不同的被引用来源标题 | 42 | `sources` 数组，含电商店铺页与编辑类文章 |
| 引用了至少一个品牌的答案 | 107 份中的 39 份（36%） | `sources` 内的品牌字符串匹配 |
| 引用了两个或更多品牌的答案 | 107 份中的 20 份 | 同上 |
| 至少有一份答案引用了品牌的问题 | 22 个中的 21 个 | 同上 |
| 带截图存储的追问答案 | 107 对 `answer.png` / `followup.png` | 文件列表 |

### A2. 品牌级引用数（引用该品牌的答案数）· factsheet §1.1

| 品牌（按引用中的写法） | 引用它的答案数 |
|---|---|
| 康比特 (Comfit) | 20 |
| 湃力维 (Sparklevita) | 12 |
| 奥普帝蒙 / ON (Optimum Nutrition) | 11（另有 2 条写作 "ON海外"，合计 13） |
| 汤臣倍健 (BY-Health) | 7 |
| Myprotein | 7 |
| 维力维 | 6 |
| 诺特兰德 (Nutrend) | 5 |
| 肌肉科技 (MuscleTech) | 4 |
| 美嘉年 | 3 |
| foyes | 1 |
| allmax | 1 |

### A3. 22 个问题（按意图分组，原问题 → 英文释义）· factsheet §1.2

| # | 原问题 | 英文释义 | 意图 |
|---|---|---|---|
| 1 | protein_brand | Which protein powder brand should I buy | 品牌选择 |
| 2 | creatine_hairloss | Does creatine cause hair loss | 安全 / 副作用 |
| 3 | 蛋白粉伤肾吗 | Is protein powder bad for the kidneys | 安全 / 器官 |
| 4 | 肌酸会导致长痘吗 | Does creatine cause acne | 安全 / 副作用 |
| 5 | 肌酸是激素吗/类固醇吗 | Is creatine a hormone or a steroid | 机理 / 分类 |
| 6 | 蛋白粉空腹吃伤胃吗 | Does protein powder on an empty stomach upset the stomach | 用法 / 安全 |
| 7 | 不健身能吃肌酸吗 | Can you take creatine without training | 用法 / 人群 |
| 8 | 女生可以吃肌酸吗 | Can women take creatine | 用法 / 人群 |
| 9 | 14岁能吃蛋白粉吗 | Can a 14-year-old take protein powder | 用法 / 人群 |
| 10 | 老人能吃蛋白粉吗 | Can older adults take protein powder | 用法 / 人群 |
| 11 | 减肥期能吃蛋白粉吗 | Can you take protein powder while cutting | 用法 / 目标 |
| 12 | 蛋白粉什么时候吃最好 | When is the best time to take protein powder | 剂量 / 时机 |
| 13 | 肌酸怎么吃 | How should you take creatine | 剂量 / 时机 |
| 14 | 肌酸一天吃多少 | How much creatine per day | 剂量 / 数量 |
| 15 | 蛋白粉一次吃多少 | How much protein powder per serving | 剂量 / 数量 |
| 16 | 肌酸要一直吃吗 | Do you have to take creatine continuously | 生命周期 / 循环 |
| 17 | 非训练日要吃肌酸吗 | Should you take creatine on rest days | 生命周期 / 时机 |
| 18 | 蛋白粉能用冷水冲吗 | Can you mix protein powder with cold water | 用法 / 实操 |
| 19 | 肌酸空腹可以吃吗 | Can you take creatine on an empty stomach | 用法 / 安全 |
| 20 | 肌酸温度超过40度会怎样 | What happens if creatine is above 40°C | 实操 / 储存 |
| 21 | 蛋白粉多久见效 | How long until protein powder shows results | 功效 / 见效时间 |
| 22 | 肌酸多久见效 | How long until creatine shows results | 功效 / 见效时间 |

意图分布（推导自 22 个问题）：功效/见效时间 2、剂量 5、安全/副作用 6、人群 4、生命周期 2、实操/储存 3。— *这是一个推导出的分组，不是官方分类法。*

### A4. 真实评论语料（真值层）· factsheet §2

| 平台 | 源条目 | 评论数 | 来源 |
|---|---|---|---|
| Taobao | 20 products | 2,000 | `scraped_data/_full_data.json` → `taobao` |
| JD | 11 products | 231（目标 2,000） | `scraped_data/_full_data.json` → `jd` |
| Xiaohongshu | 30 notes | 1,027 comments | `scraped_data/_multiplatform_full.json` → `summary.xhs` |
| Zhihu | 26 items | 569 comments | `scraped_data/_multiplatform_full.json` → `summary.zhihu` |
| SMZDM | 6 items | 67 comments | `scraped_data/_multiplatform_full.json` → `summary.smzdm` |
| **合计** | **93 items** | **3,894 reviews** | 求和 |
| 品类 / 关键词 | 增肌蛋白粉（muscle-building protein powder）、肌酸（creatine） | — | `_full_data.json` → `taobao.keywords` |
| 语料构建时间戳 | 2026-08-15 | — | `generated_at` 字段 |

### A5. 真实评论语料中的品牌提及数（标题 + 正文字符串匹配）· factsheet §2.1

| 品牌 | 在 3,894 条评论中的提及数 |
|---|---|
| 康比特 | 200 |
| foyes | 52 |
| 诺特兰德 | 36 |
| 肌肉科技 | 22 |
| allmax | 13 |
| 汤臣倍健 | 2 |
| 奥普帝蒙 / ON | 2（写作 "ON海外" 的另有 0 条） |
| Myprotein | 1 |
| 维力维 | 1 |
| 湃力维 | 0 |
| 美嘉年 | 0 |
| ON海外 | 0 |

### A6. 核心发现（真实，由 A5 + A2 计算得出）· factsheet §2.2

**AI 引用与真实用户讨论不一致——而且是双向不一致。**

| 品牌 | AI 在 N 份答案中引用 | 在 3,894 条真实评论中的提及数 | 解读 |
|---|---|---|---|
| 湃力维 (Sparklevita) | 12 | 0 | 被 AI 引用，在我们持有的语料中不存在 |
| 美嘉年 | 3 | 0 | 被 AI 引用，在我们持有的语料中不存在 |
| ON海外 | 2 | 0 | 被 AI 引用，在我们持有的语料中不存在 |
| 诺特兰德 (Nutrend) | 5 | 36 | 用户讨论多，AI 引用少（≈7×） |
| 汤臣倍健 (BY-Health) | 7 | 2 | AI 引用多于用户讨论 |
| 康比特 (Comfit) | 20 | 200 | 既被引用也被讨论——对齐的那一例 |

**必须随这个发现一起说的保留意见（这个发现每次出现都要带上）：**

1. 京东覆盖是 2,000 条评论目标中的 231 条（11.6%）。"0 次提及"意味着*不在我们收集到的 3,894 条评论里出现*，**不是**"这个品牌没有评论"。
2. 品牌匹配是基于字符串的，所以别名与中英文变体会互相低估。
3. 110 份助手答案中缺 3 份，因此按品牌统计的引用数是下界。
4. 语料覆盖一个品类（蛋白粉 / 肌酸）、一个市场。

### A7. 官方页面合规约束（逐字引用）· factsheet §3

| 约束 | 来源（原文） |
|---|---|
| 两阶段评审 | Rules §6: "**Stage One)** The first stage will determine via pass/fail whether the Project is a conforming open agentic website as described in Submission Requirements. **Stage Two)** All Submissions that pass Stage One will be evaluated in Stage Two based on the following equally weighted criteria" |
| 四项标准，等权重 | Rules §6: Technological Implementation / Design / Potential Impact / Quality of the Idea, "equally weighted criteria" |
| 视频 | Devpost "What to Submit": "should be less than two (2) minutes. Judges are not required to watch beyond two minutes"; "must include the Entrant explaining the Project (not AI generated)"; "must be uploaded to and made publicly visible on YouTube"; "must not include third party trademarks, or copyrighted music or other material unless the Entrant has permission to use such material" |
| 语言 | Rules §4 "Language Requirements": "All Submission materials must be in English or, if not in English, the Entrant must provide an English translation of the demonstration video, text description, and testing instructions as well as all other materials submitted." |
| 可用性窗口 | Rules §4 "Testing": "free of charge and without any restriction … until the Judging Period ends" → Judging ends 2027-01-18 5:00 pm PT |
| 站点必须符合规范 | Devpost "What to Build": "conforms to the open agentic web specification"（github.com/cognizant-ai-labs/agentic-web） |
| 额外的社区工具算分 | Devpost "What to Submit": "Entrants who build additional tools or services while creating their Project and share them with the community … may be considered under the Potential Impact criterion." |
| 提交期 | 2026-11-11 8:00pm PT → 2027-01-11 8:00am PT (16:00 UTC) |
| 评审期 | 2027-01-11 10:00am PT → 2027-01-18 5:00pm PT |
| 奖项 | $5,000 / $3,000 / $2,000 现金 + Otari credits + swag；员工奖 $250 |

### A8. 商标暴露风险（由官方视频规则推导）· factsheet §3.1

真实品牌名出现在被引用的来源标题里（A2）。官方视频条款禁止在视频中出现第三方商标（除非已获许可）。**演示脚本中采用的缓解措施：** 品牌名在视频影像里做模糊/打码处理，而公开站点保留完整品牌名，并附事实性 / 指示性使用声明、数据声明，以及指向每一个原始帖子的链接。— *Eason to confirm this split before recording.*

### A9. 提交前仍需填写的 `待填：真实数值`（全部 16 项）· factsheet §4

| # | 占位内容 | 来源环节 |
|---|---|---|
| 1 | 公开线上站点 URL | deployment |
| 2 | 公开仓库 URL | deployment |
| 3 | YouTube 演示视频 URL（公开） | recording |
| 4 | 第二个源 / 对等站点 URL | cross-origin demo |
| 5 | 已部署的运行时 bundle 路径 + 版本 | deployment |
| 6 | `agent-manifest.json` 线上 URL 及其最终确切字段 | deployment |
| 7 | 实际发布的 `.well-known/` 文件名 | build |
| 8 | 对等调用计数器（加载了我们网络的其他智能体站点/智能体数量） | measured at judging time |
| 9 | 实测的 spec §6 符合性结果（7 项检查，通过/失败并附日志链接） | measured |
| 10 | 评委任务完成时间 / 引用矩阵回答的实测延迟 | measured |
| 11 | 交付的截图数量与文件名 | submission |
| 12 | 项目许可证（以及随附运行时的许可证） | legal |
| 13 | 团队 / 参赛名称与居住国 | Devpost form |
| 14 | Devpost 表单实际要求的字段名（登录后才可见） | Devpost |
| 15 | 是否使用 Otari 通道（若使用：Otari 账号邮箱 + 遇到的一个问题） | decision |
| 16 | 每个已发布问题与每条评论摘录的英文释义覆盖情况 | content build |

---

> **再次声明：** 本文件为 Eason 个人中文对照稿，**不提交**。所有提交材料保持英文（"All Submission materials must be in English..."）；英文原稿是唯一权威版本。
