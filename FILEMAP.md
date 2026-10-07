# File map

What each file and folder is for. Update it whenever files are added, moved, or removed.

```
AGENTS.md                      Project instructions + Project config read by skills/agents
DECISIONS.md                   Standing decisions (## D-NNN)
CHANGELOG.md                   User-facing change log
LEARNINGS.md                   Append-only failure log + promoted Rules
FILEMAP.md                     This file
PERMISSIONS.md                 Endpoint × role access matrix (n/a until the product has endpoints)
package.json                   Scripts: check (floor + markdownlint) and e2e (throwaway ai-eng run)
scripts/
  check.mjs                    Link, dash, forbidden-string, skill-count and abstract-limit floor
  check.test.sh                Mutations that prove the floor fails
  e2e.sh                       ai-eng init + doctor green in a throwaway repository
guia/
  01-instalar-ai-eng.md        Install Bun, then ai-eng 2.6.0
  02-gobernar-tu-repo.md       ai-eng init, what it writes, and trusting the workspace
  03-doctor-en-verde.md        ai-eng doctor: reading the report and reaching 0 FAIL
  problemas.md                 Frequent problems by platform: symptom, cause, fix
  conceptos/                   harness, hooks, skills, agentes, subagentes, contexto, memoria
  skills/
    camino-corto.md            The seven steps the workshop practises
    mapa.md                    The 30 skills as a map, short path marked
  sesion/
    workshop-4h.md             The 4-hour agenda, runnable self-serve too
    showcase-45min.md           The 45-minute showcase script
    repo-de-practica.md        Throwaway practice repository in two commands
sessionize/
  abstract.md                  Sessionize entry: teaser (<=400) and full description (<=1000)
.ai-engineering/
  PRD.html                     Product scope, roles, business rules
  DESIGN.md                    Design system (created by /ai-design-md-planner)
  workflow/
    checkpoints/               /ai-orchestrator plans (<slug>.json) + viewer.html
    test-plans/                /ai-test-planner plans (<slug>.json)
    reviews/                   /ai-adversarial-loop debate threads
skills/                        Installed skill canon
agents/                        Specialist agents for the feature workflow
prototypes/                    /ai-prototype HTML mockups + <name>.states.json scenarios
.ai-engineering/workflow/playwright/  Sign-in sessions and review screenshots (gitignored)
```

<!-- Add the app's own files below as they're created. -->
