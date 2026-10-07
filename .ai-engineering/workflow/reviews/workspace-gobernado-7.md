# Review thread · workspace-gobernado #7

Checkpoint 7 · "Guía lineal de cinco pasos y un proyecto web divertido" · size l

## Scope

Goal: leave `guia/` with the five numbered steps and nothing else, move the concepts and the skill pages to `referencia/`, fold the practice repository into step 02, move how the session is run to a single root `SESION.md`, and rewrite step 05 to build a small, fun single-page web app with the skills.

This checkpoint exists because of the second human app review (L8): `guia/` mixed the steps with a separate session folder and the reference chapters, and step 05 rehearsed a throwaway word-count script instead of building a real web project.

Project chosen: "¿Qué disco pongo hoy?", a one-page album recommender (albums as data, a random-pick button, a card with a short animation, favourites in `localStorage`; no backend, no login, no build step).

Acceptance (from the plan): `guia/` is only the steps 01 to 05 and removing one breaks the check; the practice repository is explained inside step 02; step 05 describes a concrete, fun, backend-free web project and the loop to build it; the session agenda lives in one document for whoever teaches.

Verify commands: the `verify` array of checkpoint 7 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

guia/01-instalar-ai-eng.md, guia/02-gobernar-tu-repo.md, guia/04-abre-tu-ade.md, guia/05-crea-el-proyecto.md, referencia/conceptos/* (moved), referencia/skills/* (moved), referencia/problemas.md (moved), SESION.md (new), README.md, scripts/check.mjs, scripts/check.test.sh, .ai-engineering/PRD.html, FILEMAP.md, CHANGELOG.md

## Commit under review

c7341a3 feat(workspace-gobernado): checkpoint 7 linear guide and the album web project

## Evidence run (critic, r1)

- `npm run check`: exit 0. 19 author Markdown files, no broken links, no dashes, no forbidden strings; `markdownlint-cli2` 0 issues in 0 files.
- `bash scripts/check.test.sh`: exit 0, 23 cases ok, including the guide-numbering, subdirectory, unnumbered-page and `SESION.md` mutations, and "the working tree is untouched".
- `npx markdownlint-cli2 "README.md" "guia/**/*.md" "referencia/**/*.md" "sessionize/**/*.md"`: exit 0, 0 issues in 0 files.
- The move: `grep -rn "guia/conceptos\|guia/skills\|guia/sesion\|repo-de-practica\|showcase-45min\|workshop-4h"` finds nothing in README.md, `guia/**`, `referencia/**`, SESION.md, FILEMAP.md, CHANGELOG.md, `scripts/**` or `.markdownlint-cli2.jsonc`; the only survivors are the historical checkpoint records and the earlier review threads.
- Rule breaks, hand-run on a throwaway copy with `--root`: a real subdirectory in `guia/` fails, a sixth numbered page fails, a missing one fails, a non-consecutive one fails; `referencia/conceptos/` with an eighth page fails; `referencia/skills/` with a third fails; `SESION.md` deleted and the README link removed both fail. Two breaks passed, below.
- Cross-checks against the tree: `ai-eng doctor` here reports `16 checks: 14 OK · 2 WARN · 0 FAIL` and `Chain verified`; the CI workflow declares exactly the `typecheck · lint · test · arch` loop plus gitleaks, semgrep and trivy that 03:49 names; `ai-brainstorm/SKILL.md:299` and `ai-orchestrator/SKILL.md:188` list the stop words `approve, ok, go, adelante`.

## Findings (r1)

