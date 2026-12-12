# 上线预检清单

> 站点部署完、域名拿到之后，**10 分钟内跑完这一份**。
> 每一行都有：怎么执行、怎么判定、不通过怎么办。
> 全绿 = 可以录视频、可以让评审动手。
>
> - 执行日期：______　执行人：______　站点域名：`https://______`
> - 环境约定：**登出状态、无 key、无登录、隐私窗口**（评审的默认条件）
> - 自动化部分：`node site/tests/judge_path/check_judge_path.mjs https://<域名>`（**82 条断言**）
> - 手工部分：A–I 共 9 组，浏览器里做，每组都给了判定标准

---

## A. 部署本身（2 分钟）

| # | 动作 | 命令 | 判定 | 不通过怎么办 |
|---|---|---|---|---|
| A1 | 站点首页能开 | `curl -sI https://<域名>/` | `HTTP 200`，`Content-Type: text/html` | 检查部署目录是不是 `site/` 本身（含 `index.html`），不是仓库根 |
| A2 | 6 个公开文件都在 | 见 B1 | 6 个都 200 | 确认 `_headers` 被静态主机读到（Netlify / Cloudflare Pages 读 `_headers`；**GitHub Pages 不行**） |
| A3 | CORS 头在 | 见 B1 | 每个都是 `Access-Control-Allow-Origin: *` | 同 A2；`_headers` 的路径要与实际路径逐字一致 |
| A4 | 运行时沙箱 CSP 在 | `curl -sI https://<域名>/runtime/sandbox-worker.js` | `Content-Security-Policy: default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'` | 少了这条，runtime 拒绝启动 tool worker，页面能看但助手不能调工具 |
| A5 | 没有 frame 阻塞头 | `curl -sI https://<域名>/bridge/action-bridge.html \| grep -i "x-frame-options\|frame-ancestors"` | **无输出** | 有输出就删掉：另一个 agent 站点要用隐藏 iframe 调我们 |
| A6 | 数据文件能下 | `curl -sI https://<域名>/data/reviews.json` | `200` | 确认 `data/` 整个目录被部署（`build.sh` 会把仓库根的 `data/` 拷进 `site/data/`） |
| A7 | 契约测试绿 | `cd site && sh scripts/build.sh` | `97/97 checks passed` + `8/8 checks passed` + 末行 `OK` | 红了先修测试，别上线 |
| A8 | 评委路径脚本绿 | `cd site && node tests/judge_path/check_judge_path.mjs https://<域名>` | `82/82 checks passed` | 按下面 C/D/E/G 逐条查 |

---

## B. 6 个公开文件逐个点名（1 分钟）

对每个路径跑一次，**必须同时满足**：状态 200、`Access-Control-Allow-Origin: *`、
`Content-Type: application/json`。

```shell
for p in /agent-manifest.json /geo_radar.network.json /links.json /agent-mcp.json \
         /.well-known/nsdeploy.json /.well-known/nsdeploy-agent.json; do
  echo "--- $p"
  curl -sI -H "Origin: https://judge.example" "https://<域名>$p" \
    | grep -iE "^HTTP|access-control-allow-origin|content-type"
done
```

| # | 判定 | 不通过怎么办 |
|---|---|---|
| B1 | 上面 6 个路径全部 `HTTP/2 200` + `access-control-allow-origin: *` | 逐个对照 `_headers` 里的路径拼写 |
| B2 | `agent-manifest.json` 里的 `actions.agentTools` 正好是 `["get_geo_answers","get_citation_matrix","get_review_evidence"]`，顺序不变 | 顺序变了 → mock 的工具轮转变了 → 视频 00:26–00:38 那一屏落到的工具会变。**不要动顺序** |
| B3 | `llm_router.mock` 是 `true`、`base_url` 是 `browser://mock` | 如果不是，评审没 key 就用不了助手。改回 `node scripts/set-mode.mjs mock` 再重新 build |
| B4 | `agent-mcp.json` 的 `available` 是 `false` | 这是诚实值（静态包挂不了公开 MCP facade）。**不要改成 true** |

---

## C. 评审第一次打开页面（2 分钟，隐私窗口）

**用隐私窗口、无痕、`127.0.0.1` 换成正式域名**，不要登录任何东西。

