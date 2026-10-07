# File map

What each file and folder is for. Update it whenever files are added, moved, or removed.

```
AGENTS.md                      Project instructions + Project config read by skills/agents
README.md                      Front door: what the workshop is, the goal and the index
SESION.md                      How the session is run: the 4-hour agenda and the 45-minute showcase
LICENSE                        MIT
DECISIONS.md                   Standing decisions (## D-NNN)
CHANGELOG.md                   User-facing change log
LEARNINGS.md                   Append-only failure log + promoted Rules
FILEMAP.md                     This file
PERMISSIONS.md                 Endpoint × role access matrix (n/a until the product has endpoints)
package.json                   Scripts: check (floor + markdownlint) and e2e (throwaway ai-eng run)
package-lock.json              Lockfile for the single devDependency
.gitignore                     Ignores node_modules, ai-eng runtime state and workshop scratch
.markdownlint-cli2.jsonc       markdownlint rules + the ignores of the files ai-eng writes
scripts/
  check.mjs                    Link, dash, forbidden-string, structure and abstract-limit floor
  check.test.sh                Mutations that prove the floor fails
  e2e.sh                       ai-eng init + doctor green in a throwaway repository
workshop/
  01-instalar-ai-eng.md        Install Bun, then ai-eng 2.6.0
  02-gobernar-tu-repo.md       ai-eng init, what it writes, trusting the workspace and a practice repo
  03-doctor-en-verde.md        ai-eng doctor: reading the report and reaching 0 FAIL
  04-abre-tu-ade.md            Opening the agent on the governed repo + /ai-config-to-project
  05-crea-el-proyecto.md       The album single-page app, built with the short-path skills
referencia/
  problemas.md                 Frequent problems by platform: symptom, cause, fix
  conceptos/                   harness, hooks, skills, agentes, subagentes, contexto, memoria
  skills/
    camino-corto.md            The seven steps the workshop practises
    mapa.md                    The 30 skills as a map, short path marked
sessionize/
  abstract.md                  Sessionize entry: teaser (<=400) and full description (<=1000)
.github/
  workflows/
    ai-eng-check.yml           CI: runs the floor on every push and pull request
.ai-engineering/
  config.toml                  ai-eng governance config (surfaces, roles)
  overrides.toml               Local overrides; none active
  arch.rules.json              Architecture rules the critic reads
  ai-eng.lock                  Installed assets and versions (written by ai-eng)
  PRD.html                     Product scope, roles, business rules
  brainstorm.html              /ai-brainstorm interview, kept for the record
  workflow/
    checkpoints/               /ai-orchestrator plans (<slug>.json) + viewer.html
    test-plans/                /ai-test-planner plans (<slug>.json)
    reviews/                   /ai-adversarial-loop debate threads
  receipts/                    Chain receipts (gitignored runtime state)
  cache/                       Verdict cache (gitignored runtime state)
```

<!-- Add the app's own files below as they're created. -->