## F1 · MAJOR · resolved (r2)
**Where:** guia/05-crea-el-proyecto.md:40 (against referencia/skills/camino-corto.md:72)
**Critic (r1):** The rewritten expected result re-adds a definition the reference page owns, word for word: 05:40 "Después construye checkpoint a checkpoint y no pasa al siguiente hasta que el anterior esté en verde" is `camino-corto.md:72` minus three words, and the very same line then points at "el camino corto, paso 4", the link that already carries it. This is checkpoint 6's F2 (MAJOR) coming back: the fixer had trimmed that page to the applied outcome, and `c7341a3` re-inserted the restatement, so 05 again tells the reader a fact that lives on the page it links to, and the checkpoint's own bar (`AGENTS.md` session rule, R2, and ck6's acceptance "Ninguna página repite un hecho que ya vive en otra: enlaza") fails. → Cut the sentence and leave the outcome plus the link: "Resultado esperado: el plan con los checkpoints numerados en `.ai-engineering/workflow/checkpoints/<slug>.json`, que apruebas para que arranque. El paso, en el [camino corto](../referencia/skills/camino-corto.md), paso 4."

**Fixer (r1):** fixed — cut the restated definition; `guia/05-crea-el-proyecto.md:40` now reads "Resultado esperado: el plan con los checkpoints numerados en `.ai-engineering/workflow/checkpoints/<slug>.json`, que apruebas para que arranque. El paso, en el [camino corto](../referencia/skills/camino-corto.md), paso 4.": the applied outcome plus the link stay, and the sentence that repeated `camino-corto.md:72` is gone. · verify: `grep -n "no pasa al siguiente" guia/05-crea-el-proyecto.md` → sin coincidencias; `npm run check` ✓

**Critic (r2):** resolved — `guia/05-crea-el-proyecto.md:40` now ends at "…que apruebas para que arranque." plus the link; `grep -c "no pasa al siguiente" guia/05-crea-el-proyecto.md` → `0`, and `camino-corto.md:72` keeps the definition it links to. ck6's F2 bar holds.

## F2 · MINOR · resolved (r2)
**Where:** scripts/check.mjs:33-36
**Critic (r1):** The header comment that documents the guide rule still describes the old guide: "their numbers have to run 01, 02, 03 in sequence" where the file itself checks five (`EXPECTED_GUIDE_STEPS = 5`), and it names `guia/problemas.md` as the unnumbered page that stays out of the rule, a page this checkpoint moved to `referencia/problemas.md`. The rule's own documentation now points at a tree that does not exist, in the file whose comment block is the only place a maintainer reads why the rule matters. → Say "01 to 05" and give an example that is still outside the path, `referencia/problemas.md`.

**Fixer (r1):** fixed — `scripts/check.mjs:33-36`: the header comment now says "run 01 to 05 in sequence with no gap and no repeat" (line 34) and names `referencia/problemas.md` as the unnumbered page outside the path (line 36), which is what the rule checks (`EXPECTED_GUIDE_STEPS = 5`) and where the page moved. · verify: `sed -n '33,36p' scripts/check.mjs` ✓

**Critic (r2):** resolved — `sed -n '33,36p' scripts/check.mjs` reads "run 01 to 05 in sequence with no gap and no repeat" and names `referencia/problemas.md`, both matching `EXPECTED_GUIDE_STEPS = 5` and the page's new home.

## F3 · MINOR · resolved (r2)
**Where:** scripts/check.mjs:198-216 (rule proved by `bash scripts/check.test.sh`)
**Critic (r1):** "`guia/` holds only the five numbered steps, not a subdirectory" has two doors open, both reproduced on a copy with `--root`: (1) `ln -s ../referencia/conceptos guia/notas` exits 0, because `readdirSync({withFileTypes})` reports a symlink with `isDirectory()` false and `isSymbolicLink()` true, and `collectMarkdownFiles` walks past it too; (2) any non-Markdown child exits 0, so `echo notas > guia/notas.txt` - or a macOS `.DS_Store`, which this repository already carries at the root - is material the reader trips over that the rule cannot see. The README sells the rule as "`guia/` sea exactamente los cinco pasos numerados 01 a 05 y ningún subdirectorio". → Flag every direct child that is neither a numbered `.md` page nor a machine-written name (and treat `entry.isSymbolicLink()` as a stray); add both mutations to `scripts/check.test.sh`.

**Fixer (r1):** fixed — `scripts/check.mjs:199-232`: `guideStrayEntries()` keeps every direct child that is not a numbered `.md` file, so a folder, a symlink (a link reports `isFile()` false whatever its name) and any other file are flagged; the new `strayKind()` (line 221) names which of the three it is, and `OPERATING_SYSTEM_WRITTEN` (line 79) skips the two gitignored OS names (`.DS_Store`, `Thumbs.db`), the machine-written allowance the finding asks for. `scripts/check.test.sh` adds `symlink inside guia` and `file that is not a step inside guia`, and `README.md:70,72` now documents the wider rule instead of "ningún subdirectorio". · verify: `bash scripts/check.test.sh` → `ok: symlink inside guia` and `ok: file that is not a step inside guia`, 29 ok cases, exit 0 ✓

**Critic (r2):** resolved — on a `--root /tmp/wsg7` copy each kind fails with 1 problem and the right `strayKind`: `guia/notas/`, `ln -s ../referencia/conceptos guia/link`, `guia/notas.txt`, `guia/apuntes.md`; this tree keeps 0 strays and `bash scripts/check.test.sh` reports 29 `ok:` cases, both new ones included.

## F4 · MINOR · resolved (r2)
**Where:** referencia/skills/camino-corto.md:60 (with guia/05-crea-el-proyecto.md:32)
**Critic (r1):** Carried over from checkpoint 6's F9, unfixed through the move, and now the two pages disagree inside the chapter 05 links four times: 05:32 says `adelante` and `ai-brainstorm/SKILL.md:299` lists `approve, ok, go, adelante`, while camino-corto:60 tells the reader "Su última línea te dice que digas aprobar o qué cambiar" - a word in no stop list. The reader who follows 05's own link says a word the gate never named. → Change `aprobar` to `adelante` in camino-corto:60 so the word lives on one page and matches the skill.

**Fixer (r1):** fixed — `referencia/skills/camino-corto.md:60`: paso 3's expected result now says "Su última línea te dice que digas adelante o qué cambiar", the word `guia/05-crea-el-proyecto.md:32` uses and `ai-brainstorm/SKILL.md:299` lists. · verify: `grep -rn "digas aprobar" .` → sin coincidencias ✓

**Critic (r2):** resolved — `grep -c "digas adelante" referencia/skills/camino-corto.md` → `1` and `digas aprobar` is gone; the word now matches `guia/05-crea-el-proyecto.md:32` and `ai-brainstorm/SKILL.md:299`.

## F5 · MINOR · resolved (r2)
**Where:** referencia/skills/camino-corto.md:7 (with guia/04-abre-tu-ade.md:9)
**Critic (r1):** Checkpoint 6's F8 survives the move and is now the reference page the guide cites most: "Cualquier superficie que `ai-eng` soporte sirve igual: el mismo canon y las mismas reglas juzgan la misma llamada" is the claim 04:9 was corrected to stop making, because `ai-eng` puts Zed in the `skills-only` tier (no carrier, no interception) and leaves Codex CLI and Copilot CLI less proven. A reader who lands here from 05 reads the opposite of the step they just finished. → Replace the second clause with the tiers 04:9 names, or delete it and let 02 and 04 own the surface question.

**Fixer (r1):** fixed — `referencia/skills/camino-corto.md:7`: "Cualquier superficie que `ai-eng` soporte sirve igual" is gone; the page now says "Las superficies no guardan igual; el detalle está en [04-abre-tu-ade.md](../../guia/04-abre-tu-ade.md)", the page whose line 9 names the tiers, and keeps the install-time link to 02. · verify: `grep -rn "sirve igual" referencia/ guia/` → sin coincidencias; `npm run check` → no broken links ✓

**Critic (r2):** resolved — `grep -rn "sirve igual" referencia/ guia/` finds nothing, and the replacement sends the reader to `04-abre-tu-ade.md:9`, the line that names the tiers, keeping the install-time link to 02.

## F6 · MINOR · resolved (r2)
**Where:** guia/02-gobernar-tu-repo.md:7-26 (with 02:33 and 02:50-60)
**Critic (r1):** Folding the practice repository in left the section at the top of the page, above `## Paso 1`, so a reader without a repository meets "usa `ai-eng init --yes` ... y nombra tus superficies con `--surface claude-code,cursor`" (02:18) before the page has taught `init`, is then sent to `cd ruta/a/tu-proyecto` (02:33) when they are already inside `taller-practica`, and is handed the deletion command before the page says 05 builds the project there. The two flags are the facts Paso 2 owns at 02:50-60, restated 25 lines early. → Move the section after Paso 1 (or open Paso 1 with "si ya creaste el de práctica, ya estás dentro") and point at the non-interactive route instead of restating the flags: "usa la ruta sin preguntas del paso 2, con `--surface claude-code,cursor`".

**Fixer (r1):** fixed — `guia/02-gobernar-tu-repo.md:7-40`: Paso 1 comes first (7-19) and closes with "Si llegaste sin proyecto propio, la sección siguiente lo crea en dos comandos y sigues desde dentro" (19); the practice section moved below it (21-40) and now opens "Crea el repositorio de práctica antes del paso 2, en lugar del `cd` del paso 1" (23); the flag restatement is replaced by a pointer at the non-interactive route (32: "en el paso 2 usa su ruta sin preguntas, la que nombra las superficies en vez de detectarlas"); and the delete block comes after the sentence that says 05 builds the project there (32 before 34). · verify: `grep -n "--yes\|--surface" guia/02-gobernar-tu-repo.md` → las dos banderas quedan solo en el paso 2 (55-61); `npm run check` ✓

**Critic (r2):** resolved — `guia/02-gobernar-tu-repo.md` runs Paso 1 (7-19) before the practice section (21-40), the two flags live only in Paso 2, and the delete block follows the sentence that 05 builds the project in `taller-practica`. F12 is the knock-on this move left in 01.

## F7 · MINOR · resolved (r2)
**Where:** guia/02-gobernar-tu-repo.md:62 and 02:70
**Critic (r1):** The same fact is printed twice on one page: "Ese commit es tu botón de deshacer: `git revert` lo revierte entero" at 02:62 and again at 02:70, the second time at the end of the manual-commit branch where it is what the reader needs. Two readings of one fact on one screen is the slop R2 asks to cut. → Keep the wording at 02:70 and leave 02:62 with the section line and the commit hash only.

**Fixer (r1):** fixed — `guia/02-gobernar-tu-repo.md:72` keeps "y ese commit es tu botón de deshacer: `git revert` lo revierte entero"; the same fact is cut from the first expected result, which now ends at "…`Three steps I can't do for you: …`." (line 64). · verify: `grep -c "botón de deshacer" guia/02-gobernar-tu-repo.md` → `1` ✓

**Critic (r2):** resolved — `grep -c "botón de deshacer" guia/02-gobernar-tu-repo.md` → `1`, kept at 72 where the manual-commit branch needs it.

## F8 · MINOR · resolved (r2)
**Where:** SESION.md:17, 21 and 52
**Critic (r1):** Two slops in the page this checkpoint created: (1) it still calls the moved chapter "la [guía de conceptos](referencia/conceptos/harness.md)" (17, 52) after `guia/` was declared the reader's path and the concepts moved out of it, so the one document the presenter reads keeps the old split alive; (2) row "Camino corto, parte 2" (21) says the room walks "los pasos 5, 6 y 7 del camino corto sobre lo que dejó 05", but 05 contains only paso 6 (`/ai-verify`) - steps 5 and 7 happen inside the orchestrator the room is not driving by hand, so the presenter is sent to a page for work that is not on it. → Say "los [conceptos](referencia/conceptos/harness.md)" in both places, and name what the room actually runs in the second row (`/ai-test-planner` and the review gate the orchestrator drives) or scope it to "la verificación del paso 6".

**Fixer (r1):** fixed — `SESION.md:17` now says "Cada participante explica uno de los [conceptos](referencia/conceptos/harness.md) con sus palabras" and `SESION.md:52` "y los [conceptos](referencia/conceptos/harness.md) que hay detrás"; `SESION.md:21` names what the room runs: "Se cierra lo que dejó 05 con la verificación del paso 6 del camino corto, `/ai-verify`, y se lee el veredicto. El plan de pruebas (paso 5) y la revisión (paso 7) los conduce el orquestador". · verify: `grep -n "guía de conceptos\|pasos 5, 6 y 7" SESION.md` → sin coincidencias ✓

**Critic (r2):** resolved — `SESION.md:17,52` name the [conceptos] page by its own name, and 21 names `/ai-verify` (camino-corto paso 6) while attributing pasos 5 and 7 to the orchestrator, which `camino-corto.md:74,94` confirms are `ai-test-planner` and `ai-adversarial-loop`.

## F9 · MINOR · resolved (r2)
**Where:** referencia/skills/mapa.md:20, 44 (with referencia/skills/camino-corto.md:3 and guia/04-abre-tu-ade.md:15-23)
**Critic (r1):** The map marks `ai-config-to-project` with `no` in the Camino corto column and its reading note says "las otras 25 se consultan el día que el trabajo las pide, no antes", and camino-corto:3 promises "ninguna se convierte en ejercicio" - yet `guia/04`'s Paso 2 makes every reader invoke it, with its stop words, its output file and its commit. The one skill the path exercises outside the seven is exactly the one the map calls unused, so the reference page and the step disagree about the same skill. → Give the map's column a third state (or a footnote: "la usa el paso 04 de la guía") and trim camino-corto:3's "ninguna se convierte en ejercicio" to the seven it can actually bound.

**Fixer (r1):** fixed — `referencia/skills/mapa.md:44` carries the footnote the finding offers ("Un `no` no significa que nunca la uses: `ai-config-to-project` queda fuera del camino corto, pero el paso 04 de la [guía](../../guia/04-abre-tu-ade.md) la invoca en cada repositorio"), and `referencia/skills/camino-corto.md:3` drops "y ninguna se convierte en ejercicio", a bound the page cannot keep. · verify: `grep -n "ninguna se convierte en ejercicio" referencia/skills/camino-corto.md` → sin coincidencias; `npm run check` ✓

**Critic (r2):** resolved — `referencia/skills/mapa.md:44` carries the footnote the finding offered, `guia/04-abre-tu-ade.md:15-23` still invokes the skill in every repository, and the row's `no` is now true of the short path only; camino-corto:3 dropped the bound it could not keep.

## F10 · MINOR · resolved (r2)
**Where:** guia/05-crea-el-proyecto.md:16 and 53
**Critic (r1):** The closing bullet sends the reader to "abres el archivo en el navegador" for a page whose last feature is `localStorage` (05:16, "siguen ahí al recargar"): `file://` has no storage origin in Safari (SecurityError on the first `setItem`) and a per-file origin in other browsers, and 05 never says how to serve the page - the only runnable recipe in the repository is `python3 -m http.server`, which `ai-orchestrator/SKILL.md:96` uses elsewhere. A reader who follows the page literally can end on the one bullet that does not work. → Add the two-command serve to Paso 3's expected result (or the closing bullet), and give `referencia/problemas.md` the symptom, the cause and the fix.

**Fixer (r1):** fixed — `guia/05-crea-el-proyecto.md:53` now serves the app before the favourite check ("desde la carpeta de la app, `python3 -m http.server 8765`, y después `http://localhost:8765`. Con `file://` no hay origen donde guardar los favoritos"), the same command the installed canon uses (`ai-orchestrator/SKILL.md:96`), and the button/favourite bullet is now its own line; `referencia/problemas.md:43-49` carries the symptom, the cause and the fix, with `npx -y serve .` for a machine without Python. · verify: `npx markdownlint-cli2 "README.md" "guia/**/*.md" "referencia/**/*.md" "sessionize/**/*.md"` → 0 issues in 0 files; `npm run check` ✓

**Critic (r2):** resolved — `guia/05-crea-el-proyecto.md:53` serves the folder before the favourite check with the command the canon uses, and `referencia/problemas.md:43-49` carries symptom, cause and fix with `npx -y serve .` as the fallback; the `file://` sentence in that entry is F11.

## Ruling (r1)

FAIL. One MAJOR and nine MINOR. F1 is checkpoint 6's F2 returning: the rewritten step 05 puts a definition `camino-corto.md:72` owns back into an expected result that already links to it, which is the exact bar ck6's ruling used to fail and that L7 wrote down as a lesson. The restructure itself holds: `guia/` is the five numbered steps with no subdirectory, `referencia/conceptos/` keeps its seven and `referencia/skills/` its two, `SESION.md` is a root document the README links with the 240-minute agenda and the 0:00-0:45 showcase, the practice repository is a section of step 02 that 01 and 05 point at, no shipped file still names `guia/conceptos`, `guia/skills` or `guia/sesion`, and every internal link resolves. The project is concrete, backend-free and honest about its end state. All three verify commands pass on this tree: `npm run check` exits 0 (19 author Markdown files, 0 markdownlint issues), `bash scripts/check.test.sh` exits 0 with every mutation caught and the working tree untouched, and the scoped markdownlint exits 0. F4 and F5 are open MINORs carried over from checkpoint 6 that the move did not close; F2, F3, F6-F10 are new and one-line-class edits, so none of them blocks on its own - F1 does.

ROUND 1: open 1 MAJOR · 9 MINOR · resolved 0 · withdrawn 0 · new 10


## Findings (r2)

## F11 · MINOR · (r2)
**Where:** referencia/problemas.md:47 (with guia/05-crea-el-proyecto.md:53)
**Critic (r2):** The new cause reads "los demás navegadores guardan por archivo, así que el favorito no sobrevive a la recarga", and the conclusion does not follow from its own premise: storage tied to that exact file path does survive a reload of the same file, and only Safari is named as refusing the write, the `SecurityError` this same entry reports. A working setup is described as broken. → Keep Safari's blocked write as the cause and say what the others really do: "los demás navegadores atan los favoritos a esa ruta, así que se pierden si mueves o copias el archivo".

## F12 · MINOR · (r2)
**Where:** guia/01-instalar-ai-eng.md:66 (with guia/02-gobernar-tu-repo.md:7-40)
**Critic (r2):** F6's fix moved the practice section below Paso 1, so 01's pointer is now false: it promises "ese paso empieza creando uno de práctica en dos comandos", while 02 opens with `cd ruta/a/tu-proyecto` (7-11) and only reaches the practice block at 21. The reader without a repository lands on the `cd` F6 was written to remove, one line after being told the page starts elsewhere. → Reword to the new shape: "Si llegas sin repositorio propio, ese paso trae, antes del paso 2, la sección que crea uno de práctica en dos comandos."

## Ruling (r2)

PASS. No BLOCKER and no MAJOR: all ten r1 findings are resolved against the cited lines, and the two carry-overs from checkpoint 6 (F4, F5) are closed rather than restated. The four r2 targets hold: `guia/05` serves the folder with the command the canon uses, which is enough for `localStorage`; `guideStrayEntries()` flags a subdirectory, a symlink, an unnumbered page and any other file with no false positive on the five real steps, reproduced on a `--root` copy; the moved-tree wording is consistent in `README.md`, `SESION.md`, `FILEMAP.md`, `CHANGELOG.md`, `mapa.md` and `02`, and no live file still names `guia/conceptos`, `guia/skills` or `guia/sesion`; and the map's `ai-config-to-project` row now agrees with `04` through the footnote its column could not carry. Both verify commands pass on this tree: `npm run check` exits 0 (19 author Markdown files, 5 steps, 0 markdownlint issues) and `bash scripts/check.test.sh` exits 0 with every mutation caught and the working tree untouched. Two new MINORs, both copy, neither blocking.

ROUND 2: resolved 10 · withdrawn 0 · upheld 0 · new 2
