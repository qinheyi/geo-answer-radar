// GEO Answer Radar — data layer.
//
// Pure data access: it loads the published snapshot and answers reads about it.
// No DOM, no assistant, no network beyond the site's own data/ folder. The page
// script, the page actions and the action bridge all use this module, so the
// numbers on the page and the numbers the agent reports come from one place.
//
// Every figure comes from the files in data/. Nothing here is simulated.

// The snapshot files, resolved against this module's own address. fetch() resolves a
// relative path against the document, and the action bridge loads this module in a
// frame whose document is /bridge/action-bridge.html, so a document-relative path
// would look for /bridge/data/... instead of /data/...
const DATA = {
  meta: new URL("./data/meta.json", import.meta.url).href,
  matrix: new URL("./data/citation_matrix.json", import.meta.url).href,
  brands: new URL("./data/brands.json", import.meta.url).href,
  answers: new URL("./data/geo_answers.json", import.meta.url).href,
  evidence: new URL("./data/review_evidence.json", import.meta.url).href,
  reviews: new URL("./data/reviews.json", import.meta.url).href,
};

/**
 * Score how close a snapshot question is to the requested wording.
 *
 * @param {string} question The snapshot question.
 * @param {string} needle The requested wording, lower case.
 * @return {number} A score; zero means no match.
 */
export function scoreMatch(question, needle) {
  const haystack = String(question || "").toLowerCase();
  if (!needle) {
    return 0;
  }
  if (haystack === needle) {
    return 10;
  }
  if (haystack.includes(needle) || needle.includes(haystack)) {
    return 5;
  }
  const chars = new Set(needle.split(""));
  let hits = 0;
  for (const char of chars) {
    if (haystack.includes(char)) {
      hits += 1;
    }
  }
  return hits / Math.max(chars.size, 1) >= 0.7 ? 2 : 0;
}

/**
 * Score a snapshot question against the requested wording.
 *
 * A question is scored on its own text and on its aliases: the everyday wording the
 * question was asked with, kept in the snapshot next to the question. "肌酸一天吃多少"
 * and "肌酸每日摄入量" are the same question, and the snapshot records both.
 *
 * @param {object} question The snapshot question with its aliases.
 * @param {string} needle The requested wording, lower case.
 * @return {number} A score; zero means no match.
 */
export function scoreQuestion(question, needle) {
  const best = Math.max(
    scoreMatch(question.question, needle),
    ...(question.aliases || []).map((alias) => scoreMatch(alias, needle))
  );
  return best;
}

/**
 * The snapshot, and the three reads the agent can call.
 */
export class RadarData {
  /**
   * The loaded snapshot. The two big files load on first use.
   */
  constructor() {
    this.meta = null;
    this.matrix = null;
    this.brands = null;
    this.answers = null;
    this.evidence = null;
    this.reviews = null;
  }

