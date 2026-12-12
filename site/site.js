// GEO Answer Radar — page script.
//
// Two jobs:
//   1. Render the site itself: the data trust panel, the citation matrix and the
//      brand truth table. Every number comes from the published snapshot in data/.
//   2. Mount the agent runtime in the assistant section, so the assistant answers
//      from the same data the page shows.
//
// The data lives in radar-data.js, which the page actions and the action bridge
// use as well, so the numbers on the page and the numbers the agent reports come
// from one place.
//
// No web font, no CDN, no Google resource: the page renders on a judge's network.

import { radar } from "./radar-data.js";
import { TranscriptRenderer } from "./transcript.js";
import { withVerdict, verdictForEvidence } from "./verdict.js";

const I18N = {
  en: {
    nav_matrix: "Citation matrix",
    nav_trust: "Data trust",
    nav_assistant: "Ask the agent",
    intro_eyebrow: "Open agentic web · static bundle · no account needed",
    intro_title: "Who gets cited when AI assistants answer your product question?",
    intro_lede:
      "A snapshot of 22 real consumer questions, asked to 5 AI assistants across China. For each question the Radar shows which brands those assistants cited, which sources they cited, and the real user reviews that back the answer. Every number on this page is computed from the snapshot published in data/.",
    intro_note:
      "Every figure on this page comes from the published snapshot. Nothing here is simulated: the matrix is computed from the citation records, and the evidence is real review text.",
    trust_heading: "Data trust panel",
    trust_lede: "What is in the snapshot, when it was taken, and how the citation matrix is computed. Judge the numbers from here.",
    trust_method_summary: "How the citation matrix is computed",
    trust_domains_summary: "All source domains in the snapshot",
    matrix_heading: "Citation matrix",
    matrix_lede:
      "One row per consumer question, one column per AI assistant. A cell lists the brands that assistant cited for that question. Select a cell to read the answer and its sources.",
    matrix_filter_brand: "Filter by brand",
    matrix_filter_model: "Filter by assistant",
    matrix_reset: "Reset",
    brands_heading: "Brand truth table",
    brands_lede:
      "Every brand the material names, with the counts kept apart: the answers that cited it, the citation entries, the answers that mentioned it in the text, the comments that name it, and its product pages in the corpus. A brand the corpus holds no comment for is marked no coverage.",
    assistant_heading: "Ask GEO Answer Radar",
    assistant_lede:
      "This is the agent network of the site. Any agentic website can call the same three reads through the bridge. You can also ask here.",
    assistant_note:
      "Your messages and the snapshot data go to the AI provider you choose in the settings below. With no key the assistant runs in mock mode and answers only from the published snapshot.",
    footer_data: "Data: public review comments and a public search snapshot, desensitized and published under data/README.md.",
    footer_spec:
      "Built on the Worldwide Agentic Web MVP spec. The runtime in runtime/ is the official nsdeploy browser runtime under Apache-2.0.",
    stat_snapshot: "Snapshot date",
    stat_questions: "GEO questions",
    stat_models: "AI assistants",
    stat_citations: "Cited sources",
    stat_domains: "Source domains",
    stat_comments: "Review comments",
    stat_brands: "Brands cited",
    stat_records: "Answer records",
    detail_select: "Select a cell to see the answer and its sources.",
    detail_missing: "No answer file was captured for this combination in the snapshot.",
    label_sources: "Sources",
    label_cited: "Cited brands",
  },
  zh: {
    nav_matrix: "引用矩阵",
    nav_trust: "数据可信度",
    nav_assistant: "问这个 Agent",
    intro_eyebrow: "开放 agentic web · 纯静态部署 · 无需账号",
    intro_title: "当 AI 助手回答产品问题时，谁被引用了？",
    intro_lede:
      "22 个真实消费问题、5 个国产 AI 助手的一次检索快照。每个问题下可以看到这些助手引用了哪些品牌、引用了哪些来源，以及支撑答案的真实用户评论。页面上的每个数字都来自 data/ 目录里公开的数据集。",
    intro_note:
      "本页所有数字都来自公开快照，没有模拟数据：矩阵由引用记录算出，证据是真实评论原文。",
    trust_heading: "数据可信度面板",
    trust_lede: "快照里有什么、什么时候采的、引用矩阵怎么算的 —— 先看数字口径，再看数字。",
    trust_method_summary: "引用矩阵的计算口径",
    trust_domains_summary: "快照中的全部来源域名",
    matrix_heading: "引用矩阵",
    matrix_lede: "一行一个消费者问题，一列一个 AI 助手。格子里是该助手在这个问题上引用的品牌，点格子看原文与来源。",
    matrix_filter_brand: "按品牌筛选",
    matrix_filter_model: "按助手筛选",
    matrix_reset: "重置",
    brands_heading: "品牌真值表",
    brands_lede: "语料里出现过的每一个品牌，计数分开列：被引用的答案数、引用条目数、在答案正文里被提到的答案数、在评论里被提到的条数、以及该品牌在语料里的商品页数。语料里没有任何评论的品牌标 no coverage，不用 0 冒充实测值。",
    assistant_heading: "问 GEO Answer Radar",
    assistant_lede: "这就是本站的 agent 网络。任何 agentic 网站都能通过 bridge 调用同样这三个只读接口，你也可以直接在这里问。",
    assistant_note: "你的提问和快照数据会发给你在设置里选择的 AI 供应商。没有 key 时助手跑 mock 模式，只依据公开快照回答。",
    footer_data: "数据来源：公开平台评论 + 公开检索快照，已脱敏，说明见 data/README.md。",
    footer_spec: "基于 Worldwide Agentic Web MVP 规范实现。runtime/ 是官方 nsdeploy 浏览器运行时，Apache-2.0 许可。",
    stat_snapshot: "快照日期",
    stat_questions: "GEO 问题数",
    stat_models: "AI 助手数",
    stat_citations: "被引来源数",
    stat_domains: "来源域名数",
    stat_comments: "评论语料条数",
    stat_brands: "被引品牌数",
    stat_records: "答案记录数",
    detail_select: "点一个格子查看答案原文与来源。",
    detail_missing: "该组合在快照中没有抓到答案文件。",
    label_sources: "来源",
    label_cited: "被引品牌",
  },
};

