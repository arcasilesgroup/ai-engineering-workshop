#!/usr/bin/env bash
# Regression tests for the Markdown floor in scripts/check.mjs.
#
# Every case mutates one file, runs the check and expects a non-zero exit that
# names the problem. The mutations land on a throwaway copy of the working tree,
# and the check is pointed at that copy with `--root`, so nothing here writes to
# the working tree: markdownlint, or another copy of this script, running at the
# same time never reads a file mid-mutation, and the tree needs no restoring.
#
# This script needs `tar`, and the copy leaves out `.git` and `node_modules`
# because no rule reads them.

set -uo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"

status_before="$(git status --porcelain)"
fixture_root="$(mktemp -d)"
backup_directory="$(mktemp -d)"
mutated_file=""
failures=0

# The check resolves links against its scan root, so the copy has to be the whole
# tree: a partial one would fail on the links that point outside the pages.
copy_working_tree() {
  tar -cf - --exclude=./.git --exclude=./node_modules . | tar -xf - -C "$fixture_root"
}

run_check() {
  node "$repo_root/scripts/check.mjs" --root "$fixture_root"
}

restore_mutated_file() {
  if [[ -n "$mutated_file" ]]; then
    # Removing first keeps the write from following a symlink out of the copy:
    # `> "$mutated_file"` alone would write the real file the link points at.
    rm -f "$mutated_file"
    cat "$backup_directory/saved" > "$mutated_file"
    mutated_file=""
  fi
}

cleanup() {
  restore_mutated_file
  rm -rf "$backup_directory" "$fixture_root"
}
trap cleanup EXIT

start_mutation() {
  mutated_file="$fixture_root/$1"
  # The copy keeps a tracked symlink as a symlink, so mutating this path would
  # follow it to the real file it points at, outside the fixture: refuse it.
  if [[ -L "$mutated_file" ]]; then
    echo "FAIL: $1 is a symlink: mutating it would write outside the copy" >&2
    exit 1
  fi
  cp "$mutated_file" "$backup_directory/saved"
}

# Appending lines covers the prose rules: the check reads raw text and prose.
append_lines() {
  start_mutation "$1"
  shift
  printf '%s\n' "$@" >> "$mutated_file"
}

# A sed program covers the structural rules: fences, tags and whole page rows.
rewrite_with_sed() {
  start_mutation "$1"
  sed "$2" "$mutated_file" > "$backup_directory/rewritten"
  cat "$backup_directory/rewritten" > "$mutated_file"
}

expect_failure() {
  local case_name="$1" expected_message="$2" output
  if output="$(run_check 2>&1)"; then
    echo "FAIL: ${case_name}: the check exited 0"
    echo "$output"
    failures=$((failures + 1))
  elif [[ "$output" != *"$expected_message"* ]]; then
    echo "FAIL: ${case_name}: the check failed without naming the problem"
    echo "$output"
    failures=$((failures + 1))
  else
    echo "ok: ${case_name}"
  fi
  restore_mutated_file
}

copy_working_tree

if run_check; then
  echo "ok: clean tree exits 0"
else
  echo "FAIL: clean tree exits non-zero"
  failures=$((failures + 1))
fi

append_lines README.md '[enlace roto](./no-existe-en-esta-prueba.md)'
expect_failure "broken internal link" 'broken link "./no-existe-en-esta-prueba.md"'

# A bare `%` in a destination is not percent-encoding, so the target has no
# path: the check names it and keeps scanning instead of dying on a stack trace.
append_lines README.md '[enlace con porcentaje](./100%-coverage.md)'
expect_failure "link destination that does not decode" 'link target "./100%-coverage.md" is not a parseable path'

append_lines README.md 'Una raya suelta — aquí.'
expect_failure "inserted em dash" "contains an em dash or en dash"

append_lines README.md 'El comando ai-eng install ya no existe.'
expect_failure "inserted forbidden string" 'contains forbidden string "ai-eng install"'

# This page keeps a ```text excerpt after losing its shell block, so the case
# also catches a rule that accepts any language tag as if it were runnable.
rewrite_with_sed guia/conceptos/memoria.md '/^```bash$/,/^```$/d'
expect_failure "concept page stripped of its shell block" "memoria.md: no code block tagged with a shell"

