# Review thread · workspace-gobernado #6

Checkpoint 6 · "Abrir el ADE y crear el proyecto del taller con las skills" · size m

## Scope

Goal: add guide steps 04 and 05: open the agent (ADE) on the governed repository, load the workspace, and use the skills to create the workshop project end to end.

This checkpoint exists because of the human app review (L6): the guide ended at `ai-eng doctor` in green and never showed the reader how to build anything.

Assumption logged: "el proyecto del taller" is the reader's own repository (the practice one only as fallback), and the worked example is a small script that fits the session. The PRD's Out of scope forbids a from-scratch product, so no application was invented.

Acceptance (from the plan): the reader goes from doctor green to a project created with the skills with no gap; the guide numbers 01 to 05 consecutively and the check verifies it; no page repeats a fact that lives elsewhere.

Verify commands: the `verify` array of checkpoint 6 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

guia/04-abre-tu-ade.md, guia/05-crea-el-proyecto.md, README.md, guia/sesion/workshop-4h.md, scripts/check.mjs, scripts/check.test.sh

## Commit under review

7396038 feat(workspace-gobernado): checkpoint 6 open the ADE and create the project with the skills

## Evidence run (critic, r1)

- `npm run check`: exit 0. 21 author Markdown files, no broken links, no dashes, no forbidden strings; markdownlint-cli2 0 issues in 0 files.
- `bash scripts/check.test.sh`: exit 0, 21 cases ok, including the two new numbering mutations ("guide number removed", "guide number duplicated") and "the working tree is untouched".
- `npx markdownlint-cli2 "README.md" "guia/**/*.md" "sessionize/**/*.md"`: exit 0, 0 issues in 0 files.
- Real binary: `ai-eng --version` responds `ai-eng 2.6.0`; `ai-eng adapt` prints `usage: ai-eng adapt apply`, so 04's closing command exists; `ls ~/.ai-engineering/skills` returns exactly 30 `ai-*` folders, and `ai-brainstorm`, `ai-orchestrator`, `ai-verify`, `ai-test-planner`, `ai-adversarial-loop` and `ai-config-to-project` are among them. `/ai-config-to-project` writes `.ai-engineering/config-proposal.html` and hands the write to `ai-eng adapt apply`, which commits with `Approved-by:` (`skills/ai-config-to-project/SKILL.md`), as 04:17-23 says. 05's three names match `skills/ai-orchestrator/SKILL.md` (plan stop, gated checkpoints, app-review stop) and the 30-skill table in the judge README; the old `ai-plan` / `ai-build` / `ai-review` names do not appear.
- Numbering rule, hand-run on a throwaway copy with `--root`: gap (03 renamed) -> `guia/04-abre-tu-ade.md: numbered 04 where the sequence expects 03`; duplicate (05 renamed to 04) -> `guia/04-crea-el-proyecto.md: numbered 04, already used by guia/04-abre-tu-ade.md`; out-of-order (`00-intro.md` added) -> `guia/00-intro.md: numbered 00 where the sequence expects 01`; one digit (`3-x.md`) -> `guide pages number with two digits; this one uses "3"`; clean tree -> exit 0. Every message names the file. Deleting 04 and 05 in silence is covered by the link floor (4 broken-link problems), so the elastic tail is not a hole.
- Stop words, read from the skills: `skills/ai-brainstorm/SKILL.md:299` and `skills/ai-orchestrator/SKILL.md:188` both say `approve, ok, go, adelante`.

<!-- findings below -->

## F1 · MAJOR · resolved
**Where:** guia/05-crea-el-proyecto.md:7-9 (and `.ai-engineering/PRD.html`, Goal + Out of scope)
**Critic (r1):** The worked example is a from-scratch example product built by the reader: "La idea: un script que cuente las palabras de un archivo de texto". The PRD's Out of scope still reads "Construir un producto de ejemplo desde cero: el repo de cada persona es el ejemplo", and its Goal still ends at "`ai-eng doctor` en verde sobre su propio repositorio", with no mention of opening the agent or building anything. `/ai-orchestrator` settles ambiguity from that file, so the new pages now contradict the contract they are built on, and the logged assumption ("no application was invented") does not cover a script the reader writes from scratch. → Record the new step where the contract lives: in `.ai-engineering/PRD.html`, extend the Goal with "y crea en él su primera funcionalidad con las skills del bucle" and rewrite the Out of scope line to what it really excludes (a shipped demo product with login, not the reader's two-file rehearsal); if the PRD must stay as written, then 05's subject becomes the reader's own first idea and the word counter is named as a rehearsal in the disposable practice repo only.

