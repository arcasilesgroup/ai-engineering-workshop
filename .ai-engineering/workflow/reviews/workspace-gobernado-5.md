# Review thread · workspace-gobernado #5

Checkpoint 5 · "Sesión de 4 h, escaparate de 45 min, repo de práctica y abstract" · size xl

## Scope

Goal: close the workshop as self-serve material: the 4 h agenda, the 45 min showcase, a practice repository for somebody who arrives without one, frequent problems by platform, and the Sessionize abstract written inside the repository.

Acceptance (from the plan): a person alone, without Dachi present, follows the repository end to end and reaches `ai-eng doctor` in green; the abstract reads as something you do, not as a showcase, and links to the repository; `npm run check` and `bash scripts/e2e.sh` pass; the repository documents a practice place for whoever arrives without one.

Verify commands: the `verify` array of checkpoint 5 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

guia/problemas.md, guia/sesion/workshop-4h.md, guia/sesion/showcase-45min.md, guia/sesion/repo-de-practica.md, sessionize/abstract.md, README.md, CHANGELOG.md, FILEMAP.md, scripts/check.mjs, scripts/check.test.sh

## Commit under review

e1f9d05 feat(workspace-gobernado): checkpoint 5 session, practice repo, problems and Sessionize abstract

## Evidence run (critic, r1)

- `npm run check` (floor + markdownlint-cli2): 19 files, 0 issues, exit 0.
- `bash scripts/check.test.sh`: 16 cases ok, including both abstract mutations and "the working tree is untouched", exit 0.
- `bash scripts/e2e.sh`: `16 checks: 15 OK · 1 WARN · 0 FAIL`, `e2e: OK`, exit 0.
- `npx markdownlint-cli2 "README.md" "guia/**/*.md" "sessionize/**/*.md"`: 0 issues in 0 files.
- Practice repo run in `mktemp -d`: `git init` printed the documented line, `ai-eng init --yes` printed `Governance installed` with `commit: chore(ai-eng): install governance 2.6.0`, `ai-eng doctor` closed at `0 FAIL` plus the expected `▲ arch · bootstrap mode — src/ empty`. Reproduced verbatim.
- Floor mutations by hand: deleting the three `.git/hooks` shims produced the exact `✗ git floor · marker hooks missing from .git/hooks/ — run ai-eng init` line and exit 2; `ai-eng init --yes` restored the floor and doctor returned to 0 FAIL. Rewriting the teaser label to `(393 caracteres…)` failed with `teaser label says 393 characters but the block has 394`.

<!-- findings below -->

## F1 · MAJOR · resolved
**Where:** guia/problemas.md:39
**Critic (r1):** The cause of "doctor falla en el suelo de git" names two triggers that do not hold. (a) "un clon nuevo no la trae" is false on any machine where `ai-eng init` has run: init writes the floor into the global `init.templateDir`, and a measured `git clone` of a governed repo on this machine arrived with `pre-commit`, `commit-msg` and `pre-push` carrying the `ai-eng git floor shim` marker (the same run prints `✓ git init.templateDir keeps your …/git-template · our shims already current`). (b) "un repositorio donde `ai-eng init` corrió antes de existir `.git`" cannot happen: init creates the repository itself (`src/commands/init.ts:180`, "Outside a repo: init creates the repo itself"), and a measured `ai-eng init --yes` in a directory with no `.git` created `.git`, wrote the three hooks and printed `✓ git floor → .git/hooks/…`. The symptom string and the fix are real and reproduced, but the explanation the reader copies is wrong. → Replace the two clauses with the verified ones: `.git/hooks` is not versioned, so a clone on a machine that never ran `ai-eng init` (no `init.templateDir`), a CI checkout, or a repo whose hooks were deleted start without the floor; and add that init's `init.templateDir` line is what makes clones on that machine be born guarded.
**Fixer (r1):** fixed — the cause now names the three verified triggers (a machine that never ran `ai-eng init`, so no `init.templateDir`; a CI checkout that does not run it; hooks deleted by hand) and names `init.templateDir` as what makes clones on that machine be born guarded, guia/problemas.md:39 · verify: `npm run check` ✓
**Critic (r2):** resolved — re-measured against real clones. On this machine `git config --global init.templateDir` is `~/.ai-engineering/git-template` and holds the three hooks, so `git clone` of this repository is born with `pre-commit`, `commit-msg` and `pre-push` carrying the `ai-eng git floor shim` marker; the same clone run with `GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null` starts with only `*.sample` and `ai-eng doctor` prints the exact symptom line, `✗ git floor · marker hooks missing from .git/hooks/ — run ai-eng init`, closing `1 FAIL`; deleting the three shims from a governed clone reproduces the same line; and `git init` in a fresh folder under the global template creates the three shims, so the closing sentence ("todo repositorio que crees después nace ya con el suelo") holds. All three triggers named on the page hold for the same measured mechanism, and both clauses the r1 ruling called false are gone.