/** The page state that is not data: language and the selected cell. */
const view = {
  lang: "en",
  selected: null,
};

/** Text of the UI string in the current language. */
function t(key) {
  return (I18N[view.lang] || I18N.en)[key] || key;
}

/** Apply the language to every element carrying data-i18n. */
function applyLanguage() {
  for (const node of document.querySelectorAll("[data-i18n]")) {
    node.textContent = t(node.dataset.i18n);
  }
  const toggle = document.querySelector("#lang-toggle");
  if (toggle) {
    toggle.textContent = view.lang === "en" ? "中文" : "EN";
  }
  renderTrust();
  renderMatrix();
  renderBrands();
}

/** Render the data trust panel: coverage, method and every source domain. */
function renderTrust() {
  const stats = document.querySelector("#trust-stats");
  const method = document.querySelector("#trust-method-body");
  const domains = document.querySelector("#trust-domains-body");
  if (!stats || !radar.meta) {
    return;
  }
  const meta = radar.meta;
  // The metric table is generated by scripts/build_dataset.py; the page reads it as is.
  const wanted = [
    "questions", "assistants", "answer_records", "citation_entries",
    "unique_source_domains", "answers_citing_brand", "corpus_documents",
    "corpus_comments_unique",
  ];
  // The same table also carries the link split and the brand coverage, both shown below.
  const table = meta.metric_table || [];
  const entries = wanted.map((id) => {
    const row = table.find((item) => item.id === id);
    return [row ? row.label : id, row ? row.value : "—"];
  });
  stats.innerHTML = "";
  for (const [label, value] of entries) {
    const cell = document.createElement("div");
    cell.className = "stat";
    const valueNode = document.createElement("div");
    valueNode.className = "stat-value";
    valueNode.textContent = String(value);
    const labelNode = document.createElement("div");
    labelNode.className = "stat-label";
    labelNode.textContent = label;
    cell.append(valueNode, labelNode);
    stats.append(cell);
  }
  if (method) {
    method.innerHTML = "";
    const dates = document.createElement("p");
    const metrics = meta.metrics || {};
    dates.textContent = `Assistant answers captured ${meta.geo_captured_from} to ${meta.geo_captured_to} (Beijing time). Review corpus captured ${meta.corpus_captured_at}. snapshot_at = ${meta.snapshot_at} refers to the answer snapshot only.`
      + ` Of the ${metrics.citation_entries ?? 0} cited sources, ${metrics.citation_entries_with_link ?? 0} carry a link`
      + ` and ${metrics.citation_entries_without_link ?? 0} carry only a title, so they have no domain by nature;`
      + ` ${metrics.citation_entries_with_source_site ?? 0} of those name their site in the title.`
      + ` ${metrics.brands_without_review_coverage ?? 0} brands have no user review in the corpus and are marked no coverage.`
      + ` The corpus holds ${metrics.corpus_documents ?? 0} documents, of which ${metrics.corpus_distinct_posts ?? 0} carry comments.`;
    method.append(dates);
    for (const key of ["citation", "mention", "missing"]) {
      const paragraph = document.createElement("p");
      paragraph.textContent = meta.method?.[key] || "";
      method.append(paragraph);
    }
    if (Array.isArray(meta.missing_files) && meta.missing_files.length) {
      const list = document.createElement("ul");
      for (const item of meta.missing_files) {
        const line = document.createElement("li");
        line.textContent = item;
        list.append(line);
      }
      method.append(list);
    }
  }
  if (domains) {
    domains.innerHTML = "";
    const list = document.createElement("div");
    list.className = "domain-list";
    const all = new Set();
    for (const row of radar.matrix?.questions || []) {
      for (const cell of row.cells) {
        for (const domain of cell.domains || []) {
          all.add(domain);
        }
      }
    }
    for (const domain of [...all].sort()) {
      const chip = document.createElement("span");
      chip.textContent = domain;
      list.append(chip);
    }
    domains.append(list);
  }
}

