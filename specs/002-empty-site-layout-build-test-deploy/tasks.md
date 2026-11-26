# 002 · Tasks: Empty site: layout, build, test, deploy

## Tasks

- [x] **T1** Start the git repository → AC-5
  - files: `.gitignore` (add `node_modules/`, `dist/`, `.serve/`, `.astro/`, `test-results/`, `playwright-report/`)
  - check: `git rev-parse --verify HEAD`
  - notes: `git init -b main`; first commit `[meta] Initialise SDD kit` with the kit files and spike 001; then `.gitignore` as `[002] T1 Start the git repository`.

- [x] **T2** Scaffold the Astro project and the home page → AC-1, AC-2
  - files: `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`, `src/styles/base.css`, `public/favicon.svg`
  - check: `npm run build`
  - notes: astro 7.4.13, @astrojs/react 7.1.9, @astrojs/mdx 8.1.6, react and react-dom 19.3.1; `base: '/system-design-shown/'`; `site: process.env.SITE_URL`; `engines.node >= 22.23.4`. The page imports `base.css` and links the icon as `${import.meta.env.BASE_URL}favicon.svg` (DEC-09); no root-relative paths from the scaffold.

- [x] **T3** Test that the build output is static files only → AC-1
  - files: `vitest.config.ts`, `tests/static-output.test.ts`
  - check: `npx vitest run`
  - notes: vitest 5.1.2; `include: ['tests/*.test.ts']` so `tests/e2e/` is never picked up. Allowed extensions html, css, js, mjs, map, json, txt, xml, svg, png, jpg, jpeg, gif, webp, avif, ico, woff, woff2; `dist/index.html` and at least one `.css` file must exist. Needs a built `dist/`.

- [x] **T4** Browser test of the home page in three browsers → AC-2
  - files: `playwright.config.ts`, `scripts/serve-static.sh`, `tests/e2e/home.spec.ts`
  - check: `npx playwright test`
  - notes: @playwright/test 1.65.1; run `npx playwright install` once locally; needs a built `dist/`. `testDir: 'tests/e2e'`; projects chromium, firefox, webkit; webServer runs `scripts/serve-static.sh` on port 4321, which clears `.serve/` before copying `dist/` to `.serve/system-design-shown/`; baseURL `http://localhost:4321/system-design-shown/`. Expected title from `EXPECT_TITLE` (default "System Design, Shown"). Fail on any response >= 400 or failed request (D5); assert the icon and stylesheet responses are 200; no "sign in", "log in", or "create account" text; no `form` or `input[type=password]`.

- [x] **T5** Wire `npm test` → AC-3
  - files: `package.json` (`test` script)
  - check: `npm test`
  - notes: `test` = `astro build && vitest run && playwright test`.

- [x] **T6** Prove `npm test` fails on a broken check → AC-4
  - files: `scripts/check-test-fails.sh`
  - check: `bash scripts/check-test-fails.sh`
  - notes: runs `EXPECT_TITLE="Not the title" npm test`; passes only if it exits non-zero and the output names `home.spec.ts`.

- [x] **T7** Add the GitHub Pages workflow → AC-5, AC-6
  - files: `.github/workflows/deploy.yml`, `scripts/check-workflow.sh`
  - check: `bash scripts/check-workflow.sh`
  - notes: push to `main` and `workflow_dispatch`; permissions `contents: read`, `pages: write`, `id-token: write`; concurrency group `pages`. Job `build`: actions/checkout@v7, actions/setup-node@v7 (Node 24, npm cache), `npm ci`, `npx playwright install --with-deps`, `npm test`, then withastro/action@v6 with `node-version: 24` and `SITE_URL: https://${{ github.repository_owner }}.github.io` in that step's env. Job `deploy` needs `build`, environment `github-pages`, actions/deploy-pages@v5. The check script fails until the file has the trigger, `npm test` before `withastro/action`, and `deploy-pages` in a job that needs `build`.

- [x] **T8** Publish: create the repository, enable Pages, push → AC-5
  - files: none (GitHub settings, git remote)
  - check: manual: the owner creates `system-design-shown` on GitHub, sets Settings → Pages → Source to "GitHub Actions", adds the remote and pushes `main`; the workflow passes, `https://<owner>.github.io/system-design-shown/` shows the home page, and the network panel shows the stylesheet and icon loaded and no failed requests.
  - checked: Owner created jpina10/system-design-shown, set Pages source to GitHub Actions, allowed main in the github-pages environment; run 45880752345 attempt 2 succeeded. Claude checked https://jpina10.github.io/system-design-shown/ on 2026-11-26: page 200 with the title and line, stylesheet 200 (text/css), icon 200 (image/svg+xml), no root-relative links, no console errors, no failed requests. (2026-11-26)

- [x] **T9** Confirm a failing push does not publish → AC-6
  - files: `tests/e2e/home.spec.ts` (temporary change, reverted)
  - check: manual: the owner pushes a commit to `main` that breaks the e2e test; the workflow fails at `npm test`, the deploy job does not run, and the public URL still shows the previous version; then the commit is reverted and the next run passes.
  - checked: Claude, with the owner's go-ahead, 2026-11-26: pushed 1dcccb2 changing the page line so the e2e test fails (a page change rather than a test change, so a wrongful deploy would be visible). Run 45881640825 failed at 'npm test'; 'Build and upload the site' and the deploy job were skipped; the live page still showed the original line. Reverted in 9a650c3; run 45882427774 succeeded; live page shows the original line. (2026-11-26)

## Evidence

| Acceptance criterion | Result | Evidence (test, command output, manual check) |
| --- | --- | --- |
| AC-1 | pass | `tests/static-output.test.ts`: 4/4 pass (dist exists, index.html, a .css file, only static file types); `home.spec.ts` loads the page from `python3 -m http.server` serving `dist/` under `/system-design-shown/` (jsdd suite, commit 030ccf2) |
| AC-2 | pass | `tests/e2e/home.spec.ts` passes in chromium, firefox, webkit: heading "System Design, Shown", the line visible, no sign-in/log-in/create-account text, no form or password input (jsdd suite, commit 030ccf2) |
| AC-3 | pass | `npm test` exit 0: `astro build`, Vitest 4 passed, Playwright 3 passed (chromium, firefox, webkit); `suite-result.txt` result=pass at 030ccf2 |
| AC-4 | pass | `bash scripts/check-test-fails.sh`: "OK: npm test exited 1 and named home.spec.ts" (2026-11-26) |
| AC-5 | pass | manual (T8): run 45880752345 attempt 2 green; https://jpina10.github.io/system-design-shown/ 200 with the name and line, stylesheet 200, icon 200, no console errors or failed requests (Claude, owner's GitHub setup, 2026-11-26) |
| AC-6 | pass | manual (T9): run 45881640825 for 1dcccb2 failed at `npm test`, upload and deploy skipped, live page unchanged; revert 9a650c3, run 45882427774 green (Claude, with owner's go-ahead, 2026-11-26) |