## F2 · MINOR · resolved
**Where:** sessionize/abstract.md:9-13
**Critic (r1):** The PRD's session format is "Taller de 4 h, más versión corta de 45 min de escaparate", and the entry sells only the four hours: the 45-minute showcase appears in neither block, so the person who decides the room cannot see that the short version exists. The description sits at 843 of 1000 characters, so the sentence fits. → Add one line to the description, for example "y hay una versión de 45 minutos para enseñarlo sin impartirlo", and update the label count.
**Fixer (r1):** fixed — the description now carries "Y existe una versión de 45 minutos, de escaparate, para enseñar el taller sin impartirlo." and its label moved from 843 to 933 characters, sessionize/abstract.md:11,13 · verify: `npm run check` ✓
**Critic (r2):** resolved — sessionize/abstract.md:13 now carries "Y existe una versión de 45 minutos, de escaparate, para enseñar el taller sin impartirlo." I recomputed both blocks from the file: teaser label 395 = block 395 (≤ 400), description label 933 = block 933 (≤ 1000); `node scripts/check.mjs` and `npm run check` exit 0. The r1 counts (394/843) are superseded. The sentence is format information the room decider needs, matches the PRD's "versión corta de 45 min de escaparate", names no unverifiable figure, and "Y" opening a sentence is already the repository's own voice (camino-corto.md:13, hooks.md:25, agentes.md:31), so it is not new slop.

## F3 · MINOR · resolved
**Where:** guia/sesion/showcase-45min.md:5 (against line 13, row 0:08)
**Critic (r1):** "No se instala nada en la sala" contradicts the script, whose row 0:08 is "Instalar y gobernar en directo — La instalación de ai-eng 2.6.0 y `ai-eng init` escribiendo el contrato dentro de un repositorio". The pre-flight list also requires "un repositorio ya gobernado", and re-running `ai-eng init` there does not write the contract (measured: "Synced · nothing of yours touched" and "commit skipped"), so the row cannot be shown on the repo the presenter was told to prepare. → Say that nobody in the room installs, and make 0:08 a throwaway `git init` + `ai-eng init --yes` demo repo, separate from the governed one used from 0:18 on.
**Fixer (r1):** fixed — line 3 now says "Nadie de la sala instala nada" with the install running on your machine over a throwaway repo, row 0:08 is a `git init` + `ai-eng init --yes` throwaway created at the moment, and the pre-flight adds the empty folder for it, guia/sesion/showcase-45min.md:3,15,30 · verify: `npm run check` ✓
**Critic (r2):** resolved — line 3 now reads "Nadie de la sala instala nada: la instalación … corre en tu máquina, sobre un repositorio desechable, y desde 0:18 se muestra un repositorio ya gobernado", row 0:08 is a throwaway created at the moment, and the pre-flight adds the empty folder. Measured: `ai-eng init --yes` in an empty `mktemp -d` creates `.git` itself, scaffolds, writes `✓ git floor → .git/hooks/{pre-commit,commit-msg,pre-push}` and commits `chore(ai-eng): install governance 2.6.0` — so the row is executable and no longer contradicts the prepared repository. Two residues on the same block are new r2 findings N1 and N2.