/** Render the citation matrix table. */
function renderMatrix() {
  const host = document.querySelector("#matrix-scroll");
  if (!host || !radar.matrix) {
    return;
  }
  const brandFilter = document.querySelector("#matrix-brand")?.value || "";
  const modelFilter = document.querySelector("#matrix-model")?.value || "";
  const models = radar.matrix.meta?.columns || [];

  const table = document.createElement("table");
  table.className = "matrix";
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const corner = document.createElement("th");
  corner.textContent = "GEO question";
  headRow.append(corner);
  for (const model of models) {
    const cell = document.createElement("th");
    cell.textContent = (radar.meta?.model_labels || {})[model] || model;
    headRow.append(cell);
  }
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement("tbody");
  for (const row of radar.matrix.questions) {
    const tr = document.createElement("tr");
    const questionCell = document.createElement("td");
    questionCell.className = "q";
    questionCell.textContent = row.question;
    const small = document.createElement("small");
    small.textContent = `${row.qid} · ${row.topics.join(" / ")}`;
    questionCell.append(small);
    tr.append(questionCell);

    for (const model of models) {
      const data = row.cells.find((cell) => cell.model === model);
      const td = document.createElement("td");
      td.className = "cell";
      if (!data || data.status === "missing") {
        const missing = document.createElement("span");
        missing.className = "cell-empty";
        missing.textContent = "no answer captured";
        td.append(missing);
      } else {
        const brands = data.cited_brands || [];
        const shown = brandFilter ? brands.filter((name) => name === brandFilter) : brands;
        if (brandFilter && shown.length === 0) {
          const chip = document.createElement("span");
          chip.className = "chip miss";
          chip.textContent = "no hit";
          td.append(chip);
        } else {
          for (const name of shown) {
            const chip = document.createElement("span");
            chip.className = "chip";
            chip.textContent = name;
            td.append(chip);
          }
        }
        const meta = document.createElement("div");
        meta.className = "cell-meta";
        const withoutLink = (data.source_count || 0) - (data.linked_count || 0);
        // A cell never shows a bare zero: a zero with no source list says so, the
        // same way the transcript card says it, so both tables read the same.
        const noSourceList = (data.source_count || 0) === 0;
        meta.textContent = `${data.source_count} sources · ${data.domains.length} domains`
          + (withoutLink > 0 ? ` · ${withoutLink} without link` : "")
          + (noSourceList ? " · no source list" : "");
        td.append(meta);
        td.addEventListener("click", () => {
          view.selected = { qid: row.qid, model };
          renderMatrix();
          renderDetail();
        });
        if (view.selected && view.selected.qid === row.qid && view.selected.model === model) {
          td.classList.add("selected");
        }
      }
      if (modelFilter && model !== modelFilter) {
        td.style.opacity = "0.35";
      }
      tr.append(td);
    }
    tbody.append(tr);
  }
  table.append(tbody);
  host.innerHTML = "";
  host.append(table);
}

