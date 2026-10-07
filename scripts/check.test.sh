#!/usr/bin/env bash
# Regression tests for the Markdown floor in scripts/check.mjs.
#
# Every case mutates one real file, runs the check and expects a non-zero exit
# that names the problem. The file is restored from a backup after each case,
# and the trap restores it even when a case dies halfway, so the git tree comes
# out exactly as it went in.
#
# Because the mutations are real and brief, never run this script at the same
# time as another copy of the check: it would read a file mid-mutation.

set -uo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"

status_before="$(git status --porcelain)"
backup_directory="$(mktemp -d)"
mutated_file=""
failures=0

restore_mutated_file() {
  if [[ -n "$mutated_file" ]]; then
    cat "$backup_directory/saved" > "$mutated_file"
    mutated_file=""
  fi
}

cleanup() {
  restore_mutated_file
  rm -rf "$backup_directory"
}
trap cleanup EXIT

start_mutation() {
  mutated_file="$1"
  cp "$1" "$backup_directory/saved"
}

# Appending a line covers the prose rules: the check reads raw text and prose.
append_line() {
  start_mutation "$1"
  printf '%s\n' "$2" >> "$1"
}

# A sed program covers the structural rules: fences and tags.
rewrite_with_sed() {
  start_mutation "$1"
  sed "$2" "$1" > "$backup_directory/rewritten"
  cat "$backup_directory/rewritten" > "$1"
}

expect_failure() {
  local case_name="$1" expected_message="$2" output
  if output="$(node scripts/check.mjs 2>&1)"; then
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

if node scripts/check.mjs; then
  echo "ok: clean tree exits 0"
else
  echo "FAIL: clean tree exits non-zero"
  failures=$((failures + 1))
fi

append_line README.md '[enlace roto](./no-existe-en-esta-prueba.md)'
expect_failure "broken internal link" 'broken link "./no-existe-en-esta-prueba.md"'

append_line README.md 'Una raya suelta — aquí.'
expect_failure "inserted em dash" "contains an em dash or en dash"

append_line README.md 'El comando ai-eng install ya no existe.'
expect_failure "inserted forbidden string" 'contains forbidden string "ai-eng install"'

# This page keeps a ```text excerpt after losing its shell block, so the case
# also catches a rule that accepts any language tag as if it were runnable.
rewrite_with_sed guia/conceptos/memoria.md '/^```bash$/,/^```$/d'
expect_failure "concept page stripped of its shell block" "memoria.md: no code block tagged with a shell"

rewrite_with_sed guia/conceptos/harness.md 's/^```bash$/```/'
expect_failure "concept page whose fence loses its tag" "harness.md: no code block tagged with a shell"

status_after="$(git status --porcelain)"
if [[ "$status_after" != "$status_before" ]]; then
  echo "FAIL: the mutations were not restored"
  echo "$status_after"
  failures=$((failures + 1))
else
  echo "ok: the tree is as clean as it started"
fi

if [[ "$failures" -gt 0 ]]; then
  echo "check.test: FAILED with ${failures} case(s)" >&2
  exit 1
fi

echo "check.test: OK. Every mutation of the Markdown floor fails the check, and the tree is clean."
