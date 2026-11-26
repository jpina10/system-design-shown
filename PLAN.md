# Plan

Phased plan toward the first version described in [docs/intent.md](docs/intent.md). Open questions and spikes live in [BACKLOG.md](BACKLOG.md); settled choices live in [docs/decisions.md](docs/decisions.md).

Each checklist item is delivered through one or more specs in `specs/` (see [specs/README.md](specs/README.md)); `specs/STATUS.md` shows progress. A spec's `refs` quote the item it delivers and the requirement IDs from [docs/requirements.md](docs/requirements.md) it covers.

Items end with the requirements they cover after a `·`: a group such as `FR-AUTH` means every requirement in it, and a full ID means only that one. `jsdd coverage --phase 1 --priority M --missing` lists the Phase 1 Musts that still need a spec.

| Phase | Goal | Status |
| --- | --- | --- |
| 0. Spikes and foundations | Settle the unknowns that can change the design, and stand up an empty but deployed skeleton | Not started |
| 1. MVP | The first version | Not started |
| 2+. Later | Work through `BACKLOG.md` "Next", in priority order | Not started |

## Phase 0: Spikes and foundations

### Spikes

Each is a spike spec run with `/jsdd:spike`; their goal questions are in `BACKLOG.md` "Spikes".

- [x] **Stack and diagram rendering** ([spike 001](specs/001-stack-and-diagram-rendering/spec.md): DEC-04 to DEC-08)

### Foundations

Each item becomes a feature spec (`/jsdd:specify`), split if it takes more than a few days.

- [x] Repository layout, build, test command, and deploy of an empty site. · NFR-WEB ([spec 002](specs/002-empty-site-layout-build-test-deploy/spec.md))
- [ ] A technology page template that enforces why-before-how, an interactive view, and plain language. · NFR-CLR

### Exit criteria

- The stack spike is done, and ND-01 and ND-03 are decided.
- An empty site builds, its test command passes, and it is deployed.
- One sample page uses the page template.

## Phase 1: MVP

- [ ] System map: the whole order platform as an interactive diagram, a step-by-step request journey, and opening a component from it. · FR-MAP-01, FR-MAP-02, FR-MAP-03
- [ ] Monolith vs microservices: the comparison view and the microservices page. · FR-MAP-04, FR-SVC-01
- [ ] Load balancing page. · FR-EDGE-01
- [ ] Kafka page. · FR-MSG-01
- [ ] Saga page on the order flow. · FR-MSG-02
- [ ] N+1 page. · FR-PROB-01
- [ ] Docker and Kubernetes pages. · FR-PLAT-01, FR-PLAT-02
- [ ] AWS layout and IAM: where each component runs, and least-privilege access. · FR-PLAT-04, FR-PLAT-05
- [ ] Terraform page. · FR-PLAT-03