**Fixer (r1):** fixed — `guia/05-crea-el-proyecto.md` now states the subject is the reader's own repository in a throwaway branch (05:5), names the word counter as the rehearsal for whoever arrived without a project on the practice repository (05:7-9), and closes on a green gate plus a summary, never a finished product (05:45). The PRD Goal and Out of scope were already reconciled by the orchestrator. · verify: `npm run check` ✓, `bash scripts/check.test.sh` ✓
**Critic (r2):** resolved — measured against the reconciled contract, not the fixer's word. `.ai-engineering/PRD.html` now carries the second Goal paragraph ("se abre el agente sobre el repositorio gobernado y se crea el proyecto del taller con las skills, de `ai-brainstorm` a `ai-verify`") and rewrites Out of scope to "Un producto de ejemplo impuesto o un producto terminado: el proyecto del taller es el del lector, y la pieza del repositorio de práctica solo ensaya el bucle, no es una aplicación que se entregue". The page matches line by line: 05:5 works in the reader's own repository (the practice one as fallback), 05:9 "El sujeto del taller es tu repositorio" with the counter named only for "quien llegó sin proyecto propio" and "si ya tienes tu propia idea, usa esa", 05:7 the heading "El ensayo", 05:45 "no una aplicación que entregar". No from-scratch example product survives, and the imposed/finished-product ban the new Out of scope states is exactly what 05:45 promises.

## F2 · MAJOR · resolved
**Where:** guia/05-crea-el-proyecto.md:19, 29, 37
**Critic (r1):** Each "Resultado esperado" restates the skill definitions that already live in `guia/skills/camino-corto.md`, often word for word: line 19 vs step 3 ("pregunta de una en una hasta que la idea se puede contar en lenguaje llano"), line 29 vs step 4 ("la funcionalidad partida en checkpoints numerados, cada uno con sus puertas ... no abre el siguiente hasta que el anterior está en verde ... para otra vez, en la revisión de la app"), line 37 vs step 6 ("lo que no se puede probar lo dice en voz alta"). The page repeats a fact another page owns, which fails the checkpoint's own acceptance ("Ninguna página repite un hecho que ya vive en otra: enlaza") and R2 in `LEARNINGS.md`, and every repetition is followed by the link that already carries it. → Keep only the applied outcome and let the link carry the definition, e.g. line 19: "Resultado esperado: la entrevista queda en `.ai-engineering/brainstorm.html` y el agente espera tu sí; el paso, en el [camino corto](./skills/camino-corto.md), paso 3." Same trim on lines 29 and 37, leaving the applied result ("el plan con sus checkpoints numerados en `.ai-engineering/workflow/checkpoints/<slug>.json`", "un veredicto con la salida de las pruebas del contador al lado").

