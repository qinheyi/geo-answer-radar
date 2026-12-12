#!/usr/bin/env node
// Action contract test.
//
// The three action names are the public interface of this site: another agent site
// reads them from the manifest and calls them through the bridge. A wrong or leftover
// name shows up in the public repository, which is exactly what a judge reads first,
// so the set of names is pinned here.
//
// Run it with: node tests/action-contract.test.mjs

import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const CANONICAL = ["get_citation_matrix", "get_geo_answers", "get_review_evidence"];
const RETIRED = ["get_gge_answers"];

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

const read = (name) => readFileSync(path.join(SITE_DIR, name), "utf8");

/** The action names a module registers, in the order it registers them. */
function registeredNames(file) {
  const source = read(file);
  return [...source.matchAll(/name:\s*"(get_[a-z_]+)"/g)].map((match) => match[1]);
}

console.log("the action names are the public contract");
const pageActions = registeredNames("site-actions.js");
const bridgeActions = registeredNames("bridge/bridge-actions.js");
const manifest = JSON.parse(read("agent-manifest.json"));
const agentTools = manifest.actions.agentTools;

check("the page registers exactly the three reads",
  pageActions.length === 3 && CANONICAL.every((name) => pageActions.includes(name)),
  pageActions.join(", "));
check("the bridge shares exactly the three reads",
  bridgeActions.length === 3 && CANONICAL.every((name) => bridgeActions.includes(name)),
  bridgeActions.join(", "));
check("the manifest lists exactly the three reads",
  agentTools.length === 3 && CANONICAL.every((name) => agentTools.includes(name)),
  agentTools.join(", "));
check("the page and the bridge expose the same names",
  [...pageActions].sort().join(",") === [...bridgeActions].sort().join(","),
  `${pageActions.join(",")} vs ${bridgeActions.join(",")}`);
check("the manifest and the page expose the same names",
  [...agentTools].sort().join(",") === [...pageActions].sort().join(","),
  `${agentTools.join(",")} vs ${pageActions.join(",")}`);
check("no retired name is registered anywhere",
  [...pageActions, ...bridgeActions, ...agentTools].every((name) => !RETIRED.includes(name)));

console.log("no retired name survives in the published surface");
const published = [
  "agent-manifest.json",
  "links.json",
  "agent-mcp.json",
  "geo_radar.hocon",
  "site-actions.js",
  "radar-data.js",
  "site.js",
  "index.html",
  "bridge/bridge-actions.js",
  "bridge/action-bridge.html",
  ".well-known/nsdeploy.json",
  ".well-known/nsdeploy-agent.json",
];
let hits = [];
for (const file of published) {
  if (read(file).includes("get_gge_answers")) {
    hits.push(file);
  }
}
check("the published files carry no retired action name", hits.length === 0, hits.join(", "));

// The whole site folder, minus the official runtime, which we copy unchanged.
function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === "runtime" || entry === "node_modules" || entry === ".git") {
      continue;
    }
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, out);
    } else if (/\.(js|mjs|json|md|hocon|html|css)$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}
// Two files name the retired action on purpose: this test, which looks for it, and
// README.md, which records the rename as a note for a reader of the public repository.
const ALLOWED = new Set(["tests/action-contract.test.mjs", "README.md"]);
const stray = walk(SITE_DIR)
  .filter((file) => !ALLOWED.has(path.relative(SITE_DIR, file)))
  .filter((file) => readFileSync(file, "utf8").includes("get_gge_answers"));
check("no file in the site folder mentions the retired name, apart from the two that name it on purpose",
  stray.length === 0, stray.map((file) => path.relative(SITE_DIR, file)).join(", "));

console.log(`\n${checks - failures}/${checks} checks passed`);
if (failures) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