/** Render the detail card for the selected matrix cell. */
async function renderDetail() {
  const host = document.querySelector("#matrix-detail");
  if (!host) {
    return;
  }
  if (!view.selected) {
    host.innerHTML = `<p class="loading">${t("detail_select")}</p>`;
    return;
  }
  const row = radar.matrix.questions.find((item) => item.qid === view.selected.qid);
  const cell = row?.cells.find((item) => item.model === view.selected.model);
  host.innerHTML = `<p class="loading">…</p>`;
  const card = document.createElement("div");
  card.className = "detail-card";
  const heading = document.createElement("h3");
  heading.textContent = `${row.question} — ${(radar.meta?.model_labels || {})[view.selected.model] || view.selected.model}`;
  card.append(heading);
  if (!cell || cell.status === "missing") {
    const note = document.createElement("p");
    note.className = "loading";
    note.textContent = t("detail_missing");
    card.append(note);
    host.innerHTML = "";
    host.append(card);
    return;
  }
  const answers = await radar.ensureAnswers();
  const record = answers.answers.find(
    (item) => item.qid === view.selected.qid && item.model === view.selected.model
  );
  const cited = document.createElement("p");
  cited.textContent = `${t("label_cited")}: ${(cell.cited_brands || []).join(", ") || "—"}`;
  card.append(cited);
  const answer = document.createElement("div");
  answer.className = "answer";
  answer.textContent = record?.answer_excerpt || "";
  card.append(answer);
  const provenance = document.createElement("p");
  provenance.className = "loading";
  provenance.textContent = `platform: ${record?.provenance?.platform || "-"} · captured: ${record?.provenance?.snapshot_at || "-"}`;
  card.append(provenance);
  const sourceTitle = document.createElement("p");
  sourceTitle.textContent = `${t("label_sources")} (${(record?.sources || []).length})`;
  card.append(sourceTitle);
  const list = document.createElement("ol");
  list.className = "sources";
  for (const source of (record?.sources || []).slice(0, 8)) {
    const item = document.createElement("li");
    const where = source.domain || source.source_site || "no link";
    item.textContent = `${source.title.slice(0, 70)} — ${where}`;
    list.append(item);
  }
  card.append(list);
  host.innerHTML = "";
  host.append(card);
}

/** Render the brand truth table. */
function renderBrands() {
  const host = document.querySelector("#brand-table");
  if (!host || !radar.brands) {
    return;
  }
  const models = radar.meta?.models || [];
  const table = document.createElement("table");
  table.className = "data";
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const labels = [
    "Brand",
    "Answers citing",
    "Citation entries",
    "Answers mentioning",
    "Comments naming it",
    "Posts of it",
    "Coverage",
    ...models.map((model) => (radar.meta?.model_labels || {})[model] || model),
    "Questions",
  ];
  for (const label of labels) {
    const cell = document.createElement("th");
    cell.textContent = label;
    headRow.append(cell);
  }
  thead.append(headRow);
  table.append(thead);
  const tbody = document.createElement("tbody");
  for (const brand of radar.brands.brands) {
    const tr = document.createElement("tr");
    const name = document.createElement("td");
    name.textContent = brand.name;
    tr.append(name);
    const total = document.createElement("td");
    total.className = "num";
    total.textContent = brand.cited_answers ?? 0;
    tr.append(total);
    const entries = document.createElement("td");
    entries.className = "num";
    entries.textContent = brand.cited_entries ?? 0;
    tr.append(entries);
    const mentioned = document.createElement("td");
    mentioned.className = "num";
    mentioned.textContent = brand.mentioned_answers ?? 0;
    tr.append(mentioned);
    const reviews = document.createElement("td");
    reviews.className = "num";
    reviews.textContent = brand.review_mentions ?? 0;
    tr.append(reviews);
    const posts = document.createElement("td");
    posts.className = "num";
    posts.textContent = brand.review_posts ?? 0;
    tr.append(posts);
    const coverage = document.createElement("td");
    coverage.textContent = brand.review_coverage === "none" ? "no coverage" : "covered";
    tr.append(coverage);
    for (const model of models) {
      const cell = document.createElement("td");
      cell.className = "num";
      cell.textContent = brand.cited_by_model?.[model] || 0;
      tr.append(cell);
    }
    const questions = document.createElement("td");
    questions.textContent = brand.cited_in_questions.join(", ");
    tr.append(questions);
    tbody.append(tr);
  }
  table.append(tbody);
  host.innerHTML = "";
  host.append(table);
}