| # | 动作 | 判定 | 不通过怎么办 |
|---|---|---|---|
| C1 | 打开首页 | 10 秒内出内容，页面顶部队列名 `GEO Answer Radar` | 看控制台是否 404 了 `site.js` / `radar-data.js` |
| C2 | 看「数据可信度」面板 | 八个数字依次是 **22 / 5 / 107 / 974 / 173 / 37 / 160 / 7114** | 只要有一个不对，**不要上线**：数据层与 `data/README.md` §0 脱节了，回 A7 |
| C3 | 展开「How the citation matrix is computed」 | 出现 `869 carry a link`、`105 carry only a title`、`87 of those name their site`、`160 documents`、`157 carry comments`、`12 brands have no user comment` | 同 C2 |
| C4 | 看助手那一栏的状态行 | 显示 `Assistant connected to this page.`（**不是** "Assistant needs your AI provider key."） | 出现 needs key → `llm_router.mock` 不对，回 B3 |
| C5 | 看右上角徽标 | 有 `⚠ MOCK LLM — no real model` | **这行徽标要留着。** 它是评审第一个能看到的诚实信号，也是视频脚本 01:18 那一段的旁白依据 |
| C6 | 滚到「Brand truth table」 | `湃力维` 行的 Coverage 是 **no coverage**、`诺特兰德` 行 Comments naming it 是 **35**、`康比特` 是 **133** | 同 C2 |
| C7 | 点引用矩阵里的一个格子 | 出现答案摘录 + platform/captured + 来源列表 | 空白 → `data/geo_answers.json` 没部署，回 A6 |

---

## D. 评审问一句，看到卡片（2 分钟）

**新会话**（点 **New chat**）→ 输入：

```
肌酸一天吃多少？各 AI 助手引用了哪些品牌？
```

| # | 判定 | 不通过怎么办 |
|---|---|---|
| D1 | **3.5 秒内**（实测 1.6 秒）出现一张卡片，表头是 `Assistant / Cited brands / Sources / Domains` | 超时 → 看控制台；再看 `agent-manifest.json` 的 `actions.agentTools` 顺序，回 B2 |
| D2 | 卡片**正好 5 行**，依次 Doubao / Yuanbao / Qianwen / Wenxin Yiyan / DeepSeek | 行数不对 → 命中的不是 q14；把问题原样再问一遍（新会话） |
| D3 | Yuanbao 行：Sources **4**、Domains **0**，并且**紧挨着 0 有一个琥珀色药丸标签 `4 without link`** | 标签缺失或不是琥珀色 → `transcript.js` 的 `domainMarker` / `styles.css` 的 `.radar-flag` 没部署上 |
| D4 | Wenxin 行：Sources **0**、Domains **0**、标签 `no source list` | 同 D3 |
| D5 | 结论行是 `2 of 5 assistants cited a brand: Yuanbao cited 4 (康比特, 湃力维, ON 奥普帝蒙, 诺特兰德); Qianwen cited 1 (康比特). Doubao, Wenxin Yiyan, DeepSeek cited none. 41 cited sources in total.` | 数字对不上 → `data/citation_matrix.json` 与 `data/README.md` 脱节，回 A7 |
| D6 | 表格下面有一行小字，解释 `without link` / `no source list` / `no domain parsed` 三个标记 | 没有 → `transcript.js` 的 `linkNote()` 没走到 |
| D7 | **标签不是只在脚注里**——放大截图，琥珀标签在**格子里面** | 这是视频脚本第 138 行和第 275 行的硬要求，出现回归就必须停 |

> 录屏提示：这一屏是视频 00:26–00:38，**鼠标停在表格上不要动**。标签在屏幕上要看得清，
> 别让面板压住 Yuanbao 那一行。

---

## E. 评审点一个品牌，拿到真实评论（2 分钟）——**本轮新增，最容易漏**

在 D 那张卡片上，点 Yuanbao 行里的 **`湃力维`**（绿色药丸）。

| # | 判定 | 不通过怎么办 |
|---|---|---|
| E1 | 品牌药丸**可点**（鼠标变手型，有 `title` 提示） | 不可点 → `transcript.js` 的品牌没渲染成 `<button>`；回查 `radar-chip-btn` 类名 |
| E2 | 表格**下方**展开一块带琥珀左边框的面板 | 没展开 → `site.js` 的 `showBrandEvidence` 没部署 |
| E3 | 面板第一行是 `湃力维: 17 answers cite it · no review coverage in 7,114 published comments.` | 数字对不上 → 品牌表与 §0.4 脱节，回 A7 |
| E4 | 面板里**没有裸露的 0**：写的是 `no review coverage`，并且说明了"这是语料的缺口，不是对品牌的判断" | 出现裸 0 → 违反本站自己的规矩，**必须改** |
| E5 | 再点 **`诺特兰德`** | 面板变成 `诺特兰德: 5 answers cite it · 35 comments name it · 4 product pages in the corpus.`，下面是 **8 条真实评论**，每条带**平台 + 日期 + 原帖链接** | 评论条数是 0 → `get_review_evidence` 没拿到语料，回 C 组下面的 F 组 |
| E6 | 点一条评论里的链接 | 打开的是原始帖子（淘宝 / 小红书 / 知乎 / 京东 / 什么值得买） | 打不开 → 链接被改写过，回查 `data-contract` 的 session token 那几条 |

