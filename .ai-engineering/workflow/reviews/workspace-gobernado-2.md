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

## F1 · BLOCKER · fixed
**Where:** guia/02-gobernar-tu-repo.md:33
**Critic (r1):** the page claims `--yes` "gobierna las superficies que detecta y, si no detecta ninguna, elige `claude-code`". The binary ignores detection on that path: `init.ts` sets `picked = flags.surface?.length ? flags.surface : ["claude-code"]`, and a temp repo carrying `.cursor/` still scaffolds `1 surface: claude-code`. A reader on Cursor, Codex or Copilot CLI who follows the non-interactive route is governed on the wrong surface and never told. → Say `--yes` governs `claude-code` unless `--surface` names the others, and point the detected-surfaces promise at the interactive prompt (line 25), where it is true.

**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:33 now says `--yes` no mira la detección: gobierna siempre `claude-code`, y `--surface` es como se nombran las demás; la promesa de superficies detectadas queda solo en el prompt interactivo (línea 25). · verify: repo temporal con `.cursor/` → `ai-eng init --yes` imprime `Scaffolded · 1 surface: claude-code`; `ai-eng init --yes --surface claude-code,cursor` → `2 surfaces: claude-code, cursor` ✓

## F2 · MAJOR · fixed
**Where:** guia/02-gobernar-tu-repo.md:61
**Critic (r1):** "Los demás los regenera `ai-eng update`, así que una edición a mano se pierde" is false for four of the files in the table above it. `update` plans only the seven assets it installs (`overrides.toml`, `arch.rules.json`, `config.toml`, `.github/workflows/ai-eng-check.yml`, the three hooks), and `LEARNINGS.md`, `FILEMAP.md`, `PERMISSIONS.md` and `CHANGELOG.md` are planted once by `plantWorkflowFiles` ("Never overwrites an existing path") and never rewritten: a hand edit to `LEARNINGS.md` survived `ai-eng update --yes` in a temp repo. The page tells the reader the four files this workshop maintains by hand are disposable. → Name the seven files `update` rewrites and say the planted four are theirs to edit, like `AGENTS.md` and `DECISIONS.md`.

**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:61 agrupa `AGENTS.md`, `DECISIONS.md`, `FILEMAP.md`, `LEARNINGS.md`, `PERMISSIONS.md` y `CHANGELOG.md` como tuyos (se escriben una vez, `ai-eng` no los vuelve a tocar) y nombra los siete que `ai-eng update` sí reescribe: `overrides.toml`, `arch.rules.json`, `config.toml`, `.github/workflows/ai-eng-check.yml` y los hooks `pre-commit`/`commit-msg`/`pre-push`. · verify: edición a mano en los cuatro + `ai-eng update --yes` → sobreviven, `all 7 assets current`; `ai-eng.lock` lista esos 7 ✓

## F3 · MAJOR · fixed
**Where:** guia/03-doctor-en-verde.md:51
**Critic (r1):** "Es la misma comprobación que corre en cada pull request, así que verde en tu máquina significa verde en el repositorio" is not supported by the binary: the workflow `init` writes never invokes `ai-eng doctor` (no match for `ai-eng doctor` anywhere under `templates/`); it installs the governor, runs the canon install, then the project's own declared `typecheck`/`lint`/`test`/`arch`. The same unsupported promise is repeated on README.md:13, which turns it into the repository's headline. → Say doctor is the local proof that the chain answers, and that CI runs the git floor plus the project's declared checks; drop the "also in every pull request" claim or state what CI really runs.

**Fixer (r1):** fixed — elegí la alternativa que el propio hallazgo permite: cambiar la frase. guia/03-doctor-en-verde.md:51 y README.md:13 ya no dicen que doctor corre en cada pull request; dicen que doctor es la prueba local de que la cadena responde, y que en CI se instala el gobernador y el canon y se corren las comprobaciones declaradas (`typecheck`/`lint`/`test`/`arch`), que es lo que hace `.github/workflows/ai-eng-check.yml` (ya anotado como generado por `ai-eng init` en su línea 2). · verify: `npm run check` ✓ · Por qué no la opción preferida: en un checkout limpio `ai-eng doctor` da 1 FAIL porque `.git/hooks` no se versiona (`git floor · marker hooks missing from .git/hooks/ — run ai-eng init`, salida 2); volverlo verde obliga a que la puerta de CI corra el `ai-eng init --yes` de repo, que reescribe el `config.toml` de todo adoptante con la superficie por defecto, fuera del alcance de este checkpoint.

