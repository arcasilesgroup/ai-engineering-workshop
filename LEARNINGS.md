# Learnings

Accumulated failures and lessons from building features, mostly written by `/ai-orchestrator`. Every planner, implementer, test writer and reviewer reads **Rules** before starting.

- **Log** is append-only: never edit or delete an entry.
- **Rules** is the distilled version. A lesson is promoted here once it has recurred (2 or more log entries) or caused a human-review rejection or a circuit-breaker stop. Each rule cites the entries it came from.

## Rules

- R1: Run the mechanism before promising it: execute the flag, read the lock's asset list, reproduce a cause before naming it, and claim a CI step only when a workflow runs that exact command. (from L2, L5)
- R2: Write from what you verified, and say each fact once: cut a sentence that survives deletion with nothing lost, and delete a definition or a promise another page already carries. (from L3, L4, L7, L9)
- R3: Drive a check from the full Markdown universe and the page's own structure, never from a narrow allowlist or a name search anywhere on the page. (from L1, L4)
- R4: A check's message is a claim: never announce a rule wider than the code enforces, and assert the property instead of a hand-counted number. (from L3, L5)
- R5: Organise the guide by the reader's single path and end it in something the reader builds: the reference and the presenter material live outside the path, the last step is worth finishing, and the goal names that act, not the setup. (from L6, L8)
- R6: Read the PRD's Goal and Out of scope before writing the example: what the scope excludes binds the copy as much as what it includes. (from L6, L7)
- R7: Name a thing after the reader's vocabulary and treat a move, a delete or a rename as a vocabulary sweep, not a redirect: the retired name leaves every prose page, link, failure message, identifier and fixture, because a synonym only the writer uses, or a stale name on a site the change did not touch, costs a second change. (from L1, L9, L10, L11)

## Log

<!--
### L<n> · YYYY-MM-DD · <feature-slug> #<checkpoint> · <gate: behavior|ui|review|human|circuit-breaker>
- **Failure:** what failed, as the gate reported it
- **Root cause:** why, not just what
- **Fix:** what changed
- **Lesson:** one reusable sentence for next time
- **Tags:** e.g. auth, db, migration, ui, tests, webhooks
-->

### L1 · 2026-10-06 · workspace-gobernado #1 · review
- **Failure:** the adversarial review ruled FAIL with 2 BLOCKER, 2 MAJOR and 5 MINOR findings: the changelog still taught the dead install and deleted paths; the link checker resolved only one Markdown link form (inline), missing reference-style links and HTML `a href` / `img src`; fenced and inline code was scanned as live content; `AGENTS.md` was missing the docs-only note and still prescribed `tsc`/`oxlint`/`bun test`.
- **Root cause:** the verification floor was built as a narrow allowlist over one link syntax and one prose model, and the hard delete left the repository's own docs (CHANGELOG, AGENTS.md Context) describing material that no longer exists.
- **Fix:** `scripts/check.mjs` now scans the Markdown universe minus an explicit machine-written denylist, resolves inline, reference and HTML links, handles angle destinations, and strips fences and code spans for links and dashes while keeping the forbidden-string scan on raw text. Landed `scripts/e2e.sh`, corrected `CHANGELOG.md`, `AGENTS.md`, `.gitignore`, `.markdownlint-cli2.jsonc` and the CI workflow.
- **Lesson:** a doc check built on an allowlist and one syntax is a false-negative machine; drive it from the linter's own universe, enumerate every link form, and strip code for links but never for stale commands.
- **Tags:** docs, markdown, checks, links, ai-eng

### L2 · 2026-10-06 · workspace-gobernado #2 · review
- **Failure:** the adversarial review ruled FAIL: the guide claimed `--yes` governs the detected surfaces (the binary always picks `claude-code` unless `--surface` names the rest); it claimed `ai-eng update` regenerates `FILEMAP`/`LEARNINGS`/`PERMISSIONS`/`CHANGELOG` (they are planted once and never rewritten); and it promised that the same check runs on every pull request when the generated CI workflow never calls `ai-eng doctor`.
- **Root cause:** the copy was written from expectation, not from the binary: surface detection, the scope of `ai-eng update`, doctor's CI coverage and `init`'s own prompts were never exercised against ai-eng 2.6.0 before being promised.
- **Fix:** the guide and README now quote only verified binary behaviour (`--yes` = `claude-code`, `--surface` for the rest, update's seven rewritten assets, init's global-canon question, the real closing line, the git-identity need). The platform split only stays where the command actually differs, and the CI sentence now says what the workflow really runs.
- **Lesson:** before writing "this flag detects X" or "update regenerates Y", run the flag and read the lock's asset list; a CI promise is true only if a workflow step runs that exact command.
- **Tags:** docs, ai-eng, cli, install, ci

