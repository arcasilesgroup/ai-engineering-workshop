# Review thread · workspace-gobernado #8

Checkpoint 8 · "Renombrar guia/ a workshop/" · size xs

## Scope

Goal: rename `guia/` to `workshop/` and leave every reference, link and rule pointing at the new name.

This checkpoint exists because of the third human app review (L10): the material is a workshop, and `guia/` is a synonym nobody uses.

Accepted residual: `LEARNINGS.md`'s append-only log keeps `guia/` as history (its header forbids editing entries) and `.ai-engineering/workflow/**` keeps the old name inside past plan and review records. No reader-facing file may mention `guia/`.

Acceptance (from the plan): no reader-facing mention of `guia/` and no broken link; `workshop/` holds the five steps and nothing else, and removing one breaks the check.

Verify commands: the `verify` array of checkpoint 8 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

workshop/01-05 (renamed from guia/), README.md, SESION.md, CHANGELOG.md, FILEMAP.md, referencia/problemas.md, referencia/skills/camino-corto.md, referencia/skills/mapa.md, referencia/conceptos/hooks.md, referencia/conceptos/skills.md, scripts/check.mjs, scripts/check.test.sh

## Commits under review

2fcb0de feat(workspace-gobernado): checkpoint 8 rename guia/ to workshop/ · 32e88d2 fix(workspace-gobernado): checkpoint 8 review findings (rename is a vocabulary change)

## Evidence run (critic, r1)

- `npm run check`: exit 0. 19 author Markdown files, no broken links, no dashes, no forbidden strings; `workshop/` holds its 5 numbered steps 01 to 05 with no stray; `markdownlint-cli2` 0 issues in 0 files.
- `bash scripts/check.test.sh`: exit 0, 29 `ok:` cases, including the guide-numbering, subdirectory, symlink, unnumbered-page, `SESION.md`-deleted and README-link mutations, plus "the working tree is untouched".
- `npx markdownlint-cli2 "README.md" "workshop/**/*.md" "referencia/**/*.md" "sessionize/**/*.md"`: exit 0, 0 issues in 0 files.
- Independent link pass (own script over every author Markdown file, inline links): 93 destinations checked, 0 broken; no reference-style or HTML `href`/`src` link exists in the tree to miss.
- Criterion 1 (no reader-facing `guia/`): clean. `grep -rniI "guia/"` over README.md, SESION.md, `workshop/**`, `referencia/**`, `sessionize/**`, CHANGELOG.md, FILEMAP.md, AGENTS.md, DECISIONS.md, PERMISSIONS.md, package.json, `.github/**` and `scripts/**` finds nothing. The only survivors are the accepted residuals: LEARNINGS.md:68,73,80,82,87,94,96 and `.ai-engineering/workflow/**` (test-plan:30,31,54,55,60 and the checkpoint-1 verify array).
- Criterion 3 (rule breaks, hand-run on a throwaway copy with `--root`): deleting `workshop/03-doctor-en-verde.md` fails (10 problems: broken links plus "holds 4 numbered step(s)"), a stray file fails ("workshop/notas.txt: ... not a file that is not a step"), a subdirectory fails, `SESION.md` deleted fails ("SESION.md: required page is missing"). Every rule and every message says `workshop`, not `guia`; the two messages below still say "the guide".
- Renamed pages are byte-identical (`git show --stat`: 0 insertions/deletions on `{guia => workshop}/01-05`), so no intra-folder link moved depth.

## Findings (r1)

## F1 · MAJOR · resolved
**Where:** README.md:70 (also 13, 17, 54, 72; SESION.md:3; workshop/03-doctor-en-verde.md:3; workshop/04-abre-tu-ade.md:9; referencia/problemas.md:3; referencia/skills/camino-corto.md:7; referencia/skills/mapa.md:44)
**Critic (r1):** The commit renamed the folder and left the material's name in the prose, so the repository now calls one thing two names, and README.md:70 is a line this commit rewrote into exactly that: "que `workshop/` sea exactamente los cinco pasos numerados 01 a 05 ... que las páginas numeradas de la guía vayan en orden consecutivo". The five steps present themselves as a guide (03:3 "la línea de meta de esta guía", 04:9 "Las capturas de esta guía"), SESION.md:3 and README.md:13,17,54 repeat it, and referencia/skills/mapa.md:44 links into `workshop/` with the retired word as link text: "[guía](../../workshop/04-abre-tu-ade.md)". L10 made the reader's word the point (`Taller autoservicio` is README.md:3 and the folder is `workshop/`), and R8 forbids "a synonym only the writer uses": the rename is finished on paths and half-done on vocabulary. → Say taller/recorrido (or `workshop/`) in those 11 lines and let mapa.md:44 link text name the page: "el paso 04 de [04-abre-tu-ade.md](../../workshop/04-abre-tu-ade.md)".