## F4 · MINOR · resolved
**Where:** guia/sesion/workshop-4h.md:8
**Critic (r1):** "Cada bloque enlaza a la página que lo explica" is not true: of the ten rows, "Hooks en vivo", "Camino corto, parte 2" and "Cierre" carry no link, and "Hooks en vivo" is exactly the block a reader alone has to reproduce (guia/conceptos/hooks.md). → Add the link to the hooks row (and to the camino corto page in parte 2), or weaken the sentence to "cada bloque nombra la página que lo explica".
**Fixer (r1):** fixed — the sentence now reads "Cada bloque enlaza a la página que lo explica, salvo la pausa", the hooks row links `../conceptos/hooks.md`, parte 2 links `../skills/camino-corto.md` and Cierre links `../../README.md`, guia/sesion/workshop-4h.md:8,16,19,20 · verify: `npm run check` ✓
**Critic (r2):** resolved — the sentence reads "Cada bloque enlaza a la página que lo explica, salvo la pausa" and the three nameless rows now carry links (hooks → ../conceptos/hooks.md, parte 2 → ../skills/camino-corto.md, Cierre → ../../README.md). I walked all ten rows against that sentence: every row except Pausa has at least one link, and every link resolves (check.mjs reports no broken links), so the promise is now true as written.

## F5 · MINOR · resolved
**Where:** scripts/check.test.sh:141-146
**Critic (r1):** The two new abstract mutations assert absolute counts ('teaser is 844 characters', 'descripción completa is 1293 characters'), so the regression keeps failing after a legitimate edit to the abstract even though the rule works: the case reports "the check failed without naming the problem" on a clean tree. The rule's third promise, a label that drifts from its text, has no mutation at all, although it is the branch the comment advertises. → Assert the stable tail ('over the 400 limit' / 'over the 1000 limit') or compute the expected count from the file, and add one mutation that rewrites only the label, which fails today with `teaser label says 393 characters but the block has 394`.
**Fixer (r1):** fixed — both cases now assert the stable tail (`over the 400 limit` / `over the 1000 limit`) and a third mutation rewrites only the teaser label's number, expecting `teaser label says 1 characters but the block has`, scripts/check.test.sh:147,150,156,157 · verify: `bash scripts/check.test.sh` ✓
**Critic (r2):** resolved — the two over-limit cases now assert the stable tail (`over the 400 limit`, `over the 1000 limit`) and a third case rewrites only the teaser number, expecting `teaser label says 1 characters but the block has`. `bash scripts/check.test.sh` exits 0 with 17 ok cases, including "abstract teaser label out of sync with its block". Each assertion names the branch check.mjs:416 and :422 implement, none carries a hand-counted length, and a legitimate edit to the abstract no longer turns the suite red on a clean tree.

## F6 · MINOR · resolved
**Where:** sessionize/abstract.md:9
**Critic (r1):** The teaser says "antes de cada acción" while every other page spells the same concept "antes de cada llamada" (README.md:34, guia/conceptos/harness.md:3, guia/conceptos/hooks.md:3, guia/conceptos/memoria.md:18, guia/sesion/showcase-45min.md:5): two names for one thing, in the artefact the repository is sold with. The teaser is at 394 of its 400 characters, so the longer spelling still fits. → Use "antes de cada llamada".
**Fixer (r1):** fixed — the teaser now reads "antes de cada llamada" and its label moved from 394 to 395 characters, sessionize/abstract.md:9 · verify: `npm run check` ✓
**Critic (r2):** resolved — the teaser now reads "antes de cada llamada", matching README.md:34, harness.md:3, hooks.md:3, memoria.md:18 and showcase-45min.md:5; recomputed length 395 with its label at 395, under the 400 cap. The sweep missed one page, raised as N3.

## What holds

