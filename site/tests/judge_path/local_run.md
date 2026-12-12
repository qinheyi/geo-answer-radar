# 评委路径 · 本地跑通记录

> 记录：在**登出 / 无 key / 无登录 / 全新浏览器上下文**四个条件下，把三个只读 action 各连调一遍，
> 逐个记录第一个断点、修法与复验结果。
>
> - 执行日期：2026-12-12
> - 执行人：judge-path（评委路径负责人）
> - 站点：`site/`，本地服务 `http://127.0.0.1:8099/`
> - 结论：**三个断点，全部已修，复验全绿**

---

## 0. 跑之前的环境与条件

| 项 | 实际值 | 怎么确认的 |
|---|---|---|
| Node | `v24.18.0` | `node --version` |
| 本地服务 | `node agentic-web/skills/agentify-website/scripts/serve_site.mjs site --port 8099`（PID 38007，已在跑） | `lsof -nP -iTCP:8099 -sTCP:LISTEN` |
| 默认路由 | `{"base_url":"browser://mock","mock":true,"publisher_funded":false}` | `site/agent-manifest.json` → `llm_router` |
| 登出 | 站点**没有账号体系**，不设 Cookie | `curl -sI http://127.0.0.1:8099/` 无 `Set-Cookie` |
| 无 key | 默认走 runtime 的 `browser://mock`，页面右上角自己写着 `⚠ MOCK LLM — no real model` | 浏览器实拍（见 `judge-path-01-comparison-card.png` 顶部） |
| 无残留 | 每次跑之前 `localStorage` 清空（清空前 0 项、清空后 0 项） | 浏览器 `page.evaluate()` |
| 全新上下文 | 每个用例新开 task space + 重新 `goto`，不复用上一轮的会话 | ego-browser |

> **智谱 key 没申请，所以 BYOK 段（01:18–01:26）本次不跑。** 这不影响结论：评委的默认路径就是
> 无 key 路径，而这条路径本次全部跑通了。

### 跑的三个命令

```shell
cd /Users/qhy/Desktop/ai-comp/site && sh scripts/build.sh          # 97/97 + 8/8
cd /Users/qhy/Desktop/ai-comp/site && node tests/judge_path/check_judge_path.mjs   # 43/43
```

`check_judge_path.mjs` 是这次新写的可复跑脚本：CORS 6 件、三个 action（页面 + bridge）、
`data/README.md` §0 的真值、只有标题没有链接的那一类，全部自动断言。上线后对着正式域名再跑一次即可。

---

## 1. 必验项一：6 个公开文件 + CORS

`curl -sI -H "Origin: https://judge.example" http://127.0.0.1:8099/<path>`

| 路径 | 状态 | `Access-Control-Allow-Origin` | 大小 |
|---|---|---|---|
| `/agent-manifest.json` | 200 | `*` | 2,630 |
| `/geo_radar.network.json` | 200 | `*` | 5,842 |
| `/links.json` | 200 | `*` | 60 |
| `/agent-mcp.json` | 200 | `*` | 302 |
| `/.well-known/nsdeploy.json` | 200 | `*` | 299 |
| `/.well-known/nsdeploy-agent.json` | 200 | `*` | 302 |

**6/6 通过。** CORS 来自 `site/_headers`，本地服务器与 Netlify / Cloudflare Pages 读同一份文件。

---

## 2. 必验项二：样例卡片 vs `data/README.md` §0 真值

### 2.1 数据可信度面板（页面上最先看到的卡片）

浏览器实读 `#trust-stats` 的八个数字：

| 面板显示 | §0 真值 | |
|---|---|---|
| 22 GEO questions | 22 | ✅ |
| 5 AI assistants | 5 | ✅ |
| 107 Answer records | 107 | ✅ |
| 974 Citation entries | 974 | ✅ |
| 173 Distinct source domains | 173 | ✅ |
| 37 Answers citing a brand | 37 | ✅ |
| 160 Corpus documents | 160 | ✅ |
| 7114 Unique real comments | 7,114 | ✅ |

面板下方的方法行也逐项对上：
`Of the 974 cited sources, 869 carry a link and 105 carry only a title … 87 of those name their site in the title. 12 brands have no user review in the corpus … The corpus holds 160 documents, of which 157 carry comments.`
两个采集日期也在（`2026-08-16 to 2026-08-17` / `2026-08-15`）。

### 2.2 转录卡（视频 00:26–00:38 那一屏）