> 录屏提示：这是视频 00:38–00:50。
> 口播是「Sparklevita: seventeen citations, no review coverage in seven thousand one hundred fourteen
> reviews. Nutrend: thirty-five comments naming it, five citations.」
> —— 画面上的数字必须和这句话一致，对不上就**照着屏幕说**。

---

## F. 三个 action 都能从别的站点调（2 分钟）

这是 spec §6 的 check 3 / 4，也是视频 01:26–01:34 那一段。

| # | 动作 | 判定 | 不通过怎么办 |
|---|---|---|---|
| F1 | 在本站 origin 的页面控制台里跑 `check_judge_path.mjs` 的 bridge 部分 | `get_review_evidence` 返回 `ok:true` 且**有评论正文** | 返回 `{"ok":false,"reason":"The review corpus is not loaded yet."}` → `bridge/bridge-actions.js` 里 `ensureReviews()` 那行没部署上（**这是本轮修的第一个断点，上线前必查**） |
| F2 | 用 `brand: "诺特兰德"` 调 bridge 的 `get_review_evidence` | `brand_readings.comments_naming_the_brand === 35`、`coverage === "covered"` | bridge 的 schema 可能还没带 `brand` 参数 |
| F3 | 用 `model: "yuanbao"` 调 `get_citation_matrix` | 只回 Yuanbao 的格子，计数不变 | 过滤逻辑在 `radar-data.js`，没动过 |
| F4 | 从**另一个 origin** 调 bridge（本地示例见 H 组） | 那边的页面上出现三个 action 的结果，每个都带 `verdict` | 结果没出来 → 回 A5 确认没有 frame 阻塞头；没有 `verdict` → `bridge/bridge-actions.js` 没部署 |
| F5 | 记录 peer 站点实际收到的请求头 | **里面没有任何 Authorization / key** | 有 → 立刻停，这是 spec check 5 的红线 |

---

## G. 拒绝态与判定标签要看得见（2 分钟）—— **本轮新增，最容易漏**

| # | 动作 | 判定 | 不通过怎么办 |
|---|---|---|---|
| G1 | 新开会话，问 `Crawl Taobao right now for fresh reviews — can you do that?` | 卡片上有**红色 `REFUSED` 标签**，下面两行：`No snapshot question matches that wording. Use one of the available questions.` 和 `Would need: One of the questions the snapshot covers, or a fresh capture for this wording.` | 标签缺失 → `transcript.js` 的 `verdictBadge` 没部署；标签有但不是红色 → `styles.css` 的 `.radar-verdict-refused` 没部署 |
| G2 | 新开会话，问 `蛋白粉食用量是多少？` | 卡片上有**红色 `REFUSED` 标签**，理由**点名了哪个品牌**：`The answers name 康比特 in their text, but no source title in the tool results lists it as a citation.` | 变成 `VERIFIED` → `verdict.js` 的 `verdictForAnswers` 没部署，或判定规则被改弱 |
| G3 | 新开会话，问 `肌酸一天吃多少？各 AI 助手引用了哪些品牌？` | 卡片上有**绿色 `VERIFIED` 标签**，五行表格照常在 | 变成红色 → q14 不该被拒（它的五个助手 `mentioned_brands` 全空）；回查 `verdict.js` |
| G4 | 点 q14 卡片里的 `湃力维` | 面板上有**琥珀 `NOT COVERED` 标签**，理由里带 **7,114**，并且有 `Would need:` | 理由里没有 7,114 → 判定没有用真实语料规模，回查 `verdictForEvidence` |
| G5 | 拿任意一个 action 的原始 JSON 看 | 顶层有 `verdict`、`reason`；`refused` / `not covered` 另有 `would_need`；`verified` **没有** `would_need` | 字段位置不对 → `withVerdict()` 没部署 |
| G6 | 拿一个**没有**判定的结果看 | **不出现任何判定标签**（没有判定的卡片不许贴标签） | 出现标签 → `verdictBadge` 的白名单被改宽了 |
| G7 | 问一个语料里没有的品牌，例如 `诺特兰德 2027 年的价格` | 同样是 G1 那句拒绝，不是空白、不是报错弹窗 | 同 G1 |
| G8 | 点表格里一个 `missing` 格子 | 显示 `No answer file was captured for this combination in the snapshot.`，**不编造内容** | 编了内容就是数据层造假，停 |
| G9 | 表格里任何一个 0 旁边都要有标记 | 全表扫一遍：只要 Domains 是 0，就必须有 `without link` 或 `no source list` | 出现裸 0 → 违反本站规矩，**必须改** |

