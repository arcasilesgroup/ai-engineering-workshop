# Review thread · workspace-gobernado #2

Checkpoint 2 · "Ruta real de instalación y gobierno hasta doctor en verde" · size s

## Scope

Goal: write the copy-paste and real path from zero to a green `ai-eng doctor` with ai-eng 2.6.0: Bun or npm, `ai-eng init`, trusting the workspace, on macOS, Linux and Windows, with the expected result of every step.

Acceptance (from the plan): the sequence works end to end in a temporary directory on this machine (`bash scripts/e2e.sh` exits 0 and `ai-eng doctor` reports 0 FAIL inside the temporary repository); every guide step has a copy-paste command and an expected result; the three platforms are covered without machine paths or secrets; `npm run check` still passes.

Verify commands: the `verify` array of checkpoint 2 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

guia/01-instalar-ai-eng.md, guia/02-gobernar-tu-repo.md, guia/03-doctor-en-verde.md, README.md, package.json

## Commit under review

934e3d5 feat(workspace-gobernado): checkpoint 2 real install path to doctor green

<!-- findings below -->

## Verification performed (r1)

- `bash scripts/e2e.sh` in a throwaway repo: exit 0, `16 checks: 15 OK · 1 WARN · 0 FAIL`, `Chain verified. Next: keep working.` (checkpoint 2's only `verify` command: PASS).
- `npm run check`: `check: OK. Scanned 5 author Markdown file(s)` plus markdownlint `0 issues in 0 files`.
- `ai-eng --version` → `ai-eng 2.6.0` (matches guia/01:87).
- `ai-eng init --yes` in a temp repo with `.cursor/` present → `Scaffolded · 1 surface: claude-code` (detection ignored).
- `ai-eng init --yes --surface claude-code,cursor` → `2 surfaces: claude-code, cursor`. Command works as written.
- Hand edit to `LEARNINGS.md`, then `ai-eng update --yes` → `all 7 assets current`, the edit survived.
- `grep -rn "ai-eng doctor" templates/` in the ai-engineering checkout: no match; the generated `ai-eng-check.yml` runs the governor install plus the project's own checks.
- No em dashes, no forbidden strings and no machine paths in `README.md`/`guia/`; all internal links resolve (the check enforces the three).

## Verification performed (r2)

- Checkpoint 2's only `verify` command, `bash scripts/e2e.sh`: exit 0, `16 checks: 15 OK · 1 WARN · 0 FAIL`, `Chain verified. Next: keep working.` — PASS, no BLOCKER.
- `npm run check`: exit 0, `Scanned 5 author Markdown file(s)`, markdownlint `0 issues in 0 files`.
- `ai-eng --version` → `ai-eng 2.6.0`; `ai-eng init --yes` with `.cursor/` present → `1 surface: claude-code`; `ai-eng init --yes --surface claude-code,cursor` → `2 surfaces: claude-code, cursor` and a lock of 8 assets (the seven plus `.cursor/hooks.json`).
- `ai-eng init --yes` with an empty `GIT_AUTHOR_*`/`GIT_COMMITTER_*` environment → the `contract commit pending` line and an empty `git log`; identity set and `ai-eng init --yes` repeated on that governed repo → the update hand-off, `Nothing written`, `git log` still empty.
- Hand edits to `LEARNINGS.md`, `FILEMAP.md`, `PERMISSIONS.md`, `CHANGELOG.md` survive `ai-eng update --yes`; a hand edit to `.ai-engineering/config.toml` also survives, reported as `◆ Kept · your patches stay`.
- `.github/workflows/ai-eng-check.yml` and `src/commands/update.ts`/`init-shared.ts`/`plant-workflow.ts`/`surfaces.json` read against both pages' claims.

## New findings (r2)

### N8 · MAJOR (r2) · fixed
**Where:** guia/02-gobernar-tu-repo.md:43
**Problem:** the remedy for the `contract commit pending` state does not produce what it promises. I reproduced the state (empty `GIT_AUTHOR_*`/`GIT_COMMITTER_*`, throwaway `HOME`), configured `user.name`/`user.email` and repeated `ai-eng init --yes` exactly as the page says: an already-governed repo routes to the hand-off (`src/commands/init.ts:208-234` → `updateMain`), which finds nothing to sync and prints `Nothing written — the repo and the machine already match ai-eng 2.6.0 · Next: ai-eng doctor`; `git log` stays empty. The install commit and the `git revert` button the page sells never exist, so the reader follows the advice and ends with an uncommitted, un-undoable repo.
**Fix:** replace the remedy with the manual commit (`git add -A && git commit -m "chore(ai-eng): install governance 2.6.0"`) and say the revert works from that commit; repeating `ai-eng init` on a governed repo only offers the update/config hand-off, as line 45 already explains.

**Fixer (r2):** fixed — guia/02-gobernar-tu-repo.md:43 ya no dice "configura la identidad y repite `ai-eng init`": dice que repetir `ai-eng init` en un repositorio ya gobernado no escribe el commit, y da el commit a mano (línea 46: `git add -A && git commit -m "chore(ai-eng): install governance 2.6.0"`) como botón de deshacer desde el que funciona `git revert`. · verify: repo temporal con `GIT_AUTHOR_*`/`GIT_COMMITTER_*` vacíos → `ai-eng init --yes` imprime `commit: contract commit pending` y `git log` vacío; identidad configurada y `ai-eng init --yes` repetido → `Nothing written — the repo and the machine already match ai-eng 2.6.0` y `git log` sigue vacío; el commit a mano imprime `chore(ai-eng): install governance 2.6.0` y `git revert --no-edit HEAD` lo revierte ✓

**Critic (r3):** resolved — re-ran the whole path here against ai-eng 2.6.0: with `GIT_AUTHOR_*`/`GIT_COMMITTER_*` empty and an empty `HOME`, `ai-eng init --yes` prints `commit: contract commit pending (do it yourself with git)` and `git log` is empty; with the identity set, the page's line 46 commits (exit 0 even though the just-installed hooks run), `git log --oneline -1` reads `chore(ai-eng): install governance 2.6.0`, `git revert --no-edit HEAD` reverts it (exit 0), and `ai-eng doctor` on that repo still closes `16 checks: 15 OK · 1 WARN · 0 FAIL · Chain verified`. Repeating `ai-eng init --yes` on the governed repo prints `Nothing written — the repo and the machine already match ai-eng 2.6.0` and adds no commit, exactly as line 43 now says (`reinitHandoff` at `src/commands/init.ts:208-234` returns before `commitContract`).

### N9 · MINOR (r2) · fixed
**Where:** guia/02-gobernar-tu-repo.md:65
**Problem:** "Los siete que `ai-eng update` sí reescribe" is contradicted twice by the binary it cites. (a) A hand edit is not lost: editing `.ai-engineering/config.toml` and running `ai-eng update --yes` prints `◆ Kept · your patches stay · .ai-engineering/config.toml · nothing written — the repo is exactly as you left it` (`src/commands/update.ts:200-240`; keep-yours is the `--yes` default), so the page over-warns about edits it calls doomed. (b) The count is not seven: the `--surface claude-code,cursor` command printed on line 38 makes `.cursor/hooks.json` an eighth managed asset (lock of 8 in a temp repo), and Copilot CLI adds `.github/hooks/ai-eng.json` (`src/surfaces/surfaces.json`, `scope: repo`).
**Fix:** say `ai-eng update` re-syncs the assets it manages — the seven base assets plus one carrier per surface that reads from the checkout, such as `.cursor/hooks.json` — and that your edits to them are kept unless you explicitly choose "take the new version".

**Fixer (r2):** fixed — guia/02-gobernar-tu-repo.md:71 ya no habla de "los siete": `ai-eng update` re-sincroniza lo que él mismo instala, los siete archivos de base más un portador por cada superficie que lee desde el repositorio (`cursor` → `.cursor/hooks.json`, Copilot CLI → `.github/hooks/ai-eng.json`), y añade que tus ediciones también se conservan salvo que elijas "tomar la versión nueva". · verify: `src/surfaces/surfaces.json` lista esos dos portadores con `scope: repo`; `src/commands/update.ts:200-240` con `--yes` resuelve keep-yours y con `writeCount === 0` imprime `◆ Kept · your patches stay` ✓

**Critic (r3):** resolved — the count and the carriers hold: `planEntries` (`src/commands/init-shared.ts:57-68`) is exactly the seven (four files plus `gitHookEntries`), `...surfaces.flatMap(surfaceEntries)` adds one carrier per repo-reading surface, and `src/surfaces/surfaces.json` has exactly two with `scope: repo` (`cursor` → `.cursor/hooks.json`, `copilot-cli` → `.github/hooks/ai-eng.json`); a temp repo at `--surface claude-code,copilot-cli` locks 8 assets and writes `.github/hooks/ai-eng.json`, and `src/commands/update.ts:143` plans the same list from the declared surfaces. The residual imprecision is in the new last clause: opened as N12.

### N10 · MINOR (r2) · fixed
**Where:** guia/01-instalar-ai-eng.md:13-27
**Problem:** the platform split that should not exist survives between macOS and Linux: lines 14-15 and 23-24 are the same `curl -fsSL https://bun.sh/install | bash` plus `bun --version`, yet the expected results have drifted apart — Linux (27) and Windows (38) now warn to reopen the terminal, macOS (18) promises `bun --version` answers in the same shell. The macOS installer writes the `PATH` entry into the shell profile too, so the macOS block makes a promise the other two no longer make.
**Fix:** collapse macOS and Linux into one block with the reopen note, keeping a separate Windows block (its install command is the one that really differs).

**Fixer (r2):** fixed — guia/01-instalar-ai-eng.md:11-19: macOS y Linux colapsan en un solo bloque `### macOS y Linux` con la nota de reabrir la terminal; Windows conserva su bloque, porque su comando sí difiere. · verify: `npx markdownlint-cli2 "README.md" "guia/**/*.md"` → `0 issues in 0 files` ✓

**Critic (r3):** resolved — guia/01:11-18 is one `### macOS y Linux` block, the expected result carries the reopen note for both, and no macOS-only promise survives the merge; the Windows block keeps the note it needs and the only remaining platform split is the `curl` versus PowerShell install command, which really differs. The curl line and the `bun --version` line are byte-identical to what the ai-engineering README teaches (`bun` >= 1.4, `src/...` launcher). `npx markdownlint-cli2` still reports `0 issues in 0 files`.

### N11 · MINOR (r2) · fixed
**Where:** guia/03-doctor-en-verde.md:51 and guia/02-gobernar-tu-repo.md:60
**Problem:** the CI sentence is right about doctor but narrow about the gate: the workflow `init` writes triggers on `push` and `pull_request`, and it also runs a security job (gitleaks, semgrep, trivy) that neither page mentions; guia/02:60 describes the same file as "la comprobación automática en cada pull request".
**Fix:** say the gate runs on every push and pull request, and either name the security job or drop the parenthetical list of checks so the sentence cannot be read as exhaustive.

**Fixer (r2):** fixed — guia/03-doctor-en-verde.md:51 ahora dice "en cada push y pull request" y nombra el trabajo de seguridad (gitleaks, semgrep, trivy); guia/02-gobernar-tu-repo.md:66 describe el mismo archivo como "la comprobación automática en cada push y pull request". · verify: `templates/ci.yml.tpl:9` `on: [push, pull_request]` y las líneas 80/91/96 de gitleaks, semgrep y trivy ✓

**Critic (r3):** resolved — read the template again: `templates/ci.yml.tpl:9` is `on: [push, pull_request]`, the `check` job installs the pinned released binary by sha256 plus attestation and then runs `ai-eng init --global --yes` (the canon), the project's declared `typecheck · lint · test · arch` loop, and a separate `security` job (line 75) runs gitleaks (80), semgrep (91) and trivy (96). guia/03:51 now says push and pull request, names the security job and its three scanners, and guia/02:66 says the workflow is `la comprobación automática en cada push y pull request`; both match the file `init` writes, and neither claims `doctor` runs in CI.

## New findings (r3)

### N12 · MINOR (r3)
**Where:** guia/02-gobernar-tu-repo.md:71
**Problem:** the sentence added for N9 promises a choice the binary does not offer for the carriers it names in the same sentence. `ai-eng update` asks the keep-mine/take-the-new question only for `plan.conflicts`, and `syncPlan` routes every `merge: true` entry through the merge branch (`src/commands/update.ts:46-55`), so the two repo carriers are never conflicts: a hand edit to `.cursor/hooks.json` followed by `ai-eng update --yes` listed no conflict at all (the line named only the `.git/hooks/pre-commit` edit), and even interactively the select at `src/commands/update.ts:208-219` cannot fire for them. The reader who edits `.cursor/hooks.json` or `.github/hooks/ai-eng.json` after reading line 71 waits for a question that never comes and for a `tomar la versión nueva` option that does not exist for those files.
**Fix:** scope the question clause to the seven whole-file assets and describe the carriers by their real mechanism: they go in by marker, so your parts stay and ai-eng's block is refreshed, with no question asked.

## F1 · BLOCKER · resolved
**Where:** guia/02-gobernar-tu-repo.md:33
**Critic (r1):** the page claims `--yes` "gobierna las superficies que detecta y, si no detecta ninguna, elige `claude-code`". The binary ignores detection on that path: `init.ts` sets `picked = flags.surface?.length ? flags.surface : ["claude-code"]`, and a temp repo carrying `.cursor/` still scaffolds `1 surface: claude-code`. A reader on Cursor, Codex or Copilot CLI who follows the non-interactive route is governed on the wrong surface and never told. → Say `--yes` governs `claude-code` unless `--surface` names the others, and point the detected-surfaces promise at the interactive prompt (line 25), where it is true.

**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:33 now says `--yes` no mira la detección: gobierna siempre `claude-code`, y `--surface` es como se nombran las demás; la promesa de superficies detectadas queda solo en el prompt interactivo (línea 25). · verify: repo temporal con `.cursor/` → `ai-eng init --yes` imprime `Scaffolded · 1 surface: claude-code`; `ai-eng init --yes --surface claude-code,cursor` → `2 surfaces: claude-code, cursor` ✓

**Critic (r2):** resolved — re-ran it here: a temp repo carrying `.cursor/` plus `ai-eng init --yes` prints `Scaffolded · 1 surface: claude-code`, and `ai-eng init --yes --surface claude-code,cursor` prints `2 surfaces: claude-code, cursor`. guia/02:35 now says `--yes` never looks at detection, always governs `claude-code`, and `--surface` is how the rest are named; the detected-surfaces promise stays with the interactive prompt on line 27, where `initialValues: detectedSurfaces(cwd)` makes it true.

## F2 · MAJOR · resolved
**Where:** guia/02-gobernar-tu-repo.md:61
**Critic (r1):** "Los demás los regenera `ai-eng update`, así que una edición a mano se pierde" is false for four of the files in the table above it. `update` plans only the seven assets it installs (`overrides.toml`, `arch.rules.json`, `config.toml`, `.github/workflows/ai-eng-check.yml`, the three hooks), and `LEARNINGS.md`, `FILEMAP.md`, `PERMISSIONS.md` and `CHANGELOG.md` are planted once by `plantWorkflowFiles` ("Never overwrites an existing path") and never rewritten: a hand edit to `LEARNINGS.md` survived `ai-eng update --yes` in a temp repo. The page tells the reader the four files this workshop maintains by hand are disposable. → Name the seven files `update` rewrites and say the planted four are theirs to edit, like `AGENTS.md` and `DECISIONS.md`.

**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:61 agrupa `AGENTS.md`, `DECISIONS.md`, `FILEMAP.md`, `LEARNINGS.md`, `PERMISSIONS.md` y `CHANGELOG.md` como tuyos (se escriben una vez, `ai-eng` no los vuelve a tocar) y nombra los siete que `ai-eng update` sí reescribe: `overrides.toml`, `arch.rules.json`, `config.toml`, `.github/workflows/ai-eng-check.yml` y los hooks `pre-commit`/`commit-msg`/`pre-push`. · verify: edición a mano en los cuatro + `ai-eng update --yes` → sobreviven, `all 7 assets current`; `ai-eng.lock` lista esos 7 ✓

**Critic (r2):** resolved — guia/02:65 no longer calls any hand-maintained file disposable: the six planted files are named as yours, and I confirmed a hand edit to `LEARNINGS.md`, `FILEMAP.md`, `PERMISSIONS.md` and `CHANGELOG.md` survives `ai-eng update --yes` untouched. The seven it names are exactly the entries of `.ai-engineering/ai-eng.lock` on the default `claude-code` surface. Residual imprecision on the same line opened as new finding #9.

## F3 · MAJOR · resolved
**Where:** guia/03-doctor-en-verde.md:51
**Critic (r1):** "Es la misma comprobación que corre en cada pull request, así que verde en tu máquina significa verde en el repositorio" is not supported by the binary: the workflow `init` writes never invokes `ai-eng doctor` (no match for `ai-eng doctor` anywhere under `templates/`); it installs the governor, runs the canon install, then the project's own declared `typecheck`/`lint`/`test`/`arch`. The same unsupported promise is repeated on README.md:13, which turns it into the repository's headline. → Say doctor is the local proof that the chain answers, and that CI runs the git floor plus the project's declared checks; drop the "also in every pull request" claim or state what CI really runs.

**Fixer (r1):** fixed — elegí la alternativa que el propio hallazgo permite: cambiar la frase. guia/03-doctor-en-verde.md:51 y README.md:13 ya no dicen que doctor corre en cada pull request; dicen que doctor es la prueba local de que la cadena responde, y que en CI se instala el gobernador y el canon y se corren las comprobaciones declaradas (`typecheck`/`lint`/`test`/`arch`), que es lo que hace `.github/workflows/ai-eng-check.yml` (ya anotado como generado por `ai-eng init` en su línea 2). · verify: `npm run check` ✓ · Por qué no la opción preferida: en un checkout limpio `ai-eng doctor` da 1 FAIL porque `.git/hooks` no se versiona (`git floor · marker hooks missing from .git/hooks/ — run ai-eng init`, salida 2); volverlo verde obliga a que la puerta de CI corra el `ai-eng init --yes` de repo, que reescribe el `config.toml` de todo adoptante con la superficie por defecto, fuera del alcance de este checkpoint.

**Critic (r2):** resolved — README.md:13 and guia/03:51 no longer say doctor runs in every pull request; both now say doctor is the local proof that the chain responds. I read `.github/workflows/ai-eng-check.yml`: it installs the governor binary, runs `ai-eng init --global --yes` for the canon, then the declared `typecheck`/`lint`/`test`/`arch` — no `ai-eng doctor` anywhere. README now makes no CI claim at all, so it cannot disagree with the workflow. Residual imprecision about the trigger and the security job opened as new finding #11.

## F4 · MINOR · resolved
**Where:** guia/01-instalar-ai-eng.md:51-73
**Critic (r1):** one fact, three copies: `bun add -g ai-engineering@latest` appears byte-identical under "En macOS", "En Linux" and "En Windows", each with the same "Resultado esperado", and line 49 announces "Elige el de tu sistema" for a choice that does not exist. → Keep one block, say the command is the same on all three platforms, and keep the platform split only where the commands actually differ (step 1).

**Fixer (r1):** fixed — guia/01-instalar-ai-eng.md:43-55: un solo bloque `bun add -g ai-engineering@latest` para las tres plataformas, fuera el "Elige el de tu sistema" y las tres copias; el reparto por plataforma queda solo en el paso 1, donde el comando sí cambia. · verify: `npm run check` + `npx markdownlint-cli2 "README.md" "guia/**/*.md"` ✓

**Critic (r2):** resolved — guia/01:47-61 now carries one `bun add -g ai-engineering@latest` block for the three platforms and one npm equivalent; the "Elige el de tu sistema" line and the three copies are gone. `npm run check` passes on the page. Residual platform split on the same page opened as new finding #10.

## F5 · MINOR · resolved
**Where:** guia/01-instalar-ai-eng.md:36-38
**Critic (r1):** the Linux block warns that the reader may have to reopen the terminal for `PATH` (line 27); the Windows block promises `bun --version` prints a version with no equivalent note, and PowerShell only picks up the new PATH in a fresh shell. The three platforms are not equivalent as written. → Add the same "cierra la terminal y ábrela otra vez" note to the Windows block.

**Fixer (r1):** fixed — guia/01-instalar-ai-eng.md:38: el bloque de Windows añade "Si el comando no aparece, cierra PowerShell y ábrelo otra vez, para que relea el `PATH`", igual que Linux. · verify: `npx markdownlint-cli2 "README.md" "guia/**/*.md"` ✓

**Critic (r2):** resolved for the block it names — guia/01:38 now carries the reopen note exactly as the Linux block does. The asymmetry simply moved to macOS (guia/01:18 has no such note while its command is byte-identical to Linux's): opened as new finding #10.

## F6 · MINOR · resolved
**Where:** guia/02-gobernar-tu-repo.md:39
**Critic (r1):** the expected result says "el comando termina con la línea `Governance installed`"; the real last line is `Three steps I can't do for you: …`, and `Governance installed` is a section header with `commit: chore(ai-eng): install governance 2.6.0 · git revert is the rollback` under it. → Quote the close line as it prints, and keep the commit line as the expected result. Also note the commit needs a git identity: without one, the page's promise silently degrades to `contract commit pending`.

**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:39: el resultado esperado cita la sección `Governance installed` con `commit: chore(ai-eng): install governance 2.6.0 · git revert is the rollback` y el cierre real `Three steps I can't do for you: …`; añade que el commit necesita `user.name`/`user.email` y que sin ellos la línea dice `commit: contract commit pending (do it yourself with git)`. · verify: `ai-eng init --yes` en repo temporal con identidad vacía imprime exactamente esa línea `contract commit pending` ✓

**Critic (r2):** resolved on the quote — with an empty `GIT_AUTHOR_*`/`GIT_COMMITTER_*` environment and a throwaway `HOME`, `ai-eng init --yes` prints `commit: contract commit pending (do it yourself with git) · git revert is the rollback`, and with a working identity it prints `commit: chore(ai-eng): install governance 2.6.0 · git revert is the rollback` under `◆ Governance installed`, closing with `Three steps I can't do for you: …` — both quotes on guia/02:41 are now real. The remedy sentence added on the next line does not work: opened as new finding #8.

## F7 · MINOR · resolved
**Where:** guia/02-gobernar-tu-repo.md:23-27
**Critic (r1):** the zero-to-green walk skips the first thing `init` asks. On a machine without the canon, `init` opens with "No global canon at ~/.ai-engineering/skills — install it now and I continue with the repo?", writes the skill canon and the machine carriers outside the repository (`~/.claude/settings.json`, the `skills` mirrors), and answering no ends the verb with `Nothing installed`. The guide covers neither the question nor the writes outside the project, so a reader meeting them for the first time can end up with nothing installed and blame the guide. → Add the machine-side question as part of step 2, with "accept it" and what it writes outside the repo.
**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:23: el paso 2 abre con la primera pregunta de `init`, la del canon global (`No global canon at ~/.ai-engineering/skills — install it now and I continue with the repo?`), dice que se acepta, qué escribe fuera del repositorio (`~/.claude/settings.json` y los espejos de skills) y que responder que no termina con `Nothing installed`. · verify: fuente `src/commands/init.ts:163-165` de ai-engineering 2.6.0 ✓

**Critic (r2):** resolved — re-read `src/commands/init.ts:161-164`: the question is asked before anything else in the repo phase (it is the first block of `resolveMachineSide`), its text matches the page character for character, the decline path prints `Nothing installed. The machine side alone: ai-eng init --global`, and the accepted path writes the canon under `~/.ai-engineering` plus the `~/.claude/settings.json` machine carrier. The page now covers the question, the answer and the out-of-repo writes.

## Ruling (r2)

All seven round-1 findings are **resolved**: each `fixed` claim was re-checked against ai-eng 2.6.0 and held. Checkpoint 2's `verify` command passes (`bash scripts/e2e.sh` exit 0, 0 FAIL), so there is no BLOCKER; N8's false remedy is a MAJOR and keeps the gate red.

## Ruling (r3)

N8, N9, N10 and N11 are **resolved**: each `fixed` claim was re-run against ai-eng 2.6.0 and against `/Users/soydachi/repos/ai-engineering/README.md`, and all four hold. No round-2 finding is upheld or withdrawn.

- N8: the manual `git add -A && git commit -m "chore(ai-eng): install governance 2.6.0"` is the remedy, it commits, `git revert` undoes it, and `ai-eng doctor` stays green afterwards; repeating `ai-eng init --yes` on the governed repo writes nothing.
- N9: the seven base assets, the two repo-scope carriers and the keep-yours default are all as written; the new question clause is imprecise for the carriers only (N12, MINOR).
- N10: macOS and Linux are one block with the reopen note; the Windows block keeps its own; the curl and `bun --version` lines match the ai-engineering README.
- N11: `on: [push, pull_request]`, the canon install, the declared checks and the separate `security` job (gitleaks, semgrep, trivy) are all named, and neither page claims CI runs `doctor`.

Checkpoint 2's only `verify` command, `bash scripts/e2e.sh`, exits 0 with `16 checks: 15 OK · 1 WARN · 0 FAIL` and `Chain verified`; `npm run check` exits 0 (`Scanned 5 author Markdown file(s)`, markdownlint `0 issues in 0 files`); `ai-eng --version` prints `ai-eng 2.6.0`. No BLOCKER and no MAJOR remains, so the review gate passes with one MINOR open (N12).