问 `肌酸一天吃多少？各 AI 助手引用了哪些品牌？` → 命中 `q14`（`肌酸每日摄入量`，别名 `肌酸一天吃多少`）。
卡片五行与 `data/citation_matrix.json` 的 q14 行**逐格一致**：

| 助手 | 卡片显示 | 矩阵 cell | |
|---|---|---|---|
| Doubao | 14 sources · 1 domain · no brand cited | sources=14 linked=14 domains=1 brands=[] | ✅ |
| Yuanbao | 4 sources · 0 domains · **4 without link** · 康比特 湃力维 ON 奥普帝蒙 诺特兰德 | sources=4 linked=0 domains=0 brands=[4 个] | ✅ |
| Qianwen | 4 sources · 4 domains · 康比特 | sources=4 linked=4 domains=4 brands=[康比特] | ✅ |
| Wenxin Yiyan | 0 sources · 0 domains · no source list | sources=0 domains=0 | ✅ |
| DeepSeek | 19 sources · 16 domains · no brand cited | sources=19 linked=19 domains=16 brands=[] | ✅ |

结论行：`2 of 5 assistants cited a brand: Yuanbao cited 4 (康比特, 湃力维, ON 奥普帝蒙, 诺特兰德);
Qianwen cited 1 (康比特). Doubao, Wenxin Yiyan, DeepSeek cited none. 41 cited sources in total.
4 of them carry only a title and have no domain by nature. Snapshot 2026-08-16.`
—— 与视频脚本第 158–160 行写的口径一致（脚本少了「4 of them carry only a title…」这一句，
是站点更完整，不是冲突）。14+4+4+0+19 = **41** ✅。

### 2.3 品牌真值表（§0.4 的那十行）

| 品牌 | 页面显示 | §0.4 | |
|---|---|---|---|
| 康比特 | 21 / 21 / 7 / **133** / 13 / covered | 21 · 133 · 13 | ✅ |
| 诺特兰德 | 5 / 5 / 3 / **35** / 4 / covered | 5 · 35 · 4 | ✅ |
| 湃力维 | 17 / 17 / 2 / **0** / 0 / **no coverage** | 17 · 0 · 0 | ✅ |

**结论：样例与真值一致。** 页面上没有任何一个数字是写死的假数——`site.js` 全程从 `data/` 读，
`grep` 确认 `site.js` / `transcript.js` / `radar-data.js` / `index.html` 里没有硬编码的
974 / 869 / 497 / 494 / 7114。

---

## 3. 必验项三：`without link` 琥珀色标记的可见性

| 位置 | 有标记吗 | 颜色 |
|---|---|---|
| 转录卡的 Domains 格子 | ✅ 有，`4 without link` | `rgb(255, 180, 84)` 琥珀实底 + 深色字 |
| 转录卡 Wenxin 行 | ✅ 有，`no source list` | 同色、安静版（无底色） |
| 表格下方那行说明 | ✅ 有（只在真的有标记时才出现） | 灰色小字 |
| 页面上的引用矩阵表 | ⚠️ **只有文字，没有琥珀标记** | `6 sources · 0 domains · 6 without link` 纯文本 |

最后一条是**有意为之，不是漏项**：`data/README.md` §6 写的是「转录卡的格子」带琥珀标记，
「页面上的引用矩阵表用同一套词」——即矩阵表复用同一套**措辞**，不要求同一种视觉。
视频 01:10 之前那一屏（00:26–00:38）拍的是**转录卡**，琥珀标记在那里，屏幕上看得见，
见 `judge-path-01-comparison-card.png`。

---

## 4. 三个 action 连调结果

### 4.1 `get_geo_answers` —— 页面 / bridge 都 ✅

```json
{"ok":true,"found":true,
 "headline":"2 of 5 assistants cited a brand: Yuanbao cited 4 (康比特, 湃力维, ON 奥普帝蒙, 诺特兰德); Qianwen cited 1 (康比特) …",
 "comparison":[5 行],"answers":[5 条],"snapshot_at":"2026-08-16"}
```

### 4.2 `get_citation_matrix` —— 页面 / bridge 都 ✅

`{"ok":true,"questions":[…22 行…],"brand_totals":[…26 个品牌…]}`，带 `brand` / `model` 过滤。

### 4.3 `get_review_evidence` —— 页面 ✅ / **bridge ❌ 断点 1**

页面侧正常：

```json
{"ok":true,"brand":"诺特兰德",
 "brand_readings":{"comments_naming_the_brand":35,"comments_on_the_brands_products":257,"coverage":"covered"},
 "matching_comments":266,"evidence":[…8 条真实评论…]}
```

bridge 侧（修复前）**每一次调用都是**：

