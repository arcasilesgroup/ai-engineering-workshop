# Review thread · workspace-gobernado #1

Checkpoint 1 · "Suelo de verificación, gobierno propio y borrado duro" · size xs

## Scope

Goal: create the repository's verification floor (`npm run check` over `scripts/check.mjs` plus markdownlint), govern this repo with ai-eng 2.6.0 (it is its own demonstration), and hard-delete the obsolete material.

Acceptance (from the plan): `npm run check` passes in a clean clone; `ai-eng doctor` exits 0 with 0 FAIL; `.ai/`, `pre-event/` and `workshop/` do not exist; `npm run check` exits non-zero when a broken internal link, an em dash or a forbidden string is introduced.

Verify commands: the `verify` array of checkpoint 1 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

package.json, package-lock.json, scripts/check.mjs, .markdownlint-cli2.jsonc, README.md, .gitignore, AGENTS.md, DECISIONS.md, FILEMAP.md, LEARNINGS.md, PERMISSIONS.md, .ai-engineering/config.toml, .ai-engineering/overrides.toml, .ai-engineering/arch.rules.json, .ai-engineering/ai-eng.lock, .ai-engineering/workflow/checkpoints/viewer.html, .github/workflows/ai-eng-check.yml

## deleted

pre-event/**, workshop/**, .ai/**

## Commits under review

cff89e4 feat(workspace-gobernado): checkpoint 1 verification floor and hard delete
080322a chore(ai-eng): install governance 2.6.0

<!-- findings below -->

## F1 · BLOCKER · fixed

**Where:** `CHANGELOG.md:9-20` (with `scripts/check.mjs:32-40`, `.markdownlint-cli2.jsonc:13`)

**Critic (r1):** The hard delete deleted `pre-event/` and `workshop/`, but the committed `CHANGELOG.md` still teaches the obsolete material: line 14 prescribes `ai-eng install`, line 12 prescribes `0.8.1`, and lines 9-11 and 19-20 describe `pre-event/playground/` and `workshop/_private/` as current. This is exactly the failure the feature exists to fix (PRD: "quien lo sigue hoy falla en el primer comando"). The floor cannot see it by construction: `scannedFiles()` only returns `README.md`, `guia/**` and `sessionize/**`, and `.markdownlint-cli2.jsonc:13` ignores `CHANGELOG.md` even though it is author-written (last edited 25 May, not by `ai-eng init`), contradicting the script's own claim in `scripts/check.mjs:3`. The "author Markdown" exclusion is an allowlist, so any unlisted author file is invisible while markdownlint still lints it. → Rewrite the `[Unreleased]` block with the checkpoint-1 changes (old entries belong to history, not to the description of the current repo), and change `scannedFiles()` to walk `**/*.md` and subtract the real machine-written denylist (`AGENTS.md`, `DECISIONS.md`, `FILEMAP.md`, `LEARNINGS.md`, `PERMISSIONS.md`, `CHANGELOG.md` only if `ai-eng` rewrites it, `.ai-engineering/**`, `.github/**`, `node_modules/**`) so a file cannot hide by not being listed.

**Fixer (r1):** fixed — `CHANGELOG.md` rewritten: the `[Unreleased]` block now describes checkpoint 1 (the hard delete, the README rewrite, the governance install, the two scripts and the linter) with no forbidden string and no dead path (`CHANGELOG.md:9-17`); the historical `[1.0.0]` entries stay as history. `CHANGELOG.md` dropped from the markdownlint ignores (`.markdownlint-cli2.jsonc:6-13`) and from the scan denylist, so author files are scanned while the five machine-written files stay excluded (`scripts/check.mjs:25-35`). · verify: `node scripts/check.mjs` → `Scanned 2 author Markdown file(s)`, exit 0; `npx markdownlint-cli2` → 2 files, 0 issues ✓

## F2 · BLOCKER · fixed

**Where:** `scripts/check.mjs:42-50`

**Critic (r1):** Only the inline form `](target)` is matched, so reference-style links are never resolved. Proved with a fixture copy of the script outside the repo (`/tmp/ck`): a file containing `[otro][ref]` plus `[ref]: ./no-existe-ref.md` produced no error at all. A relative internal link written in a form of Markdown the check ignores is a fault it fails to catch. → Also collect link definitions (`/^ {0,3}\[[^\]]+\]:\s*(\S+)/gm`) and resolve them like inline targets.

**Fixer (r1):** fixed — `linkTargets()` now also collects reference definitions (`scripts/check.mjs:114`, footnote labels excluded) and resolves them with the same `resolveLink()` as inline targets. · verify: fixture in `/tmp/ck2` whose only fault is `[otro][ref]` plus `[ref]: ./no-existe-ref.md` → `check: README.md: broken link "./no-existe-ref.md"`, exit 1 ✓

## F3 · BLOCKER · fixed

**Where:** `scripts/check.mjs:42-50`

**Critic (r1):** Same function, second hole: HTML links in Markdown (`<a href="./no-existe-html.md">x</a>`, `<img src="...">`) are not links as far as the regex is concerned. Proved with the same fixture: not reported. → Extract `href="..."` / `src="..."` targets too, or state the limit explicitly in the checkpoint notes instead of claiming "no broken links" in the OK line.

**Fixer (r1):** fixed — `linkTargets()` now collects raw HTML destinations too (`scripts/check.mjs:115`, both quoting styles). · verify: same fixture with `<a href="./no-existe-html.md">x</a>` and `<img src="./no-existe-img.png">` → both reported as broken links, exit 1 ✓

## F4 · MAJOR · fixed

**Where:** `scripts/check.mjs:73-95`

**Critic (r1):** The scan is textual, so content inside fenced code blocks and inline code is treated as live content. Fixture proof: a file whose only "broken link" was inside a ```markdown fence failed the check. Checkpoint 3 requires an executable example at the end of every `guia/conceptos/*.md`, and checkpoints 2-5 will document commands, links and the dash rule inside fences, so the floor will redden on correct content and the author will be pushed to weaken the examples. → Strip fenced blocks (```` ``` ```` to closing fence) and inline code spans before scanning, then run the link/dash/string checks on the remaining prose.

**Fixer (r1):** fixed — `stripFencedBlocks()` (`scripts/check.mjs:65`) and `stripInlineCode()` (`scripts/check.mjs:85`) feed the link and dash checks (`scripts/check.mjs:143`); the forbidden-string check still reads the raw text on purpose (`scripts/check.mjs:148`), with the reason stated in the header comment (`scripts/check.mjs:7-10`). · verify: fixture with a broken link inside a ```` ```markdown ```` fence → not reported, exit 0; fence containing `ai-eng install` → reported, exit 1; em dash in prose → reported ✓

## F5 · MAJOR · fixed

**Where:** `AGENTS.md:27-34` (also `AGENTS.md:24`, `AGENTS.md:69-70`)

**Critic (r1):** Checkpoint task 1.7 ("Anotar en `AGENTS.md` que este repo es solo documentación (sin `src/`), para explicar el aviso de arranque de doctor") left no trace: `grep -i` over `AGENTS.md` finds no documentation-only note, while line 24 still declares `typecheck: tsc --noEmit · lint: oxlint · test: bun test` and line 70 says "You may edit `src/**` freely". Every agent that reads this file is told to run commands that do not exist in a docs-only repo, and the acceptance criterion that calls the bootstrap WARN "expected" is nowhere in the repo. → Write the note in `AGENTS.md` → Project config → Context ("repositorio de documentación, sin `src/`; el WARN `arch · bootstrap mode` de `ai-eng doctor` es esperado") and neutralise the unused `src/**` and tsc/oxlint/bun-test lines.

**Fixer (r1):** fixed — `AGENTS.md:34` now states the repository is documentation only, that `tsc`/`oxlint`/`bun test` do not apply, and that the `arch · bootstrap mode` WARN is expected; `AGENTS.md:23-24` lists the real commands (`npm install`, `npm run check`, `bash scripts/e2e.sh`, `ai-eng doctor`); `AGENTS.md:70` no longer invites edits to `src/**`; the two `Pull requests` lines (`AGENTS.md:84,86`) drop the nonexistent lint/typecheck suite. · verify: `grep -n "documentation only" AGENTS.md` ✓; `ai-eng doctor` → `0 FAIL` ✓

## F6 · MINOR · fixed

**Where:** `README.md:22`

**Critic (r1):** The front door tells the reader to run `bash scripts/e2e.sh`, which does not exist at this checkpoint (`scripts/` holds only `check.mjs`), so "Cómo empezar" fails on step three with `No such file or directory`. → Either land `scripts/e2e.sh` (checkpoint 2) or remove lines 22 and 27 until it exists.

**Fixer (r1):** fixed — landed the minimal `scripts/e2e.sh`: `mktemp -d` with a cleanup trap, `git init --quiet`, `ai-eng init --yes`, `ai-eng doctor`, fails unless the summary says `0 FAIL`. The README lines now point at a real file. · verify: `CI=true bash scripts/e2e.sh` → `16 checks: 15 OK · 1 WARN · 0 FAIL` and `e2e: OK`, exit 0 ✓

## F7 · MINOR · fixed

**Where:** `.gitignore:33-34`

**Critic (r1):** `workshop/_private/` is a dead ignore rule for a directory deleted in this checkpoint, and it is a stale reference to `workshop/` in a committed file. → Delete the `# Private workshop drafts` line together with the rule.

**Fixer (r1):** fixed — the `# Private workshop drafts (keep local-only)` comment and the `workshop/_private/` rule are gone; `.gitignore` now ends with the `Workshop scratch` block. · verify: `grep -c workshop .gitignore` → 0 ✓

## F8 · MINOR · fixed

**Where:** `scripts/check.mjs:60-67`

**Critic (r1):** Angle-bracket destinations are resolved with the brackets kept, so a link that works is reported broken. Fixture proof: `[e](<exists.md>)` in a directory where `exists.md` exists produced `broken link "<exists.md>"`. The reported target also keeps the title in the angle form. → Strip surrounding `<`/`>` before `decodeURI` and split the title on the real delimiter once.

**Fixer (r1):** fixed — new `parseDestination()` (`scripts/check.mjs:90`) unwraps `<...>` and splits an optional title once; every link form goes through it. · verify: fixture with `[e](<existe.md>)` where `existe.md` exists → no problem reported, exit 0 ✓

## F9 · MINOR · fixed

**Where:** `.github/workflows/ai-eng-check.yml:17` (and the `Project checks` step, line 63-72)

**Critic (r1):** The committed CI gate pins `AI_ENG_VERSION: v2.0.0-rc.1`, an older governor than the `2.6.0` that `.ai-engineering/ai-eng.lock`, `AGENTS.md` and the README all target, and it only runs scripts named `typecheck`, `lint`, `test`, `arch`, so this repository's own `npm run check` never runs in CI. The floor exists locally and is not enforced on `push`/`pull_request`. → Pin the workflow governor to `v2.6.0` and add a step that runs `npm run check` (or record both choices deliberately in `DECISIONS.md`).

**Fixer (r1):** fixed — `.github/workflows/ai-eng-check.yml:17` now pins `v2.6.0`, matching `ai-eng.lock`, `AGENTS.md` and the README; a new `Project floor — npm run check` step (line 65) runs `npm ci && npm run check` before the generic `typecheck lint test arch` loop. · verify: the step runs the same command that passes locally here, `npm run check` exit 0; `ai-eng doctor` after the edit → `14 OK · 2 WARN · 0 FAIL` (same as before, the lock hash check `assets · installed by 2.6.0` still passes) ✓

## F10 · MINOR · fixed

**Where:** `scripts/check.mjs:32-40` (and `scripts/check.mjs:25`)

**Critic (r1):** The allowlist makes the floor narrower than it sounds: today it scans exactly one file (`check: OK. Scanned 1 author Markdown file(s)`), and any author file outside `README.md`, `guia/**`, `sessionize/**` is invisible even though markdownlint lints it. Same class: `entry.name.endsWith(".md")` skips `UPPER.MD`, whose dash and broken link went unreported in the fixture. → Drive the scan from the same glob universe markdownlint uses, and match the extension case-insensitively.

**Fixer (r1):** fixed — `scannedFiles()` (`scripts/check.mjs:57`) walks the repository from `.` and subtracts `MACHINE_WRITTEN` (`scripts/check.mjs:25`), the five machine-written files plus `.ai-engineering`, `.github`, `.git` and `node_modules`; the extension match is case-insensitive (`scripts/check.mjs:50`). It is the same universe markdownlint lints, minus that denylist. · verify: fixture with `guia/otro.md` and `UPPER.MD` each holding a broken link → both reported, exit 1; repo run now scans 2 files instead of 1 ✓

## Verify commands re-run (this reviewer)

| # | Command | Result |
|---|---|---|
| 1 | broken link injection | exit 0, "el check no detectó" not printed → detects |
| 2 | em dash injection | exit 0, detects |
| 3 | forbidden string injection | exit 0, detects |
| 4 | `npx markdownlint-cli2 "README.md" "guia/**/*.md" "sessionize/**/*.md"` | exit 0, but `Linting: 1 file` — both directory globs match nothing today, so this verify cannot notice the guide never appears |
| 5 | `ai-eng doctor` | exit 0, `16 checks: 14 OK · 2 WARN · 0 FAIL` (WARN 1 = bootstrap, expected; WARN 2 = orphan `brainstorm.html`, not a checkpoint-1 defect) |
| 6 | `test ! -e .ai && test ! -e pre-event && test ! -e workshop` | exit 0 |

`npm run check` clean run: exit 0, 1 file scanned. README.md hash identical before and after the injections (verified with `shasum`).