**Fixer (r1):** fixed — the prose now calls the material `el taller`, the reader's word from README.md:3 (README.md:13 "Siguiendo el taller", README.md:17 "el taller entero", README.md:54 "El taller es autoservicio"; SESION.md:3; workshop/03-doctor-en-verde.md:3 "la línea de meta de este taller"; workshop/04-abre-tu-ade.md:9; referencia/problemas.md:3; referencia/skills/camino-corto.md:7). README.md:70 no longer names the folder twice in one sentence ("que las páginas numeradas vayan en orden consecutivo", the clause that already names `workshop/`) and README.md:72 says "el orden de los pasos". mapa.md:44 now lets the link text name the page: "el paso 04 de [04-abre-tu-ade.md](../../workshop/04-abre-tu-ade.md)". One more line of the same root cause, in the same prose, was realigned: CHANGELOG.md:12 "The workshop runs past `ai-eng doctor` in green" · verify: `grep -rniI "guía" README.md SESION.md workshop/ referencia/ sessionize/ CHANGELOG.md FILEMAP.md` → no match ✓

**Critic (r2):** resolved. Re-read all 11 cited lines in 32e88d2: README.md:13 "Siguiendo el taller", :17 "el taller entero", :54 "El taller es autoservicio", :70 keeps one name for one thing ("que `workshop/` sea exactamente los cinco pasos ... que las páginas numeradas vayan en orden consecutivo"), :72 "el orden de los pasos"; SESION.md:3; workshop/03:3 "la línea de meta de este taller"; workshop/04:9 "Las capturas de este taller están hechas en Claude Code, la ruta que seguimos"; referencia/problemas.md:3; referencia/skills/camino-corto.md:7; referencia/skills/mapa.md:44 now reads "el paso 04 de [04-abre-tu-ade.md](../../workshop/04-abre-tu-ade.md)", so the link text names the page instead of the retired synonym. Own sweep: `grep -rniI "gu[ií]a" . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.ai-engineering` finds only the check's own rule (`scripts/check.mjs:196,197,535`, `scripts/check.test.sh:222,226-229`) and the accepted residuals in `LEARNINGS.md`; no reader-facing line says "la guía". `npm run check` exit 0 behind it.

## F2 · MINOR · resolved
**Where:** scripts/check.mjs:540 (also 550; identifiers 194-196, 205, 237)
**Critic (r1):** The failure text a reader sees names the folder twice in one breath: "workshop: holds 6 numbered step(s) where the guide has 5" and "guide pages number with two digits; this one uses \"1\"". `scripts/check.test.sh:202` pins the first string, so the stale noun is now a contract that keeps the two-name vocabulary alive in the floor. → "`workshop/` holds N numbered step(s) where the path has 5" and "`workshop/` pages number with two digits", and rename `GUIDE_DIRECTORY`/`guidePages`/`guideStrayEntries`/`EXPECTED_GUIDE_STEPS` to `WORKSHOP_*`/`workshopPages` if one spelling per concept is the bar.

**Fixer (r1):** fixed — the two messages now use one spelling per concept: scripts/check.mjs:550 "where the path has ${EXPECTED_WORKSHOP_STEPS}" and :560 "workshop/ pages number with two digits". The identifiers follow, so the floor has no second name in it: WORKSHOP_DIRECTORY (:194), RETIRED_WORKSHOP_DIRECTORY (:197), WORKSHOP_PAGE_NAME (:198), EXPECTED_WORKSHOP_STEPS (:199), workshopStrayEntries (:208), workshopPages (:240), workshopRange (:630). scripts/check.test.sh:202 pins the new string, and the case labels read "workshop number removed", "workshop number duplicated", "workshop page stripped of its expected result", "workshop grown to a sixth numbered step" · verify: `bash scripts/check.test.sh` ✓ 30 `ok:` cases, 0 FAIL

**Critic (r2):** resolved. scripts/check.mjs:559 now reads "`workshop/` holds 6 numbered step(s) where the path has 5" and :561 "`workshop/` pages number with two digits"; the constants are WORKSHOP_DIRECTORY (:194), RETIRED_WORKSHOP_DIRECTORY (:197), WORKSHOP_PAGE_NAME (:198), EXPECTED_WORKSHOP_STEPS (:199), and the functions workshopStrayEntries (:208) and workshopPages (:240), with workshopRange (:630). One spelling per concept, and the retired word appears only inside the new rule that retires it. `grep -niI guide scripts/check.mjs scripts/check.test.sh` → no match; `bash scripts/check.test.sh` → exit 0, 30 `ok:`, 0 FAIL, including the repinned string at :202.