rewrite_with_sed guia/conceptos/harness.md 's/^```bash$/```/'
expect_failure "concept page whose fence loses its tag" "harness.md: no code block tagged with a shell"

# The short path is a fixed list of seven steps. Dropping one of them, borrowing
# a skill from the map, or adding an eighth step changes what the workshop
# teaches, so the three directions fail.
rewrite_with_sed guia/skills/camino-corto.md '/ai-test-planner/d'
expect_failure "short path missing one of the seven" 'camino-corto.md: teaches 6 of the 7 short-path steps'

append_lines guia/skills/camino-corto.md 'La revisión de seguridad la hace ai-security.'
expect_failure "short path borrowing a skill from outside it" 'camino-corto.md: names "ai-security", which is not one of the 7 short-path items'

# An eighth step is a step whatever it names: a CLI verb such as `ai-eng config`
# is not one of the seven the workshop practises either.
append_lines guia/skills/camino-corto.md '' '## Paso 8: `ai-eng config`, cambiar las superficies' '' '```bash' 'ai-eng config' '```'
expect_failure "short path grown to an eighth CLI step" 'camino-corto.md: teaches 8 of the 7 short-path steps'

# The map owes the reader every skill that exists: one row short and it lies.
rewrite_with_sed guia/skills/mapa.md '/ai-stress-test/d'
expect_failure "skill map missing one of the thirty" 'mapa.md: lists 29 of the 30 skills as table rows (missing: ai-stress-test)'

# `ai-orchestrator` is also named in the prose under the table, so this row can
# only be missed by counting table rows: a search anywhere on the page forgives it.
rewrite_with_sed guia/skills/mapa.md '/^| `ai-orchestrator` |/d'
expect_failure "skill map missing a row its prose still names" 'mapa.md: lists 29 of the 30 skills as table rows (missing: ai-orchestrator)'

# The session pages, the problems page and the abstract are deliverables, not
# optional reading: an index that links to a page nobody wrote is a broken promise.
start_mutation sessionize/abstract.md
rm "$mutated_file"
expect_failure "abstract page deleted" 'sessionize/abstract.md: required page is missing'

start_mutation guia/sesion/showcase-45min.md
rm "$mutated_file"
expect_failure "session page deleted" 'guia/sesion/showcase-45min.md: required page is missing'

# Sessionize caps the teaser at 400 characters and the description at 1000. The
# padding is prepended to the labelled block, so the check fails on the block and
# not on some other page length: the measured count comes from the block, never from
# the label.
abstract_padding="$(printf 'x%.0s' {1..450})"
rewrite_with_sed sessionize/abstract.md "/^## Teaser /,/^## /s/^\([^#]\)/\1${abstract_padding}/"
expect_failure "abstract teaser over 400 characters" 'over the 400 limit'

rewrite_with_sed sessionize/abstract.md "/^## Descripción completa /,/^## /s/^\([^#]\)/\1${abstract_padding}/"
expect_failure "abstract description over 1000 characters" 'over the 1000 limit'

# The rule's third promise is the label: the stated count is what the reader
# pastes, so a label that drifts from its block has to fail even when the block
# fits. This mutation rewrites only the number, never the text, and the expected
# message keeps no absolute count so a legitimate edit to the abstract is fine.
rewrite_with_sed sessionize/abstract.md 's/^## Teaser ([0-9][0-9]* caracteres/## Teaser (1 caracteres/'
expect_failure "abstract teaser label out of sync with its block" 'teaser label says 1 characters but the block has'

status_after="$(git status --porcelain)"
if [[ "$status_after" != "$status_before" ]]; then
  echo "FAIL: the mutations reached the working tree"
  echo "$status_after"
  failures=$((failures + 1))
else
  echo "ok: the working tree is untouched"
fi

if [[ "$failures" -gt 0 ]]; then
  echo "check.test: FAILED with ${failures} case(s)" >&2
  exit 1
fi

echo "check.test: OK. Every mutation of the Markdown floor fails the check, and the working tree is untouched."