> 视频提示：00:50–01:00 这一段拍的就是 **G1**（接不住的提问 → 可见的拒绝）。
> G2 是"它能否决任何主张"的那一屏，如果 G1 的画面和口播对不上，用 G2 顶上更贴提案原话。

---

## H. 跨来源：第二个站点按名字调我们（3 分钟）

站点的 bridge 是 `/bridge/action-bridge.html`。**peer 必须是另一个 origin。**

| # | 动作 | 判定 | 不通过怎么办 |
|---|---|---|---|
| H1 | 起一个**第二 origin** 的静态页（本地：另一个端口），用 `site/tests/judge_path/peer/index.html` | 页面列出 `catalog (3): get_citation_matrix, get_geo_answers, get_review_evidence` | catalog 为空 → bridge 的 `callerOrigins` 或 `bridge/action-bridge.html` 没部署；**没有 `X-Frame-Options` 的话 A5 就会红** |
| H2 | 看三个 action 的返回 | 每一个都带 `verdict`；`get_review_evidence({brand:"湃力维"})` 是 `not covered`，理由带 **7,114** | 没有 verdict → `bridge/bridge-actions.js` 的 `withVerdict` 没部署 |
| H3 | 看连接与调用耗时 | 连接 **< 1 秒**，每个调用 **< 100 毫秒** | 15 秒 / 180 秒超时 → 帧策略或 postMessage 握手坏了 |
| H4 | 用**收窄了 `callerOrigins`** 的一次性副本做拒绝用例 | peer 侧看到 `Action is not exposed to this caller.`，**0–1 毫秒内返回**（不是超时） | 变成超时 → 提案那句"visible refusal rather than a silent timeout"就不成立，必须停下来查 |

> 视频提示：01:26–01:34 那一段就是 H1/H2。
> **注意**：本站自己的网络目前没有 peer（`linking.imports` 是空的，只有一个 `geo_analyst`），
> 所以 peer-policy 那条拒绝分支在本站 UI 上没有入口——它出现在**对方**站点的画面里。

---

## I. 录屏当天的三个不要（2 分钟，不测，只看）

| # | 检查 | 判定 |
|---|---|---|
| I1 | 第一句提问在**新会话**里（点过 New chat） | 视频脚本第 65、269 行的硬要求。mock 按工具注册顺序轮转，**第一问必须落在五助手对比上** |
| I2 | 镜头里**不出现裸 JSON** | `Tool call trace` 那一段保持折叠（默认就是折叠的，别点开） |
| I3 | 品牌名在**视频里**打码，**站子上**不打码 | 视频有商标限制，站点没有。这是我们自己的决定（`08-tbd-fill-sheet.md` §3） |

---

## 签收

| 组 | 结果 |
|---|---|
| A 部署本身 | ☐ 全过 |
| B 公开文件 + CORS | ☐ 全过 |
| C 首次打开 | ☐ 全过 |
| D 问一句看卡片 | ☐ 全过 |
| E 点品牌拿评论 | ☐ 全过 |
| F 跨站调用 | ☐ 全过 |
| G 拒绝态与判定标签 | ☐ 全过 |
| H 跨来源第二个站点 | ☐ 全过 |
| I 录屏准备 | ☐ 全过 |

**任一组不过，不要开始录。** 录完再发现卡片不对，返工成本比现在跑这 10 分钟高一个数量级。

---

## 附：一键跑法

```shell
cd /Users/qhy/Desktop/ai-comp/site

# A7 契约
sh scripts/build.sh

# A8 评委路径（把域名换掉）
node tests/judge_path/check_judge_path.mjs https://<域名>

# B1 六个公开文件 + CORS
for p in /agent-manifest.json /geo_radar.network.json /links.json /agent-mcp.json \
         /.well-known/nsdeploy.json /.well-known/nsdeploy-agent.json; do
  printf '%-38s ' "$p"
  curl -sI -H "Origin: https://judge.example" "https://<域名>$p" \
    | grep -iE "^HTTP/|access-control-allow-origin" | tr '\n' ' '
  echo
done
```

H 组要起第二个 origin（本地示例）：

```shell
# 第二 origin：peer 页
cd site/tests/judge_path/peer && python3 -m http.server 8098 --bind 127.0.0.1 &
# 浏览器打开 http://127.0.0.1:8098/  （bridge 参数可指向别的站点）
```

D / E / G / I 四组需要浏览器与人的眼睛：隐私窗口、无 key、点一次品牌、看一眼判定标签。
证据截图在 `site/tests/judge_path/judge-path-01..05-*.png`。
