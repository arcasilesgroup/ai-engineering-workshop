// Verification floor for the workshop repository.
// Zero external dependencies: runnable with `node scripts/check.mjs`.
// It only inspects author-written Markdown, never the files ai-eng writes.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const EM_DASH = "\u2014";
const EN_DASH = "\u2013";
const FORBIDDEN_STRINGS = ["ai-eng install", "uv tool install", "0.8.1"];

function collectMarkdownFiles(relativeDir) {
  const absolute = join(repoRoot, relativeDir);
  if (!existsSync(absolute) || !statSync(absolute).isDirectory()) {
    return [];
  }
  const found = [];
  for (const entry of readdirSync(absolute, { withFileTypes: true })) {
    const relative = join(relativeDir, entry.name);
    if (entry.isDirectory()) {
      found.push(...collectMarkdownFiles(relative));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      found.push(relative);
    }
  }
  return found;
}

function scannedFiles() {
  const files = [];
  if (existsSync(join(repoRoot, "README.md"))) {
    files.push("README.md");
  }
  files.push(...collectMarkdownFiles("guia"));
  files.push(...collectMarkdownFiles("sessionize"));
  return files;
}

function linkTargets(text) {
  const targets = [];
  const pattern = /\]\(([^)]+)\)/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    targets.push(match[1].trim());
  }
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
  const withoutTitle = rawTarget.split(/\s+/)[0];
  const withoutAnchor = withoutTitle.split("#")[0].split("?")[0];
  if (withoutAnchor === "") {
    return null;
  }
  return resolve(repoRoot, dirname(relativeFile), decodeURI(withoutAnchor));
}

function main() {
  const files = scannedFiles();
  const problems = [];

  for (const relativeFile of files) {
    const text = readFileSync(join(repoRoot, relativeFile), "utf8");

    if (text.includes(EM_DASH) || text.includes(EN_DASH)) {
      problems.push(`${relativeFile}: contains an em dash or en dash`);
    }

    for (const forbidden of FORBIDDEN_STRINGS) {
      if (text.includes(forbidden)) {
        problems.push(`${relativeFile}: contains forbidden string "${forbidden}"`);
      }
    }

    for (const rawTarget of linkTargets(text)) {
      if (isExternalTarget(rawTarget)) {
        continue;
      }
      const resolved = resolveLink(relativeFile, rawTarget);
      if (resolved && !existsSync(resolved)) {
        problems.push(`${relativeFile}: broken link "${rawTarget}"`);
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

  console.log(
    `check: OK. Scanned ${files.length} author Markdown file(s): no broken links, no dashes, no forbidden strings.`,
  );
}

main();
