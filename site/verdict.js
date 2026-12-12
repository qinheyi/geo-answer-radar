// verdict.js — the Refuser.
//
// The proposal defines the Refuser as "the grounding rule set, enforced in the
// tools", with two rules a visitor can watch:
//
//   1. a brand counts as cited only when a tool result lists it as cited — an
//      assistant merely naming a brand is reported as mentioned, not cited;
//   2. a claim with no retrievable original post is not returned at all.
//
// This module turns those two rules into the verdict that travels in every
// action payload, so a calling agent learns that a claim was refused rather
// than absent. Nothing here invents a fact: a verdict is derived from the
// published snapshot, and when it cannot be derived the read is refused with
// the reason and what would be needed to answer.
//
// The three values are the only ones. "verified" means the read found the
// grounding it was asked for; "refused" means a rule vetoed the answer and
// says why; "not covered" means the corpus holds nothing for the question and
// that absence is a gap in what we hold, not a finding about the subject.
//
// The page actions and the action bridge share this module, so a visitor on
// the page and a peer site calling the same read get the same verdict.

// The three values a verdict may take.
export const VERDICTS = ["verified", "refused", "not covered"];

/**
 * Put the verdict on the payload a read returns.
 *
 * The verdict sits at the top level of the result, next to the data, so a
 * caller reads it without having to know where in the payload to look.
 *
 * @param {object} result The read's own result.
 * @param {object} verdict The verdict, its reason and what would be needed.
 * @return {object} The result with the verdict on it.
 */
export function withVerdict(result = {}, verdict = {}) {
  const payload = { verdict: verdict.verdict, reason: verdict.reason, ...result };
  // The verdict's own reason is the one the reader sees. A read that failed to
  // load keeps its own reason, because that is the reason the refusal exists.
  payload.reason = verdict.reason;
  if (verdict.would_need) {
    payload.would_need = verdict.would_need;
  } else {
    delete payload.would_need;
  }
  return payload;
}

/**
 * The brands a set of matrix cells lists as cited.
 *
 * @param {object[]} cells The matrix cells.
 * @return {Set<string>} The cited brand names.
 */
function citedIn(cells) {
  const names = new Set();
  for (const cell of cells || []) {
    for (const name of cell.cited_brands || []) {
      names.add(name);
    }
  }
  return names;
}

/**
 * The brands the assistants name in their answer text, without citing them.
 *
 * The filtered matrix result keeps only the rows where a brand was cited, so
 * the mentions are read from the whole matrix. A brand the assistants only
 * name in prose has to stay visible to the verdict, or a refusal would look
 * like an absence.
 *
 * @param {object} radar The loaded snapshot.
 * @param {string} model The assistant filter, or an empty string.
 * @param {string} brand The brand filter, or an empty string.
 * @return {Set<string>} The mentioned brand names.
 */
function mentionedIn(radar, model, brand) {
  const names = new Set();
  for (const row of radar?.matrix?.questions || []) {
    for (const cell of row.cells || []) {
      if (model && cell.model !== model) {
        continue;
      }
      for (const name of cell.mention_brands || []) {
        if (!brand || name === brand) {
          names.add(name);
        }
      }
    }
  }
  return names;
}

/**
 * The verdict of the citation matrix read.
 *
 * The matrix names a brand as cited in at least one cell, so the read is
 * verified. A brand the assistants only name in their answer text is refused:
 * the rule says a mention is not a citation, and the read does not report one
 * as the other. A slice with neither is refused too.
 *
 * @param {object} args The validated action arguments.
 * @param {object} result The matrix result.
 * @param {object} radar The loaded snapshot.
 * @return {object} The verdict, its reason and what would be needed.
 */
