#!/usr/bin/env bash
# Spec 002 AC-4: npm test must fail, and name the failing browser test, when a check
# expects text that is not on the page.
set -uo pipefail
cd "$(dirname "$0")/.."
output=$(EXPECT_TITLE="Not the title" npm test 2>&1)
status=$?
if [ "$status" -eq 0 ]; then
  echo "FAIL: npm test passed although the expected title was wrong" >&2
  exit 1
fi
if ! grep -q 'home.spec.ts' <<<"$output"; then
  echo "FAIL: npm test failed (exit $status) but did not name home.spec.ts" >&2
  printf '%s\n' "$output" | tail -20 >&2
  exit 1
fi
echo "OK: npm test exited $status and named home.spec.ts"
