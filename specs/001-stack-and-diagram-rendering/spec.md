---
id: 001
title: "Stack and diagram rendering"
type: spike
status: done
phase: 0
depends_on: []
refs:
  - "BACKLOG.md Spikes: Stack and diagram rendering"
  - "PLAN.md Phase 0: Stack and diagram rendering"
updated: 2026-11-26
---

# 001 · Stack and diagram rendering

<!--
A spike answers questions and settles decisions; it does not ship production code. Run it with /jsdd:spike 001:
the spike-researcher agent prepares a briefing and questions, you answer and add information over as many sessions
as it takes, and everything learned is recorded here. Prototypes are throwaway and live under specs/001-*/prototype/.
Progress counts the checkboxes in Goal questions, Questions for you, and Deliverables.
-->

## Inbox

<!-- Drop notes, links, constraints, or decisions here at any time, in any form. The next /jsdd:spike session moves them into the Log and Findings and clears this section. -->

## Why

<!-- The decision this spike unblocks, and the BACKLOG.md MVP items it settles. -->

Every page in the first version is an interactive or animated diagram (P1), so the stack and the way diagrams are drawn shape all of Phase 1. This spike settles ND-01 (stack and test command) and ND-03 (how interactive diagrams and animations are built), and gives the constitution its test command.

## Goal questions

<!-- What the spike must answer, from BACKLOG.md. Ticked once Findings answers it completely. -->

- [x] **G1** Which stack builds static, interactive pages with the least friction, and what is its test command?
- [x] **G2** Which approach draws an architecture diagram the reader can click into, and animates a request moving through it?
- [x] **G3** How does a page keep the reader's place in the request journey when they open a component and come back (FR-MAP-03)?

## Briefing

<!-- Prepared by the spike-researcher agent: what the repository and current docs already say, with sources. -->

### G1 · Stack and test command

- Known: static files only, no backend or login (P4, DEC-03, NFR-WEB-01); desktop first (DEC-02); current Chrome, Firefox, Safari (NFR-WEB-02).
- Known: Phase 0 must produce an empty site that builds, passes its test command, and is deployed, plus one sample page on the template (PLAN.md exit criteria).
- Suggested: ND-01 options plain HTML/CSS/JS, Astro, Vite + React; ND-02 GitHub Pages.
- Unknown: framework the owner knows, Markdown/MDX or components, whether browser end-to-end tests are in the suite, GitHub repo and custom domain.

### G2 · Clickable, animated architecture diagram

- Known: FR-MAP-01/02/04 need one interactive map, a step-by-step request journey, and a monolith-vs-microservices view. Other Must pages need bespoke animations (FR-EDGE-01, FR-MSG-01, FR-MSG-02, FR-PLAT-02, FR-PROB-01, FR-PLAT-03), not only graphs.
- Unknown: pan/zoom/drag or a fixed layout, visual style, playback controls, one shared toolkit or per-page.

### G3 · Keeping the reader's place (FR-MAP-03)

- Known: returning from a component's explanation must restore the place in the diagram; no stored state (P4). PLAN.md has separate pages per technology, so "opening a component" may mean another page.
- Unknown: in-page panel or separate page, shareable step links, Back button behaviour.

### Researched (checked 2026-11-26)