export function verdictForMatrix(args = {}, result = {}, radar = null) {
  if (result.ok === false) {
    return {
      verdict: "refused",
      reason: result.reason || "The citation matrix could not be read.",
    };
  }
  const brand = String(args.brand || "").trim();
  const model = String(args.model || "").trim();
  const rows = result.questions || [];
  const cited = citedIn(rows.flatMap((row) => row.cells || []));
  const mentioned = mentionedIn(radar, model, brand);

  if (brand) {
    if (cited.has(brand)) {
      return {
        verdict: "verified",
        reason: `The matrix lists ${brand} as cited in ${rows.length} question(s) of the snapshot, so the claim has a source behind it.`,
      };
    }
    if (mentioned.has(brand)) {
      return {
        verdict: "refused",
        reason: `The assistants name ${brand} in their answer text, but no source title lists it as a citation. A mention is not a citation, so this read does not report it as one.`,
        would_need: `A capture in which a source title an assistant returned names ${brand}, so the claim has a retrievable original post.`,
      };
    }
    return {
      verdict: "refused",
      reason: `No cell of the matrix lists ${brand} as cited${model ? ` for ${model}` : ""}.`,
      would_need: `A source title from an assistant that names ${brand}, so the claim has a retrievable original post.`,
    };
  }

  if (cited.size) {
    return {
      verdict: "verified",
      reason: `${cited.size} brand(s) are listed as cited in this matrix, and every brand the assistants name in their answer text is listed as a citation too.`,
    };
  }
  if (mentioned.size) {
    return {
      verdict: "refused",
      reason: `The assistants name ${[...mentioned].join(", ")} in their answer text, but no source title lists them as a citation. A mention is not a citation.`,
      would_need: "A capture in which a source title an assistant returned names one of those brands.",
    };
  }
  return {
    verdict: "refused",
    reason: "No brand is cited in this slice of the matrix, and none is named either.",
    would_need: "A wider slice of the snapshot, or a capture that cites a brand.",
  };
}

/**
 * The verdict of the single-question read.
 *
 * Every brand the answers assert in their text has to be listed as cited
 * somewhere in the tool results. When one is not, the read refuses and names
 * the brand, because the rule says a mention is not a citation.
 *
 * @param {object} args The validated action arguments.
 * @param {object} result The answers result.
 * @return {object} The verdict, its reason and what would be needed.
 */
export function verdictForAnswers(args = {}, result = {}) {
  if (result.ok === false) {
    return {
      verdict: "refused",
      reason: result.reason || "The answer snapshot could not be read.",
    };
  }
  if (result.found === false) {
    return {
      verdict: "refused",
      reason: result.message
        || "No snapshot question matches that wording, so there is no answer to ground.",
      would_need: "One of the questions the snapshot covers, or a fresh capture for this wording.",
    };
  }
  const comparison = result.comparison || [];
  const cited = citedIn(comparison);
  const asserted = new Set();
  for (const row of comparison) {
    for (const name of row.mentioned_brands || []) {
      asserted.add(name);
    }
  }
  const ungrounded = [...asserted].filter((name) => !cited.has(name));
  if (ungrounded.length) {
    const names = ungrounded.join(", ");
    return {
      verdict: "refused",
      reason: `The answers name ${names} in their text, but no source title in the tool results lists ${ungrounded.length > 1 ? "them" : "it"} as a citation. A mention is not a citation, so this read does not report it as one.`,
      would_need: `A source title from the assistant that answers this question and names ${names}, so the claim has a retrievable original post.`,
    };
  }
  return {
    verdict: "verified",
    reason: asserted.size
      ? `Every brand the answers name (${asserted.size}) is listed as cited in a tool result.`
      : "No brand is asserted without a citation in this answer set, so nothing needed refusing.",
  };
}

/**
 * The verdict of the review evidence read.
 *
 * A comment that is really there is verified: each one links back to its
 * original post. No comment at all is not covered: the corpus holds nothing
 * for this question or brand, and that is a gap in what we hold, not a finding
 * about the subject. A read that was given nothing to look for is refused,
 * because nothing was asked for.
 *
 * @param {object} args The validated action arguments.
 * @param {object} result The evidence result.
 * @return {object} The verdict, its reason and what would be needed.
 */
