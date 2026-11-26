---
id: 002
title: "Empty site: layout, build, test, deploy"
type: feature
status: done
phase: 0
depends_on: ["001"]
refs: ["PLAN.md Phase 0 Foundations: Repository layout, build, test command, and deploy of an empty site. · NFR-WEB", "NFR-WEB-01", "NFR-WEB-02"]
updated: 2026-11-26
---

# 002 · Empty site: layout, build, test, deploy

## Problem

Every Phase 1 page needs somewhere to live: a project that builds into static files, a test command that proves pages work in the three target browsers, and a public URL the pages are published to. Without it, no feature spec can be checked or shown to anyone. This delivers the first Phase 0 Foundations item in PLAN.md and makes NFR-WEB-01 (static files, no backend, no login) and NFR-WEB-02 (current Chrome, Firefox, Safari on desktop) checkable from the start. The stack, test command, and hosting were settled by spike 001 (DEC-04, DEC-05).

## Scope

**In:**

- The project layout, a build that produces static files only, and the test command `npm test` (DEC-04).
- One placeholder home page that names the product, so the build, the tests, and the deploy have something real to work on.
- A browser test of the home page that runs in all three target browsers.
- Automatic publishing of the built site to its public URL when the main branch changes (DEC-05).

**Out:**

- The technology page template and any real content: the next Phase 0 Foundations item.
- The shared diagram toolkit (DEC-06): built with the first Phase 1 page that needs it, the system map.
- A custom domain: not planned (DEC-05).
- Phone layouts: BACKLOG.md "Next" (DEC-02).

## User scenarios

### S1 · A reader opens the site

A reader wants to open the site's public address in their desktop browser, so that they can see it exists and what it is about.

1. The reader opens the public URL in current Chrome, Firefox, or Safari.
2. The home page shows the product's name and a one-line description, without asking them to sign in.

### S2 · The owner checks and publishes a change

The owner wants to check a change and get it online with one push, so that every later spec has a working path from code to the public site.

1. The owner runs the test command locally; it builds the site and runs the tests in all three browsers.
2. The owner pushes to the main branch.
3. The site is rebuilt and the public URL shows the change.

## Requirements

- **R1** (NFR-WEB-01) The build shall produce the whole site as static files that can be served by any static file host, with no server-side code.
- **R2** (NFR-WEB-01) The home page shall show the product name "System Design, Shown" and the line "See how enterprise systems actually work, one request at a time." without asking the reader to sign in or create an account.
- **R3** (NFR-WEB-02) When the test command runs, the system shall build the site and check the home page in current Chrome, Firefox, and Safari engines, and exit with failure if any check fails.
- **R4** When a change reaches the main branch, the system shall rebuild the site and publish it to its public URL.
- **R5** If the build or the tests fail on the main branch, then the system shall not publish that version, and the previously published site shall stay online.
- **R6** Internal links and assets on the published site shall resolve under its public URL path (`/system-design-shown/`), so no page or file is missing once published.

## Acceptance criteria

- **AC-1** (R1) Given a clean checkout, when the site is built, then the output folder contains only static files (HTML, CSS, JavaScript, images, fonts), and serving that folder with a plain static file server shows the home page.
- **AC-2** (R2) Given the built site, when the home page is opened, then it shows "System Design, Shown" and "See how enterprise systems actually work, one request at a time.", and no sign-in or account prompt appears.
- **AC-3** (R3) Given the project, when `npm test` runs, then it builds the site and runs the home-page browser test in Chromium, Firefox, and WebKit, and exits 0 when they pass.
- **AC-4** (R3) Given a home-page check changed to expect text that is not there, when `npm test` runs, then it exits non-zero and names the failing browser test.
- **AC-5** (R4, R6) Given a change pushed to the main branch, when the publishing run finishes, then the public URL serves the new home page, and its stylesheet and scripts load with no missing files (manual check by the owner, recorded).
- **AC-6** (R5) Given a push to the main branch whose tests fail, when the publishing run finishes, then it reports failure and the public URL still serves the previous version (manual check by the owner, recorded).

## Capability changes

| Row | Change | Requirements |
| --- | --- | --- |
| NFR-WEB-01 | adds | R1, R2 |
| NFR-WEB-02 | adds | R3 |

## Open questions

- Q: What is the GitHub repository's owner and name? A: `system-design-shown`, under the owner's own GitHub account; the site is published at `<owner>.github.io/system-design-shown/`, so every link resolves under `/system-design-shown/` (R6). The owner's GitHub username is needed when the plan sets the site URL. (user, 2026-11-26)
- Q: Publishing needs a git repository pushed to GitHub; use git from now on? A: Yes: the project uses git and GitHub; the owner creates the GitHub repository. (user, 2026-11-26)
- Q: What product name and one-line description does the home page show? A: "System Design, Shown" — "See how enterprise systems actually work, one request at a time." (user, 2026-11-26)

## Changelog

- 2026-11-26 Created from PLAN.md Phase 0 Foundations.
- 2026-11-26 Clarified: git and GitHub are used; product name and description set.
- 2026-11-26 Clarified: repository `system-design-shown` on the owner's account; no open markers left.
- 2026-11-26 Approved (by Joao Pina, by running /jsdd:plan 002).
- 2026-11-26 Planned: plan.md and tasks.md (9 tasks); sdd-reviewer found nothing blocking, all findings applied.
- 2026-11-26 Implementing (plan approved by Joao Pina, by running /jsdd:implement 002).
- 2026-11-26 Verification round 1 found gaps; fixes approved, see verify-report.md.
- 2026-11-26 Amendment A1 planned: gaps G1 to G3 recorded as Deviations; no new tasks.
- 2026-11-26 Verification round 2 converged; closed. NFR-WEB-01 and NFR-WEB-02 merged into docs/capabilities/nfr-web.md.