## F4 · MINOR · fixed
**Where:** guia/01-instalar-ai-eng.md:51-73
**Critic (r1):** one fact, three copies: `bun add -g ai-engineering@latest` appears byte-identical under "En macOS", "En Linux" and "En Windows", each with the same "Resultado esperado", and line 49 announces "Elige el de tu sistema" for a choice that does not exist. → Keep one block, say the command is the same on all three platforms, and keep the platform split only where the commands actually differ (step 1).

**Fixer (r1):** fixed — guia/01-instalar-ai-eng.md:43-55: un solo bloque `bun add -g ai-engineering@latest` para las tres plataformas, fuera el "Elige el de tu sistema" y las tres copias; el reparto por plataforma queda solo en el paso 1, donde el comando sí cambia. · verify: `npm run check` + `npx markdownlint-cli2 "README.md" "guia/**/*.md"` ✓

## F5 · MINOR · fixed
**Where:** guia/01-instalar-ai-eng.md:36-38
**Critic (r1):** the Linux block warns that the reader may have to reopen the terminal for `PATH` (line 27); the Windows block promises `bun --version` prints a version with no equivalent note, and PowerShell only picks up the new PATH in a fresh shell. The three platforms are not equivalent as written. → Add the same "cierra la terminal y ábrela otra vez" note to the Windows block.

**Fixer (r1):** fixed — guia/01-instalar-ai-eng.md:38: el bloque de Windows añade "Si el comando no aparece, cierra PowerShell y ábrelo otra vez, para que relea el `PATH`", igual que Linux. · verify: `npx markdownlint-cli2 "README.md" "guia/**/*.md"` ✓

## F6 · MINOR · fixed
**Where:** guia/02-gobernar-tu-repo.md:39
**Critic (r1):** the expected result says "el comando termina con la línea `Governance installed`"; the real last line is `Three steps I can't do for you: …`, and `Governance installed` is a section header with `commit: chore(ai-eng): install governance 2.6.0 · git revert is the rollback` under it. → Quote the close line as it prints, and keep the commit line as the expected result. Also note the commit needs a git identity: without one, the page's promise silently degrades to `contract commit pending`.

**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:39: el resultado esperado cita la sección `Governance installed` con `commit: chore(ai-eng): install governance 2.6.0 · git revert is the rollback` y el cierre real `Three steps I can't do for you: …`; añade que el commit necesita `user.name`/`user.email` y que sin ellos la línea dice `commit: contract commit pending (do it yourself with git)`. · verify: `ai-eng init --yes` en repo temporal con identidad vacía imprime exactamente esa línea `contract commit pending` ✓

## F7 · MINOR · fixed
**Where:** guia/02-gobernar-tu-repo.md:23-27
**Critic (r1):** the zero-to-green walk skips the first thing `init` asks. On a machine without the canon, `init` opens with "No global canon at ~/.ai-engineering/skills — install it now and I continue with the repo?", writes the skill canon and the machine carriers outside the repository (`~/.claude/settings.json`, the `skills` mirrors), and answering no ends the verb with `Nothing installed`. The guide covers neither the question nor the writes outside the project, so a reader meeting them for the first time can end up with nothing installed and blame the guide. → Add the machine-side question as part of step 2, with "accept it" and what it writes outside the repo.
**Fixer (r1):** fixed — guia/02-gobernar-tu-repo.md:23: el paso 2 abre con la primera pregunta de `init`, la del canon global (`No global canon at ~/.ai-engineering/skills — install it now and I continue with the repo?`), dice que se acepta, qué escribe fuera del repositorio (`~/.claude/settings.json` y los espejos de skills) y que responder que no termina con `Nothing installed`. · verify: fuente `src/commands/init.ts:163-165` de ai-engineering 2.6.0 ✓
