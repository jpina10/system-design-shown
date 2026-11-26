# Backlog

Open questions, spikes, and work after the MVP. The roadmap is in [PLAN.md](PLAN.md); decisions already made live in [docs/decisions.md](docs/decisions.md).

## MVP: open decisions

One line per open decision: its `ND-nn`, a one-line summary, and a suggested default. The full row (options, leaning, source) lives in `docs/decisions.md` "Still open". When a spike or spec settles it, the row moves to "Decided" there as `DEC-nn`, and the item here is ticked with a link to the spike or spec.

- [x] **ND-01 Stack and test command.** Settled as DEC-04 by [spike 001](specs/001-stack-and-diagram-rendering/spec.md).
- [x] **ND-02 Hosting.** Settled as DEC-05 by [spike 001](specs/001-stack-and-diagram-rendering/spec.md).
- [x] **ND-03 How diagrams and animations are built.** Settled as DEC-06 by [spike 001](specs/001-stack-and-diagram-rendering/spec.md).

## Spikes

Run each with `/jsdd:spike <topic>`. The skill creates the spike spec from the entry here, one goal question per bullet.

### Stack and diagram rendering

Settles ND-01, ND-03. Depends on nothing.

- Which stack builds static, interactive pages with the least friction, and what is its test command?
- Which approach draws an architecture diagram the reader can click into, and animates a request moving through it?
- How does a page keep the reader's place in the request journey when they open a component and come back (FR-MAP-03)?

## Next: after the MVP

- The Should requirements, by area: API gateway, service calls and resilience, database and caching, outbox and idempotency, EC2 vs containers vs Lambda, observability, and the related common problems.
- The Could requirements: DNS and CDN, replicas and sharding, NoSQL, S3, SQS, CAP, CI/CD, auth, secrets, and the remaining common problems.
- A readable layout on phones (DEC-02).
