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
// The concept pages under referencia/conceptos/ teach with runnable examples, so
// each one must carry at least one fenced block tagged with a real shell, and the
// folder keeps all seven: a page deleted is a concept the reader no longer learns.
//
// The skill pages under referencia/skills/ are the other reference chapter: the
// short path and the full map, two pages that stay two.
//
// workshop/ is the reader's single path, so it holds exactly the five numbered steps
// and nothing else: a page left beside them, a sixth step, a folder, a symlink or
// a file that is not a step turns the path into a shelf the reader has to search.
// SESION.md is the presenter's script, and README.md has to link it: an index that
// hides the session is a promise the reader cannot cash.
//
// referencia/problemas.md and sessionize/abstract.md are required files, and the
// abstract's two labelled blocks are measured against the limits the event imposes
// (400 and 1000 characters): the label states the count, so a block that grows past
// its limit or a label that drifts from the text fails.
//
// The numbered pages under workshop/ are the reading path, so their numbers have to
// run 01 to 05 in sequence with no gap and no repeat, and each one owes the
// reader the line that says what success looks like. An unnumbered page such as
// referencia/problemas.md is not part of the path and stays out of the rule.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The regression script mutates a throwaway copy of the tree and points the scan
// at it with `--root`, so the working tree is never written to: a linter reading
// it at the same time would otherwise see a file mid-mutation.
function scanRoot(argumentsList) {
  const flagIndex = argumentsList.indexOf("--root");
  if (flagIndex === -1) {
    return resolve(dirname(fileURLToPath(import.meta.url)), "..");
  }
  const requested = argumentsList[flagIndex + 1];
  if (!requested) {
    console.error("check: --root needs a directory");
    process.exit(2);
  }
  return resolve(requested);
}

const repoRoot = scanRoot(process.argv.slice(2));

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

// The operating system drops these names on its own and .gitignore already keeps
// them out of the repository: they are noise nobody authored, not material the
// reader has to trip over.
const OPERATING_SYSTEM_WRITTEN = new Set([".DS_Store", "Thumbs.db"]);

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

const CONCEPT_DIRECTORY = "referencia/conceptos";
const EXPECTED_CONCEPT_PAGES = 7;

const SKILLS_DIRECTORY = "referencia/skills";
const EXPECTED_SKILL_PAGES = 2;

// The presenter's script and the troubleshooting page are deliverables in their
// own right: a workshop with no agenda or no diagnosis page is incomplete, so
// their absence is a failure and not a 404 for a reader who trusted the index.
const SESION_PAGE = "SESION.md";
const README_PAGE = "README.md";
const REQUIRED_PAGES = ["referencia/problemas.md", "sessionize/abstract.md"];

