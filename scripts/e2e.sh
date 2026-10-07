#!/usr/bin/env bash
# End-to-end probe: govern a throwaway repository from scratch and prove that
# `ai-eng doctor` comes up with 0 FAIL.
#
# Kept out of `npm run check` on purpose: it needs a global `ai-eng` and `git`,
# and `ai-eng` may reach the network for its version check.
set -euo pipefail

workdir="$(mktemp -d)"
trap 'rm -rf "$workdir"' EXIT

cd "$workdir"
git init --quiet

if ! init_output="$(ai-eng init --yes 2>&1)"; then
  echo "$init_output"
  echo "e2e: ai-eng init failed" >&2
  exit 1
fi

if ! doctor_output="$(ai-eng doctor 2>&1)"; then
  echo "$doctor_output"
  echo "e2e: ai-eng doctor exited non-zero" >&2
  exit 1
fi
echo "$doctor_output"

# The count has to be a standalone zero: a plain search for "0 FAIL" also
# matches "10 FAIL".
if ! echo "$doctor_output" | grep -qE '(^|[^0-9])0 FAIL'; then
  echo "e2e: ai-eng doctor reported a FAIL" >&2
  exit 1
fi

echo "e2e: OK. init and doctor green in a throwaway repository."
