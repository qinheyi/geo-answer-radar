# GEO Answer Radar — Stage One 合规 Checklist

> 赛事：Open Agentic Web Challenge（Cognizant / Devpost）　官方页：https://cognizant-agenticweb.devpost.com/
> 规则页：https://cognizant-agenticweb.devpost.com/rules　规范：https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md
> 官方 skill：https://github.com/cognizant-ai-labs/agentic-web/tree/main/skills/agentify-website
> 关键时点：提交截止 2027-01-11 08:00 PT（= 2027-01-12 00:00 CST）｜评审 2027-01-11 10:00 PT → 2027-01-18 17:00 PT（= 2027-01-19 17:00 CST）｜公布 约 2027-01-19 08:00 PT
> 制作：2026-12-04　用法：每条右侧的"自证命令"直接粘到终端跑；跑不过就是 Stage One 风险项

---

## 0. 判定机制（先理解门槛再打勾）

评审是两阶段的（Rules §6 原文）：

> **Stage One)** The first stage will determine via pass/fail whether the Project is a conforming open agentic website as described in Submission Requirements
> **Stage Two)** All Submissions that pass Stage One will be evaluated in Stage Two based on the following equally weighted criteria… Technological Implementation / Design / Potential Impact / Quality of the Idea

即：**不合规 = 直接出局，评分再高也没用**。所以下面的 A 组（提交物完整性）与 C 组（文件与托管规范）优先级高于 B 组（互操作演示）。

---

## A 组 · 提交物完整性（对应 Submission Requirements，缺一项即不满足）