// Sessionize caps its description field at 1000 characters, and the teaser has
// to fit a 400-character box. Only the labelled block counts, not the page: the
// label states the number, so a drift between the stated and the measured count
// is a lie the reader would paste into the event.
const ABSTRACT_PAGE = "sessionize/abstract.md";
const ABSTRACT_BLOCKS = [
  { label: "teaser", heading: /^## Teaser \(([0-9]+) caracteres[^)]*\)$/, limit: 400 },
  {
    label: "descripción completa",
    heading: /^## Descripción completa \(([0-9]+) caracteres[^)]*\)$/,
    limit: 1000,
  },
];

// The workshop practices seven steps and shows the rest as a map, so both pages
// carry a count that can drift: the short path teaches exactly these seven, and
// the map owes the reader a table row for every skill that exists. A step added,
// dropped or renamed, and a skill renamed upstream, are what these two lists catch.
const SHORT_PATH_PAGE = "referencia/skills/camino-corto.md";
const SKILL_MAP_PAGE = "referencia/skills/mapa.md";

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

const WORKSHOP_DIRECTORY = "workshop";
// The name this folder was renamed from: the five steps live under one name, so a
// `guia` entry at the root is the rename reverting, not a second reading path.
const RETIRED_WORKSHOP_DIRECTORY = "guia";
const WORKSHOP_PAGE_NAME = /^([0-9]+)-.+\.md$/;
const EXPECTED_WORKSHOP_STEPS = 5;
const EXPECTED_RESULT_LINE = /^Resultado esperado\b/m;

// workshop/ is the reader's path and nothing else, so its direct children are read:
// a page that is not a numbered step, a folder, a link or any other file is
// material the reader would trip over. Machine-written names are skipped for the
// same reason the Markdown scan skips them, and a symlink is a stray whatever its
// name says: `readdirSync` reports it as neither the file nor the folder it points
// at, so a rule that trusted `isDirectory()` alone would walk past it.
function workshopStrayEntries() {
  const absolute = join(repoRoot, WORKSHOP_DIRECTORY);
  if (!existsSync(absolute) || !statSync(absolute).isDirectory()) {
    return [];
  }
  return readdirSync(absolute, { withFileTypes: true })
    .filter(
      (entry) =>
        !MACHINE_WRITTEN.has(entry.name) && !OPERATING_SYSTEM_WRITTEN.has(entry.name),
    )
    .filter((entry) => !entry.isFile() || !WORKSHOP_PAGE_NAME.test(entry.name))
    .map((entry) => ({ name: entry.name, kind: strayKind(entry) }));
}

// The message names what the stray is, because "not a step" alone leaves the
// reader hunting for which child of workshop/ the check means.
function strayKind(entry) {
  if (entry.isSymbolicLink()) {
    return "a link to another file";
  }
  if (entry.isDirectory()) {
    return "a subdirectory";
  }
  if (entry.name.toLowerCase().endsWith(".md")) {
    return "an unnumbered page";
  }
  return "a file that is not a step";
}

// Only the direct children of workshop/ count: a reference page lives outside the
// path, under referencia/. The digits are read whatever their width, so a page
// numbered `1-` is reported instead of escaping the rule.
function workshopPages() {
  const pages = [];
  for (const relativeFile of collectMarkdownFiles(WORKSHOP_DIRECTORY)) {
    if (dirname(relativeFile) !== WORKSHOP_DIRECTORY) {
      continue;
    }
    const name = basename(relativeFile);
    const match = name.match(WORKSHOP_PAGE_NAME);
    if (!match) {
      continue;
    }
    pages.push({ name, relative: relativeFile, digits: match[1], number: Number(match[1]) });
  }
  return pages.sort(
    (left, right) => left.number - right.number || left.name.localeCompare(right.name),
  );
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

// A skill is listed only when it opens its own table row. The map's prose names
// skills too, so a search anywhere on the page would forgive a deleted row: the
// name `ai-orchestrator` also appears in the paragraph under the table.
function tableRowNames(text) {
  const names = [];
  for (const line of text.split("\n")) {
    const row = line.match(/^\|\s*`([a-z0-9-]+)`/);
    if (row) {
      names.push(row[1]);
    }
  }
  return names;
}

// The page's own step headings are the count of what it teaches, so an eighth
// step fails whatever it names: a skill, or a CLI verb such as `ai-eng config`.
function shortPathStepNames(text) {
  const names = [];
  for (const line of text.split("\n")) {
    const step = line.match(/^## Paso \d+: `([^`]+)`/);
    if (step) {
      names.push(step[1]);
    }
  }
  return names;
}

function hasShellBlock(text) {
  return text.split("\n").some((line) => SHELL_FENCE.test(line));
}

// The labelled block is everything between its heading and the next heading,
// trimmed: the label carries the count the reader pastes, so the two have to
// agree. A missing heading returns null, which the caller reports by name.
function labelledBlock(text, headingPattern) {
  const lines = text.split("\n");
  for (let index = 0; index < lines.length; index += 1) {
    const heading = lines[index].match(headingPattern);
    if (!heading) {
      continue;
    }
    const body = [];
    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      if (lines[cursor].startsWith("## ")) {
        break;
      }
      body.push(lines[cursor]);
    }
    return { statedCount: Number(heading[1]), body: body.join("\n").trim() };
  }
  return null;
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

// A target is either fine or carries the problem to report. A destination with
// a bare `%` (`100%-coverage.md`) cannot be decoded into a path: reporting it
// keeps the scan going instead of aborting the whole run on a stack trace.
function linkProblem(relativeFile, rawTarget) {
  const withoutAnchor = rawTarget.split("#")[0].split("?")[0];
  if (withoutAnchor === "") {
    return null;
  }
  let targetPath;
  try {
    targetPath = resolve(repoRoot, dirname(relativeFile), decodeURI(withoutAnchor));
  } catch (error) {
    if (!(error instanceof URIError)) {
      throw error;
    }
    return `${relativeFile}: link target "${rawTarget}" is not a parseable path`;
  }
  return existsSync(targetPath) ? null : `${relativeFile}: broken link "${rawTarget}"`;
}

// A link promise is checked by following it: the README owes the reader a way
// into SESION.md, and a path that exists but is never linked is a page nobody
// finds.
function linksToFile(relativeFile, targetRelative) {
  const text = stripInlineCode(stripFencedBlocks(pageText(relativeFile)));
  const targetAbsolute = join(repoRoot, targetRelative);
  for (const rawTarget of linkTargets(text)) {
    if (isExternalTarget(rawTarget)) {
      continue;
    }
    const withoutAnchor = rawTarget.split("#")[0].split("?")[0];
    if (withoutAnchor === "") {
      continue;
    }
    let targetPath;
    try {
      targetPath = resolve(repoRoot, dirname(relativeFile), decodeURI(withoutAnchor));
    } catch (error) {
      if (!(error instanceof URIError)) {
        throw error;
      }
      continue;
    }
    if (targetPath === targetAbsolute) {
      return true;
    }
  }
  return false;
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
      const problem = linkProblem(relativeFile, rawTarget);
      if (problem) {
        problems.push(problem);
      }
    }
  }

  // Every concept page owes the reader one runnable example, and the chapter owes
  // the reader all seven: without the count, a deleted page would satisfy the rule
  // by having one less page to check.
  const concepts = conceptPages();
  if (concepts.length !== EXPECTED_CONCEPT_PAGES) {
    problems.push(
      `${CONCEPT_DIRECTORY}: holds ${concepts.length} concept page(s) where ${EXPECTED_CONCEPT_PAGES} are expected`,
    );
  }
  for (const relativeFile of concepts) {
    const text = readFileSync(join(repoRoot, relativeFile), "utf8");
    if (!hasShellBlock(text)) {
      problems.push(
        `${relativeFile}: no code block tagged with a shell (bash, sh, shell, zsh, console, cmd or powershell)`,
      );
    }
  }

  // The reference chapter on skills keeps its two pages: the short path and the map.
  const skillPages = collectMarkdownFiles(SKILLS_DIRECTORY);
  if (skillPages.length !== EXPECTED_SKILL_PAGES) {
    problems.push(
      `${SKILLS_DIRECTORY}: holds ${skillPages.length} skill page(s) where ${EXPECTED_SKILL_PAGES} are expected`,
    );
  }

  // The short path is the one thing the workshop practices: an eighth step, or
  // dropping one of the seven, is a silent scope change.
  const shortPathText = pageText(SHORT_PATH_PAGE);
  const taughtSteps = shortPathStepNames(shortPathText);
  const straySteps = taughtSteps.filter((name) => !SHORT_PATH_ITEMS.includes(name));
  if (taughtSteps.length !== SHORT_PATH_ITEMS.length || straySteps.length > 0) {
    const strayNote =
      straySteps.length > 0 ? ` (not a short-path item: ${straySteps.join(", ")})` : "";
    problems.push(
      `${SHORT_PATH_PAGE}: teaches ${taughtSteps.length} of the ${SHORT_PATH_ITEMS.length} short-path steps${strayNote}`,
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
  const listedSkills = tableRowNames(mapText);
  const missingSkills = SKILL_NAMES.filter((name) => !listedSkills.includes(name));
  const unknownRows = listedSkills.filter((name) => !SKILL_NAMES.includes(name));
  if (missingSkills.length > 0 || unknownRows.length > 0) {
    const complaints = [];
    if (missingSkills.length > 0) {
      complaints.push(`missing: ${missingSkills.join(", ")}`);
    }
    if (unknownRows.length > 0) {
      complaints.push(`not a skill: ${unknownRows.join(", ")}`);
    }
    problems.push(
      `${SKILL_MAP_PAGE}: lists ${listedSkills.length} of the ${SKILL_NAMES.length} skills as table rows (${complaints.join("; ")})`,
    );
  }

  // The workshop's reading path: `workshop/` holds exactly the five numbered steps
  // and nothing else, the numbers carry the order, and a page with no expected
  // result leaves the reader without the line that says whether the step worked.
  // The retired name is checked first, because a `guia` entry beside `workshop/`
  // puts the same five steps under two names and no link, dash or stray rule sees it.
  if (existsSync(join(repoRoot, RETIRED_WORKSHOP_DIRECTORY))) {
    problems.push(
      `${RETIRED_WORKSHOP_DIRECTORY}: retired name; the five steps live in ${WORKSHOP_DIRECTORY}/`,
    );
  }
  const pages = workshopPages();
  for (const stray of workshopStrayEntries()) {
    problems.push(
      `${WORKSHOP_DIRECTORY}/${stray.name}: workshop/ holds only the five numbered steps, not ${stray.kind}`,
    );
  }
  if (pages.length !== EXPECTED_WORKSHOP_STEPS) {
    problems.push(
      `${WORKSHOP_DIRECTORY}: holds ${pages.length} numbered step(s) where the path has ${EXPECTED_WORKSHOP_STEPS}`,
    );
  }
  const usedNumbers = new Map();
  for (let index = 0; index < pages.length; index += 1) {
    const page = pages[index];
    const found = String(page.number).padStart(2, "0");
    const expected = String(index + 1).padStart(2, "0");
    if (page.digits.length !== 2) {
      problems.push(
        `${page.relative}: workshop/ pages number with two digits; this one uses "${page.digits}"`,
      );
    }
    const alreadyUsedBy = usedNumbers.get(page.number);
    if (alreadyUsedBy) {
      problems.push(`${page.relative}: numbered ${found}, already used by ${alreadyUsedBy}`);
    } else {
      usedNumbers.set(page.number, page.relative);
    }
    if (page.number !== index + 1) {
      problems.push(
        `${page.relative}: numbered ${found} where the sequence expects ${expected}`,
      );
    }
    if (!EXPECTED_RESULT_LINE.test(readFileSync(join(repoRoot, page.relative), "utf8"))) {
      problems.push(
        `${page.relative}: no "Resultado esperado" line saying what success looks like`,
      );
    }
  }

  // The presenter's script is a deliverable too, and the README owes the reader a
  // way to find it: a session document nobody links is a session nobody runs.
  if (!existsSync(join(repoRoot, SESION_PAGE))) {
    problems.push(`${SESION_PAGE}: required page is missing`);
  }
  if (!linksToFile(README_PAGE, SESION_PAGE)) {
    problems.push(`${README_PAGE}: does not link to ${SESION_PAGE}`);
  }

  // The deliverables of the workshop's last stage: the problem page and the entry
  // the organizer reads. A missing one is a broken promise.
  for (const requiredPage of REQUIRED_PAGES) {
    if (!existsSync(join(repoRoot, requiredPage))) {
      problems.push(`${requiredPage}: required page is missing`);
    }
  }

  const abstractText = pageText(ABSTRACT_PAGE);
  if (abstractText.length > 0) {
    for (const block of ABSTRACT_BLOCKS) {
      const found = labelledBlock(abstractText, block.heading);
      if (!found) {
        problems.push(
          `${ABSTRACT_PAGE}: no "## ... (<n> caracteres ...)" heading for the ${block.label}`,
        );
        continue;
      }
      if (found.body.length > block.limit) {
        problems.push(
          `${ABSTRACT_PAGE}: ${block.label} is ${found.body.length} characters, over the ${block.limit} limit`,
        );
        continue;
      }
      if (found.statedCount !== found.body.length) {
        problems.push(
          `${ABSTRACT_PAGE}: ${block.label} label says ${found.statedCount} characters but the block has ${found.body.length}`,
        );
      }
    }
  }

  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`check: ${problem}`);
    }
    console.error(`check: FAILED with ${problems.length} problem(s)`);
    process.exit(1);
  }

  const workshopRange = `01 to ${String(pages.length).padStart(2, "0")}`;
  console.log(
    `check: OK. Scanned ${files.length} author Markdown file(s): no broken links, no dashes, no forbidden strings. workshop/ holds its ${pages.length} numbered steps ${workshopRange} and no stray entry beside them, each with its expected result; referencia/conceptos/ keeps its ${EXPECTED_CONCEPT_PAGES} pages and referencia/skills/ its ${EXPECTED_SKILL_PAGES}, with "${SHORT_PATH_PAGE}" teaching its ${SHORT_PATH_ITEMS.length} steps and "${SKILL_MAP_PAGE}" listing its ${SKILL_NAMES.length} skills as table rows. ${SESION_PAGE} exists and ${README_PAGE} links it, the ${REQUIRED_PAGES.length} required pages exist, ${concepts.length} concept page(s) carry a shell code block, and both abstract blocks stay under 400 and 1000 characters.`,
  );
}

main();
