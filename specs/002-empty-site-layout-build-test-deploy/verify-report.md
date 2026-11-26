# 002 · Verify report: Empty site: layout, build, test, deploy

**Round:** 2 · **Date:** 2026-11-26 · **Git range:** 119f5dd..4348345 (the `[002]` commits on `main`)
**Outcome:** converged
**Decision:** none needed
**Planned as:** round 1's gaps: A1 in plan.md

## Acceptance criteria

| AC | Result | Evidence | Gap |
| --- | --- | --- | --- |
| AC-1 | pass | `tests/static-output.test.ts` 4/4; `dist/` holds `index.html`, `favicon.svg`, `_astro/*.css`, `_astro/*.js`; `home.spec.ts` loads the page from `python3 -m http.server` (`scripts/serve-static.sh:10`) | none (allowlist also accepts json/txt/xml/map: still static) |
| AC-2 | pass | `tests/e2e/home.spec.ts:20-25` passes in chromium, firefox, webkit | none |
| AC-3 | pass | `npm test` exit 0; `suite-result.txt` result=pass at 030ccf2 | none |
| AC-4 | pass | `bash scripts/check-test-fails.sh`: "OK: npm test exited 1 and named home.spec.ts" | none (the grep matches the file name anywhere in the output; enough here) |
| AC-5 | pass (manual) | T8: run 45880752345 attempt 2 green; live page, stylesheet, icon 200; no failed requests. Checked by Claude after the owner's GitHub setup | none (AC says "by the owner"; the owner did the setup and confirmed the green run) |
| AC-6 | pass (manual) | T9: run 45881640825 failed at `npm test`, upload and deploy skipped, live page unchanged; revert run 45882427774 green. Run by Claude with the owner's go-ahead | none (as AC-5) |

## Requirements

| R | Verdict | Where | Gap |
| --- | --- | --- | --- |
| R1 | delivered | `astro.config.mjs:11`; `tests/static-output.test.ts:34-39` | none |
| R2 | delivered | `src/pages/index.astro:4-5,19-20` | none |
| R3 | delivered | `package.json:13`; `playwright.config.ts:14-18`; `vitest.config.ts:6` | none |
| R4 | delivered | `.github/workflows/deploy.yml:5-8, 31-36, 38-47` | none |
| R5 | delivered | `deploy.yml:30` (`npm test` before upload at `:31`), `:39` (`needs: build`) | none |
| R6 | delivered | `astro.config.mjs:10`; `index.astro:14`; `serve-static.sh:9`; `home.spec.ts:28-39` | none |

Full suite: `npm test` passed (Vitest 4, Playwright 3), recorded in `suite-result.txt` at 030ccf2.

## Unrequested behavior

- `playwright.config.ts:9-10`: `forbidOnly` in CI and the `list` reporter; test-runner settings only.
- `deploy.yml:8`: `workflow_dispatch`, in the plan's Design; no R asks for it.
- `@types/react`, `@types/react-dom` dev dependencies and `jsx` options in `tsconfig.json`: typing for the React integration; no behavior.

None changes what a reader or the owner sees; no action proposed.

## Plan drift

Round 2: every drift below is now recorded in plan.md Deviations (A1). The code is unchanged since round 1, and the full suite's pass at 030ccf2 still holds (`jsdd suite 002 --check`).

Round 1 found:


- T4: the plan says `localhost`; the code uses `127.0.0.1` (`playwright.config.ts:12,21`, `serve-static.sh:10`).
- T9: the plan says the temporary change is to `tests/e2e/home.spec.ts`; 1dcccb2 changed the page line in `src/pages/index.astro` instead, so a wrongful deploy would be visible. Noted in T9's check line, not in Deviations.
- Article 3 row: T8 has a record-keeping commit (f87a1ee) where the plan says "no new commit"; T9 has three commits (break, revert, evidence) where it says two.
- Article 6 row: `@types/react` 19.3.3 and `@types/react-dom` 19.3.0 are not in the version list.

## Proposed actions

Round 2: none. Round 1's actions, all planned as A1:


- **G1** record a Deviation in plan.md: T4 uses `127.0.0.1` instead of `localhost`; T9 broke the page line rather than the test, so a wrongful deploy would be visible. Approved (Joao Pina).
- **G2** record a Deviation in plan.md: the T8 record-keeping commit and T9's third (evidence) commit, which article 3's stated exceptions did not foresee. Approved (Joao Pina).
- **G3** the `@types/*` dev dependencies are not in the plan's version list. Options: (a) record a Deviation for T2 naming `@types/react` 19.3.3 and `@types/react-dom` 19.3.0 (reviewer's recommendation: installed, harmless, the record should match the code); (b) fix the code: remove them, with `npm test` as the check. Chosen: a (Joao Pina).

## History

| Round | Date | Outcome | Decision |
| --- | --- | --- | --- |
| 1 | 2026-11-26 | gaps found | approved (Joao Pina, 2026-11-26) |
| 2 | 2026-11-26 | converged | none needed |