| # | 检查项 | 判定依据（来源） | 自证方法 | 一票否决 | 兜底 |
|---|---|---|---|---|---|
| A1 | 站点**公开可访问**、当前浏览器中**稳定运行** | Rules §4 "The Project must be publicly accessible, run consistently in a current web browser, and function as depicted in the video and/or expressed in the text description." | 无痕窗口打开 `https://<host>/`；`curl -sI https://<host>/` 返回 200；Chrome DevTools Console 无红色报错 | ✅ | 换托管（Netlify/Vercel）；加 `CNAME` 到稳定域名 |
| A2 | 公开可访问、符合规范的 `.json`，描述 agent 网络及能力 | Devpost "What to Submit" 第 1 条 + Rules §4；spec §3.3（`agent-manifest.json` 须含 networks 的 name / front_man / hocon） | `curl -s https://<host>/agents/agent-manifest.json \| jq '.networks[0].name,.networks[0].front_man,.networks[0].hocon'` | ✅ | 由官方 `build_network.mjs` 生成，勿手写 |
| A3 | 一个能在浏览器里运行该网络的 `runtime` 文件 | Devpost "What to Submit" 第 1 条第 2 小点 | 打开站点 → 助手能对话并调用工具；Network 面板见 `runtime/*.js` 200 | ✅ | 官方 skill 的 `runtime/` 整目录复制，不要自写 |
| A4 | 供用户或 agent 与网络交互的界面 | 同上第 3 小点 | 人工问一句，assistant 返回带出处回答 | ✅ | — |
| A5 | 可选的 LLM/密钥配置界面（BYOK） | 同上第 4 小点（optional） | ⚙ AI model settings 可打开、可保存、可删除 | ❌（可选） | 若不做 BYOK，必须保证"站点付费"默认推理可用，否则评委无从体验 |
| A6 | 网络能与本站交互 / 与其他 agentic 网站交互 / **可被其他 agentic 网站调用** | 同上第 5 小点；spec §3.2 | `node scripts/check_partner.mjs https://<our-host>/agents/<net> --origin https://<other-host>`（见 C9） | ✅（"被调用"这一半最易翻车） | 同源 co-bundle 部署可满足前两半；"被调用"必须在**两个不同 host** 上验证 |
| A7 | 英文**文本描述**，说明功能与特性 | Devpost 第 2 条 + Rules §4 "Language Requirements"（非英文须附译本） | 提交表单描述全英文；无中文残留 | ✅ | 重写为英文 |
| A8 | **视频**：< 2 分钟、含浏览器运行画面、**参赛者本人讲解**、YouTube **公开可见**、链接填在表单、无第三方商标/版权音乐 | Devpost 第 3 条（"must include the Entrant explaining the Project (not AI generated)"）+ Rules §4 | 登出 YouTube 账号访问链接仍可播放；计时器确认 < 120s；逐帧看有浏览器画面与人声 | ✅ | 重录；素材音乐换自制/CC0 |
| A9 | 一张或多张站点截图 | Devpost 第 4 条 | 表单上传 ≥1 张，尺寸正常 | ✅ | 现站点截图即可 |
| A10 | **若使用 Otari**：提供 Otari 账号邮箱 + 一两句你遇到的问题及如何改进 | Devpost 第 5 条 | 表单两栏都填；问题要真实具体（例：某模型 tool-call 不稳定 / 缺 spend cap） | ⚠️ 条件性：用了就必须填 | 若不打算用 Otari，就不要在提交里提 Otari |
| A11 | 符合官方 MVP 规范（以投稿期开始时版本为准） | Devpost "What to Build" + Rules §4（"conforms to the open agentic web specification published at … as of the start of the Submission Period"） | 逐条对照本表 C 组与 B 组 | ✅ | — |
| A12 | 项目为新建，或在 **2026-11-11 20:00 PT 之后被显著更新**并说明如何更新 | Rules §4 "New & Existing" | 提交描述里写清"本项目于投稿期内新建 / 更新了哪些部分" | ✅ | 整站新建天然满足；务必在描述里明说 |
| A13 | **测试可用**：免费、无任何限制，开放至评审期结束（2027-01-18 17:00 PT） | Rules §4 "Testing"："The Entrant must make the Project available free of charge and without any restriction… until the Judging Period ends." | 提交后到 01-19 每天探活一次；主+备两个托管 | ✅ | Netlify 主站 + Vercel 备站；域名指向主站 |
| A14 | 全部提交材料英文 | Rules §4 "Language Requirements" | 逐项检查描述、README、截图文字 | ✅ | 全部改英文 |
| A15 | 原创且**完全自有**；开源组件遵守许可并"在其之上做出增强"；第三方数据有授权 | Rules §4 "Intellectual Property"、"Third Party Integrations" | 仓库 LICENSE + `data/README.md` 数据来源与许可说明；第三方组件逐个列许可 | ✅ | 只用官方 runtime（Apache-2.0）+ 自建数据 + 明确声明 |

---

## B 组 · spec §6 互操作性自检 7 项（这就是你的演示脚本，也是评委的验货清单）

> 原文：https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md#6-mvp-interoperability-checks
> "An implementation is interoperable when it can demonstrate all of the following **without publisher-specific integration code**."

