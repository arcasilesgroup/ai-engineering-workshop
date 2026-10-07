// Verification floor for the workshop repository.
// Zero external dependencies: runnable with `node scripts/check.mjs`.
//
// It scans the author-written Markdown, not the files ai-eng writes: the
// governor owns AGENTS.md, DECISIONS.md, FILEMAP.md, LEARNINGS.md,
// PERMISSIONS.md, .ai-engineering/** and .github/**, and it already uses em
// dashes. CHANGELOG.md is edited by hand here, so it stays inside the scan.
//
// Which checks ignore code: fenced blocks and inline code are stripped before
// resolving links and looking for em/en dashes, because a documented example
// link or a dash inside a command line is not live content. The forbidden-string
// check reads the raw text on purpose, fences included: that is exactly where
// stale commands survive.
//
// The concept pages under guia/conceptos/ teach with runnable examples, so each
// one must carry at least one fenced block tagged with a real shell.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const EM_DASH = "\u2014";
const EN_DASH = "\u2013";
const FORBIDDEN_STRINGS = ["ai-eng install", "uv tool install", "0.8.1"];

const MACHINE_WRITTEN = new Set([
  "AGENTS.md",
  "DECISIONS.md",
  "FILEMAP.md",
  "LEARNINGS.md",
  "PERMISSIONS.md",
  ".ai-engineering",
  ".github",
  ".git",
  "node_modules",
]);

function collectMarkdownFiles(relativeDir) {
  const absolute = join(repoRoot, relativeDir);
  if (!existsSync(absolute) || !statSync(absolute).isDirectory()) {
    return [];
  }
  const found = [];
  for (const entry of readdirSync(absolute, { withFileTypes: true })) {
    if (MACHINE_WRITTEN.has(entry.name)) {
      continue;
    }
    const relative = join(relativeDir, entry.name);
    if (entry.isDirectory()) {
      found.push(...collectMarkdownFiles(relative));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      found.push(relative);
    }
  }
  return found;
}

function scannedFiles() {
  return collectMarkdownFiles(".").sort();
}

const OPEN_FENCE = /^\s{0,3}(`{3,}|~{3,})/;

const CONCEPT_DIRECTORY = "guia/conceptos";

// The workshop practices seven steps and shows the rest as a map, so both pages
// carry a count that can drift: the short path teaches exactly these seven, and
// the map owes the reader every skill that exists. A skill renamed upstream has
// to be renamed here too, which is what the map count catches.
const SHORT_PATH_PAGE = "guia/skills/camino-corto.md";
const SKILL_MAP_PAGE = "guia/skills/mapa.md";

const SHORT_PATH_ITEMS = [
  "ai-eng init",
  "ai-eng doctor",
  "ai-brainstorm",
  "ai-orchestrator",
  "ai-test-planner",
  "ai-verify",
  "ai-adversarial-loop",
];

const SKILL_NAMES = [
  "ai-adversarial-loop",
  "ai-agents-md",
  "ai-architect",
  "ai-audit-code",
  "ai-audit-design",
  "ai-audit-docs",
  "ai-brainstorm",
  "ai-code-review",
  "ai-codegraph",
  "ai-config-to-project",
  "ai-debug",
  "ai-design-md-planner",
  "ai-explore",
  "ai-git-cleanup",
  "ai-github-triage",
  "ai-issue-report",
  "ai-note",
  "ai-orchestrator",
  "ai-pr",
  "ai-prototype",
  "ai-read-docs",
  "ai-research",
  "ai-review-ui",
  "ai-security",
  "ai-stress-test",
  "ai-test-planner",
  "ai-verify",
  "ai-visual-recap",
  "ai-write",
  "ai-writing-behavior",
];

// Every concept page owes the reader one runnable example, so the block has to
// name a shell: a plain excerpt proves nothing even when it wears a tag, and
// the tag is the only promise the reader can trust.
const SHELL_FENCE =
  /^\s{0,3}(?:`{3,}|~{3,})(?:bash|sh|shell|zsh|console|cmd|powershell)\b/;

function conceptPages() {
  return collectMarkdownFiles(CONCEPT_DIRECTORY);
}

function pageText(relativeFile) {
  const absolute = join(repoRoot, relativeFile);
  return existsSync(absolute) ? readFileSync(absolute, "utf8") : "";
}

// A name counts only when it stands alone: `ai-write` is a prefix of
// `ai-writing-behavior`, so a plain search would read one as the other.
function namesPresentIn(text, names) {
  return names.filter((name) => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^\\w-])${escaped}(?![\\w-])`).test(text);
  });
}

function hasShellBlock(text) {
  return text.split("\n").some((line) => SHELL_FENCE.test(line));
}

// Fenced code is documentation, not live content: a link written inside a
// ````markdown example is shown, not followed.
function stripFencedBlocks(text) {
  const keptLines = [];
  let openFence = null;
  for (const line of text.split("\n")) {
    const fence = line.match(OPEN_FENCE);
    if (openFence === null) {
      if (fence) {
        openFence = fence[1];
      } else {
        keptLines.push(line);
      }
      continue;
    }
    if (fence && fence[1][0] === openFence[0] && fence[1].length >= openFence.length) {
      openFence = null;
    }
  }
  return keptLines.join("\n");
}

function stripInlineCode(text) {
  return text.replace(/`[^`\n]+`/g, "");
}