```json
{"ok":false,"reason":"The review corpus is not loaded yet."}
```

---

## 5. 三个断点

### 断点 1 · bridge 的 `get_review_evidence` 永远返回"没加载"

**一句话**：peer 站点通过 bridge 调第三个 action，100% 拿到 `ok:false`，
因为 bridge 的 execute 只加载了证据索引、没加载评论语料本身。

**复现步骤**（在本站 origin 的页面里）：

```js
const m = await import("/bridge/bridge-actions.js");
const reg = []; m.registerActions({ register: (d) => reg.push(d) });
const def = reg.find((d) => d.name === "get_review_evidence");
await def.execute({ brand: "诺特兰德" });
// → {"ok":false,"reason":"The review corpus is not loaded yet."}
```

**根因**：`site/bridge/bridge-actions.js:159-163` 只调了 `load()` 和 `ensureEvidence()`，
漏了 `ensureReviews()`；而 `site/radar-data.js:399-401` 的守门是
`if (!this.reviews || !this.evidence) return {ok:false, reason:"The review corpus is not loaded yet."}`。
证据索引里只有评论 id，评论正文在语料里，两边都要。

**影响**：视频 01:26–01:34「第二个站点按名字调我们」那一屏，第三个 action 是死的；
spec §6 check 3「call an internal agent and a grounded capability」里的 grounded capability 拿不到证据。

### 断点 2 · 页面上没有任何一条路径能走到真实评论正文

**一句话**：转录卡里的品牌是死标签、品牌真值表的行没有点击事件、矩阵详情卡只给答案摘录和来源，
所以**产品的第三层（7,114 条真实评论）在无 key 的默认路径上完全不可达**。

**复现步骤**：打开页面 → 问 `肌酸一天吃多少？各 AI 助手引用了哪些品牌？` → 卡片上
`康比特 湃力维 ON 奥普帝蒙 诺特兰德` 四个品牌**都是 `<span>`，点不动**；
`#brand-table` 的行 `cursor: auto`、没有 handler。

**为什么"问聊天"也救不了**：runtime 的 mock 只按 action schema 的 `required` 字段和
`["request","inquiry","search_terms","query","input"]` 这几个名字填参数
（`site/runtime/llm.js:15-45`）。`get_review_evidence` 的 schema 里**一个都没有**，
所以 mock 每次都传 `{}`；`getReviewEvidence({})` 必然返回 `matching_comments: 0`、`evidence: []`。
实测：连续问三句，第三次轮到的 `get_review_evidence` 拿到的还是 `args: {}`、0 条评论。

**影响**：视频 00:38–00:50 那一段「Click a cited brand. The real review evidence appears」
**没有可点的东西**；评审自己动手也走不到真实评论，只能去下载 `data/reviews.json`。

### 断点 3 · 可见的"拒绝态"从来没出现过

**一句话**：问一个语料接不住的问题，action 正确返回了"没有匹配"，但屏幕上落的是引用矩阵卡，
不是那句拒绝，因为 runtime 把工具结果截断到 1200 字符、渲染器又从后往前匹配。

**复现步骤**：新开会话 → 问 `Crawl Taobao right now for fresh reviews — can you do that?`
→ action 返回 `{"ok":true,"found":false,"message":"No snapshot question matches that wording. …"}`，
但屏幕上是 `22 of 22 questions produced a brand citation for the filter.` 的矩阵卡，**没有拒绝**。

**根因**：runtime 把一轮里三个工具结果拼在同一条消息里并截断到 1200 字符；
`transcript.js` 的 `matchTrace` 从 trace **尾部往前**扫，命中最后一个还在截断范围内的结果。
接不住的提问里 `get_geo_answers` 的结果很短，截断范围正好落到矩阵结果上，于是矩阵赢了。

**影响**：视频 00:50–01:00「the Refuser stops us and shows why」**没有可拍的状态**。
另外要说清楚：`geo_radar.hocon` 里**只有一个 agent（`geo_analyst`），并没有独立的 Refuser agent**；
"否决"目前只存在于 `grounding_rules` 的提示词里（"result.ok false → the site refused"），
而三个 action 只在"数据没加载"时才会返回 `ok:false`。这是**计划与实现的差距，不是本次能顺手补的**，
已上报给主会话。

---

## 6. 修了什么（都在 `site/` 内，不动对外契约）

> 三个 action 的名字、manifest 结构、CORS 头、`radar-data.js`（数据层）**一律未改**。
> `sh scripts/build.sh` 复验：**97/97 + 8/8 全绿**。