| # | 自检项 | 判定依据 | 自证方法 | 一票否决 | 兜底 |
|---|---|---|---|---|---|
| B1 | 从普通 HTTPS 主机发布**双 agent HOCON 网络**与 manifest | spec §6 第 1 条 | `jq '.networks[0]' agent-manifest.json` 看 front_man 与 hocon；网络文件 ≥2 个 agent | ✅ | hocon 里 front agent + ≥1 内部 agent 即算"双 agent" |
| B2 | 浏览器内用**站点发布的默认 router + model** 跑起来；若提供 BYOK，还要演示用户自选路径 | spec §6 第 2 条 | 访客不填 key 直接问 → 有回答（publisher_funded 代理）；再填一次自带 key → 仍可用 | ⚠️（"提供 BYOK 就必须能演示"） | 只做默认推理也可合规，但要把"可选 BYOK"做对，别半成品 |
| B3 | 调用**内部 agent** 和**至少一个接地能力**（MCP 或注册的本地 site action） | spec §6 第 3 条 | 问一个必须查数据的问题 → 观察 agent 先调 `get_citation_matrix`/`get_review_evidence` 再作答；Agents 面板可见调用链 | ✅ | 三个只读 action 已足够，不必上 MCP 服务器 |
| B4 | 经用户批准后，从**第二 origin** 加载**精确命名**的网络并在**调用方浏览器本地**执行 | spec §6 第 4 条 | 在 partner 站点问 → 同意卡片 → 回答返回；partner 侧 Network 面板见其 manifest/网络文件被 fetch，且请求发生在浏览器 | ✅ | 两站必须**不同 host**（同 host 免同意卡片）；本地用 `127.0.0.1` 与 `localhost` 区分 |
| B5 | 用户 key 生效时，证明**第二站点收不到 key**，也**改不了调用方的 router** | spec §6 第 5 条 | 对方站点 `--log` 中 partner 收到的请求**没有 Authorization 头**；peer 的 manifest 里 router 元数据不生效 | ✅ | 关键：peer 只继承调用方 router；不要在 peer manifest 里放可用 key |
| B6 | 证明 **private context 未被允许字段不外传** | spec §6 第 6 条；spec §5 "Private context by exception"；官方 linking.md："it runs the partner's front agent with only the request text: **no chat history and no sly_data**" | hocon 里不声明任何 sly_data allow 规则；partner 侧观察收不到私有字段 | ✅ | 网络默认就拒绝；只需别自己打开口子 |
| B7 | 非法网络、组合环、超预算、被拒 origin 都要有**可见报错** | spec §6 第 7 条 | 故意改坏 hocon / 构造环 / 把 partner 移出 `allowed_peers` → 界面上出现明确错误而非静默挂起 | ✅ | 用 runtime 自带错误路径；不要吞异常 |

---

## C 组 · 文件、托管与工程规范（Stage One 实操口径，来自官方 skill）

