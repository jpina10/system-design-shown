# Intent

> What we are building, for whom, and why: the short version. When a requirement, design, or decision conflicts with this file, either this file is wrong or the other thing is; resolve it, don't ignore it.

## The product in one sentence

A web page (or a set of pages) giving an interactive system-design overview of the technologies enterprise companies use most.

## Who it is for

Computer science engineers of any kind and level.

## Why it should exist

With AI writing more of the code, most people don't know how the systems they use actually work, or why they need them. This product closes that gap: it explains what each technology does, how it works, and why a company would use it.

## What we are building

Interactive pages that show how widely used enterprise technologies work, not just describe them, built around one end-to-end example system: an online shop's order platform running on AWS. A user's request is followed from the browser to the database and back, and each piece it passes through can be opened to see how it works and why it is there.

Draft list of what the system covers (to be confirmed and ranked in docs/requirements.md):

- **Traffic and edge:** DNS (Route 53), CDN (CloudFront), load balancing (ALB/NLB and the algorithms behind them), API gateway, rate limiting.
- **Services:** monolith vs microservices, service-to-service calls (REST and gRPC), service discovery, retries, timeouts and circuit breakers.
- **Data:** relational database (RDS/Postgres), indexes, replication and read replicas, sharding, NoSQL (DynamoDB), caching (Redis/ElastiCache), object storage (S3).
- **Messaging and consistency:** Kafka, queues (SQS), event-driven design, sagas (choreography and orchestration), the outbox pattern, idempotency, eventual consistency and CAP.
- **Platform:** Docker, Kubernetes (EKS), Terraform, CI/CD, autoscaling.
- **AWS foundations:** VPC and subnets, IAM, EC2 vs containers vs Lambda.
- **Operating it:** logs, metrics, distributed tracing, authentication (OAuth2/JWT), secrets management.
- **Common problems:** N+1 queries, cache stampede, hot partitions, cascading failures, distributed transactions, duplicate messages.

## Principles

<!-- The rules that shape every design. specs/constitution.md turns them into checkable product articles. -->

1. **Show, don't tell.** Every concept has an interactive or animated view of it working, not just text.
2. **Why before how.** Each technology starts with the problem it solves and when you'd need it.
3. **Plain language.** Understandable without prior knowledge of the technology; jargon is explained on first use.
4. **No accounts, no backend.** Plain pages that run in the browser.

## What success looks like

It is simple enough to explain complex themes: an engineer who opens a page understands how the technology works and why the system needs it.

## Not now

- User accounts.

## First version

The first version is one end-to-end enterprise system, showing how its technologies fit together and how each one works.

See [PLAN.md](../PLAN.md) Phases 0 and 1.
