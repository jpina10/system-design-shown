# Decisions

The register of decisions. Settled choices get a `DEC-nn` row; open ones keep their `ND-nn` row under "Still open", with a one-line item in [BACKLOG.md](../BACKLOG.md). A spike's Recommendation, or a plan's cross-cutting Decisions row, settles an ND into a DEC here with the same reasoning, and the BACKLOG item is ticked in the same change. Plans cite the `DEC-nn` they rely on. In autonomous mode, the `sdd-product` agent's decisions go under "Assumed" as `AS-nn` rows until the owner confirms one (it becomes a `DEC-nn` row) or rejects it (it is removed, with a BACKLOG item or a spec to undo it).

## Decided

| ID | Decision | Choice | Why | Date |
|---|---|---|---|---|
| DEC-01 | Example system for the first version | One online shop's order platform on AWS, followed end to end | One concrete system shows how the pieces fit together, not just each piece alone | 2026-11-25 |
| DEC-02 | Screen size | Desktop first; phones get a readable layout later | Interactive architecture diagrams need space | 2026-11-25 |
| DEC-03 | Accounts and backend | None: static pages that run in the browser (P4) | Nothing in the first version needs a login or stored state | 2026-11-25 |
| DEC-04 | Stack and test command (was ND-01) | Astro 7 static output with React islands and MDX; `npm test` runs `astro build && vitest run && playwright test` on Chromium, Firefox, WebKit | Owner knows React and wants MDX; per-page static HTML suits GitHub Pages; browser tests check clicks, steps, and Back. Spike 001 | 2026-11-26 |
| DEC-05 | Hosting (was ND-02) | GitHub Pages via the official Astro Actions workflow, project URL (`site` and `base: '/<repo>'`) | Owner's choice; free and fits static output. Spike 001 | 2026-11-26 |
| DEC-06 | Diagrams and animation (was ND-03) | Shared toolkit of hand-authored SVG React components (boxes, arrows, moving dots), animated with Motion for React; CSS motion path for simple moving dots | Fixed layout and clean style need full visual control, not a draggable graph library; one toolkit for every page. Spike 001 | 2026-11-26 |
| DEC-07 | Reader's place on the map | Component opens as a panel with a "read more" link; journey step in `?step=n`, changed with `replaceState` | Shareable, survives reload, and Back returns to the same step. Spike 001 | 2026-11-26 |
| DEC-08 | Diagram style | Clean, product-like boxes labelled with the AWS service | Simplest to keep consistent across pages. Spike 001 | 2026-11-26 |
| DEC-09 | Internal links and asset paths | Always built from the site's base path: `base` ends in `/` and paths are written `${import.meta.env.BASE_URL}<path>`, never a hard-coded `/` | The site is served under `/system-design-shown/` on GitHub Pages. Spec 002 plan D4 | 2026-11-26 |

## Still open

| ID | Decision | Options | Current leaning | Source |
|---|---|---|---|---|

## Assumed

| ID | Decision | Choice | Class | Basis | Reversal | Spec | Date |
|---|---|---|---|---|---|---|---|
