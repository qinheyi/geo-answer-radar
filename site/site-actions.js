// Registers GEO Answer Radar's operations with the agent runtime.
//
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// All three actions are read-only. They read the published snapshot in data/ and
// never write, never fetch a platform and never send anything anywhere.
//
// The data module is imported by the same url the page script imports it from, so the
// assistant and the page share one copy of the loaded snapshot. The page script
// itself is not imported here: it waits for the runtime to boot, and the runtime
// loads this module while it boots, so that pair would wait for each other.
import { radar } from "./radar-data.js";
import { withVerdict, verdictForMatrix, verdictForAnswers, verdictForEvidence } from "./verdict.js";

/**
 * Describes the site's operations as actions the agents can call.
 *
 * Each action wraps a function the page already uses, so the assistant and the
 * manual UI share one set of rules. The runtime validates arguments against
 * inputSchema before execute runs, and asks the visitor to confirm "irreversible"
 * actions first. This site has no irreversible action.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * @param {object} actions The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    // The order is the order the model sees the tools in, and the order the runtime's
    // browser mock tries them in: the first one answers a single question, which is
    // what a visitor asks most.
    actions.register(SiteActions.geoAnswersAction());
    actions.register(SiteActions.citationMatrixAction());
    actions.register(SiteActions.reviewEvidenceAction());
  }

  /**
   * Describe the read that returns the citation matrix.
   *
   * @return {object} The action definition.
   */
  static citationMatrixAction() {
    return {
      name: "get_citation_matrix",
      description:
        "Read the citation matrix of the published snapshot: for every consumer question, which brands each AI assistant cited, how many sources it used, and which source domains it drew on. Call it first for questions of the form \"who gets cited\", \"which brand wins for X\", or \"compare assistants on X\". It also returns the brand totals across the snapshot.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          brand: {
            type: "string",
            description:
              "Optional brand name, exactly as it appears in the matrix, for example ON 奥普帝蒙. Only questions where that brand was cited are returned.",
          },
          model: {
            type: "string",
            description:
              "Optional assistant id to narrow the matrix: doubao, yuanbao, qianwen, wenxin or deepseek.",
          },
        },
      },
      execute: (args) => run("get_citation_matrix", args, async (input) => {
        await radar.ensureLoaded();
        const result = radar.getCitationMatrix(input);
        // The Refuser: the verdict travels with the data, so a caller learns
        // that a claim was refused rather than absent.
        return withVerdict(result, verdictForMatrix(input, result, radar));
      }),
    };
  }

  /**
   * Describe the read that returns how the assistants answered a question.
   *
   * @return {object} The action definition.
   */
  static geoAnswersAction() {
    return {
      name: "get_geo_answers",
      description:
        "Read how the AI assistants answered one product question in the published snapshot: the answer excerpt, the brands they cited, the sources they cited with domain and url, and the provenance of each record (assistant, capture date, original post). Call it for a single question such as \"肌酸一天吃多少\". If no question matches, the result lists the questions the snapshot covers.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["question"],
        properties: {
          question: {
            type: "string",
            minLength: 1,
            maxLength: 120,
            description: "The consumer question to look up, in the wording of the snapshot.",
          },
          model: {
            type: "string",
            description:
              "Optional assistant id: doubao, yuanbao, qianwen, wenxin or deepseek. Leave it out for every assistant.",
          },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 22,
            description: "How many matching questions to return. Default 5.",
          },
        },
      },
      execute: (args) => run("get_geo_answers", args, async (input) => {
        await radar.ensureLoaded();
        await radar.ensureAnswers();
        const result = radar.getGeoAnswers(input);
        return withVerdict(result, verdictForAnswers(input, result));
      }),
    };
  }

  /**
   * Describe the read that returns the real user reviews behind a question.
   *
   * @return {object} The action definition.
   */
  static reviewEvidenceAction() {
    return {
      name: "get_review_evidence",
      description:
        "Read the real user reviews from the five-platform review corpus: the comment text, the platform it was written on, the post it belongs to with its url and date. Call it after website_get_geo_answers to show what real buyers actually said, and to check an answer against user experience. Give it a question to get the reviews behind that question, or a brand to get the reviews of that brand, with two separate readings: comments that name the brand, and comments on a product page of that brand. A brand with no review in the corpus comes back as no coverage, not as zero. The text is desensitized: no nicknames, no order numbers, dates only.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          question: {
            type: "string",
            maxLength: 120,
            description: "The consumer question whose reviews are wanted, in the wording of the snapshot.",
          },
          keyword: {
            type: "string",
            maxLength: 60,
            description:
              "Optional keyword to narrow the reviews, such as 肌酸, 空腹 or 长痘. Use it when no question matches.",
          },
          brand: {
            type: "string",
            maxLength: 40,
            description:
              "Optional brand name, exactly as it appears in the brand truth table, for example 康比特 or 湃力维. Returns the reviews that name the brand and the reviews of that brand's products, counted apart.",
          },
          platform: {
            type: "string",
            description:
              "Optional platform filter: taobao, jd, xhs, zhihu or smzdm.",
          },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 25,
            description: "How many reviews to return. Default 8.",
          },
        },
      },
      execute: (args) => run("get_review_evidence", args, async (input) => {
        await radar.ensureLoaded();
        await radar.ensureEvidence();
        await radar.ensureReviews();
        const result = radar.getReviewEvidence(input);
        return withVerdict(result, verdictForEvidence(input, result));
      }),
    };
  }
}

/**
 * The tool calls this page made, newest last.
 *
 * The runtime writes a tool result into the transcript as raw JSON. The transcript
 * renderer needs the structured result to draw a readable card, so each action
 * records its result here as well. The trace holds only the page's own results.
 */
const trace = [];
if (typeof globalThis !== "undefined") {
  globalThis.__radarTrace = trace;
}

/**
 * Run an action, record its result for the transcript renderer and return it.
 *
 * @param {string} tool The action name.
 * @param {object} args The validated arguments.
 * @param {Function} run The action implementation.
 * @return {Promise<object>} The action result.
 */
async function run(tool, args, run_) {
  const result = await run_(args);
  trace.push({ tool, args: args || {}, result });
  if (trace.length > 20) {
    trace.shift();
  }
  return result;
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