/** Fill the two filter selects. */
function renderFilters() {
  const brandSelect = document.querySelector("#matrix-brand");
  const modelSelect = document.querySelector("#matrix-model");
  if (brandSelect) {
    brandSelect.innerHTML = "";
    const any = document.createElement("option");
    any.value = "";
    any.textContent = "—";
    brandSelect.append(any);
    for (const brand of radar.brands?.brands || []) {
      const option = document.createElement("option");
      option.value = brand.name;
      option.textContent = brand.name;
      brandSelect.append(option);
    }
  }
  if (modelSelect) {
    modelSelect.innerHTML = "";
    const any = document.createElement("option");
    any.value = "";
    any.textContent = "—";
    modelSelect.append(any);
    for (const model of radar.meta?.models || []) {
      const option = document.createElement("option");
      option.value = model;
      option.textContent = (radar.meta?.model_labels || {})[model] || model;
      modelSelect.append(option);
    }
  }
}

/**
 * Mounts the browser runtime in the page's assistant section.
 *
 * It points the runtime at this folder, so the manifest, network and actions load
 * from the same place as the page.
 */
export class AssistantMount {
  /**
   * The first chat message once the visitor has a key: what the assistant can do here.
   */
  static GREETING =
    "I answer from the published GEO snapshot: how AI assistants answered a product question, which brands they cited, and the real user reviews behind it.";

  /**
   * Boot the runtime and report the result in the status line.
   *
   * @return {Promise<object|null>} The runtime engine, or null when boot failed.
   */
  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      AssistantMount.engine = booted.engine;
      // Render the tool results as readable cards, not as raw JSON.
      const messages = document.querySelector("#ns-msgs");
      if (messages) {
        new TranscriptRenderer(globalThis.__radarTrace || []).attach(messages);
        // A cited brand is a button. Clicking it opens the real review evidence
        // for that brand, under the card, without asking the assistant again.
        messages.addEventListener("click", (event) => {
          const chip = event.target.closest(".radar-chip-btn");
          if (!chip || !chip.radarBrand) {
            return;
          }
          showBrandEvidence(chip.radarBrand, chip);
        });
      }
      const needsKey = !booted.engine.mockLLM
        && (!booted.engine.byokKey || booted.engine.byokKey === "demo");
      status.textContent = needsKey
        ? "Assistant needs your AI provider key. Add it in AI model settings below, or keep reading the matrix on this page."
        : "Assistant connected to this page.";
      if (!needsKey) {
        AssistantMount.greet();
      }
      return booted.engine;
    } catch (error) {
      status.textContent = "The assistant could not load. You can still use the page directly.";
      console.error("Assistant startup failed", error);
      return null;
    }
  }

  /**
   * Replace the runtime's general first chat message with GREETING.
   */
  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }
}

/** The page object, kept for callers that expect the page script to export it. */
export const App = { page: radar };

/**
 * Open the real review evidence for one cited brand, in place.
 *
 * The card says which brands an assistant cited. This opens the layer behind
 * that name: the real comments that mention it, the product pages of it, and
 * the gap between the answers that cite it and the comments that name it.
 *
 * A brand the corpus holds no comment for is reported as no coverage, never as
 * a measured zero, and the corpus size is always on screen with it, so a zero
 * is never mistaken for a missing measurement.
 *
 * @param {string} brand The canonical brand name, exactly as the matrix spells it.
 * @param {Element} anchor The chip the reader clicked.
 * @return {Promise<void>} Resolves when the panel is on screen.
 */