### L3 · 2026-10-06 · workspace-gobernado #3 · review
- **Failure:** the adversarial review ruled FAIL with 2 MAJOR and 5 MINOR: a definition line read as if the reader's agent were the harness; four pages carried the empty "no es X, es Y" flourish with no fact inside; the hooks expected output was missing a line; a git log snapshot was stale; the concept-block rule accepted ```text while claiming "executable"; the rule had no regression test; and a hook was defined as "before running" while the page also covered PostToolUse.
- **Root cause:** the pages were written for rhetorical effect and the check announced a rule wider than it enforced, so the prose and the floor disagreed with reality.
- **Fix:** rewrote the flourishes and the two definitions as facts, refreshed the transcripts, narrowed the shell-tag rule to `bash|sh|shell|zsh|console|cmd|powershell`, and added `scripts/check.test.sh` covering six mutations (broken link, dash, forbidden string, stripped block, untagged fence, clean tree).
- **Lesson:** if a sentence survives deletion with nothing lost, it carried no fact; write the fact or cut it. And a rule's message is a claim: never say "executable" while accepting `text`.
- **Tags:** docs, conceptos, anti-slop, check, tests

### L4 · 2026-10-07 · workspace-gobernado #4 · review
- **Failure:** the adversarial review ruled FAIL with 1 MAJOR and 8 MINOR: the map count looked for each skill name anywhere on the page, so deleting the `ai-orchestrator` row still passed; the pages promised a caller column that did not exist; the loop definition was duplicated; the short-path count accepted an eighth CLI step; and `check.test.sh` mutated the real tree so a parallel markdownlint reported a false MD012.
- **Root cause:** the floor asked whether a name appeared anywhere instead of reading the page's own structure, and the regression script mutated the working tree it was testing.
- **Fix:** `check.mjs` now counts map table rows and `## Paso` headings; `check.test.sh` copies the tree to a temp dir and runs `node scripts/check.mjs --root`, so no mutation touches the working copy; the duplicate promises were removed and the README names every case.
- **Lesson:** a count must be read from the structure it claims to count, never from a name search anywhere on the page; and a test that mutates the tree under test must run on a copy.
- **Tags:** docs, check, tests, counts

### L5 · 2026-10-07 · workspace-gobernado #5 · review
- **Failure:** the adversarial review ruled FAIL with 1 MAJOR and 5 MINOR: the problems page named two git-floor causes that do not hold (a clone on a machine with `init.templateDir` is born guarded, and `ai-eng init` creates `.git` itself); the abstract never mentioned the 45 min version; the showcase contradicted its own agenda; a workshop index sentence promised links that did not exist; the abstract tests pinned hand-counted character numbers; and the teaser said "acción" where the repository says "llamada".
- **Root cause:** the copy was written from expectation and the tests were pinned to hand-counted numbers, so the prose and the regression both promised things the binary and a legitimate edit do not hold.
- **Fix:** rewrote the git-floor cause to the verified triggers and named `init.templateDir` as the clone guard; added the 45 min line and "antes de cada llamada"; gave 0:08 its own throwaway repository; linked the three rows; asserted the stable "over the 400/1000 limit" tail and added a label-only mutation.
- **Lesson:** measure the mechanism before naming a cause, and assert the property, never a hand-counted number.
- **Tags:** docs, problemas, abstract, tests, ai-eng

### L6 · 2026-10-07 · workspace-gobernado · human
- **Failure:** at the app review the human rejected the finished feature: the guide ends at `ai-eng doctor` in green and never shows the reader how to open the agent (ADE) on the governed repository and use the skills to create a project. The workshop promises hands-on work and delivered setup only.
- **Root cause:** the PRD's Goal stopped at "from zero to doctor green", so every checkpoint, the test plan and the adversarial reviews optimised for a correct install path, and none of them asked whether the reader ever builds anything.
- **Fix:** a new checkpoint 6 adds `guia/04-abre-tu-ade.md` (open the agent, trust the workspace, `/ai-config-to-project`, confirm the short-path skills) and `guia/05-crea-el-proyecto.md` (`/ai-brainstorm` then `/ai-orchestrator` then `/ai-verify` to create the workshop project), links them from the README and the 4 h agenda, and makes the check enforce that the guide numbers 01 to 05 consecutively.
- **Lesson:** a product goal that stops at setup is a setup product; before calling a workshop done, ask what the reader builds with it, and make that the last step of the path.
- **Tags:** docs, scope, workshop, human-review