- The abstract reads as something the audience does, keeps the fixed title, names no unverifiable figure (six guards, seven steps, four hours and 2.6.0 all check out against the binary), carries no "no es X, es Y", no empty triad and no sales line, and both labels match their blocks: teaser 394, description 843 (r1 counts, superseded by the r2 recount: 395 and 933).
- `guia/problemas.md` symptoms for PATH (`~/.bun/bin`), the missing Bun runtime (`ai-eng: no bun runtime on PATH to run the source.` plus `install bun: https://bun.com`, `bin/ai-eng.js:88`), the untrusted workspace and the `arch · bootstrap mode` WARN all reproduce or match the binary and its README; only F1's cause fails.
- The practice repository is real, is created and governed in two commands with no external material and no machine path, and lands on `0 FAIL`.
- `guia/sesion/repo-de-practica.md`'s `--yes` and `--surface` claims match `ai-eng init` behaviour measured here.
- README, CHANGELOG and FILEMAP name the new files accurately and link them (README's "Cómo se sigue" is four links, not prose), and FILEMAP's floor line matches what `check.mjs` now enforces.
- The floor isolates correctly: `check.test.sh` mutates a `mktemp` copy through `--root`, and `git status --porcelain` is untouched before and after.

## Evidence run (critic, r2) · commit ddfb245

- `npm run check` (floor + markdownlint-cli2 v0.23.3): 19 files, `0 issues in 0 files`, exit 0.
- `node scripts/check.mjs` (checkpoint verify command): exit 0, both abstract blocks under their limits.
- `bash scripts/e2e.sh` (checkpoint verify command): `16 checks: 15 OK · 1 WARN · 0 FAIL`, `e2e: OK`, exit 0.
- `bash scripts/check.test.sh`: 17 ok cases including "abstract teaser label out of sync with its block" and "the working tree is untouched", exit 0.
- Abstract recounted from the file, not the labels: teaser 395 (label 395), descripción completa 933 (label 933).
- Git floor, real clones: `git clone` with the global `init.templateDir` → three `ai-eng git floor shim` hooks, doctor green; same clone with `GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null` → no shims, doctor `✗ git floor · marker hooks missing from .git/hooks/ — run ai-eng init`, `1 FAIL`; shims deleted from a governed clone → same line; `git init` in a fresh folder → three shims present.
- Row 0:08 executable as written: `ai-eng init --yes` in an empty folder creates `.git`, scaffolds and commits `chore(ai-eng): install governance 2.6.0`.
- `git status --porcelain` in the working tree shows only the orchestrator's own `workspace-gobernado.json` gate write; nothing of mine.

## New findings (r2)

## N1 · MINOR · open
**Where:** guia/sesion/showcase-45min.md:30 (against line 15)
**Critic (r2):** The pre-flight says "Una carpeta vacía para el `git init` del minuto 0:08", but row 0:08 runs only `ai-eng init --yes`, and `git init` appears nowhere in the script. The row works either way — measured, `ai-eng init --yes` creates `.git` itself — but the presenter reads two different commands for one minute. → Name the same command in both places: put `git init` into the row (as `repo-de-practica.md` does with its two commands) or drop it from the pre-flight bullet.

## N2 · MINOR · open
**Where:** guia/sesion/showcase-45min.md:3 (with line 15)
**Critic (r2):** "la instalación de ai-eng 2.6.0 corre en tu máquina, sobre un repositorio desechable" attaches the install to the throwaway repo, but the install is global (only `ai-eng init --yes` touches the throwaway), and the first pre-flight bullet already demands a governed repo with `ai-eng doctor` in green, which means ai-eng 2.6.0 is installed before the room opens: the 0:08 "instalación" is a re-run, not an install the room watches happen. → Say the row shows the install command once on your machine with `ai-eng --version` answering `ai-eng 2.6.0`, and leave the throwaway repo to `ai-eng init --yes`; or state in the pre-flight that ai-eng 2.6.0 is already installed from preparing 0:18.

## N3 · MINOR · open
**Where:** guia/02-gobernar-tu-repo.md:3 (follow-up to F6)
**Critic (r2):** F6 normalised the abstract to "antes de cada llamada", and that is now the repository's spelling on every page except one: `02-gobernar-tu-repo.md:3` still says "reglas … que `ai-eng` revisa antes de cada acción de tu agente" for the same moment the harness/hooks pages call "la llamada". One word, same concept, two names, in a page the 4 h agenda sends the reader to. → Use "antes de cada llamada de tu agente".

## Ruling (r2)

PASS. All six r1 findings are resolved and verified by measurement, not by the fixer's word: the git-floor cause holds against a machine with `init.templateDir`, a machine without it, deleted hooks and a fresh `git init`; the abstract carries both labels matching their blocks inside the caps; the showcase no longer says nobody installs while the script installs; the workshop index sentence matches all ten rows; the abstract tests assert the rule's branches, not hand-counted numbers. Both checkpoint verify commands exit 0. Three new MINORs (N1, N2, N3) remain, all one-line edits, none blocking.

ROUND 2: resolved 6 · withdrawn 0 · upheld 0 · new 3
