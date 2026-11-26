# Delivery (NFR-WEB)

> How this area of the product works now. `docs/requirements.md` lists its rows in one line each; this document holds the detail. `/jsdd:verify` keeps it current: when a spec or baseline closes, its Capability changes are merged here. Edit it only through a spec.

## NFR-WEB-01 · Runs entirely in the browser as static files, with no backend and no login (P4)

Last changed: 002 (2026-11-26)

- The build shall produce the whole site as static files that can be served by any static file host, with no server-side code.
- The home page shall show the product name "System Design, Shown" and the line "See how enterprise systems actually work, one request at a time." without asking the reader to sign in or create an account.

**Proven by:** `npm test` (tests/static-output.test.ts: build output; tests/e2e/home.spec.ts: home page shows the product and loads every file), spec 002 AC-1, AC-2.

## NFR-WEB-02 · Works in current Chrome, Firefox, and Safari on a desktop screen

Last changed: 002 (2026-11-26)

- When the test command runs, the system shall build the site and check the home page in current Chrome, Firefox, and Safari engines, and exit with failure if any check fails.

**Proven by:** `npm test` (playwright.config.ts projects chromium, firefox, webkit; tests/e2e/home.spec.ts) and `bash scripts/check-test-fails.sh`, spec 002 AC-3, AC-4.

## History

| Date | Spec | Row | Change |
| --- | --- | --- | --- |
| 2026-11-26 | 002 | NFR-WEB-01 | adds |
| 2026-11-26 | 002 | NFR-WEB-02 | adds |