- **Astro** 7.4.13 is the latest core release; builds static HTML per page, with islands for React/Svelte/Preact. Testing: Vitest via `getViteConfig()`; Playwright `webServer` on `npm run preview` (port 4321). Official GitHub Pages workflow: `withastro/action@v6` + `actions/deploy-pages@v5`; set `site` and `base: '/<repo>'` unless custom domain. ([releases](https://github.com/withastro/astro/releases), [testing](https://docs.astro.build/en/guides/testing/), [deploy](https://docs.astro.build/en/guides/deploy/github/))
- **Vite** 8.1 (2026-06-23), Rolldown-only bundler. **Vitest** 5.0.4 (2026-10-12). **Playwright** 1.65.0 (2026-11-05, drops Node 20; from a third-party summary, not yet checked against playwright.dev). ([vite](https://vite.dev/blog/announcing-vite8-1), [vitest](https://vitest.dev/blog), [playwright](https://playwright.dev/docs/release-notes))
- **React Flow** (@xyflow/react) 13.0.3 (2026-11-23), Svelte port exists; clickable nodes built in, "Animated SVG Edge" moves an SVG element along an edge; ships React and adds weight. ([what's new](https://reactflow.dev/whats-new), [animated edge](https://reactflow.dev/ui/components/animated-svg-edge))
- **Mermaid** 12.3.0: node `click` needs `securityLevel: 'loose'`; edge animation and step-by-step flow animation (`e1@{ step: 1 }`); automatic layout with little position control. ([flowchart](https://mermaid.js.org/syntax/flowchart.html))
- **Motion** 14.14.0 (vanilla and React): move along a path via `offsetPath`/`offsetDistance`, draw lines with `pathLength`. **GSAP** 3.15 is fully free since 2025, including MotionPathPlugin. ([motion](https://motion.dev/changelog), [gsap](https://www.gsap.com/pricing/))
- **CSS Motion Path** works natively in all three target browsers: a dot can move along an SVG edge with no library. ([MDN](https://developer.mozilla.org/docs/Web/CSS/CSS_motion_path))
- **View transitions:** same-page is Baseline; cross-page is partial in Firefox, so treat it as a nice extra. ([caniuse](https://caniuse.com/cross-document-view-transitions))
- **GitHub Pages:** 100 GB/month soft bandwidth, 10-minute deploy timeout, site under 1 GB; no server rewrites, so per-page static HTML is simplest. ([limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits))
- **State:** URL query/hash survives reload and sharing; `replaceState`/`pushState` decide what Back does; sessionStorage lasts for the tab; bfcache restores JS state when eligible. All work on any static host. (MDN History API, Web Storage)

## Questions for you

<!-- Prepared by the agent, highest impact first; each says which goal questions it serves, why it matters, the options, and a suggested answer. Ticked when answered or skipped. -->

- [x] **Q1** (G3, G2) Clicking a component on the map: a panel on the map page, its own page, or a panel with a "read more" link? Panel keeps state trivial; a separate page needs the step in the URL. Suggested: panel with a link.
- [x] **Q2** (G1, G2) Which UI framework are you comfortable maintaining: React, Svelte, none (plain TS + SVG)? Suggested: whichever you know, inside Astro.
- [x] **Q3** (G2) Pan/zoom/drag the map, or a fixed hand-laid-out diagram? Pan/drag favours React/Svelte Flow; fixed favours SVG + CSS motion path or GSAP/Motion. Suggested: fixed, maybe with zoom.
- [x] **Q4** (G2, G3) Journey playback: click per step, auto-play, or both? Suggested: click per step with an optional play button (FR-MAP-02 says step by step).
- [x] **Q5** (G3) Should a link to a journey step be shareable and survive reload? Suggested: yes, `?step=` in the URL.
- [x] **Q6** (G3) Back button on the map: previous step, or leave the page with the step kept? Suggested: replace per step, push only when opening a component.
- [x] **Q7** (G2) Visual style: clean boxes, hand-drawn, or AWS-icon style? Suggested: clean, with AWS service labels.
- [x] **Q8** (G2, G1) One shared diagram and animation toolkit for every page, or free per page? Suggested: a small shared SVG toolkit with per-page scenes.
- [x] **Q9** (G1) Page text in Markdown/MDX, or components/HTML? Suggested: MDX.
- [x] **Q10** (G1) Test command with real-browser tests (Playwright on Chromium, Firefox, WebKit), or unit tests only? Suggested: `vitest run && playwright test`.
- [x] **Q11** (G1, ND-02) Repository on GitHub, and a custom domain? Suggested: GitHub Pages via Actions, project URL.
- [x] **Q12** (G2) Respect reduced motion and keyboard use in the first version? Suggested: yes, now; cheap with SVG buttons.

## Log

<!-- Append-only, oldest first: "- YYYY-MM-DD · <source> · <what was answered, added, or found>". -->

- 2026-11-26 · research · Briefing prepared by spike-researcher: versions of Astro, Vite, Vitest, Playwright, React Flow, Mermaid, Motion, GSAP; browser support for CSS motion path and view transitions; GitHub Pages limits; state options. 12 questions for the owner.
- 2026-11-26 · answer to Q1 · A component opens as a panel on the map page, with a "read more" link to the technology's full page.
- 2026-11-26 · answer to Q2 · React.
- 2026-11-26 · answer to Q3 · Fixed, hand-laid-out map, maybe with zoom; no dragging.
- 2026-11-26 · answer to Q4 · Click per step (next/previous), plus an optional play button.
- 2026-11-26 · answer to Q5 · Yes: the journey step is in the URL, shareable and kept through reload.
- 2026-11-26 · answer to Q6 · Back leaves the map with the step kept; steps do not fill the history.
- 2026-11-26 · answer to Q7 · Clean, product-like boxes labelled with the AWS service.
- 2026-11-26 · answer to Q8 · One shared SVG toolkit (boxes, arrows, moving dots) that each page's scenes build on.
- 2026-11-26 · answer to Q9 · Page text in MDX, with React diagrams embedded.
- 2026-11-26 · answer to Q10 · Test command runs Vitest and Playwright (Chromium, Firefox, WebKit).
- 2026-11-26 · answer to Q11 · GitHub repository, GitHub Pages via Actions, project URL (no custom domain).
- 2026-11-26 · answer to Q12 · Respect prefers-reduced-motion and keyboard-only use in the first version.
- 2026-11-26 · user · Recommendation agreed; recorded as DEC-04 to DEC-08.

## Findings

<!-- Per goal question. Label each point as a decision (by the user), a fact (with source), or an assumption (to confirm). -->

### G1

- **decision** (Q2): React is the UI framework.
- **fact** (research): Astro 7 supports React islands and builds static HTML per page; deploys to GitHub Pages with the official workflow.
- **decision** (Q9): page text is MDX with React diagrams embedded, which Astro supports directly.
- **decision** (Q10): the test command runs Vitest and Playwright on Chromium, Firefox, and WebKit (NFR-WEB-02).
- **decision** (Q11): GitHub repository, deployed to GitHub Pages by the official Astro Actions workflow, at the project URL, so Astro needs `site` and `base: '/<repo>'`.
- **answer**: Astro (static output) with React islands and MDX; test command `npm test` = `vitest run && playwright test`.

### G2

- **decision** (Q3): a fixed, hand-laid-out map, maybe with zoom; no dragging.
- **decision** (Q4): the journey moves by click per step, with an optional play button, so a timeline API is useful for play.
- **fact** (research): fixed layouts favour hand-authored SVG with CSS motion path or Motion/GSAP over React Flow, which is built for draggable graphs; Motion has a React API and path animation.
- **decision** (Q7): clean, product-like boxes labelled with the AWS service.
- **decision** (Q8): one shared SVG toolkit (boxes, arrows, moving dots) that every page's scenes build on.
- **decision** (Q12): animations honour `prefers-reduced-motion` with a static fallback, and diagram nodes are focusable and usable by keyboard.
- **answer**: a shared toolkit of hand-authored SVG React components (boxes, arrows, moving dots), animated with Motion for React; React Flow and Mermaid are not needed for a fixed layout.

### G3

- **decision** (Q1): a component opens as a panel on the map page, with a "read more" link to its full page.
- **fact** (research): the URL query keeps the step through reload and Back; `replaceState`/`pushState` decide what Back does.
- **decision** (Q5): the step lives in the URL query (`?step=n`), shareable and kept through reload.
- **decision** (Q6): stepping uses `replaceState`, so Back leaves the map; returning from a full page lands on the same step via the URL.

## Recommendation and decisions

<!-- Drafted when every goal question is answered, and agreed with the user. -->

| Decision | Choice | Alternatives considered | Why |
| --- | --- | --- | --- |
| ND-01 Stack and test command | Astro 7 (static output) with React islands and MDX; `npm test` runs `vitest run && playwright test` on Chromium, Firefox, WebKit | Plain HTML/JS; Vite + React SPA | Owner knows React (Q2) and wants MDX (Q9); Astro gives per-page static HTML that suits GitHub Pages without SPA fallbacks; browser tests check clicks, steps, and Back (Q10) |
| ND-03 Diagrams and animation | Shared toolkit of hand-authored SVG React components, animated with Motion for React; CSS motion path where a simple moving dot is enough | React Flow; Mermaid; D3; GSAP | Fixed layout (Q3) and clean style (Q7) need full visual control, not a draggable graph library; one toolkit for all pages (Q8); Motion has a React API and path animation |
| ND-02 Hosting | GitHub Pages via the official Astro Actions workflow, project URL | Custom domain; Netlify/Vercel; S3 + CloudFront | Owner's choice (Q11); free and fits static output |
| Reader's place on the map | Panel on the map with a "read more" link; step in `?step=n`, changed with `replaceState` | Separate pages only; sessionStorage; a history entry per step | Q1, Q5, Q6: shareable, survives reload, and Back returns to the same step |
| Accessibility | Honour `prefers-reduced-motion`; nodes focusable and keyboard-operable | Later | Q12 |

## Deliverables

- [x] Every goal question answered, and the recommendation agreed with the user
- [x] BACKLOG.md items settled by this spike updated

## Follow-ups

<!-- New specs, BACKLOG items, experiments, or open questions this spike created. -->

- Done: NFR-A11Y-01 and NFR-A11Y-02 added to docs/requirements.md (Q12).
- Done: test command in specs/constitution.md set to `npm test`.

Things to try (from research). Dropped by the user, 2026-11-26: the foundations and system-map specs build the real versions with tests; kept here as reference.

- Prototype A: Astro page with a hand-authored SVG map (~8 nodes), a dot moving along edges with CSS `offset-path`, then Motion or GSAP; click a node to open a panel, step in `?step=`. ~half a day.
- Prototype B: the same map as a React Flow 13 (or Svelte Flow) island with the Animated SVG Edge, comparing effort, bundle size, and layout control. ~half a day.
- Playwright check: go to step 4, open a component page, press Back, assert step 4 is still highlighted, on Chromium, Firefox, WebKit. ~2 hours.
- Mermaid 12.3 trial of step animation and node `click` for simpler per-technology diagrams. ~1 hour.

## Changelog

- 2026-11-26 Created.
- 2026-11-26 Briefing and 12 questions added; status in-progress.
- 2026-11-26 All questions answered; recommendation agreed; DEC-04 to DEC-08 recorded.
- 2026-11-26 Verified and closed: every goal question answered, decisions recorded, follow-ups done or dropped.
