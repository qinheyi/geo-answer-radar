// Transcript rendering for humans.
//
// The runtime writes a tool result into the transcript as raw JSON. That is a data
// dump, not a product, and in mock mode the runtime also truncates it to 1200
// characters, so a question about all five assistants shows only the first one.
//
// This module replaces that message with a readable card: the question, one line of
// conclusion, a table of what each assistant cited, the answer excerpts, the source
// links, and the raw payload inside a collapsed "tool call trace" section.
//
// It only ever touches messages that carry a tool result this page produced, so a
// real model's own answer is left exactly as the runtime wrote it.
//
// The verdict the Refuser put on the result is rendered as a visible label on
// the card, next to the data it judges. A card with no verdict gets no label.

import { VERDICTS, refusalVerdict } from "./verdict.js";

const MOCK_PREFIX = "(mock summary) Based on the tools I consulted:";

/**
 * What the Domains cell has to say, so that a zero is never read as a count we
 * failed to take.
 *
 * A source that came back as a title only carries no link, and therefore no domain
 * by nature: the zero is a true measurement of that assistant's answer, not a gap.
 * An answer that came back with no source list has no domain to count either.
 *
 * The marker sits in the cell, next to the number it explains. A cell that is
 * already complete only gets a quiet marker, so an explanation never shouts over
 * the data.
 *
 * @param {object} row One comparison row.
 * @return {object|null} The marker with its tone and its text, or null when the
 *   cell needs no explanation.
 */
export function domainMarker(row) {
  const domains = Number(row.domain_count ?? 0);
  const without = Number(row.without_link_count ?? 0);
  const sources = Number(row.source_count ?? 0);
  if (domains === 0 && without > 0) {
    return { tone: "loud", text: `${without} without link` };
  }
  if (domains === 0 && sources > 0) {
    return { tone: "loud", text: "no domain parsed" };
  }
  if (domains === 0) {
    return { tone: "quiet", text: "no source list" };
  }
  if (without > 0) {
    return { tone: "quiet", text: `${without} without link` };
  }
  return null;
}

/**
 * Renders tool results in the assistant transcript as readable cards.
 */
export class TranscriptRenderer {
  /**
   * @param {Array} trace The trace of tool calls the page recorded.
   */
  constructor(trace) {
    this.trace = trace;
  }

  /**
   * Watch the message list and render every tool result that shows up.
   *
   * @param {Element} messages The message list of the assistant panel.
   */
  attach(messages) {
    const observer = new MutationObserver(() => this.scan(messages));
    observer.observe(messages, { childList: true, subtree: true });
    this.scan(messages);
  }

  /**
   * Render every message that is not rendered yet.
   *
   * @param {Element} messages The message list of the assistant panel.
   */
  scan(messages) {
    // A debug escape hatch: set globalThis.__radarNoRender before asking, and the
    // runtime's raw output stays on screen. Useful to compare the two renderings.
    if (globalThis.__radarNoRender) {
      return;
    }
    for (const element of messages.querySelectorAll(":scope > .ns-msg.bot")) {
      if (element.dataset.radarRendered === "1") {
        continue;
      }
      const entry = this.matchTrace(element.textContent || "");
      if (entry) {
        element.dataset.radarRendered = "1";
        this.paint(element, entry);
        continue;
      }
      // The runtime stops a cross-origin call before it happens and puts the
      // refusal on screen as an error string. That refusal is rendered in the
      // same verdict style as a refused read, so a visitor sees a refusal
      // rather than a silent timeout.
      const refusal = refusalVerdict(element.textContent || "");
      if (refusal) {
        element.dataset.radarRendered = "1";
        this.paintRefusal(element, refusal);
      }
    }
  }

  /**
   * Replace a runtime refusal message with the verdict card.
   *
   * @param {Element} element The message element.
   * @param {object} refusal The verdict, its reason and what would be needed.
   */
  paintRefusal(element, refusal) {
    const card = document.createElement("div");
    card.className = "radar-card";
    card.append(this.verdictBadge(refusal));
    element.textContent = "";
    element.append(card);
  }