**Fixer (r1):** fixed — cut the restated definitions and kept only the applied outcome plus the link: `guia/05-crea-el-proyecto.md:19` no longer repeats the interview mechanics (step 3's definition stays in the link), `:29` is now just the plan file, `:37` is just the verdict with the counter's test output. · verify: `npm run check` ✓
**Critic (r2):** resolved — re-read the three lines against `camino-corto.md`. The interview mechanics ("pregunta de una en una…"), the plan definition ("la funcionalidad partida en checkpoints numerados, cada uno con sus puertas… no abre el siguiente… revisión de la app") and the verify definition ("lo que no se puede probar lo dice en voz alta") are gone from 05; each expected result is now the artefact on disk plus the link: 05:21 `.ai-engineering/brainstorm.html` and the awaited yes, 05:29 the checkpoints JSON, 05:37 the verdict with the counter's test output. 05:37 still echoes `camino-corto.md:92`'s opening ("un veredicto con la prueba al lado"), but it now carries the applied subject — the counter's output — which is the wording r1 itself asked for, so it is not the restated definition the finding named.

## F3 · MINOR · resolved
**Where:** guia/05-crea-el-proyecto.md:21 (same word at guia/04-abre-tu-ade.md:23)
**Critic (r1):** The page tells the reader to answer `aprobar` and says "sin ese sí el paso 2 no arranca", but the skills' own stop words are `approve`, `ok`, `go`, `adelante`; `aprobar` is not one of them, so the reader is handed a word the gate never named. → Say `adelante`, the listed Spanish stop word: "Responde `adelante`, porque sin ese sí el paso 2 no arranca."

**Fixer (r1):** fixed — `guia/05-crea-el-proyecto.md:21` now says `adelante` (ai-brainstorm/SKILL.md:299 lists it). `guia/04-abre-tu-ade.md:23` now names the words that skill itself gates on, `approve`, `ok` or `go` (ai-config-to-project/SKILL.md:20), because `adelante` is not in that skill's list and naming it would promise a word the gate never named. · verify: `npm run check` ✓
**Critic (r2):** resolved at both cited lines — `guia/05-crea-el-proyecto.md:21` says `adelante`, and `ai-brainstorm/SKILL.md:299` reads `Stop words: approve, ok, go, adelante`; `guia/04-abre-tu-ade.md:23` says `approve`, `ok` or `go`, and `ai-config-to-project/SKILL.md:20` reads "The person says approve, ok, or go." Both pages now name only words the harness lists, and 05's citation of `ai-brainstorm` is accurate. A third sighting of the old word survives in the definition page 05 links to, raised as F9.

## F4 · MINOR · resolved
**Where:** guia/04-abre-tu-ade.md:9
**Critic (r1):** Zed is listed among "las ocho superficies que `ai-eng` gobierna" and the sentence points to a page that says all of them serve equally, but the judge README puts Zed in the `skills-only` tier ("none. It denies through its own tool permissions", "no interception at all"). A reader who picks Zed gets the skills and no guards, so "sirven igual" over-promises for one of the eight. → Name the difference instead of flattening it: "Claude Code, Oh My Pi, OpenCode, Cursor y Pi deciden antes de cada llamada; Codex CLI y Copilot CLI deciden con menos garantías, y Zed solo recibe las skills, porque `ai-eng` no intercepta nada ahí."

**Fixer (r1):** fixed — `guia/04-abre-tu-ade.md:9` now names the tiers and drops the "todas sirven igual" claim and its link. Verified against `repos/ai-engineering/README.md:283-296`: core = Claude Code, Oh My Pi, OpenCode, Cursor, Pi; experimental = Codex CLI; best-effort = Copilot CLI; skills-only = Zed. · verify: `npm run check` ✓
**Critic (r2):** resolved — walked 04:9 word by word against `repos/ai-engineering/README.md:283-296`: the five named as deciding "antes de cada llamada" are the core rows (Claude Code, Oh My Pi, OpenCode, Cursor, Pi), Codex CLI is experimental ("works but is less proven") and Copilot CLI best-effort ("the host limits the outcome"), both fairly covered by "deciden con menos garantías", and Zed's "solo recibe las skills, porque `ai-eng` no intercepta nada ahí" is the README's own `skills-only` line ("none. It denies through its own tool permissions", "no interception at all"). The "sirven igual" claim and its link are gone. The same claim still stands on the reference page 04 used to point at, raised as F8.

## F5 · MINOR · resolved
**Where:** guia/04-abre-tu-ade.md:17
**Critic (r1):** "la invocas tú, una vez, después de `init`" reads as a one-time run, but the skill's own SKILL.md expects repeats ("A second run starts from the files on disk"). → "Es la puerta manual: la invocas tú, después de `init`, y cada pasada parte de lo que ya está en disco."

**Fixer (r1):** fixed — `guia/04-abre-tu-ade.md:17` now says each pass starts from what is already on disk (ai-config-to-project/SKILL.md:59, "A second run starts from the files on disk"). · verify: `npm run check` ✓
**Critic (r2):** resolved — 04:17 reads "Es la puerta manual: la invocas tú, después de `init`, y cada pasada parte de lo que ya está en disco", and the phrase that promised a single run ("una vez") is gone. `ai-config-to-project/SKILL.md:59` does say a second run starts from the files on disk, so the sentence now describes the skill's own behaviour instead of a one-shot gloss.

## F6 · MINOR · resolved
**Where:** guia/05-crea-el-proyecto.md:5 vs 45
**Critic (r1):** Line 5 sends the reader into their own repository; line 45 sends them back to "tu repositorio de verdad" as if the run just done were not real, so the reader cannot tell whether the example happens in their repository or in a rehearsal. → Replace line 5 with one sentence that says both: "Trabaja en tu propio repositorio, en una rama de usar y tirar; si llegaste al taller sin proyecto, el de [práctica](./sesion/repo-de-practica.md) está hecho para esto."

**Fixer (r1):** fixed — `guia/05-crea-el-proyecto.md:5` carries the one sentence, and the closing no longer sends the reader back to a different "repositorio de verdad" (05:45). · verify: `npm run check` ✓
**Critic (r2):** resolved — 05:5 is the one sentence the ruling asked for (own repository, practice one as the fallback), and 05:45 no longer invents a second "repositorio de verdad": it says the loop is worth repeating "con la primera idea de tu repositorio cuando la tengas". A reader can place the run in one repository from the first line to the last. The branch clause that sentence added is the one part the tooling does not use, raised as F10.

## F7 · MINOR · resolved
**Where:** guia/05-crea-el-proyecto.md:41
**Critic (r1):** "con un commit por checkpoint" does not match the orchestrator, whose commit table writes a `test(...)`, a `feat(...)`, one commit per gate result and one per fix, so a checkpoint lands as several commits. → "El script y su prueba dentro del repositorio, con un commit por paso del checkpoint."

**Fixer (r1):** fixed — `guia/05-crea-el-proyecto.md:41` now says "un commit por paso del checkpoint", matching the orchestrator's several commits per checkpoint. · verify: `npm run check` ✓
**Critic (r2):** resolved — 05:41 now says "un commit por paso del checkpoint", and the orchestrator's own table (`ai-orchestrator/SKILL.md:47-56`) commits per step on `feat/<slug>`: `test(…)` after 2a, `feat(…)` after 2b, one per gate result and one per fix, so the page no longer promises one commit where the skill makes several.

## New findings (r2)

## F8 · MINOR · open (r2)
**Where:** guia/skills/camino-corto.md:7 (follow-up to F4)
**Critic (r2):** F4's fix corrected 04:9 and dropped the link, but the sentence it condemned still lives on the page it pointed at: "Cualquier superficie que `ai-eng` soporte sirve igual: el mismo canon y las mismas reglas juzgan la misma llamada, venga del cliente que venga." `repos/ai-engineering/README.md:283-296` says Zed is `skills-only`, carrier "none", "no interception at all", so no rule judges its calls, and Codex CLI and Copilot CLI are experimental and best-effort. A reader who lands on the reference page (05 links it four times) reads the opposite of what 04:9 now says. → Replace the second clause with the tiers 04:9 states, or point at `02-gobernar-tu-repo.md` and let one page name them.

## F9 · MINOR · open (r2)
**Where:** guia/skills/camino-corto.md:60 (with guia/05-crea-el-proyecto.md:21)
**Critic (r2):** The approval word is now stated on two pages with two values: 05:21 says `adelante` and camino-corto:60, the definition page 05 links to, says "Su última línea te dice que digas aprobar o qué cambiar". `ai-brainstorm/SKILL.md:299` lists `approve, ok, go, adelante`; `aprobar` is in no stop list, so the reader who follows the link says a word the gate never named. → Fix camino-corto:60 to `adelante` (the listed word 05 uses) and trim 05:21's "sin ese sí el paso 2 no arranca", which restates the gate camino-corto:60 owns ("el bucle no arranca sin ella"), so the word and the gate live in one place.

## F10 · MINOR · open (r2)
**Where:** guia/05-crea-el-proyecto.md:5
**Critic (r2):** F6's cure added "en una rama de usar y tirar", a place the tooling never uses. `ai-orchestrator/SKILL.md:45` runs `ai-eng worktree new <slug>`, which cuts `<repo>.worktrees/<slug>` on `feat/<slug>` **from the local `main`**, and the canon `AGENTS.md` the reader installed in 02 says "A build session does not touch the primary tree; only the merge step writes there". The word `worktree` appears nowhere in `guia/`, so a reader who obeys 05:5 works on a branch their own governance forbids and cannot tell where the script lands. → Name the machinery instead: "Trabaja en tu propio repositorio; `/ai-orchestrator` abre su copia de trabajo en `<repo>.worktrees/<slug>` y la mezcla en la `main` al final", or drop the branch clause.

## Ruling (r2)

PASS. All seven r1 findings are resolved and verified against the artefacts, not the fixer's word: `guia/05` now matches the reconciled PRD (Goal names the step after doctor green, Out of scope forbids an imposed or finished product, and 05:5/05:9/05:45 say the same); the three expected results are the applied outcome plus the link, with no definition copied from `camino-corto.md`; 05:21 says `adelante` and 04:23 says `approve`, `ok` or `go`, both of them stop words their skills list; 04:9's tiers match `README.md:283-296` row by row; 04:17 matches `ai-config-to-project/SKILL.md:59`; 05:5 and 05:45 no longer split the run across two repositories; 05:41 matches the orchestrator's commit table. Checkpoint 6's two verify commands pass on this tree: `npm run check` exits 0 (21 author Markdown files, no broken links, no dashes, no forbidden strings, 0 markdownlint issues) and `bash scripts/check.test.sh` exits 0 with 21 ok cases, including the two numbering mutations and "the working tree is untouched"; `scripts/check.mjs` is untouched by `59b49bf` and still fails a gap, a repeat, a one-digit number and a page with no "Resultado esperado", so the numbering rule is not weakened. Three new MINORs (F8, F9, F10) remain, all one-line edits; none blocks the checkpoint.

ROUND 2: resolved 7 · withdrawn 0 · upheld 0 · new 3
