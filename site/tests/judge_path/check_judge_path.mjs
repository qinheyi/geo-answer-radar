#!/usr/bin/env node
// Judge-path check: the four conditions a judge arrives under.
//
//   logged out  ·  no key  ·  no account  ·  a fresh browser window
//
// It answers one question: from opening the page to holding a citation and a
// piece of review evidence, is anything broken? It runs the same checks a
// judge triggers by hand, so the go-live run is a rerun of this file, not a
// fresh piece of work.
//
//   node tests/judge_path/check_judge_path.mjs [BASE_URL]
//
// BASE_URL defaults to http://127.0.0.1:8099. Point it at the deployed origin
// to run the same check after deployment.
//
// What it checks, in order:
//   1. the six public files answer 200 and carry Access-Control-Allow-Origin: *
//   2. the three reads work, on the page and through the action bridge
//   3. every figure the site shows matches the table of record in
//      data/README.md section 0, read back out of that file
//   4. the third read returns review evidence, not an empty answer
//
// It reads the data through the site's own modules, so it exercises the code
// the judge runs, not a copy of it.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const BASE = (process.argv[2] || "http://127.0.0.1:8099").replace(/\/$/, "");

let failures = 0;
let checks = 0;

function check(label, condition, detail = "") {
  checks += 1;
  if (condition) {
    console.log(`  ok   ${label}`);
  } else {
    failures += 1;
    console.log(`  FAIL ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

function section(title) {
  console.log(`\n${title}`);
}

// The site's data layer resolves its files against its own module address, so
// the modules have to be imported from disk. Their fetch calls then point at
// file:// URLs, which fetch cannot read. This maps them onto the server the
// site is served from, so the modules read the same bytes the browser does.
const realFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = new URL(String(input));
  if (url.protocol === "file:") {
    const relative = decodeURIComponent(url.pathname).replace(SITE_DIR, "");
    return realFetch(`${BASE}${relative}`, init);
  }
  return realFetch(input, init);
};

console.log(`GEO Answer Radar — judge path check`);
console.log(`base: ${BASE}`);

// ---------------------------------------------------------------- 1. public files

section("the six public files answer, with CORS");
const PUBLIC_FILES = [
  "/agent-manifest.json",
  "/geo_radar.network.json",
  "/links.json",
  "/agent-mcp.json",
  "/.well-known/nsdeploy.json",
  "/.well-known/nsdeploy-agent.json",
];
for (const file of PUBLIC_FILES) {
  const response = await fetch(`${BASE}${file}`, {
    headers: { Origin: "https://judge.example" },
  });
  const cors = response.headers.get("access-control-allow-origin");
  check(`${file} answers 200 with Access-Control-Allow-Origin: *`,
    response.status === 200 && cors === "*",
    `status ${response.status}, cors ${cors}`);
}

// ---------------------------------------------------------------- 2. the three reads

section("the three reads work, on the page and through the bridge");
const pageModule = await import(path.join(SITE_DIR, "site-actions.js"));
const bridgeModule = await import(path.join(SITE_DIR, "bridge", "bridge-actions.js"));

function registryOf(module) {
  const registry = [];
  module.registerActions({ register: (definition) => registry.push(definition) });
  return registry;
}

const pageActions = registryOf(pageModule);
const bridgeActions = registryOf(bridgeModule);
const CANONICAL = ["get_citation_matrix", "get_geo_answers", "get_review_evidence"];

check("the page registers exactly the three reads",
  pageActions.length === 3 && CANONICAL.every((name) => pageActions.some((a) => a.name === name)),
  pageActions.map((a) => a.name).join(", "));
check("the bridge registers exactly the three reads",
  bridgeActions.length === 3 && CANONICAL.every((name) => bridgeActions.some((a) => a.name === name)),
  bridgeActions.map((a) => a.name).join(", "));

const page = Object.fromEntries(pageActions.map((a) => [a.name, a]));
const bridge = Object.fromEntries(bridgeActions.map((a) => [a.name, a]));

async function call(definition, args) {
  return definition.execute(args);
}

const matrix = await call(page.get_citation_matrix, {});
check("get_citation_matrix returns the matrix",
  matrix.ok === true && Array.isArray(matrix.questions) && matrix.questions.length === 22,
  `ok ${matrix.ok}, ${matrix.questions?.length} questions`);

const answers = await call(page.get_geo_answers, { question: "肌酸一天吃多少" });
check("get_geo_answers returns the five-assistant comparison",
  answers.ok === true && answers.found === true && Array.isArray(answers.comparison)
    && answers.comparison.length === 5,
  `ok ${answers.ok}, found ${answers.found}, ${answers.comparison?.length} rows`);

const evidence = await call(page.get_review_evidence, { brand: "诺特兰德", limit: 5 });
check("get_review_evidence returns review text for a brand",
  evidence.ok === true && Array.isArray(evidence.evidence) && evidence.evidence.length > 0,
  `ok ${evidence.ok}, ${evidence.evidence?.length} reviews, reason ${evidence.reason || "-"}`);

const bridgeMatrix = await call(bridge.get_citation_matrix, {});
check("the bridge serves get_citation_matrix",
  bridgeMatrix.ok === true && bridgeMatrix.questions?.length === 22,
  `ok ${bridgeMatrix.ok}`);

const bridgeAnswers = await call(bridge.get_geo_answers, { question: "肌酸一天吃多少" });
check("the bridge serves get_geo_answers",
  bridgeAnswers.ok === true && bridgeAnswers.comparison?.length === 5,
  `ok ${bridgeAnswers.ok}`);

const bridgeEvidence = await call(bridge.get_review_evidence, { brand: "诺特兰德", limit: 5 });
check("the bridge serves get_review_evidence with review text",
  bridgeEvidence.ok === true && Array.isArray(bridgeEvidence.evidence) && bridgeEvidence.evidence.length > 0,
  `ok ${bridgeEvidence.ok}, ${bridgeEvidence.evidence?.length} reviews, reason ${bridgeEvidence.reason || "-"}`);

// ---------------------------------------------------------------- 3. the table of record

section("every figure matches data/README.md section 0");
const readme = readFileSync(path.join(SITE_DIR, "data", "README.md"), "utf8");

/**
 * Read one figure out of the table of record in the README.
 * The README is the document a judge reads, so the check reads it too. The
 * label of a row is bold on some rows and plain on others, so the label is
 * matched either way and the figure must be the bold one.
 *
 * @param {string} label The row label, exactly as the README spells it.
 * @return {string|null} The figure, without the thousands separators.
 */
function truth(label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = readme.match(new RegExp(`\\|\\s*\\*{0,2}${escaped}\\*{0,2}\\s*\\|\\s*\\*\\*([\\d,]+)\\*\\*`));
  return match ? match[1].replace(/,/g, "") : null;
}

const TRUTH = {
  citation_entries: truth("Citation entries"),
  with_link: truth("Citation entries with a link"),
  without_link: truth("Citation entries without a link"),
  distinct_links: truth("Distinct source links"),
  distinct_titles: truth("Distinct source titles"),
  distinct_domains: truth("Distinct source domains"),
  answers_citing_brand: truth("Answers citing a brand"),
  answer_records: truth("Answer records"),
  unique_comments: truth("Unique real comments"),
  corpus_documents: truth("Corpus documents"),
  no_coverage_brands: truth("Brands without review coverage"),
  questions: truth("GEO questions"),
  assistants: truth("AI assistants"),
};

for (const [key, value] of Object.entries(TRUTH)) {
  check(`data/README.md section 0 states ${key} = ${value}`,
    value !== null && Number(value) > 0,
    `read ${value}`);
}

const meta = await (await fetch(`${BASE}/data/meta.json`)).json();
const metrics = meta.metrics || {};

check("the site's citation entries equal the README",
  metrics.citation_entries === Number(TRUTH.citation_entries),
  `site ${metrics.citation_entries}, README ${TRUTH.citation_entries}`);
check("the site's entries with a link equal the README",
  metrics.citation_entries_with_link === Number(TRUTH.with_link),
  `site ${metrics.citation_entries_with_link}, README ${TRUTH.with_link}`);
check("the site's entries without a link equal the README",
  metrics.citation_entries_without_link === Number(TRUTH.without_link),
  `site ${metrics.citation_entries_without_link}, README ${TRUTH.without_link}`);
check("the site's distinct source links equal the README",
  metrics.unique_source_urls === Number(TRUTH.distinct_links),
  `site ${metrics.unique_source_urls}, README ${TRUTH.distinct_links}`);
check("the site's distinct source titles equal the README",
  metrics.unique_source_titles === Number(TRUTH.distinct_titles),
  `site ${metrics.unique_source_titles}, README ${TRUTH.distinct_titles}`);
check("the site's answers citing a brand equal the README",
  metrics.answers_citing_brand === Number(TRUTH.answers_citing_brand),
  `site ${metrics.answers_citing_brand}, README ${TRUTH.answers_citing_brand}`);
check("the site's answer records equal the README",
  metrics.answer_records === Number(TRUTH.answer_records),
  `site ${metrics.answer_records}, README ${TRUTH.answer_records}`);
check("the site's unique comments equal the README",
  metrics.corpus_comments_unique === Number(TRUTH.unique_comments),
  `site ${metrics.corpus_comments_unique}, README ${TRUTH.unique_comments}`);
check("the site's corpus documents equal the README",
  metrics.corpus_documents === Number(TRUTH.corpus_documents),
  `site ${metrics.corpus_documents}, README ${TRUTH.corpus_documents}`);
check("the site's source domains equal the README",
  metrics.unique_source_domains === Number(TRUTH.distinct_domains),
  `site ${metrics.unique_source_domains}, README ${TRUTH.distinct_domains}`);
check("the site's brands without coverage equal the README",
  metrics.brands_without_review_coverage === Number(TRUTH.no_coverage_brands),
  `site ${metrics.brands_without_review_coverage}, README ${TRUTH.no_coverage_brands}`);

// The brand table a judge reads: the counts must be the published ones.
const brands = (await (await fetch(`${BASE}/data/brands.json`)).json()).brands || [];
const pailiwei = brands.find((brand) => brand.name === "湃力维");
const nuote = brands.find((brand) => brand.name === "诺特兰德");
check("湃力维 shows 17 cited answers and no coverage",
  pailiwei?.cited_answers === 17 && pailiwei?.review_coverage === "none",
  `cited ${pailiwei?.cited_answers}, coverage ${pailiwei?.review_coverage}`);
check("诺特兰德 shows 5 cited answers and 35 comments naming it",
  nuote?.cited_answers === 5 && nuote?.review_mentions === 35,
  `cited ${nuote?.cited_answers}, mentions ${nuote?.review_mentions}`);

const evidenceBrand = evidence.brand_readings;
check("the brand reading of 诺特兰德 counts the comments that name it apart",
  evidenceBrand?.comments_naming_the_brand === 35 && evidenceBrand?.coverage === "covered",
  JSON.stringify(evidenceBrand));

// ---------------------------------------------------------------- 4. the title-only case

section("the title-only case explains itself");
const yuanbao = answers.comparison?.find((row) => row.model === "yuanbao");
check("the Yuanbao cell carries its own title-only count",
  yuanbao && yuanbao.without_link_count > 0 && yuanbao.domain_count === 0,
  JSON.stringify(yuanbao && {
    sources: yuanbao.source_count,
    domains: yuanbao.domain_count,
    without: yuanbao.without_link_count,
  }));
const wenxin = answers.comparison?.find((row) => row.model === "wenxin");
check("the Wenxin cell reports no source list",
  wenxin && wenxin.source_count === 0 && wenxin.domain_count === 0,
  JSON.stringify(wenxin && { sources: wenxin.source_count, domains: wenxin.domain_count }));

// ---------------------------------------------------------------- 5. the verdicts

section("the Refuser puts a verdict on every read");
const { VERDICTS, refusalVerdict } = await import(path.join(SITE_DIR, "verdict.js"));

const probes = [
  ["verified", await call(page.get_geo_answers, { question: "肌酸一天吃多少" })],
  ["refused", await call(page.get_geo_answers, { question: "蛋白粉食用量" })],
  ["refused", await call(page.get_geo_answers, { question: "Crawl Taobao right now for fresh reviews" })],
  ["verified", await call(page.get_citation_matrix, {})],
  ["refused", await call(page.get_citation_matrix, { brand: "安利纽崔莱" })],
  ["verified", await call(page.get_review_evidence, { brand: "诺特兰德" })],
  ["not covered", await call(page.get_review_evidence, { brand: "湃力维" })],
  ["refused", await call(page.get_review_evidence, {})],
];

for (const [expected, result] of probes) {
  check(`a read comes back ${expected}`,
    result.verdict === expected && typeof result.reason === "string" && result.reason.length > 0,
    `verdict ${result.verdict}, reason "${result.reason}"`);
}

const seen = new Set(probes.map(([, result]) => result.verdict));
for (const verdict of VERDICTS) {
  check(`the verdict "${verdict}" is reachable`, seen.has(verdict), [...seen].join(", "));
}

const refused = probes.find(([, result]) => result.verdict === "refused");
check("a refused read says what would be needed to answer it",
  typeof refused[1].would_need === "string" && refused[1].would_need.length > 0,
  refused[1].would_need || "—");

const covered = probes.find(([, result]) => result.verdict === "verified");
check("a verified read carries no would_need",
  covered[1].would_need === undefined,
  String(covered[1].would_need));

// The 湃力维 case: no coverage, and the reason names the real corpus size.
const noCoverage = probes.find(([, result]) => result.verdict === "not covered");
check("the 湃力维 read is not covered, and its reason names the real corpus size",
  noCoverage[1].verdict === "not covered"
    && noCoverage[1].reason.includes("7,114")
    && /no comment for 湃力维/.test(noCoverage[1].reason),
  noCoverage[1].reason);

// The verdict travels in the payload, so a peer site learns it too.
const bridgeVerdict = await call(bridge.get_review_evidence, { brand: "湃力维" });
check("the bridge carries the same verdict as the page",
  bridgeVerdict.verdict === "not covered" && bridgeVerdict.reason.includes("7,114"),
  `verdict ${bridgeVerdict.verdict}`);

// The second veto: a denied origin refuses, and says why.
const policyRefusal = refusalVerdict(
  "Error from tool 'website_get_geo_answers': Policy: peer.example is not in geo_radar's allowed_peers; refusing to contact it."
);
check("a denied origin becomes a refusal with a reason",
  policyRefusal?.verdict === "refused" && policyRefusal.reason.includes("peer.example"),
  JSON.stringify(policyRefusal));
check("a denied origin says what would be needed",
  typeof policyRefusal?.would_need === "string" && policyRefusal.would_need.length > 0,
  policyRefusal?.would_need || "—");
const exposedRefusal = refusalVerdict("Action is not exposed to this caller.");
check("an origin the bridge does not expose becomes a refusal",
  exposedRefusal?.verdict === "refused" && exposedRefusal.reason.length > 0,
  JSON.stringify(exposedRefusal));
check("an ordinary tool error is not a refusal",
  refusalVerdict("Error from tool 'website_get_geo_answers': HTTP 500") === null,
  "a generic error gets no verdict");

// ---------------------------------------------------------------- 6. the verdict on screen

section("the verdict is on the card, not in a footnote");

/**
 * A DOM small enough for the renderer and honest about what it holds.
 */
function fakeElement(tag) {
  return {
    tagName: String(tag).toUpperCase(),
    className: "",
    textContent: "",
    title: "",
    type: "",
    dataset: {},
    attributes: {},
    children: [],
    append(...nodes) {
      this.children.push(...nodes);
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    set innerHTML(value) {
      this.children = [];
    },
  };
}

/**
 * Every node of a tree, depth first.
 */
function walk(node, out = []) {
  for (const child of node.children || []) {
    out.push(child);
    walk(child, out);
  }
  return out;
}

globalThis.document = { createElement: fakeElement };
const { TranscriptRenderer } = await import(path.join(SITE_DIR, "transcript.js"));
const renderer = new TranscriptRenderer([]);

function verdictNodes(card) {
  // The label box itself, not its tag, reason and would-need children: the
  // class list is checked token by token, so radar-verdict-tag does not count.
  return walk(card).filter((node) => String(node.className).split(/\s+/).includes("radar-verdict"));
}

for (const [expected, result] of probes) {
  const message = fakeElement("div");
  renderer.paint(message, { tool: "probe", args: { question: "probe" }, result });
  const card = message.children[0];
  const labels = verdictNodes(card);
  const tag = labels[0]?.children.find((node) => node.className === "radar-verdict-tag");
  check(`the card for a ${expected} read shows the ${expected} label`,
    labels.length === 1 && tag?.textContent === expected,
    `labels ${labels.length}, tag "${tag?.textContent}"`);
  const reason = labels[0]?.children.find((node) => node.className === "radar-verdict-reason");
  check(`the ${expected} label carries its reason on the card`,
    typeof reason?.textContent === "string" && reason.textContent.length > 0,
    reason?.textContent || "—");
}

// A card with no verdict gets no label.
const noVerdict = fakeElement("div");
renderer.paint(noVerdict, { tool: "probe", args: {}, result: { ok: true, questions: [] } });
check("a card with no verdict shows no verdict label",
  verdictNodes(noVerdict.children[0]).length === 0,
  `${verdictNodes(noVerdict.children[0]).length} labels`);

// The second veto, rendered.
const refusalMessage = fakeElement("div");
refusalMessage.textContent =
  "Error from tool 'website_get_geo_answers': Policy: peer.example is not in geo_radar's allowed_peers; refusing to contact it.";
renderer.paintRefusal(refusalMessage, policyRefusal);
const refusalLabels = verdictNodes(refusalMessage.children[0]);
const refusalTag = refusalLabels[0]?.children.find((node) => node.className === "radar-verdict-tag");
check("a denied origin is rendered in the same verdict style",
  refusalLabels.length === 1 && refusalTag?.textContent === "refused",
  `labels ${refusalLabels.length}, tag "${refusalTag?.textContent}"`);

// The stylesheet has to make the label visible.
const styles = readFileSync(path.join(SITE_DIR, "styles.css"), "utf8");
check("the stylesheet styles the verdict label",
  /\.radar-verdict\s*\{/.test(styles) && /\.radar-verdict-tag\s*\{/.test(styles),
  "no .radar-verdict rule");
check("the stylesheet does not hide the verdict label",
  !/\.radar-verdict[^{]*\{[^}]*display\s*:\s*none/.test(styles),
  "the label is hidden");

console.log(`\n${checks - failures}/${checks} checks passed`);
if (failures) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