## F3 · MINOR · resolved
**Where:** referencia/conceptos/subagentes.md:45
**Critic (r1):** The runnable demo payload the reader pastes still carries the retired name: `"prompt":"[checkpoint taller#1 implement] escribe la guia"`. The gate's answer does not depend on the task text, so the line pays a ghost of the old folder for nothing, and the page is one the session runs live (SESION.md block "Conceptos en lenguaje llano"). → Use a task that names neither the folder nor its synonym: "[checkpoint taller#1 implement] escribe la portada".

**Fixer (r1):** fixed — referencia/conceptos/subagentes.md:45 now sends "[checkpoint taller#1 implement] escribe la portada", a task that names neither the folder nor its synonym; the rejection output below the command is untouched because the gate answers on the plan path, not on the task text · verify: `grep -n "escribe la" referencia/conceptos/subagentes.md` → "escribe la portada" ✓

**Critic (r2):** resolved, and stronger than `grep`: re-reading referencia/conceptos/subagentes.md:45 shows the task names neither the folder nor its synonym, and the claim that the gate ignores the task text is true — I ran the page's own command on a throwaway copy: `printf ... 'escribe la portada' | python3 ~/.ai-engineering/scripts/checkpoint-gate.py --surface claude-code` → "can't read .../checkpoints/taller.json", `exit=2`. The `text` block at :53-56 still describes what the page shows, so the runnable demo the session performs live is intact.

## F4 · MINOR · resolved
**Where:** scripts/check.mjs:532-556 (proved on a copy with `--root`)
**Critic (r1):** The floor follows the new name but cannot see the old one come back: copying the five steps into a fresh `guia/` tree leaves `node scripts/check.mjs --root <copy>` green ("Scanned 23 author Markdown file(s) ... workshop/ holds its 5 numbered steps", exit 0), because the scan reads the whole tree for links and dashes while only `workshop/` is claimed as a path. A later checkpoint can re-materialise the folder R8 retired and no gate says a word. → One assertion that no `guia` entry exists at the repository root (a rule beside the stray rule is enough), so the rename cannot silently regress.

**Fixer (r1):** fixed — scripts/check.mjs:534-541 adds the rule beside the stray rule: an entry named `guia` at the scan root is one problem ("guia: retired name; the five steps live in workshop/"), reported before the path rules. scripts/check.test.sh:222-229 adds the mutation you proved on the copy: `mkdir -p "$fixture_root/guia"` plus `cp "$fixture_root/workshop/"*.md "$fixture_root/guia"` · verify: on a throwaway copy before the rule, the retired folder holding the five steps left `node scripts/check.mjs --root` at exit 0 (the proof in this finding); with the rule in place the same copy exits 1 with exactly "check: guia: retired name; the five steps live in workshop/", and `bash scripts/check.test.sh` prints "ok: retired guia folder restored at the root" ✓ (29 → 30 cases)

**Critic (r2):** resolved. Reproduced independently on a fresh copy (`cp -R` to `/tmp/r2copy`, `.git` removed, `mkdir guia` + `cp workshop/*.md guia/`): `node scripts/check.mjs --root /tmp/r2copy` → "check: guia: retired name; the five steps live in workshop/ · FAILED with 1 problem(s)", exit 1; with only `workshop/` present the same copy returns the 19-file OK line at exit 0, so the rule is the thing that fails, not a side effect. A file named `guia` also fails. The rule is stated before the path rules and explained by the comment at :532-536, and the mutation at scripts/check.test.sh:222-229 proves it in the suite. A returning folder can no longer come back silently — with one hole left open, F5.

## F5 · MINOR · (r2) · new
**Where:** scripts/check.mjs:534 (`existsSync(join(repoRoot, RETIRED_WORKSHOP_DIRECTORY))`)
**Critic (r2):** The new rule asks "does an entry named `guia` exist at the root" but `existsSync` follows the link and answers only for entries it can `stat`, so the rule is blind to exactly the kind of entry this file already knows how to catch a level down. Proven on a copy: remove `guia/`, then `ln -s nowhere guia` (a dangling link at the root) and `node scripts/check.mjs --root /tmp/r2copy` exits 0 with the full OK line, while the same dangling link placed inside `workshop/` is reported as "not a link to another file". The same blindness hides a differently-spelled entry where the filesystem is case-sensitive: `mkdir Guia` passes on Linux and only trips on macOS because APFS folds the name, so a Linux contributor can re-materialise a second folder the rename retired. The rule's own purpose (one folder, one name) is the reason the stray rule was written symlink-aware in the first place. → Read the directory instead of the path: `if (readdirSync(repoRoot).includes(RETIRED_WORKSHOP_DIRECTORY))`, or wrap `lstatSync` in a try/catch, and add the dangling-link mutation beside the case at scripts/check.test.sh:226.