| # | 检查项 | 判定依据 | 自证方法 | 一票否决 | 兜底 |
|---|---|---|---|---|---|
| C1 | `deployment.mode` 必须为 `"static"`；manifest 字段齐全：`networks[0].name/front_man/hocon/description/sample_queries`、`brand`、`theme.primary`、`llm_router`、`peer_policy`+`allowed_peers`、`actions.version/module/bridge/agentTools`、`linking.protocol`、`linking.exports[].aliases` | bundle_and_hosting.md "The manifest" | `jq '{dep:.deployment.mode, net:.networks[0].name, front:.networks[0].front_man, peers:.peer_policy, actions:.actions, linking:.linking.protocol}' agent-manifest.json` | ✅ | 用官方模板 `templates/agent-manifest.json` 起手 |
| C2 | 六个公开文件带 `Access-Control-Allow-Origin: *`：`agent-manifest.json`、`<net>.network.json`、`links.json`、`agent-mcp.json`、`.well-known/<protocol>.json`、`.well-known/<protocol>-agent.json`；`runtime/sandbox-worker.js` 带 CSP `default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'`；`bridge/` **不发** `X-Frame-Options`/`frame-ancestors` | bundle_and_hosting.md "Static hosting" | `for f in agent-manifest.json <net>.network.json links.json agent-mcp.json .well-known/<protocol>.json .well-known/<protocol>-agent.json; do curl -sI https://<host>/agents/$f \| grep -i "access-control-allow-origin"; done`<br>`curl -sI https://<host>/runtime/sandbox-worker.js \| grep -i content-security-policy`<br>`curl -sI https://<host>/bridge/action-bridge.html \| grep -iE "x-frame-options\|frame-ancestors"` → 应**无输出** | ✅ | Netlify 用根目录 `_headers`（官方给了完整模板）；**注意业务端点不能加 ACAO** |
| C3 | 网络定义是**已解析、纯数据** JSON，位置由 manifest 声明 | spec §2、§3.3 | `jq . <net>.network.json` 能解析；文件里无 `include`/环境变量占位 | ✅ | 由 `build_network.mjs` 生成，不手改 |
| C4 | `links.json` 存在且格式正确 | spec §3.3（"Publisher-owned default peer-network bindings"） | `cat links.json \| jq .` | ✅ | 复制官方 `templates/links.json` |
| C5 | peer 网络 URL 约定：**最后一段路径 = 网络名** | spec §3.2 第 1 条 | 网络 URL 形如 `https://<host>/agents/<net>`；base 下存在 `agent-manifest.json` | ✅ | — |
| C6 | `peer_policy.mode` 为 `"closed"`，`allowed_peers` 列出每个 partner 的 origin（含端口） | linking.md "Declare it" | `jq '.peer_policy' agent-manifest.json`；`build --check` 会校验 partner origin 是否在 allowed_peers | ✅ | 精确列举，不用 `"*"` |
| C7 | 官方构建脚本**零 error** | SKILL.md step 5/7 | `node scripts/build_network.mjs <out>/<net>.hocon --manifest <out>/agent-manifest.json --check` | ✅ | 它会检查残留 `<...>`/`TODO`、demo mode、AAOSA、无人可调的 agent、无 model 的 agent、指令过长、未支持工具、未列出/未使用的 `website_*` 工具、manifest 不匹配、bridge 缺失或错位、runtime 会拒绝的 partner URL、无 label 的 partner |
| C8 | Node 测试全绿 | SKILL.md step 7 | `node --test "<out>/tests/*.test.mjs"`（**必须带引号**；Node 22 不接受裸目录） | ❌（非 Stage One 硬性，但强烈建议） | 模板测试已覆盖 partner 规则、同意卡片焦点等 |
| C9 | **证明可被别的 agent 站调用**（双向） | linking.md "Check it → Callers" | ① 证明别人能调我们：`node scripts/check_partner.mjs https://<our-host>/agents/<net> --origin https://<other-host>`（带对方 origin 才做 CORS 检查）<br>② 证明我们能调别人：`node scripts/check_partner.mjs https://<partner-host>/<partner-net> --origin https://<our-host>` | ✅ | 本地双站用 `--open-as 127.0.0.1` 与 `--open-as localhost`；第三站用 `[::1]` |
| C10 | 本地服务器带 CORS 头 | SKILL.md step 7 | `node scripts/serve_site.mjs <out> --port 8080 --log /tmp/serve.log`；**不要用 `python3 -m http.server`**（无 CORS 头，别的站点调不了） | ✅ | — |
| C11 | **key 不出现在** manifest / URL / 网络定义 / prompt / 参数 / trace / 分析 / 对 peer 的请求 | spec §4 "Credential handling" | ① 静态审计：`grep -rniE "sk-[a-z0-9]|api[_-]?key\|bearer\|authorization" <out>/agent-manifest.json <out>/<net>.network.json <out>/links.json` → 应无命中<br>② 动态审计：partner 站点 `--log` 中**无 Authorization 头**；浏览器 Network 面板确认 Authorization 只发往 router origin<br>③ spec §4 要求 key 存 origin-scoped localStorage、可删除 | ✅ | 官方 runtime 已实现；别在网络定义里写 key |
| C12 | provider 允许浏览器 CORS | bundle_and_hosting.md "Providers…"（官方点名 OpenAI / OpenRouter / LiteLLM / 托管 Otari；Anthropic 也可） | 浏览器直连 router，Network 面板见 `OPTIONS` 预检 200 | ✅ | 自建 LiteLLM 反代；或 Cloudflare Worker 做 `publisher_funded` 代理（**`base_url` 与 `byok_router` 必须是不同 URL**，构建脚本会拒绝相同者） |
| C13 | 站点付费模式（评委零 key 体验） | bundle_and_hosting.md "Paying for visitors' model calls" | 无 key 打开站点 → 助手第一行显示"paid for by this site" → 能对话 | ❌（非硬性，但决定评委体验） | 代理须自带硬性花费上限、按 IP 限额、模型白名单、`max_tokens`、触顶返回 429 + `text/plain` |
| C14 | 页面级 CSP 与 Trusted Types | bundle_and_hosting.md | `Content-Security-Policy: require-trusted-types-for 'script'; trusted-types agentify-website`；`connect-src`/`frame-src` 放行 router 与各 partner 源 | ❌ | 不发 CSP 也可，但 spec "SHOULD minimize third-party scripts and deploy a restrictive CSP" |
| C15 | 站点数据与自身可读事实不混淆（bridge 共享读） | linking.md "Share reads" | `bridge/bridge-actions.js` 中只放 `effect:"read"`、`availability:"bridge"`、精确 `callerOrigins`；不共享任何个人数据 | ✅ | 你的三个 action 都是只读，正好契合 |
| C16 | 可被发现 | bundle_and_hosting.md "How others find the site" | 网络 URL 形如 `https://<host>/agents/<net>`；向官方 `docs/agentic_websites.md` 提 PR 收录；可选 `/.well-known/agent-card.json`（A2A） | ❌ | 收录前需你同意（官方写明"leave them to the user or ask first"） |

