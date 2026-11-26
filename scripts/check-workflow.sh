#!/usr/bin/env bash
# Spec 002 T7: the Pages workflow runs on pushes to main, runs npm test before the
# Astro action builds and uploads, and deploys only from a job that needs the build.
set -uo pipefail
cd "$(dirname "$0")/.."
wf=.github/workflows/deploy.yml
fail() { echo "FAIL: $1" >&2; exit 1; }
[ -f "$wf" ] || fail "$wf is missing"
grep -qE '^on:' "$wf" || fail "no 'on:' trigger"
grep -qE 'branches: \[ ?main ?\]' "$wf" || fail "not triggered by pushes to main"
grep -q 'workflow_dispatch' "$wf" || fail "no manual trigger"
test_line=$(grep -n 'run: npm test' "$wf" | head -1 | cut -d: -f1)
action_line=$(grep -n 'uses: withastro/action@v6' "$wf" | head -1 | cut -d: -f1)
[ -n "$test_line" ] || fail "no 'npm test' step"
[ -n "$action_line" ] || fail "no withastro/action@v6 step"
[ "$test_line" -lt "$action_line" ] || fail "npm test must run before withastro/action"
grep -q 'node-version: 24' "$wf" || fail "Node 24 is not set"
grep -q 'SITE_URL: https://${{ github.repository_owner }}.github.io' "$wf" || fail "SITE_URL is not set from the repository owner"
grep -q 'uses: actions/deploy-pages@v5' "$wf" || fail "no actions/deploy-pages@v5 step"
grep -qE '^\s+needs: build' "$wf" || fail "the deploy job does not need build"
grep -q 'pages: write' "$wf" || fail "missing pages: write permission"
grep -q 'id-token: write' "$wf" || fail "missing id-token: write permission"
echo "OK: $wf"