// `[e](<a file.md>)` and `[e](target "title")` both point at the file.
function parseDestination(rawDestination) {
  const candidate = rawDestination.trim();
  if (candidate.startsWith("<")) {
    const closing = candidate.indexOf(">");
    return closing === -1 ? candidate.slice(1) : candidate.slice(1, closing);
  }
  return candidate.split(/\s+/)[0];
}

// Three Markdown forms can point at a file: inline `](target)`, a reference
// definition `[ref]: target`, and raw HTML `href` / `src`. Missing any of them
// leaves a hole the floor cannot see.
function linkTargets(text) {
  const targets = [];
  const collect = (pattern) => {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const destination = parseDestination(match[1]);
      if (destination !== "") {
        targets.push(destination);
      }
    }
  };
  collect(/\]\(([^)]*)\)/g);
  collect(/^ {0,3}\[(?!\^)[^\]]+\]:\s*(<[^>]*>|\S+)/gm);
  collect(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi);
  return targets;
}

function isExternalTarget(target) {
  return (
    target.startsWith("#") ||
    target.startsWith("//") ||
    /^[a-z][a-z0-9+.-]*:/i.test(target)
  );
}

function resolveLink(relativeFile, rawTarget) {
  const withoutAnchor = rawTarget.split("#")[0].split("?")[0];
  if (withoutAnchor === "") {
    return null;
  }
  return resolve(repoRoot, dirname(relativeFile), decodeURI(withoutAnchor));
}

function main() {
  const files = scannedFiles();
  const problems = [];

  for (const relativeFile of files) {
    const rawText = readFileSync(join(repoRoot, relativeFile), "utf8");
    const prose = stripInlineCode(stripFencedBlocks(rawText));

    if (prose.includes(EM_DASH) || prose.includes(EN_DASH)) {
      problems.push(`${relativeFile}: contains an em dash or en dash`);
    }

    for (const forbidden of FORBIDDEN_STRINGS) {
      if (rawText.includes(forbidden)) {
        problems.push(`${relativeFile}: contains forbidden string "${forbidden}"`);
      }
    }

    for (const rawTarget of linkTargets(prose)) {
      if (isExternalTarget(rawTarget)) {
        continue;
      }
      const resolved = resolveLink(relativeFile, rawTarget);
      if (resolved && !existsSync(resolved)) {
        problems.push(`${relativeFile}: broken link "${rawTarget}"`);
      }
    }
  }

  // Every concept page owes the reader one runnable example. Without the page
  // count, a deleted directory would satisfy the rule by having nothing to check.
  const concepts = conceptPages();
  if (concepts.length === 0) {
    problems.push(`${CONCEPT_DIRECTORY}: no concept page found`);
  }
  for (const relativeFile of concepts) {
    const text = readFileSync(join(repoRoot, relativeFile), "utf8");
    if (!hasShellBlock(text)) {
      problems.push(
        `${relativeFile}: no code block tagged with a shell (bash, sh, shell, zsh, console, cmd or powershell)`,
      );
    }
  }

  // The short path is the one thing the workshop practices: naming an eighth
  // skill, or dropping one of the seven, is a silent scope change.
  const shortPathText = pageText(SHORT_PATH_PAGE);
  const namedShortPath = namesPresentIn(shortPathText, SHORT_PATH_ITEMS);
  if (namedShortPath.length !== SHORT_PATH_ITEMS.length) {
    const missing = SHORT_PATH_ITEMS.filter((name) => !namedShortPath.includes(name));
    problems.push(
      `${SHORT_PATH_PAGE}: names ${namedShortPath.length} of the ${SHORT_PATH_ITEMS.length} short-path items (missing: ${missing.join(", ")})`,
    );
  }
  const extraSkills = namesPresentIn(shortPathText, SKILL_NAMES).filter(
    (name) => !SHORT_PATH_ITEMS.includes(name),
  );
  if (extraSkills.length > 0) {
    problems.push(
      `${SHORT_PATH_PAGE}: names ${extraSkills.map((name) => `"${name}"`).join(", ")}, which is not one of the ${SHORT_PATH_ITEMS.length} short-path items`,
    );
  }

  const mapText = pageText(SKILL_MAP_PAGE);
  const listedSkills = namesPresentIn(mapText, SKILL_NAMES);
  if (listedSkills.length !== SKILL_NAMES.length) {
    const missing = SKILL_NAMES.filter((name) => !listedSkills.includes(name));
    problems.push(
      `${SKILL_MAP_PAGE}: lists ${listedSkills.length} of the ${SKILL_NAMES.length} skills (missing: ${missing.join(", ")})`,
    );
  }

  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`check: ${problem}`);
    }
    console.error(`check: FAILED with ${problems.length} problem(s)`);
    process.exit(1);
  }

  console.log(
    `check: OK. Scanned ${files.length} author Markdown file(s): no broken links, no dashes, no forbidden strings. "${SHORT_PATH_PAGE}" names its ${SHORT_PATH_ITEMS.length} steps, "${SKILL_MAP_PAGE}" lists ${SKILL_NAMES.length} skills, and ${concepts.length} concept page(s) carry a shell code block.`,
  );
}

main();