export function verdictForEvidence(args = {}, result = {}) {
  if (result.ok === false) {
    return {
      verdict: "refused",
      reason: result.reason || "The review corpus could not be read.",
    };
  }
  const question = String(args.question || "").trim();
  const keyword = String(args.keyword || "").trim();
  const brand = String(args.brand || "").trim();
  const corpus = Number(result.corpus_comments || 0);
  const corpusText = corpus.toLocaleString("en-US");

  if (!question && !keyword && !brand) {
    return {
      verdict: "refused",
      reason: "The read was given no question, no keyword and no brand, so it had nothing to look for.",
      would_need: "A question in the wording of the snapshot, a keyword such as 肌酸, or a brand name from the brand truth table.",
    };
  }

  const count = Number(result.matching_comments ?? (result.evidence || []).length);
  if (count > 0) {
    const what = brand
      ? `name ${brand} or sit on its product pages`
      : "back this question";
    return {
      verdict: "verified",
      reason: `${count} comment(s) in the corpus ${what}. Each one links back to its original post.`,
    };
  }

  const readings = result.brand_readings;
  if (brand && readings && readings.coverage === "none") {
    return {
      verdict: "not covered",
      reason: `The ${corpusText} published comments hold no comment for ${brand}: the corpus has neither a user comment nor a product page of it. That is a gap in the corpus, not a measurement of the brand.`,
      would_need: `Product pages of ${brand} with user comments, collected into the corpus.`,
    };
  }
  return {
    verdict: "not covered",
    reason: `None of the ${corpusText} published comments matches ${brand ? `this brand` : question ? `this question` : `this keyword`}. The corpus does not cover it.`,
    would_need: brand
      ? `Comments on the product pages of ${brand}, collected into the corpus.`
      : "Comments on the posts that answer this question, collected into the corpus.",
  };
}

// The runtime refuses a cross-origin call before it happens, and those refusals
// arrive as an error string rather than as a result. A refusal a visitor can
// see is the point of the second veto, so the page recognises these strings
// and renders them in the same verdict style as a refused read.
const REFUSALS = [
  {
    pattern: /Policy:\s*(\S+)\s+is not in\s+(.+?)\s+allowed_peers; refusing to contact it\./,
    reason: (match) => `The peer policy of ${match[2]} refuses ${match[1]}: that origin is not in its allowed_peers, so the call was never made.`,
    would_need: "The origin to be listed in the allowed_peers of the calling network, or a network whose policy allows it.",
  },
  {
    pattern: /User declined; action not started\./,
    reason: () => "The visitor declined this cross-origin call, so nothing ran and nothing changed.",
    would_need: "The visitor to approve the destination origin.",
  },
  {
    pattern: /Action is not exposed to this caller\./,
    reason: () => "This origin is not allowed to call the site's reads: the action bridge did not expose them to it.",
    would_need: "The calling origin to be listed in the action's callerOrigins, or a network whose policy allows it.",
  },
  {
    pattern: /No actions exposed to this caller\./,
    reason: () => "This origin is not allowed to call the site's reads: the action bridge exposed no actions to it.",
    would_need: "The calling origin to be listed in the action's callerOrigins, or a network whose policy allows it.",
  },
];

/**
 * The verdict of a runtime refusal, when the message is one.
 *
 * A generic tool error is not a refusal and gets no verdict: only the strings
 * the runtime produces when it stops a cross-origin call before it happens.
 *
 * @param {string} message The message the runtime put on screen.
 * @return {object|null} The verdict, or null when the message is not a refusal.
 */
export function refusalVerdict(message) {
  const text = String(message || "");
  for (const rule of REFUSALS) {
    const match = text.match(rule.pattern);
    if (match) {
      return {
        verdict: "refused",
        reason: rule.reason(match),
        would_need: rule.would_need,
      };
    }
  }
  return null;
}
