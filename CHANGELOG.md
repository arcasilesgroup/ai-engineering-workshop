# Changelog

All notable changes to this workshop are documented here.

## [Unreleased]

### Changed

- Deleted the obsolete material of the previous edition, with no alias or redirect left behind.
- Rewrote `README.md` as the repository's front door, with the commands that work today.
- Governed the repository with ai-eng 2.6.0 and recorded in `AGENTS.md` that it holds documentation only.

### Added

- `scripts/check.mjs` and `npm run check`: the floor fails on a broken internal link, an em dash or a forbidden string.
- `scripts/e2e.sh`: governs a throwaway repository with `ai-eng init` and fails when `ai-eng doctor` reports a FAIL.
- markdownlint-cli2 as the Markdown linter behind `npm run check`.

## [1.0.0] - 2026-05-15

- Pre-event setup guides (ai-engineering, Engram, RTK, Context7, AgentsView).
- 45-minute workshop walkthrough across the canonical chain.

Targets ai-engineering 0.4.0 and Claude Code as the primary IDE. Copilot, Codex, Gemini, OpenCode, and Cursor are all supported by the framework; commands shown here use the universal `/ai-<skill>` slash syntax.
