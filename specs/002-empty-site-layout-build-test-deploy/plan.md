# 002 · Plan: Empty site: layout, build, test, deploy

## Approach

Scaffold an Astro 7 project with the React and MDX integrations (DEC-04), building static output under the base path `/system-design-shown/` (DEC-05). The home page is one Astro page with the product name and line. `npm test` builds the site, runs a Vitest check that the output is static files only, then runs Playwright against the built files, served by a plain static file server, in Chromium, Firefox, and WebKit. A GitHub Actions workflow runs `npm test` on every push to `main` and only then builds and publishes with the official Astro action to GitHub Pages; a failure stops before publishing, so the live site stays as it was.

## Constitution check

| Article | How the plan complies |
| --- | --- |
| P1 Show, don't tell | Not touched: the placeholder home page is not a technology page. The page template (next Foundations item) enforces it. |
| P2 Why before how | Not touched, as P1. |
| P3 Plain language | The home page's only text is the product name and one plain sentence. |
| P4 No accounts, no backend | Static output only, checked by AC-1's test; no sign-in anywhere, checked by AC-2's test. |
| 1 Happy path first | One page, one test per concern, one workflow; no template, toolkit, or styling work. |
| 2 Tests prove acceptance criteria | AC-1 to AC-4 by automated tests; AC-5 and AC-6 need a real GitHub push, so they are recorded manual checks by the owner. |
| 3 Small, traceable increments | Nine tasks, each one commit `[002] Tn …`, with stated exceptions: before T1's own commit, the existing kit files and spike 001 go in one `[meta] Initialise SDD kit` commit; T8 is a GitHub setting plus a push (no new commit); T9 is two commits, the break and its revert. |
| 4 Specs are living | No spec change needed. |
| 5 Decisions are written down | D1 to D4 below; D4 is cross-cutting and is DEC-09. |
| 6 Verify current docs | Versions checked on npm and GitHub on 2026-11-26: astro 7.4.13 (needs Node >= 22.23.4; local Node 24.3.0), @astrojs/react 7.1.9, @astrojs/mdx 8.1.6, react and react-dom 19.3.1, vitest 5.1.2, @playwright/test 1.65.1; actions/checkout v7, actions/setup-node v7, withastro/action v6, actions/deploy-pages v5. Astro testing and GitHub Pages guides per spike 001's briefing. |

## Design

```
.github/workflows/deploy.yml   test, then build and publish to GitHub Pages
astro.config.mjs               base: '/system-design-shown/', site from SITE_URL, react(), mdx(), static output
package.json                   scripts: dev, build, preview, test
src/pages/index.astro          home page: "System Design, Shown" + one line; icon and stylesheet linked from the base path
public/favicon.svg             site icon, served under the base path
src/styles/base.css            minimal stylesheet, so the build emits a CSS file
vitest.config.ts               include tests/*.test.ts only
tests/static-output.test.ts    Vitest: dist/ holds only static file types, and index.html
tests/e2e/home.spec.ts         Playwright: texts, no sign-in prompt, no failed requests
playwright.config.ts           testDir tests/e2e; chromium, firefox, webkit projects; webServer = scripts/serve-static.sh
scripts/serve-static.sh        clears .serve/, copies dist/ to .serve/system-design-shown/, serves .serve/ with python3 -m http.server
scripts/check-test-fails.sh    AC-4: runs npm test with a wrong expected text and expects a named failure
scripts/check-workflow.sh      T6 check: the workflow has the required trigger, test step, and publish steps
```

- **Base path (R6).** `base` is `/system-design-shown/`, with a trailing slash, so `import.meta.env.BASE_URL` ends in `/` and paths are joined as `${import.meta.env.BASE_URL}favicon.svg` (DEC-09). Astro prefixes the bundled stylesheet itself. The page links the icon this way, so the e2e test exercises a base-path link and a bundled asset on every run. The static server mounts `dist/` under `/system-design-shown/` only, so a link that ignores the base returns 404 and fails the test, as it would on GitHub Pages.
- **Failed requests.** The e2e test fails on any response from the test server with status >= 400 and on any failed request, whatever its path. With an explicit icon link, browsers do not request `/favicon.ico` at the root.
- **Site URL.** `site` is read from the `SITE_URL` environment variable. The workflow sets it to `https://<repository owner>.github.io`, so the owner's username lives only in GitHub, not in the code.
- **`npm test`** = `astro build && vitest run && playwright test`. Exits non-zero on the first failure.
- **Workflow.** Triggers: push to `main`, and manual dispatch. Job `build`: checkout, setup Node 24, `npm ci`, `npx playwright install --with-deps`, `npm test`, then `withastro/action@v6` with input `node-version: 24` and `SITE_URL` in that step's env (it installs and builds again, then uploads the Pages artifact). Job `deploy` needs `build` and runs `actions/deploy-pages@v5` with `pages: write` and `id-token: write`. If `npm test` fails, the job stops before uploading, and `deploy` never runs (R5).
- **Owner steps** (outside the code): create the GitHub repository `system-design-shown`, set Pages source to "GitHub Actions", add the remote, and push `main`.

## Requirement coverage

| Requirement | Covered by |
| --- | --- |
| R1 | Astro static output; `tests/static-output.test.ts` |
| R2 | `src/pages/index.astro`; `tests/e2e/home.spec.ts` |
| R3 | `npm test` script (build, Vitest, Playwright); `playwright.config.ts` with three browser projects; runners scoped so neither picks up the other's tests |
| R4 | `.github/workflows/deploy.yml` on push to `main` |
| R5 | Workflow: `npm test` before upload; `deploy` needs `build` |
| R6 | `base` config and DEC-09; icon and stylesheet loaded from the base path; static server under `/system-design-shown/` only; failed-request assertion in `home.spec.ts` |

