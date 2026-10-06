# Learnings

Accumulated failures and lessons from building features, mostly written by `/ai-orchestrator`. Every planner, implementer, test writer and reviewer reads **Rules** before starting.

- **Log** is append-only: never edit or delete an entry.
- **Rules** is the distilled version. A lesson is promoted here once it has recurred (2 or more log entries) or caused a human-review rejection or a circuit-breaker stop. Each rule cites the entries it came from.

## Rules

<!-- - R1: <imperative rule>. (from L3, L7) -->

## Log

<!--
### L<n> · YYYY-MM-DD · <feature-slug> #<checkpoint> · <gate: behavior|ui|review|human|circuit-breaker>
- **Failure:** what failed, as the gate reported it
- **Root cause:** why, not just what
- **Fix:** what changed
- **Lesson:** one reusable sentence for next time
- **Tags:** e.g. auth, db, migration, ui, tests, webhooks
-->

### L1 · 2026-10-06 · workspace-gobernado #1 · review
- **Failure:** the adversarial review ruled FAIL with 2 BLOCKER, 2 MAJOR and 5 MINOR findings: the changelog still taught the dead install and deleted paths; the link checker resolved only one Markdown link form (inline), missing reference-style links and HTML `a href` / `img src`; fenced and inline code was scanned as live content; `AGENTS.md` was missing the docs-only note and still prescribed `tsc`/`oxlint`/`bun test`.
- **Root cause:** the verification floor was built as a narrow allowlist over one link syntax and one prose model, and the hard delete left the repository's own docs (CHANGELOG, AGENTS.md Context) describing material that no longer exists.
- **Fix:** `scripts/check.mjs` now scans the Markdown universe minus an explicit machine-written denylist, resolves inline, reference and HTML links, handles angle destinations, and strips fences and code spans for links and dashes while keeping the forbidden-string scan on raw text. Landed `scripts/e2e.sh`, corrected `CHANGELOG.md`, `AGENTS.md`, `.gitignore`, `.markdownlint-cli2.jsonc` and the CI workflow.
- **Lesson:** a doc check built on an allowlist and one syntax is a false-negative machine; drive it from the linter's own universe, enumerate every link form, and strip code for links but never for stale commands.
- **Tags:** docs, markdown, checks, links, ai-eng
