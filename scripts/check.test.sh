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
renamed_back_to=""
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
    local restore_path="$mutated_file"
    if [[ -n "$renamed_back_to" ]]; then
      restore_path="$renamed_back_to"
      mv -f "$mutated_file" "$restore_path"
      renamed_back_to=""
    fi
    # Removing first keeps the write from following a symlink out of the copy:
    # `> "$restore_path"` alone would write the real file the link points at.
    rm -f "$restore_path"
    cat "$backup_directory/saved" > "$restore_path"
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

# A rename covers the workshop's numbering: the pages are the sequence 01..N, so a page
# that loses its number or steals another's changes the reading order.
rename_in_fixture() {
  local from="$fixture_root/$1" to="$fixture_root/$2"
  # Same reason as start_mutation: the copy keeps tracked symlinks as symlinks.
  if [[ -L "$from" ]]; then
    echo "FAIL: $1 is a symlink: renaming it would write outside the copy" >&2
    exit 1
  fi
  mutated_file="$to"
  renamed_back_to="$from"
  cp "$from" "$backup_directory/saved"
  mv "$from" "$to"
}

expect_failure_named() {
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
}

expect_failure() {
  expect_failure_named "$1" "$2"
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
rewrite_with_sed referencia/conceptos/memoria.md '/^```bash$/,/^```$/d'
expect_failure "concept page stripped of its shell block" "memoria.md: no code block tagged with a shell"

rewrite_with_sed referencia/conceptos/harness.md 's/^```bash$/```/'
expect_failure "concept page whose fence loses its tag" "harness.md: no code block tagged with a shell"

# The reference chapter keeps its seven pages: a concept page gone is a concept
# the reader no longer learns, whatever the rest of the folder says.
start_mutation referencia/conceptos/memoria.md
rm "$mutated_file"
expect_failure "concept page deleted" 'referencia/conceptos: holds 6 concept page(s) where 7 are expected'

# The skill chapter keeps its two pages too.
start_mutation referencia/skills/mapa.md
rm "$mutated_file"
expect_failure "skill page deleted" 'referencia/skills: holds 1 skill page(s) where 2 are expected'

# The short path is a fixed list of seven steps. Dropping one of them, borrowing
# a skill from the map, or adding an eighth step changes what the workshop
# teaches, so the three directions fail.
rewrite_with_sed referencia/skills/camino-corto.md '/ai-test-planner/d'
expect_failure "short path missing one of the seven" 'camino-corto.md: teaches 6 of the 7 short-path steps'

append_lines referencia/skills/camino-corto.md 'La revisión de seguridad la hace ai-security.'
expect_failure "short path borrowing a skill from outside it" 'camino-corto.md: names "ai-security", which is not one of the 7 short-path items'

# An eighth step is a step whatever it names: a CLI verb such as `ai-eng config`
# is not one of the seven the workshop practises either.
append_lines referencia/skills/camino-corto.md '' '## Paso 8: `ai-eng config`, cambiar las superficies' '' '```bash' 'ai-eng config' '```'
expect_failure "short path grown to an eighth CLI step" 'camino-corto.md: teaches 8 of the 7 short-path steps'

# The map owes the reader every skill that exists: one row short and it lies.
rewrite_with_sed referencia/skills/mapa.md '/ai-stress-test/d'
expect_failure "skill map missing one of the thirty" 'mapa.md: lists 29 of the 30 skills as table rows (missing: ai-stress-test)'

# `ai-orchestrator` is also named in the prose under the table, so this row can
# only be missed by counting table rows: a search anywhere on the page forgives it.
rewrite_with_sed referencia/skills/mapa.md '/^| `ai-orchestrator` |/d'
expect_failure "skill map missing a row its prose still names" 'mapa.md: lists 29 of the 30 skills as table rows (missing: ai-orchestrator)'

# The numbered pages under workshop/ are the reading path. A number that disappears
# opens a gap and a number used twice leaves two candidates for one step, so both
# fail and name the page found where another was expected.
rename_in_fixture workshop/03-doctor-en-verde.md workshop/doctor-en-verde.md
expect_failure "workshop number removed" 'workshop/04-abre-tu-ade.md: numbered 04 where the sequence expects 03'

rename_in_fixture workshop/05-crea-el-proyecto.md workshop/04-crea-el-proyecto.md
expect_failure "workshop number duplicated" 'workshop/04-crea-el-proyecto.md: numbered 04, already used by workshop/04-abre-tu-ade.md'

# The same rule's other half: a numbered page owes the reader the line that says
# whether the step worked.
rewrite_with_sed workshop/03-doctor-en-verde.md 's/^Resultado esperado:.*$//'
expect_failure "workshop page stripped of its expected result" 'workshop/03-doctor-en-verde.md: no "Resultado esperado" line saying what success looks like'

# workshop/ is the reader's single path, so a sixth numbered step, a subdirectory
# beside the five and an unnumbered page all mean the path became a shelf. The
# last two cases close the doors a directory-only rule leaves open: a symlink
# reports as neither the folder nor the file it points at, and a file that is not
# Markdown is material the reader still has to walk past.
cp "$fixture_root/workshop/01-instalar-ai-eng.md" "$fixture_root/workshop/06-algo-mas.md"
expect_failure_named "workshop grown to a sixth numbered step" 'workshop: holds 6 numbered step(s) where the path has 5'
rm -f "$fixture_root/workshop/06-algo-mas.md"

mkdir -p "$fixture_root/workshop/notas"
cp "$fixture_root/workshop/01-instalar-ai-eng.md" "$fixture_root/workshop/notas/01-instalar-ai-eng.md"
expect_failure_named "subdirectory inside workshop" 'workshop/notas: workshop/ holds only the five numbered steps, not a subdirectory'
rm -rf "$fixture_root/workshop/notas"

ln -s ../referencia/conceptos "$fixture_root/workshop/notas"
expect_failure_named "symlink inside workshop" 'workshop/notas: workshop/ holds only the five numbered steps, not a link to another file'
rm -f "$fixture_root/workshop/notas"

printf 'notas sueltas\n' > "$fixture_root/workshop/notas.txt"
expect_failure_named "file that is not a step inside workshop" 'workshop/notas.txt: workshop/ holds only the five numbered steps, not a file that is not a step'
rm -f "$fixture_root/workshop/notas.txt"

cp "$fixture_root/workshop/01-instalar-ai-eng.md" "$fixture_root/workshop/apuntes.md"
expect_failure_named "unnumbered page beside the five steps" 'workshop/apuntes.md: workshop/ holds only the five numbered steps, not an unnumbered page'
rm -f "$fixture_root/workshop/apuntes.md"

# The rename is one folder, not two. Copying the five steps into a fresh guia folder
# leaves every link, dash and stray rule green, because only workshop/ is claimed as
# a path: the retired name comes back silently unless the rule names it, so this
# case pins the rule that would otherwise have no mutation to prove it.
mkdir -p "$fixture_root/guia"
cp "$fixture_root/workshop/"*.md "$fixture_root/guia"
expect_failure_named "retired guia folder restored at the root" 'guia: retired name; the five steps live in workshop/'
rm -rf "$fixture_root/guia"

# The presenter's script and the problem page are deliverables, not optional
# reading: an index that links to a page nobody wrote is a broken promise, and a
# script nobody links is a session nobody runs.
start_mutation sessionize/abstract.md
rm "$mutated_file"
expect_failure "abstract page deleted" 'sessionize/abstract.md: required page is missing'

start_mutation SESION.md
rm "$mutated_file"
expect_failure "presenter script deleted" 'SESION.md: required page is missing'

rewrite_with_sed README.md '/SESION\.md/d'
expect_failure "README stops linking the presenter script" 'README.md: does not link to SESION.md'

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