## Decisions

| # | Decision | Alternatives | Why |
| --- | --- | --- | --- |
| D1 | Browser tests run against `dist/` served by `python3 -m http.server`, mounted under the base path | `astro preview`; an npm static server package | Proves R1 ("any static host") and R6 together; python3 is already a kit requirement, so no extra dependency |
| D2 | Tests and publishing in one job: `npm test`, then `withastro/action@v6` | Separate test job; a custom build and `upload-pages-artifact` | Uses the official Astro action as spike 001 found; a failed test step stops the job before anything is uploaded |
| D3 | `site` comes from `SITE_URL`, set by the workflow from the repository owner | Hard-code the username | The owner's username is not needed in the repository, and a fork publishes correctly |
| D4 | Every internal link and asset path is built from the base path: `base` ends in `/`, paths are written `${import.meta.env.BASE_URL}<path>`, never a hard-coded `/` | Root-relative links; base without trailing slash | Pages are served under `/system-design-shown/`; the trailing slash makes joining unambiguous; later specs must follow this, so it is DEC-09 |
| D5 | The e2e test fails on any response >= 400 from the test server, whatever its path | Only check requests under the base | Catches a root-relative link as surely as a missing file |

## Test strategy

| Acceptance criterion | Verified by (unit, integration, e2e, manual) |
| --- | --- |
| AC-1 | Unit: `tests/static-output.test.ts` (only allowed file types in `dist/`, `index.html` and a CSS file present); e2e: `home.spec.ts` loads the page from the plain static server |
| AC-2 | E2e: `home.spec.ts` asserts the name, the line, no "sign in", "log in", or "create account" text, and no `form` or `input[type=password]` element, in three browsers |
| AC-3 | T5's check: `npm test` exits 0, running the build, Vitest, and Playwright on the chromium, firefox, and webkit projects |
| AC-4 | `scripts/check-test-fails.sh`: runs `npm test` with `EXPECT_TITLE` set to a wrong text, expects a non-zero exit and `home.spec.ts` in the output |
| AC-5 | Manual by the owner: after the first push, open `https://<owner>.github.io/system-design-shown/`, see the home page, and the browser's network panel shows the stylesheet and icon loaded and no failed requests |
| AC-6 | Manual by the owner: push a commit to `main` that breaks the e2e test, see the workflow fail before deploy and the public URL unchanged, then revert |

## Risks and unknowns

- **Browser installs.** `npx playwright install` downloads three browsers (a few hundred MB) locally and in CI; first runs are slow.
- **TypeScript 7.** npm's latest TypeScript is 7.0.2. The plan does not add `typescript` directly or run `astro check`, so Astro's own types are used; if a later spec needs type checking, check Astro's supported TypeScript version first.
- **GitHub Pages setting.** If Pages source is not set to "GitHub Actions", the deploy job fails; T7 covers it.
- **AC-6 breaks `main` briefly** on purpose; the revert must follow straight away.

### Review (sdd-reviewer, plan mode, 2026-11-26)

No blocking findings. All 11 should-fix and note findings were applied: runners scoped, AC-4 through `npm test`, a base-path icon and stylesheet for R6, the 404 rule written down (D5), the test command aligned in the constitution and DEC-04, `npm test` given its own task, the trailing-slash base (DEC-09), the action's Node version, commit exceptions stated, T4's preconditions, and a stronger no-sign-in check.

## Deviations

| Task | Change | Why |
| --- | --- | --- |
| T2 | `build.inlineStylesheets: 'never'` in `astro.config.mjs` | Astro inlines small stylesheets by default, so the build emitted no CSS file and the base-path stylesheet check (R6, AC-5) had nothing to load |
| T8 | Also allowed `main` in Settings → Environments → github-pages | GitHub had created the environment allowing only `master`, so the first deploy was rejected; no code change |
| A1/G1: T4 | Test server and baseURL use `127.0.0.1`, not `localhost` | Chosen while writing T4: the test server binds to loopback only (`--bind 127.0.0.1`), so the tests use the same address |
| A1/G1: T9 | The temporary break changed the page line in `src/pages/index.astro`, not `tests/e2e/home.spec.ts` | A wrongful deploy would then be visible on the live site, a stronger proof of R5 |
| A1/G2: article 3 | T8 has a record-keeping commit (f87a1ee); T9 has three commits: break, revert, evidence (030ccf2) | Manual checks are ticked by `jsdd done`, which edits tasks.md, and that edit is committed with the task |
| A1/G3: T2 | Dev dependencies `@types/react` 19.3.3 and `@types/react-dom` 19.3.0 added | Types for the React integration in TypeScript; no runtime behavior |

## Amendments

### A1 · Verify round 1 (2026-11-26)

Source: verify-report.md round 1, approved by Joao Pina, 2026-11-26.

| Gap | Action | Became |
| --- | --- | --- |
| G1 | Record a Deviation | Deviations rows A1/G1: T4 and A1/G1: T9 |
| G2 | Record a Deviation | Deviations row A1/G2: article 3 |
| G3 | Record a Deviation (option a) | Deviations row A1/G3: T2 |

#### Decisions

| # | Decision | Alternatives | Why |
| --- | --- | --- | --- |
| A1-1 | G3: record the `@types/*` dev dependencies as a Deviation | (b) remove them | Joao Pina chose (a): installed, harmless, the record should match the code |