  /**
   * Fetch a JSON file of the snapshot once and keep it.
   *
   * @param {string} url The file address.
   * @return {Promise<object>} The parsed file.
   */
  static async loadJson(url) {
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`${url} -> HTTP ${response.status}`);
    }
    return response.json();
  }

  /**
   * Load the three small files the page needs.
   *
   * @return {Promise<void>} Resolves when the snapshot is ready.
   */
  async load() {
    this.meta = await RadarData.loadJson(DATA.meta);
    this.matrix = await RadarData.loadJson(DATA.matrix);
    this.brands = await RadarData.loadJson(DATA.brands);
  }

  /**
   * Make sure the three small files are loaded.
   *
   * The runtime can call an action before the page finished its own load, so every
   * read asks for the snapshot first.
   *
   * @return {Promise<void>} Resolves when the snapshot is ready.
   */
  async ensureLoaded() {
    if (!this.meta || !this.matrix || !this.brands) {
      await this.load();
    }
  }

  /**
   * Load the answers file on first use: it is the biggest file and the page does not need it.
   *
   * @return {Promise<object>} The answers file.
   */
  async ensureAnswers() {
    if (!this.answers) {
      this.answers = await RadarData.loadJson(DATA.answers);
    }
    return this.answers;
  }

  /**
   * Load the evidence index on first use.
   *
   * @return {Promise<object>} The evidence index.
   */
  async ensureEvidence() {
    if (!this.evidence) {
      this.evidence = await RadarData.loadJson(DATA.evidence);
    }
    return this.evidence;
  }

  /**
   * Load the full published review corpus on first use.
   *
   * @return {Promise<object>} The review corpus.
   */
  async ensureReviews() {
    if (!this.reviews) {
      this.reviews = await RadarData.loadJson(DATA.reviews);
    }
    return this.reviews;
  }

  /**
   * A summary of what the page currently shows.
   *
   * @return {object} The state as plain JSON data.
   */
  getState() {
    return {
      project: "GEO Answer Radar",
      snapshot_at: this.meta?.snapshot_at || "",
      questions: this.meta?.questions || 0,
      models: this.meta?.models || [],
      model_labels: this.meta?.model_labels || {},
      answer_records: this.meta?.answer_records || 0,
      cited_sources: this.meta?.cited_sources || 0,
      source_domains: this.meta?.source_domains || 0,
      review_comments: this.meta?.metrics?.corpus_comments_unique || 0,
      reviewed_posts: this.meta?.metrics?.corpus_distinct_posts || 0,
      citation_entries: this.meta?.metrics?.citation_entries || 0,
      citation_entries_without_link: this.meta?.metrics?.citation_entries_without_link || 0,
      brands: (this.brands?.brands || []).map((brand) => brand.name),
    };
  }

  /**
   * The citation matrix, optionally filtered by brand and by assistant.
   *
   * @param {object} args The validated action arguments.
   * @return {object} The matrix rows, the brand totals and the method.
   */
  getCitationMatrix(args = {}) {
    if (!this.matrix) {
      return { ok: false, reason: "The citation matrix is not loaded yet." };
    }
    const brand = String(args.brand || "").trim();
    const model = String(args.model || "").trim();
    const rows = [];
    for (const row of this.matrix.questions) {
      const cells = row.cells
        .filter((cell) => !model || cell.model === model)
        .map((cell) => {
          const cited = brand
            ? (cell.cited_brands || []).filter((name) => name === brand)
            : (cell.cited_brands || []);
          return {
            model: cell.model,
            model_label: cell.model_label,
            status: cell.status,
            cited_brands: cited,
            source_count: cell.source_count,
            linked_count: cell.linked_count ?? 0,
            without_link_count: cell.source_count - (cell.linked_count ?? 0),
            domain_count: (cell.domains || []).length,
          };
        });
      const hit = cells.some((cell) => (cell.cited_brands || []).length > 0);
      if (brand && !hit) {
        continue;
      }
      rows.push({
        qid: row.qid,
        question: row.question,
        topics: row.topics,
        brand_hit: hit,
        cells,
      });
    }
    const totals = (this.matrix.brand_totals || [])
      .filter((entry) => !brand || entry.name === brand)
      .map((entry) => ({
        brand: entry.name,
        cited_answers: entry.cited_answers,
        cited_entries: entry.cited_entries,
        mentioned_answers: entry.mentioned_answers,
        review_mentions: entry.review_mentions,
        cited_by_model: entry.cited_by_model,
        cited_in_questions: entry.cited_in_questions,
      }));
    return {
      ok: true,
      snapshot_at: this.matrix.meta?.snapshot_at || "",
      method: this.matrix.meta?.method || "",
      filter: { brand: brand || null, model: model || null },
      questions: rows,
      brand_totals: totals,
    };
  }

  /**
   * How the AI assistants answered one question, and what they cited.
   *
   * @param {object} args The validated action arguments.
   * @return {object} One entry per assistant that answered.
   */
  getGeoAnswers(args = {}) {
    const question = String(args.question || "").trim();
    const model = String(args.model || "").trim();
    const limit = Math.min(Math.max(Number(args.limit) || 5, 1), 22);
    if (!question) {
      return { ok: false, reason: "Give the question to look up, for example 肌酸一天吃多少." };
    }
    if (!this.answers) {
      return { ok: false, reason: "The answer file is not loaded yet." };
    }
    const needle = question.toLowerCase();
    const matches = this.answers.questions
      .map((item) => ({
        item,
        score: scoreQuestion(item, needle) + (item.qid.toLowerCase() === needle ? 5 : 0),
      }))
      .filter((entry) => entry.score > 0)
      .sort((left, right) => right.score - left.score)
      .slice(0, limit);
    if (!matches.length) {
      return {
        ok: true,
        found: false,
        snapshot_at: this.answers.meta?.snapshot_at || "",
        available_questions: this.answers.questions.map((item) => item.question),
        message: "No snapshot question matches that wording. Use one of the available questions.",
      };
    }
    const answers = [];
    for (const match of matches) {
      const records = this.answers.answers.filter(
        (record) => record.qid === match.item.qid && (!model || record.model === model)
      );
      for (const record of records) {
        // The counts are read from the citation matrix cell of the same
        // (question, assistant) pair, not recomputed here. The transcript shows six
        // sources for a reason of space, but a list truncated for display must never
        // change a published number, and the cell is where those numbers live.
        const cell = this.matrixCell(record.qid, record.model);
        const domains = cell
          ? [...(cell.domains || [])]
          : [...new Set(record.sources.map((source) => source.domain).filter(Boolean))];
        const linked = cell
          ? (cell.linked_count ?? record.sources.filter((source) => source.url).length)
          : record.sources.filter((source) => source.url).length;
        // The source count is the cell's too. The cell is the published place where
        // a (question, assistant) pair keeps its counts, so the transcript reads the
        // same number the matrix publishes, and the title-only count is that cell's
        // own difference rather than a count of this page's own.
        const sourceCount = cell
          ? (cell.source_count ?? record.sources.length)
          : record.sources.length;
        answers.push({
          qid: record.qid,
          question: record.question,
          assistant: record.model_label,
          model: record.model,
          answer_excerpt: record.answer_excerpt,
          cited_brands: record.cited_brands,
          mentioned_brands: record.mentioned_brands,
          source_count: sourceCount,
          linked_count: linked,
          without_link_count: sourceCount - linked,
          domain_count: domains.length,
          domains,
          sources: record.sources.slice(0, 6).map((source) => ({
            title: source.title.slice(0, 120),
            domain: source.domain,
            url: source.url,
            source_site: source.source_site || "",
          })),
          provenance: record.provenance,
        });
      }
    }
    // The comparison comes first: a reader, and the runtime's mock truncation, both
    // need the per assistant picture before the full records.
    const comparison = answers.map((answer) => ({
      model: answer.model,
      model_label: answer.assistant,
      cited_brands: answer.cited_brands,
      mentioned_brands: answer.mentioned_brands,
      source_count: answer.source_count,
      linked_count: answer.linked_count,
      without_link_count: answer.without_link_count,
      domain_count: answer.domain_count,
      domains: answer.domains,
    }));
    const withBrands = comparison.filter((row) => row.cited_brands.length);
    const headline = withBrands.length
      ? `${withBrands.length} of ${comparison.length} assistants cited a brand: `
        + withBrands.map((row) => `${row.model_label} cited ${row.cited_brands.length} (${row.cited_brands.join(", ")})`).join("; ")
        + ". "
        + comparison.filter((row) => !row.cited_brands.length).map((row) => row.model_label).join(", ")
        + " cited none."
      : `None of the ${comparison.length} assistants cited a brand.`;
    return {
      ok: true,
      found: true,
      headline,
      comparison,
      snapshot_at: this.answers.meta?.snapshot_at || "",
      matched_questions: matches.map((entry) => ({ qid: entry.item.qid, question: entry.item.question })),
      answers,
    };
  }

  /**
   * The real user reviews that back a question.
   *
   * The corpus is published in full in data/reviews.json; the evidence index only
   * holds the ids of the comments that match each question, so no comment is
   * published twice and the counts stay unambiguous.
   *
   * @param {object} args The validated action arguments.
   * @return {object} The matching comments with their provenance.
   */
  /**
   * The citation matrix cell of one (question, assistant) pair, when it is loaded.
   *
   * The cell carries the published counts of that pair: how many sources, how many of
   * them carry a link, and which domains they came from. Reading them from the cell
   * keeps one number per concept, whatever the transcript happens to display.
   *
   * @param {string} qid The question id.
   * @param {string} model The assistant id.
   * @return {object|null} The cell, or null when the matrix is not loaded.
   */
  matrixCell(qid, model) {
    if (!this.matrix) {
      return null;
    }
    const row = this.matrix.questions.find((item) => item.qid === qid);
    if (!row) {
      return null;
    }
    return row.cells.find((cell) => cell.model === model) || null;
  }

  getReviewEvidence(args = {}) {
    const question = String(args.question || "").trim();
    const keyword = String(args.keyword || "").trim();
    const brand = String(args.brand || "").trim();
    const platform = String(args.platform || "").trim();
    const limit = Math.min(Math.max(Number(args.limit) || 8, 1), 25);
    if (!this.reviews || !this.evidence) {
      return { ok: false, reason: "The review corpus is not loaded yet." };
    }
    const needle = (question || keyword).toLowerCase();
    let buckets = [];
    if (question) {
      buckets = this.evidence.questions.filter(
        (entry) => scoreQuestion(entry, needle) > 0 || entry.qid.toLowerCase() === needle
      );
    }
    if (!buckets.length && keyword) {
      buckets = this.evidence.questions.filter((entry) =>
        entry.topics.some((topic) => topic.includes(keyword.toLowerCase()))
      );
    }
    const ids = new Set();
    for (const bucket of buckets) {
      for (const id of bucket.comment_ids) {
        ids.add(id);
      }
    }
    const brandIndex = this.evidence.brands?.[brand];
    const brandCommentIds = new Set(brandIndex?.comment_ids || []);
    const brandPostIds = new Set(brandIndex?.post_ids || []);
    const records = this.reviews.reviews.filter((row) => {
      if (platform && row.platform !== platform) {
        return false;
      }
      if (brand) {
        // A brand reading has two parts and they are never mixed: comments that name
        // the brand, and comments on a product page of that brand.
        if (!brandCommentIds.has(row.id) && !brandPostIds.has(row.id)) {
          return false;
        }
        return true;
      }
      if (keyword && !question) {
        return row.comment.toLowerCase().includes(keyword.toLowerCase())
          || row.post_title.toLowerCase().includes(keyword.toLowerCase());
      }
      return ids.has(row.id);
    });
    const evidence = records.slice(0, limit).map((row) => ({
      qid: buckets.find((bucket) => bucket.comment_ids.includes(row.id))?.qid || "",
      question: buckets.find((bucket) => bucket.comment_ids.includes(row.id))?.question || "",
      platform: row.platform,
      platform_label: row.platform_label,
      post_title: row.post_title.slice(0, 120),
      post_url: row.post_url,
      post_date: row.post_date,
      comment_date: row.comment_date,
      comment: row.comment.slice(0, 240),
      comment_brands: row.comment_brands,
      post_brands: row.post_brands,
    }));
    return {
      ok: true,
      corpus_captured_at: this.reviews.meta?.corpus_captured_at || "",
      corpus_comments: this.reviews.meta?.comments || 0,
      corpus_documents: this.reviews.meta?.documents || 0,
      matched_questions: buckets.map((entry) => entry.qid),
      matching_comments: records.length,
      brand: brand || null,
      brand_readings: brand
        ? {
          comments_naming_the_brand: brandIndex?.comment_ids?.length || 0,
          comments_on_the_brands_products: brandIndex?.post_ids?.length || 0,
          coverage: (brandIndex?.comment_ids?.length || brandIndex?.post_ids?.length)
            ? "covered" : "none",
        }
        : null,
      evidence,
    };
  }
}

/**
 * The one snapshot instance of this document.
 *
 * The page script and the page actions both import this module by the same url, so
 * they share one instance and one copy of the loaded snapshot. The page actions must
 * not import the page script instead: the page script waits for the runtime to boot,
 * and the runtime loads the page actions while it boots, so that pair would wait for
 * each other and the chat would never mount.
 */
export const radar = new RadarData();