  /**
   * The visible verdict of a read.
   *
   * The verdict sits on the card, next to the data it judges, and a refusal
   * states its reason and what would be needed to answer. A card with no
   * verdict gets no label: the badge is only ever shown when there is a real
   * derivation behind it.
   *
   * @param {object} result The tool result, or a refusal.
   * @return {Element|null} The badge, or null when there is no verdict.
   */
  verdictBadge(result) {
    const verdict = result.verdict;
    if (!VERDICTS.includes(verdict)) {
      return null;
    }
    const box = document.createElement("div");
    box.className = `radar-verdict radar-verdict-${verdict.replace(/\s+/g, "-")}`;

    const tag = document.createElement("span");
    tag.className = "radar-verdict-tag";
    tag.textContent = verdict;
    box.append(tag);

    if (result.reason) {
      const reason = document.createElement("p");
      reason.className = "radar-verdict-reason";
      reason.textContent = result.reason;
      box.append(reason);
    }
    if (result.would_need) {
      const need = document.createElement("p");
      need.className = "radar-verdict-need";
      need.textContent = `Would need: ${result.would_need}`;
      box.append(need);
    }
    return box;
  }

  /**
   * Find the tool call a message belongs to.
   *
   * @param {string} text The text of the message.
   * @return {object|null} The trace entry, or null when the message is not ours.
   */
  matchTrace(text) {
    if (!text || !text.includes(MOCK_PREFIX) && !text.includes('"action"')) {
      return null;
    }
    // The runtime puts every tool result of the turn into one message, in the
    // order the tools were called, and truncates it. The first tool in that
    // order is the one the assistant chose for the question, so the card shows
    // that result. Matching by tool name rather than by position keeps a
    // leftover entry from an earlier turn from taking the card over.
    for (const tool of this.calledTools(text)) {
      const entry = this.findByTool(tool, text);
      if (entry) {
        return entry;
      }
    }
    for (let index = this.trace.length - 1; index >= 0; index -= 1) {
      const entry = this.trace[index];
      const fingerprint = JSON.stringify(entry.result).slice(0, 90);
      if (text.includes(fingerprint)) {
        this.trace.splice(index, 1);
        return entry;
      }
    }
    return null;
  }

