// The actions this site shares with other agent sites, through its action bridge.
//
// The build names this file in bridge/agent-manifest.json. When another site's assistant
// calls this site, the bridge loads it in a hidden frame on this site's origin, which has
// no page. Only the names in the manifest's "actions.agentTools" reach a partner's agents.
//
// This module imports the data layer, not the page script: the page script boots the
// assistant runtime, and the bridge frame must not boot a second runtime.
import { RadarData } from "../radar-data.js";
import { withVerdict, verdictForMatrix, verdictForAnswers, verdictForEvidence } from "../verdict.js";

/**
 * Shares this site's reads with the partner sites that call its network.
 *
 * A partner's agent calls them from the partner's page. Each read runs here, in a hidden
 * frame on this site's origin, with this site's own code. Nothing here can see the page or
 * what one visitor did on it, and nothing here writes anything.
 */
class BridgeActions {
  /**
   * Every site on the web. These reads return only what the public page shows: the
   * published snapshot, which anyone can download from data/. They never return a
   * visitor's own data, and they change nothing, so every site may call them.
   */
  static EVERY_SITE = ["*"];

  /**
   * The snapshot instance used inside the bridge frame.
   */
  static radar = new RadarData();

  /**
   * Register the shared reads.
   *
   * @param {object} actions The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.citationMatrixAction());
    actions.register(BridgeActions.geoAnswersAction());
    actions.register(BridgeActions.reviewEvidenceAction());
  }

  /**
   * Describe the shared read of the citation matrix.
   *
   * @return {object} The action definition.
   */
  static citationMatrixAction() {
    return {
      name: "get_citation_matrix",
      description:
        "Read the citation matrix of the published snapshot: for every consumer question, which brands each AI assistant cited, how many sources it used, and which source domains it drew on. Call it first for questions of the form \"who gets cited\", \"which brand wins for X\", or \"compare assistants on X\". It also returns the brand totals across the snapshot.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
      execute: async (args) => {
        await BridgeActions.radar.load();
        const result = BridgeActions.radar.getCitationMatrix(args);
        // The Refuser: the same verdict the page's own read returns, so a peer
        // site learns that a claim was refused rather than absent.
        return withVerdict(result, verdictForMatrix(args, result, BridgeActions.radar));
      },
    };
  }

  /**
   * Describe the shared read of how the assistants answered a question.
   *
   * @return {object} The action definition.
   */
  static geoAnswersAction() {
    return {
      name: "get_geo_answers",
      description:
        "Read how the AI assistants answered one product question in the published snapshot: the answer excerpt, the brands they cited, the sources they cited with domain and url, and the provenance of each record (assistant, capture date, original post). Call it for a single question such as \"肌酸一天吃多少\". If no question matches, the result lists the questions the snapshot covers.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
      execute: async (args) => {
        await BridgeActions.radar.load();
        await BridgeActions.radar.ensureAnswers();
        const result = BridgeActions.radar.getGeoAnswers(args);
        return withVerdict(result, verdictForAnswers(args, result));
      },
    };
  }

  /**
   * Describe the shared read of the real user reviews.
   *
   * @return {object} The action definition.
   */
  static reviewEvidenceAction() {
    return {
      name: "get_review_evidence",
      description:
        "Read the real user reviews from the five-platform review corpus that back a question: the comment text, the platform it was written on, the post it belongs to with its url and date. Call it after website_get_geo_answers to show what real buyers actually said, and to check an answer against user experience. Give it a question to get the reviews behind that question, or a brand to get the reviews of that brand, with two separate readings: comments that name the brand, and comments on a product page of that brand. A brand with no review in the corpus comes back as no coverage, not as zero. The text is desensitized: no nicknames, no order numbers, dates only.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
            description: "Optional brand name, exactly as it appears in the brand truth table, for example 康比特 or 湃力维. Returns the reviews that name the brand and the reviews of that brand's products, counted apart.",
          },
          platform: {
            type: "string",
            description: "Optional platform filter: taobao, jd, xhs, zhihu or smzdm.",
          },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 25,
            description: "How many reviews to return. Default 8.",
          },
        },
      },
      execute: async (args) => {
        await BridgeActions.radar.load();
        await BridgeActions.radar.ensureEvidence();
        // The corpus itself has to be loaded as well: the evidence index holds only
        // the comment ids, and getReviewEvidence reads the comment text from the
        // corpus. Without this line the read refuses every call with
        // "The review corpus is not loaded yet."
        await BridgeActions.radar.ensureReviews();
        const result = BridgeActions.radar.getReviewEvidence(args);
        return withVerdict(result, verdictForEvidence(args, result));
      },
    };
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
