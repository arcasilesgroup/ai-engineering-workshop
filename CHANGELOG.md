# Changelog

All notable changes to this workshop are documented here.

## [Unreleased]

### Changed

- Deleted the obsolete material of the previous edition, with no alias or redirect left behind.
- Rewrote `README.md` as the repository's front door, with the commands that work today.
- Governed the repository with ai-eng 2.6.0 and recorded in `AGENTS.md` that it holds documentation only.
- The workshop runs past `ai-eng doctor` in green into opening the agent on the governed repository and building the project with the skills, so the numbered path reaches 05.
- `workshop/` is now the five numbered steps and nothing else: the concepts and the skill pages moved to `referencia/`, the problems page moved to `referencia/problemas.md`, the practice repository is a section of `workshop/02-gobernar-tu-repo.md`, and the 4 h agenda and the 45 min showcase live in `SESION.md` for whoever teaches.
- Step 05 builds a real project with the skills: “¿Qué disco pongo hoy?”, a single-page album recommender with favourites in `localStorage`.
- `npm run check` now flags any stray child of `workshop/`: a folder, a symlink or a file that is not one of the five numbered steps.

### Added

- `scripts/check.mjs` and `npm run check`: the floor fails on a broken internal link, an em dash or a forbidden string.
- `scripts/e2e.sh`: governs a throwaway repository with `ai-eng init` and fails when `ai-eng doctor` reports a FAIL.
- markdownlint-cli2 as the Markdown linter behind `npm run check`.
- `workshop/01-instalar-ai-eng.md`, `workshop/02-gobernar-tu-repo.md` and `workshop/03-doctor-en-verde.md`: the copy-paste path from Bun to `ai-eng doctor` in green, on macOS, Linux and Windows.
- `workshop/04-abre-tu-ade.md` and `workshop/05-crea-el-proyecto.md`: open the agent on the governed repository with `/ai-config-to-project`, then build the workshop project with `/ai-brainstorm`, `/ai-orchestrator` and `/ai-verify`.
- `referencia/conceptos/`: harness, hooks, skills, agents, subagents, context and memory, each explained in plain language with an example you can run.
- `referencia/skills/camino-corto.md` and `referencia/skills/mapa.md`: the seven steps the workshop practises and the 30 skills as a map, never as an exercise.
- `SESION.md`: the 4-hour agenda and the 45-minute showcase script, for whoever teaches; the throwaway practice repository is a section of `workshop/02-gobernar-tu-repo.md`.
- `referencia/problemas.md`: frequent problems by platform, each with symptom, cause and fix.
- `sessionize/abstract.md`: the Sessionize entry that replaces the previous proposal, with the teaser and the full description inside their character limits.
- `scripts/check.test.sh`: the mutations that prove the floor fails on a broken link, an em dash, a forbidden string, a concept page without an executable block, a missing skill and an abstract over its limit.
- `scripts/check.mjs` now proves that the session pages and the abstract exist and that the abstract's two labelled blocks stay under 400 and 1000 characters, with the matching mutations in `scripts/check.test.sh`.

## [1.0.0] - 2026-05-15

- Pre-event setup guides (ai-engineering, Engram, RTK, Context7, AgentsView).
- 45-minute workshop walkthrough across the canonical chain.

Targets ai-engineering 0.4.0 and Claude Code as the primary IDE. Copilot, Codex, Gemini, OpenCode, and Cursor are all supported by the framework; commands shown here use the universal `/ai-<skill>` slash syntax.