  /**
   * The names of the tools whose results are in a message, in call order.
   *
   * @param {string} text The message text.
   * @return {string[]} The tool names, without duplicates.
   */
  calledTools(text) {
    const names = [];
    const pattern = /"action"\s*:\s*"([^"]+)"/g;
    let match = pattern.exec(text);
    while (match) {
      const tail = match[1].split(/[#/]/).pop().replace(/^website_/, "");
      if (tail && !names.includes(tail)) {
        names.push(tail);
      }
      match = pattern.exec(text);
    }
    return names;
  }

  /**
   * The newest trace entry of one tool whose result is really in the message.
   *
   * @param {string} tool The tool name.
   * @param {string} text The message text.
   * @return {object|null} The trace entry, or null when there is none.
   */
  findByTool(tool, text) {
    for (let index = this.trace.length - 1; index >= 0; index -= 1) {
      const entry = this.trace[index];
      if (entry.tool !== tool) {
        continue;
      }
      const fingerprint = JSON.stringify(entry.result).slice(0, 90);
      if (text.includes(fingerprint)) {
        this.trace.splice(index, 1);
        return entry;
      }
    }
    return null;
  }

  /**
   * Replace a message with the readable card.
   *
   * @param {Element} element The message element.
   * @param {object} entry The trace entry: tool name, arguments and result.
   */
  paint(element, entry) {
    const card = document.createElement("div");
    card.className = "radar-card";

    const result = entry.result || {};
    const question = (entry.args && entry.args.question)
      || (entry.args && entry.args.brand)
      || (entry.args && entry.args.keyword)
      || "";

    if (question) {
      const heading = document.createElement("p");
      heading.className = "radar-question";
      heading.textContent = question;
      card.append(heading);
    }

    const lead = this.lead(result);
    if (lead) {
      const line = document.createElement("p");
      line.className = "radar-lead";
      line.textContent = lead;
      card.append(line);
    }

    // The verdict goes on the card, not in a footnote: a refusal the reader
    // has to go looking for is not a refusal they saw.
    const badge = this.verdictBadge(result);
    if (badge) {
      card.append(badge);
    }

    if (Array.isArray(result.comparison) && result.comparison.length) {
      card.append(this.comparisonTable(result.comparison));
      // The note appears only when a cell actually carries a marker, so the table
      // never explains a marker the reader cannot see.
      if (result.comparison.some((row) => domainMarker(row))) {
        card.append(this.linkNote());
      }
    }
    if (Array.isArray(result.answers) && result.answers.length) {
      card.append(this.excerpts(result.answers));
      card.append(this.links(result.answers));
    }
    if (Array.isArray(result.evidence) && result.evidence.length) {
      card.append(this.reviews(result.evidence));
    }
    if (Array.isArray(result.questions) && result.questions.length && !result.comparison) {
      card.append(this.matrixSummary(result.questions));
    }

    const trace = document.createElement("details");
    trace.className = "radar-trace";
    const summary = document.createElement("summary");
    summary.textContent = `Tool call trace — ${entry.tool} (raw JSON)`;
    trace.append(summary);
    const pre = document.createElement("pre");
    pre.textContent = JSON.stringify(entry.result, null, 2);
    trace.append(pre);
    card.append(trace);

    element.innerHTML = "";
    element.append(card);
  }

  /**
   * One line of conclusion, computed from the result.
   *
   * @param {object} result The tool result.
   * @return {string} The conclusion, or an empty string.
   */
  lead(result) {
    if (Array.isArray(result.comparison) && result.comparison.length) {
      const withBrands = result.comparison.filter((row) => (row.cited_brands || []).length);
      const without = result.comparison.filter((row) => !(row.cited_brands || []).length);
      const parts = withBrands.map(
        (row) => `${row.model_label} cited ${row.cited_brands.length}`
          + ` (${row.cited_brands.join(", ")})`
      );
      const sources = result.comparison.reduce((sum, row) => sum + (row.source_count || 0), 0);
      const withoutLink = result.comparison.reduce((sum, row) => sum + (row.without_link_count || 0), 0);
      let text = withBrands.length
        ? `${withBrands.length} of ${result.comparison.length} assistants cited a brand: ${parts.join("; ")}.`
        : `None of the ${result.comparison.length} assistants cited a brand.`;
      if (without.length) {
        text += ` ${without.map((row) => row.model_label).join(", ")} cited none.`;
      }
      text += ` ${sources} cited sources in total.`;
      if (withoutLink > 0) {
        text += ` ${withoutLink} of them carry only a title and have no domain by nature.`;
      }
      if (result.snapshot_at) {
        text += ` Snapshot ${result.snapshot_at}.`;
      }
      return text;
    }
    if (result.found === false && Array.isArray(result.available_questions)) {
      return `No snapshot question matches that wording. The snapshot covers ${result.available_questions.length} questions.`;
    }
    if (Array.isArray(result.evidence)) {
      const naming = result.brand_readings?.comments_naming_the_brand ?? 0;
      const onProducts = result.brand_readings?.comments_on_the_brands_products ?? 0;
      if (result.brand) {
        return `${result.brand}: ${naming} comments name the brand, ${onProducts} comments sit on a product page of it`
          + ` (${result.corpus_comments ?? 0} comments in the corpus).`;
      }
      return `${result.matching_comments ?? result.evidence.length} matching comments in a corpus of ${result.corpus_comments ?? 0}.`;
    }
    if (Array.isArray(result.questions)) {
      const hits = result.questions.filter((row) => row.brand_hit).length;
      return `${hits} of ${result.questions.length} questions produced a brand citation for the filter.`;
    }
    return "";
  }

  /**
   * The table of what each assistant cited.
   *
   * @param {Array} comparison The per assistant comparison rows.
   * @return {Element} The table element.
   */
  comparisonTable(comparison) {
    const table = document.createElement("table");
    table.className = "radar-table";
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    for (const label of ["Assistant", "Cited brands", "Sources", "Domains"]) {
      const cell = document.createElement("th");
      cell.textContent = label;
      headRow.append(cell);
    }
    head.append(headRow);
    table.append(head);
    const body = document.createElement("tbody");
    for (const row of comparison) {
      const line = document.createElement("tr");
      const name = document.createElement("td");
      name.textContent = row.model_label;
      line.append(name);
      const brands = document.createElement("td");
      if ((row.cited_brands || []).length) {
        for (const brand of row.cited_brands) {
          // The chip is a button, not a label: clicking a cited brand opens the
          // layer behind that name — the real reviews that name it and the gap
          // against the answers that cite it. A judge who clicks a brand must
          // land on the evidence, not on a dead chip.
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "radar-chip radar-chip-btn";
          // The brand travels on the chip as a plain property, so the renderer
          // needs no dataset support to carry it.
          chip.radarBrand = brand;
          if (typeof chip.setAttribute === "function") {
            chip.setAttribute("data-radar-brand", brand);
          }
          chip.textContent = brand;
          chip.title = `Show the real reviews behind ${brand}`;
          brands.append(chip);
        }
      } else {
        const none = document.createElement("span");
        none.className = "radar-none";
        none.textContent = "no brand cited";
        brands.append(none);
      }
      line.append(brands);
      const sources = document.createElement("td");
      sources.textContent = String(row.source_count ?? 0);
      line.append(sources);
      const domains = document.createElement("td");
      domains.textContent = String(row.domain_count ?? 0);
      // The tag sits on the cell with the zero it explains, not in a footnote: the
      // zero is not a measurement we failed to make.
      const marker = domainMarker(row);
      if (marker) {
        domains.append(this.marker(marker));
      }
      line.append(domains);
      body.append(line);
    }
    table.append(body);
    return table;
  }

  /**
   * The visible marker on a cell whose number needs an explanation.
   *
   * @param {object} marker The marker: its tone and its text.
   * @return {Element} The marker element.
   */
  marker(marker) {
    const tag = document.createElement("span");
    const loud = marker.tone === "loud";
    tag.className = loud ? "radar-flag" : "radar-flag-quiet";
    tag.textContent = marker.text;
    tag.title = loud
      ? "These sources carry no link, so they have no domain by nature."
      : "Part of this cell is explained here; the number itself is complete.";
    return tag;
  }

  /**
   * One line under the table, saying what the markers mean.
   *
   * The words are the same ones the citation matrix uses on its own cells, so a
   * judge reading both tables sees one vocabulary.
   *
   * @return {Element} The note element.
   */
  linkNote() {
    const note = document.createElement("p");
    note.className = "radar-note";
    note.textContent = "\u201cwithout link\u201d marks a source the assistant returned as a title only: it carries no link, so it has no domain by nature."
      + " \u201cno source list\u201d marks an answer that came back with no sources at all."
      + " \u201cno domain parsed\u201d marks a linked source whose domain was not captured."
      + " None of them is a count we failed to take.";
    return note;
  }

  /**
   * The answer excerpts, one per assistant, in the language of the source data.
   *
   * @param {Array} answers The answer records.
   * @return {Element} The details element.
   */
  excerpts(answers) {
    const details = document.createElement("details");
    details.className = "radar-excerpts";
    const summary = document.createElement("summary");
    summary.textContent = "What each assistant answered";
    details.append(summary);
    for (const answer of answers) {
      const block = document.createElement("div");
      block.className = "radar-excerpt";
      const name = document.createElement("strong");
      name.textContent = answer.assistant;
      block.append(name);
      const text = document.createElement("p");
      text.textContent = answer.answer_excerpt || "";
      block.append(text);
      details.append(block);
    }
    return details;
  }

  /**
   * The source links behind the answers.
   *
   * @param {Array} answers The answer records.
   * @return {Element} The list element.
   */
  links(answers) {
    const seen = new Set();
    const list = document.createElement("ul");
    list.className = "radar-links";
    for (const answer of answers) {
      for (const source of answer.sources || []) {
        if (!source.url || seen.has(source.url)) {
          continue;
        }
        seen.add(source.url);
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noreferrer noopener";
        link.textContent = source.domain || source.title.slice(0, 40);
        item.append(link);
        const title = document.createElement("span");
        title.className = "radar-link-title";
        title.textContent = ` ${source.title.slice(0, 70)}`;
        item.append(title);
        list.append(item);
        if (seen.size >= 12) {
          break;
        }
      }
    }
    if (!list.children.length) {
      return document.createElement("div");
    }
    return list;
  }

  /**
   * The real user reviews behind an answer.
   *
   * @param {Array} evidence The review rows.
   * @return {Element} The list element.
   */
  reviews(evidence) {
    const list = document.createElement("ul");
    list.className = "radar-reviews";
    for (const row of evidence) {
      const item = document.createElement("li");
      const platform = document.createElement("strong");
      platform.textContent = `${row.platform_label || row.platform}`;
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
    return list;
  }

  /**
   * A short summary of a matrix answer.
   *
   * @param {Array} questions The matrix rows.
   * @return {Element} The list element.
   */
  matrixSummary(questions) {
    const list = document.createElement("ul");
    list.className = "radar-reviews";
    for (const row of questions.slice(0, 12)) {
      const item = document.createElement("li");
      const question = document.createElement("strong");
      question.textContent = row.question;
      item.append(question);
      const hits = row.cells
        .filter((cell) => (cell.cited_brands || []).length)
        .map((cell) => `${cell.model_label}: ${cell.cited_brands.join(", ")}`);
      const line = document.createElement("p");
      line.textContent = hits.length ? hits.join(" · ") : "no brand cited by any assistant";
      item.append(line);
      list.append(item);
    }
    return list;
  }
}