---

## D. 一票否决项汇总（任一不过 = Stage One 出局或评分归零）

| 级别 | 事项 | 出处 | 兜底动作 |
|---|---|---|---|
| 出局 | 站点不公开 / 非 HTTPS / 公开文件缺 ACAO 头 | Rules §4；spec §3.3、§3.4 | Netlify `_headers` 一键补齐；同源 co-bundle 也可免除 CORS（spec §3.4 允许） |
| 出局 | manifest 缺字段或网络文件非"已解析纯数据" | spec §2、§3.3 | 只用官方 build 脚本产出，零手写 |
| 出局 | 视频 > 2 分钟 / 非真人讲解 / 非公开 YouTube / 无浏览器画面 | Devpost 第 3 条 | 重录；视频脚本见《Open Agentic Web Challenge 参赛方案》 |
| 出局 | 材料非英文且无译本 | Rules §4 Language | 全部改英文 |
| 出局 | 评审期内站点不可访问 | Rules §4 Testing | 主+备双托管 + 每日探活 |
| 出局 | 未在 11/11 后显著更新却非新建项目 | Rules §4 New & Existing | 描述里写明更新点 |
| 归零/失分 | IP 不合规（抄代码、无授权数据） | Rules §4 IP | 官方 runtime（Apache-2.0）+ 自建数据 + `data/README.md` |
| 归零/失分 | key 出现在 manifest/URL/trace 或发给 peer | spec §4、§5 | C11 三层审计 |
| 归零/失分 | 未经同意联系第三方 origin | spec §5 | `peer_policy` closed + 精确 `allowed_peers` + 同意卡片 |
| 失分 | 公开分与私有数据不符（评委自建 instance 试） | spec §6 | 遵循官方默认行为，不做 hack |
| 失分 | 没做"被别的 agent 站调用" | Devpost 第 1 条第 5 小点 | 两 origin 实跑 + `check_partner.mjs` 双向验证 |

---

## E. 倒排计划（2026-12-04 → 2027-01-11 08:00 PT → 2027-01-18 17:00 PT）

> ⚠️ **与 ICPC 那场（12/08–12/22）硬冲突**：12/08–12/22 你在另一场赛事的 14 天赛期内。因此本计划把**需要连续心流的两段**放在 12/04–12/07 与 12/23–12/27，赛期内只做"可碎片化"的合规工作（数据固化、文档、英文文案、素材）。