### L7 · 2026-10-07 · workspace-gobernado #6 · review
- **Failure:** the adversarial review ruled FAIL with 2 MAJOR and 5 MINOR: `guia/05` promised a from-scratch example the PRD's Out of scope excluded; each "Resultado esperado" restated `camino-corto.md` almost verbatim; the pages told the reader to answer `aprobar`, a word no stop list has; Zed was listed among the surfaces that behave the same; and "un commit por checkpoint" missed the orchestrator's commit types.
- **Root cause:** the new pages restated the PRD contract and `camino-corto`'s definitions instead of applying them, and named stop words and surface tiers the tools never said.
- **Fix:** `05` now names the reader's own repository in a throwaway branch, the counter as the practice-repo rehearsal and a green gate as the end state; the expected results were trimmed to the applied outcome plus a link; `04`/`05` use the real stop words; the PRD's Goal and Out of scope were reconciled by the orchestrator.
- **Lesson:** read the PRD's Goal and Out of scope before writing the example, and let a step's expected result be the outcome on disk, never a definition another page already owns.
- **Tags:** docs, scope, workshop, prd

### L8 · 2026-10-07 · workspace-gobernado · human
- **Failure:** at the second app review the human rejected the shape again: `guia/` mixed the five steps with a separate `guia/sesion/` folder (practice repo, 4 h agenda, 45 min showcase) and with the reference chapters, so the reader had to jump around instead of following one path; and step 05 rehearsed a throwaway word-count script instead of building a real, fun web project.
- **Root cause:** the guide was organised by the artefacts the writer could think of rather than by the reader's single path, and the project of step 05 was chosen to be safe rather than worth building.
- **Fix:** checkpoint 7 leaves `guia/` with the five numbered steps and nothing else, moves the concepts and the skill pages to `referencia/`, folds the practice repository into step 02, moves how the session is run to a single root `SESION.md` for the presenter, and rewrites step 05 to build a small, fun single-page web app with the skills.
- **Lesson:** organise a hands-on guide by the reader's one path, keep reference and presenter material outside it, and give the last step a project worth finishing rather than a safe rehearsal.
- **Tags:** docs, structure, workshop, human-review

### L9 · 2026-10-07 · workspace-gobernado #7 · review
- **Failure:** the adversarial review ruled FAIL with 1 MAJOR and 9 MINOR: step 05 re-inserted a definition `camino-corto.md` owns; the move to `referencia/` left stale wording in `SESION.md`, `CHANGELOG.md`, `mapa.md` and `02`; the check's own comment named a moved path; the `guia/` "no subdirectory" rule was blind to symlinks and non-Markdown children; and step 05 promised `localStorage` favourites while telling the reader to open the file directly, which has no storage origin in Safari.
- **Root cause:** the checkpoint-7 rewrite re-derived a definition another page owns, and the move was done without re-reading every page it touched, so the check and the copy kept pointing at the old tree.
- **Fix:** step 05 links instead of restating; `SESION.md`, `README.md`, `CHANGELOG.md`, `mapa.md` and `02` realign with the moved tree; `guideStrayEntries()` flags every stray child with two matching mutations; and the serve command for the page is written down.
- **Lesson:** a page that moves must pass the "one fact, one page" check on every page it touches, and a page that needs a browser origin must say how to serve it.
- **Tags:** docs, structure, check, browser

### L10 · 2026-10-07 · workspace-gobernado · human
- **Failure:** at the third app review the human asked for the guide folder to be named `workshop/`: `guia/` is a synonym, and the material is the workshop.
- **Root cause:** the folder was named by the writer, not by the reader, and nothing in the plan checked that the repository's vocabulary matches the workshop's own name.
- **Fix:** checkpoint 8 renames `guia/` to `workshop/` and updates every reference, link and rule.
- **Lesson:** name a folder after what the reader calls it; a synonym invented by the writer is a second name for the same thing and costs a rename.
- **Tags:** docs, naming, workshop, human-review

### L11 · 2026-10-07 · workspace-gobernado #8 · review
- **Failure:** the adversarial review ruled FAIL with 1 MAJOR and 3 MINOR: the folder was renamed to `workshop/` but the prose still called it "la guía" on eleven lines, the check's own failure messages said "the guide", a runnable demo used the synonym, and a restored `guia/` folder left the check green.
- **Root cause:** the rename moved the path but not the vocabulary, and the floor only knew the new path, so the retired name could return unopposed.
- **Fix:** the prose says "el taller" (or the literal `workshop/`), the floor's messages and identifiers say workshop only, the demo task names no folder, and a new rule with a mutation fails a returning `guia` entry.
- **Lesson:** a folder rename is a vocabulary change: grep the retired word across prose, failure messages, identifiers and fixtures in the same commit, not only links.
- **Tags:** docs, naming, check, workshop
