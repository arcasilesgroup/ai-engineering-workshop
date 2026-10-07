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

## F1 · MAJOR · fixed
**Where:** guia/problemas.md:39
**Critic (r1):** The cause of "doctor falla en el suelo de git" names two triggers that do not hold. (a) "un clon nuevo no la trae" is false on any machine where `ai-eng init` has run: init writes the floor into the global `init.templateDir`, and a measured `git clone` of a governed repo on this machine arrived with `pre-commit`, `commit-msg` and `pre-push` carrying the `ai-eng git floor shim` marker (the same run prints `✓ git init.templateDir keeps your …/git-template · our shims already current`). (b) "un repositorio donde `ai-eng init` corrió antes de existir `.git`" cannot happen: init creates the repository itself (`src/commands/init.ts:180`, "Outside a repo: init creates the repo itself"), and a measured `ai-eng init --yes` in a directory with no `.git` created `.git`, wrote the three hooks and printed `✓ git floor → .git/hooks/…`. The symptom string and the fix are real and reproduced, but the explanation the reader copies is wrong. → Replace the two clauses with the verified ones: `.git/hooks` is not versioned, so a clone on a machine that never ran `ai-eng init` (no `init.templateDir`), a CI checkout, or a repo whose hooks were deleted start without the floor; and add that init's `init.templateDir` line is what makes clones on that machine be born guarded.
**Fixer (r1):** fixed — the cause now names the three verified triggers (a machine that never ran `ai-eng init`, so no `init.templateDir`; a CI checkout that does not run it; hooks deleted by hand) and names `init.templateDir` as what makes clones on that machine be born guarded, guia/problemas.md:39 · verify: `npm run check` ✓

## F2 · MINOR · fixed
**Where:** sessionize/abstract.md:9-13
**Critic (r1):** The PRD's session format is "Taller de 4 h, más versión corta de 45 min de escaparate", and the entry sells only the four hours: the 45-minute showcase appears in neither block, so the person who decides the room cannot see that the short version exists. The description sits at 843 of 1000 characters, so the sentence fits. → Add one line to the description, for example "y hay una versión de 45 minutos para enseñarlo sin impartirlo", and update the label count.
**Fixer (r1):** fixed — the description now carries "Y existe una versión de 45 minutos, de escaparate, para enseñar el taller sin impartirlo." and its label moved from 843 to 933 characters, sessionize/abstract.md:11,13 · verify: `npm run check` ✓

## F3 · MINOR · fixed
**Where:** guia/sesion/showcase-45min.md:5 (against line 13, row 0:08)
**Critic (r1):** "No se instala nada en la sala" contradicts the script, whose row 0:08 is "Instalar y gobernar en directo — La instalación de ai-eng 2.6.0 y `ai-eng init` escribiendo el contrato dentro de un repositorio". The pre-flight list also requires "un repositorio ya gobernado", and re-running `ai-eng init` there does not write the contract (measured: "Synced · nothing of yours touched" and "commit skipped"), so the row cannot be shown on the repo the presenter was told to prepare. → Say that nobody in the room installs, and make 0:08 a throwaway `git init` + `ai-eng init --yes` demo repo, separate from the governed one used from 0:18 on.
**Fixer (r1):** fixed — line 3 now says "Nadie de la sala instala nada" with the install running on your machine over a throwaway repo, row 0:08 is a `git init` + `ai-eng init --yes` throwaway created at the moment, and the pre-flight adds the empty folder for it, guia/sesion/showcase-45min.md:3,15,30 · verify: `npm run check` ✓

## F4 · MINOR · fixed
**Where:** guia/sesion/workshop-4h.md:8
**Critic (r1):** "Cada bloque enlaza a la página que lo explica" is not true: of the ten rows, "Hooks en vivo", "Camino corto, parte 2" and "Cierre" carry no link, and "Hooks en vivo" is exactly the block a reader alone has to reproduce (guia/conceptos/hooks.md). → Add the link to the hooks row (and to the camino corto page in parte 2), or weaken the sentence to "cada bloque nombra la página que lo explica".
**Fixer (r1):** fixed — the sentence now reads "Cada bloque enlaza a la página que lo explica, salvo la pausa", the hooks row links `../conceptos/hooks.md`, parte 2 links `../skills/camino-corto.md` and Cierre links `../../README.md`, guia/sesion/workshop-4h.md:8,16,19,20 · verify: `npm run check` ✓

## F5 · MINOR · fixed
**Where:** scripts/check.test.sh:141-146
**Critic (r1):** The two new abstract mutations assert absolute counts ('teaser is 844 characters', 'descripción completa is 1293 characters'), so the regression keeps failing after a legitimate edit to the abstract even though the rule works: the case reports "the check failed without naming the problem" on a clean tree. The rule's third promise, a label that drifts from its text, has no mutation at all, although it is the branch the comment advertises. → Assert the stable tail ('over the 400 limit' / 'over the 1000 limit') or compute the expected count from the file, and add one mutation that rewrites only the label, which fails today with `teaser label says 393 characters but the block has 394`.
**Fixer (r1):** fixed — both cases now assert the stable tail (`over the 400 limit` / `over the 1000 limit`) and a third mutation rewrites only the teaser label's number, expecting `teaser label says 1 characters but the block has`, scripts/check.test.sh:147,150,156,157 · verify: `bash scripts/check.test.sh` ✓

## F6 · MINOR · fixed
**Where:** sessionize/abstract.md:9
**Critic (r1):** The teaser says "antes de cada acción" while every other page spells the same concept "antes de cada llamada" (README.md:34, guia/conceptos/harness.md:3, guia/conceptos/hooks.md:3, guia/conceptos/memoria.md:18, guia/sesion/showcase-45min.md:5): two names for one thing, in the artefact the repository is sold with. The teaser is at 394 of its 400 characters, so the longer spelling still fits. → Use "antes de cada llamada".
**Fixer (r1):** fixed — the teaser now reads "antes de cada llamada" and its label moved from 394 to 395 characters, sessionize/abstract.md:9 · verify: `npm run check` ✓

## What holds

- The abstract reads as something the audience does, keeps the fixed title, names no unverifiable figure (six guards, seven steps, four hours and 2.6.0 all check out against the binary), carries no "no es X, es Y", no empty triad and no sales line, and both labels match their blocks: teaser 394, description 843.
- `guia/problemas.md` symptoms for PATH (`~/.bun/bin`), the missing Bun runtime (`ai-eng: no bun runtime on PATH to run the source.` plus `install bun: https://bun.com`, `bin/ai-eng.js:88`), the untrusted workspace and the `arch · bootstrap mode` WARN all reproduce or match the binary and its README; only F1's cause fails.
- The practice repository is real, is created and governed in two commands with no external material and no machine path, and lands on `0 FAIL`.
- `guia/sesion/repo-de-practica.md`'s `--yes` and `--surface` claims match `ai-eng init` behaviour measured here.
- README, CHANGELOG and FILEMAP name the new files accurately and link them (README's "Cómo se sigue" is four links, not prose), and FILEMAP's floor line matches what `check.mjs` now enforces.
- The floor isolates correctly: `check.test.sh` mutates a `mktemp` copy through `--root`, and `git status --porcelain` is untouched before and after.