| 日期 | 阶段 | 合规动作 | 对应 checklist |
|---|---|---|---|
| 12/04（今天） | 准备 | Devpost 账号注册；clone 官方 repo；**实测 provider 浏览器 CORS**（MiniMax / OpenRouter）；读 spec §1–§6 + Rules | C12 |
| 12/05 | 骨架 | 本地跑通官方 guesthouse 样例：build → serve → curl manifest → check_partner | C3、C7、C9、C10 |
| 12/06 | 骨架 | 建 GEO Answer Radar 站点骨架（页面 + `site-actions.js` + `site.js` 挂载 + 三只读 action 桩） | A3、A4、C1 |
| **12/07** | **节点 1** | **`<net>.hocon` 成型 + `build --check` 零 error + Node 测试全绿**（必须在 ICPC 开赛前拿下连续时间） | **C7、C8** |
| 12/08–12/11 | 数据 | 五平台语料固化、去标识化、`data/README.md` 举证；GEO 提问分析产物 | A15 |
| 12/12–12/13 | 接地 | front agent 用真实数据作答并带出处；三 action 落地；反编造拒答 | B1、B3 |
| 12/14–12/17 | 文案 | 英文 README / DATA_NOTICE / LICENSE / 提交描述初稿；截图素材 | A7、A14、A15 |
| 12/18–12/22 | 备赛 | 视频脚本定稿（真人讲解稿 + 分镜）；ICPC 期间只做碎片活 | A8 |
| **12/22** | **节点 2** | **数据 + 接地回答 + 三 action 全部就位，`build --check` 与 Node 测试复跑通过**（ICPC 截止当天完成，赛期不与赛期抢） | **B1、B3、C7** |
| 12/23–12/26 | 跨源 | 第二 origin 部署；peer 调用跑通；同意卡片；key 不外泄（B4、B5） | B4、B5、C9 |
| **12/27** | **节点 3** | **错误路径可见报错 + §6 七项逐项录屏留证**（非法网络/组合环/超预算/被拒 origin） | **B7、B6** |
| 12/28–12/30 | 上线 | 两站上 Netlify/Vercel，`_headers` 就位；公开文件 ACAO 与 sandbox CSP 逐个 curl 复核；key 静态+动态审计 | C2、C11、C13 |
| 12/31–01/02 | 媒体 | 真人录制 2 分钟视频（<120s）→ 上传 YouTube 设公开 → 拿链接 | A8 |
| 01/03–01/04 | 提交 | Devpost 填表：描述、截图、视频链接、Built with、仓库地址；**先存草稿** | A1–A11 |
| **01/05** | **终版提交** | **正式提交（比官方截止早 6 天）**；提 PR 收录 `docs/agentic_websites.md` | A12、A14、A15、C16 |
| 01/06–01/11 | 缓冲 | 复跑全部自证命令；修 bug（不重构） | 全部 |
| **01/11 08:00 PT** | 官方截止 | — | — |
| 01/11–01/19 | 保活 | 站点每日探活 + 异常 1 小时内恢复；回复主办方/评委问题；准备领奖材料（见 payout.md） | **A13** |
| **01/18 17:00 PT** | 评审结束 | 站点必须仍然可访问（Rules §4 Testing 硬要求） | **A13** |

**三个最晚必须完成的节点**

1. **2026-12-07（节点 1）** — `build --check` 零 error + Node 测试全绿。理由：官方 runtime/build/校验链是最大的未知项，且必须在 ICPC 赛期（12/08 起）开始前用连续时间证伪；跑不通就得改技术路线，越晚发现越贵。
2. **2026-12-22（节点 2）** — 真实数据 + 带出处的接地回答 + 三个只读 action 落地。这是"作品是否成立"的唯一硬核，也是抓取与清洗最耗时的部分；过点未通就砍平台数量（保 2 个平台）保视频与跨源演示。
3. **2027-01-27→01-05（节点 3）** — 跨源组合与 §6 七项自检全部通过并完成终版提交。理由：Stage One 是 pass/fail，"可被别的 agent 站调用 + key 不外泄 + 错误可见"是评委最可能现场验的三件事，且 Devpost 允许提交多份（须实质不同），留 6 天余量意味着一次失误还有第二次机会。

---

## F. 官方页未查到的项（需你登录 Devpost 后自行确认）

- **提交表单的具体字段清单**与是否强制填源码仓库地址 —— 公开页未列出，需登录 "Enter a Submission" 页查看。
- **是否强制选择使用/不使用 Otari**，是否有"必须使用某赞助商工具"的附加勾选项 —— 公开页未列。
- **除 Stage One 通过/不通过外，是否还有 Stage One 的评分或部分通过机制** —— Rules §6 只写 pass/fail，未写部分通过。
- **评审期间主办方是否提供评委测试用的备用联系方式** —— 公开页只有主办方通用邮箱，未查到专属支持通道。