async function showBrandEvidence(brand, anchor) {
  const card = anchor.closest(".radar-card");
  if (!card) {
    return;
  }
  card.querySelectorAll(".radar-evidence").forEach((node) => node.remove());

  const panel = document.createElement("div");
  panel.className = "radar-evidence";
  const loading = document.createElement("p");
  loading.className = "radar-note";
  loading.textContent = `Reading the real reviews for ${brand}…`;
  panel.append(loading);
  const table = anchor.closest("table");
  if (table) {
    table.after(panel);
  } else {
    card.append(panel);
  }

  try {
    await radar.ensureEvidence();
    await radar.ensureReviews();
    const result = radar.getReviewEvidence({ brand, limit: 8 });
    // The same verdict the action returns, so the page speaks one vocabulary.
    const judged = withVerdict(result, verdictForEvidence({ brand }, result));
    const truth = (radar.brands?.brands || []).find((item) => item.name === brand);
    const corpus = Number(radar.meta?.metrics?.corpus_comments_unique || 0);
    const citedAnswers = Number(truth?.cited_answers || 0);
    const mentions = Number(truth?.review_mentions || 0);
    const posts = Number(truth?.review_posts || 0);
    const covered = truth?.review_coverage !== "none";

    panel.innerHTML = "";

    // The verdict label sits on the panel, not in a footnote.
    const verdict = document.createElement("div");
    verdict.className = `radar-verdict radar-verdict-${judged.verdict.replace(/\s+/g, "-")}`;
    const verdictTag = document.createElement("span");
    verdictTag.className = "radar-verdict-tag";
    verdictTag.textContent = judged.verdict;
    verdict.append(verdictTag);
    if (judged.reason) {
      const verdictReason = document.createElement("p");
      verdictReason.className = "radar-verdict-reason";
      verdictReason.textContent = judged.reason;
      verdict.append(verdictReason);
    }
    if (judged.would_need) {
      const verdictNeed = document.createElement("p");
      verdictNeed.className = "radar-verdict-need";
      verdictNeed.textContent = `Would need: ${judged.would_need}`;
      verdict.append(verdictNeed);
    }
    panel.append(verdict);

    const gap = document.createElement("p");
    gap.className = "radar-lead";
    gap.textContent = covered
      ? `${brand}: ${citedAnswers} answers cite it · ${mentions} comments name it · ${posts} product pages in the corpus.`
      : `${brand}: ${citedAnswers} answers cite it · no review coverage in ${corpus.toLocaleString("en-US")} published comments.`;
    panel.append(gap);

    const note = document.createElement("p");
    note.className = "radar-note";
    note.textContent = covered
      ? "The comments below name the brand in their text. The comments on its product pages are counted separately, so the two readings never add up to a wrong total. Corpus captured "
        + `${result.corpus_captured_at || "2026-08-15"}.`
      : "The corpus holds no user comment for this brand, so it is marked no coverage rather than a measured zero. The number above is a gap in the corpus, not a finding about the brand.";
    panel.append(note);

    if (!covered || !result.evidence || !result.evidence.length) {
      const none = document.createElement("p");
      none.className = "radar-none";
      none.textContent = covered
        ? "No comment to show for this brand."
        : `No comment names ${brand}, and the corpus holds no product page of it.`;
      panel.append(none);
      return;
    }

    const list = document.createElement("ul");
    list.className = "radar-reviews";
    for (const row of result.evidence) {
      const item = document.createElement("li");
      const platform = document.createElement("strong");
      platform.textContent = `${row.platform_label || row.platform}${row.comment_date ? " · " + row.comment_date : ""}`;
      item.append(platform);
      const comment = document.createElement("p");
      comment.textContent = row.comment || "";
      item.append(comment);
      const post = document.createElement("a");
      post.href = row.post_url;
      post.target = "_blank";
      post.rel = "noreferrer noopener";
      post.textContent = row.post_title ? row.post_title.slice(0, 60) : "the original post";
      item.append(post);
      list.append(item);
    }
    panel.append(list);
  } catch (error) {
    panel.innerHTML = "";
    const failed = document.createElement("p");
    failed.className = "radar-note";
    failed.textContent = `The review corpus could not be read: ${error.message}`;
    panel.append(failed);
  }
}

/** Load the snapshot, render the page and start the assistant. */
async function main() {
  const toggle = document.querySelector("#lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      view.lang = view.lang === "en" ? "zh" : "en";
      applyLanguage();
    });
  }
  document.querySelector("#matrix-brand")?.addEventListener("change", renderMatrix);
  document.querySelector("#matrix-model")?.addEventListener("change", renderMatrix);
  document.querySelector("#matrix-reset")?.addEventListener("click", () => {
    const brandSelect = document.querySelector("#matrix-brand");
    const modelSelect = document.querySelector("#matrix-model");
    if (brandSelect) {
      brandSelect.value = "";
    }
    if (modelSelect) {
      modelSelect.value = "";
    }
    renderMatrix();
  });
  try {
    await radar.load();
    renderFilters();
    applyLanguage();
    await renderDetail();
  } catch (error) {
    console.error("Could not load the snapshot", error);
    const stats = document.querySelector("#trust-stats");
    if (stats) {
      stats.innerHTML = `<p class="loading">Could not load the snapshot from data/: ${error.message}</p>`;
    }
  }
  await AssistantMount.start();
}

// Boot only in a page that has the assistant section. The action bridge loads this
// module in a frame without a page, and must not boot a second runtime there.
if (typeof window !== "undefined" && document.getElementById("agent-app")) {
  await main();
}