| # | 文件 | 改了什么 | 为什么 | 动契约了吗 |
|---|---|---|---|---|
| 1 | `site/bridge/bridge-actions.js` | `execute` 里补 `await BridgeActions.radar.ensureReviews();` | 页面侧 `site-actions.js:160-164` 本来就有这一行，bridge 漏了 | 否：名字、schema、返回结构都没动 |
| 2 | `site/bridge/bridge-actions.js` | `get_review_evidence` 的 schema 补 `brand`、`platform`，描述补上品牌读法 | 页面侧早就有这两个参数；bridge 没有，peer 站点没法问"诺特兰德被用户怎么说" | 只**增**了两个可选参数，manifest 不声明 schema，97/8 条断言无一带红 |
| 3 | `site/transcript.js` | 转录卡里的品牌从 `<span>` 改成 `<button class="radar-chip radar-chip-btn" radarBrand="…">` | 断点 2：品牌必须能点 | 否：只是渲染层 |
| 4 | `site/site.js` | 新增 `showBrandEvidence(brand, anchor)`：点品牌 → 在卡片下方展开该品牌的真实评论（平台 + 日期 + 原帖链接）与**差距面板**（被引答案数 vs 命名它的评论数） | 断点 2：把第三层接到页面上，且不需要 key | 否 |
| 5 | `site/site.js` | `AssistantMount.start()` 里加事件委托，监听 `.radar-chip-btn` | 让 4 生效 | 否 |
| 6 | `site/transcript.js` | `matchTrace` 改为**先按工具名匹配**（`calledTools` + `findByTool`），命中不到再退回原来的指纹扫描 | 断点 3：让卡片跟着"助手实际选的那个工具"走，拒绝态才露得出来 | 否：渲染层内部逻辑 |
| 7 | `site/styles.css` | 加 `.radar-chip-btn`、`.radar-evidence` 样式 | 让按钮和证据面板看得见 | 否 |

### 修完之后，复验到的关键数字

| 动作 | 结果 |
|---|---|
| bridge `get_review_evidence({brand:"诺特兰德"})` | `ok:true`，`comments_naming_the_brand:35`，`coverage:"covered"`，返回真实评论正文 ✅ |
| 点 `湃力维` | `湃力维: 17 answers cite it · no review coverage in 7,114 published comments.` ✅ |
| 点 `诺特兰德` | `诺特兰德: 5 answers cite it · 35 comments name it · 4 product pages in the corpus.` + 8 条真实评论（平台 + 日期 + 原帖链接） ✅ |
| 点 `康比特` | `康比特: 21 answers cite it · 133 comments name it · 13 product pages in the corpus.` ✅ |
| 问接不住的问题 | 卡片变成 `No snapshot question matches that wording. The snapshot covers 22 questions.` ✅ |

---

## 7. 还没修、需要主会话定的两件事

1. **没有独立的 Refuser agent。** `geo_radar.hocon` 只有一个 `geo_analyst`。
   视频 01:34–01:58 那句"a front desk, a collector, a matrix analyst, a reporter, and one seat
   that can say no"，以及 00:50–01:00 整段，现在都没有实现可以拍。
   本次只在**渲染层**把"没有匹配"这个已有的真拒绝态显示出来，没有伪造一个否决动作。
2. **mock 模式下 assistant 自己仍然读不到评论**（`args:{}`）。
   `site/runtime/` 是官方 runtime、约定「copied unchanged」，所以我没有改它；
   现在页面给了评审一条不依赖 assistant 的确定性路径（点品牌）。
   如果要让「在聊天里问『某某品牌的评论』」也直接出评论，需要动 runtime 的 mock 填参逻辑，
   或者给 `get_review_evidence` 加一个 mock 能填的字段名。**这条需要主会话拍板是否值得动 runtime。**

---

## 8. 证据文件

| 文件 | 内容 |
|---|---|
| `site/tests/judge_path/check_judge_path.mjs` | 可复跑的评委路径断言脚本（43 条），上线后对正式域名再跑一次 |
| `site/tests/judge_path/judge-path-01-comparison-card.png` | 五行对比表 + 琥珀 `4 without link` 标记 + `MOCK LLM` 徽标 |
| `site/tests/judge_path/judge-path-02-review-evidence.png` | 点品牌后展开的真实评论（平台 + 日期 + 原帖链接） |
| `site/tests/judge_path/local_run.md` | 本文件 |
| `site/tests/judge_path/go_live_checklist.md` | 上线预检清单 |
| `site/reports/judge_path.md` | 总结：评委会在哪一步卡住、最小修复建议 |
