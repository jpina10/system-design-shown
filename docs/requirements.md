# Requirements

> The product-level list of what the product must do. Specs in `specs/` make these rows testable and link back by ID; progress comes from `jsdd coverage`, never from a status column here.

**Format.** `jsdd coverage` reads every table row whose first cell is an ID like `FR-AUTH-01` or `NFR-SEC-01`. Functional rows have four cells (ID, requirement, source, priority); the priority is `M` Must, `S` Should, `C` Could, or `W` Won't. NFR rows may leave out source and priority. IDs never change once a spec cites them: reword a row in place, or add a new one (`FR-AUTH-01b`) for a split.

"Explains" below means a page or panel that follows the constitution: why before how (P2), at least one interactive or animated view (P1), plain language (P3).

## 1. Functional requirements

### 1.1 System map and request journey

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-MAP-01 | Shows the whole example system (an online shop's order platform on AWS) as one interactive architecture diagram | intent: first version | M |
| FR-MAP-02 | Lets the reader follow one request (placing an order) step by step from the browser to the database and back, highlighting each component it passes through | intent: show how things work | M |
| FR-MAP-03 | Opens a component's explanation from the diagram, and returns to the same place in the diagram | intent: how pieces fit together | M |
| FR-MAP-04 | Lets the reader compare the system as a monolith and as microservices in the same diagram | user: microservices | M |

### 1.2 Traffic and edge

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-EDGE-01 | Explains load balancing, with an animation of requests spread across instances under different algorithms (round robin, least connections) and an instance failing | user: load balancing | M |
| FR-EDGE-02 | Explains the API gateway: routing, authentication at the edge, and rate limiting | draft list | S |
| FR-EDGE-03 | Explains DNS (Route 53) and the CDN (CloudFront) as the first hops of a request | draft list | C |

### 1.3 Services

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-SVC-01 | Explains microservices: why split a system, what each service in the example owns, and what it costs | user: microservices | M |
| FR-SVC-02 | Explains service-to-service calls (REST and gRPC) and service discovery | draft list | S |
| FR-SVC-03 | Explains retries, timeouts, and circuit breakers, with a simulation of a slow dependency | draft list | S |

### 1.4 Data

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-DATA-01 | Explains the relational database (RDS/Postgres) the services use, including indexes | draft list | S |
| FR-DATA-02 | Explains caching with Redis (ElastiCache): cache hit, miss, and invalidation | draft list | S |
| FR-DATA-03 | Explains read replicas and sharding | draft list | C |
| FR-DATA-04 | Explains when to use NoSQL (DynamoDB) instead of a relational database | draft list | C |
| FR-DATA-05 | Explains object storage (S3) for files and images | draft list | C |

### 1.5 Messaging and consistency

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-MSG-01 | Explains Kafka: topics, partitions, producers, consumer groups, and offsets, with an animation of events flowing between services | user: Kafka | M |
| FR-MSG-02 | Explains the saga pattern on the order flow, both choreography and orchestration, including a failure and its compensating steps | user: saga | M |
| FR-MSG-03 | Explains the outbox pattern and idempotent consumers | draft list | S |
| FR-MSG-04 | Explains queues (SQS) and how they differ from Kafka | draft list | C |
| FR-MSG-05 | Explains eventual consistency and the CAP trade-off | draft list | C |

### 1.6 Platform and AWS

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-PLAT-01 | Explains Docker: images, containers, and how a service is packaged | user: Docker | M |
| FR-PLAT-02 | Explains Kubernetes (EKS): pods, deployments, services, and how a failed pod is replaced and traffic scaled | user: Kubernetes | M |
| FR-PLAT-03 | Explains Terraform: describing the AWS infrastructure as code, and plan versus apply | user: Terraform | M |
| FR-PLAT-04 | Shows where each component of the example system runs on AWS: VPC, public and private subnets, and the AWS service behind each component | user: AWS | M |
| FR-PLAT-05 | Explains IAM: how services get only the permissions they need | user: AWS | M |
| FR-PLAT-06 | Explains when to run code on EC2, in containers, or on Lambda | user: AWS | S |
| FR-PLAT-07 | Explains CI/CD: how a code change reaches production | draft list | C |

### 1.7 Operating the system

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-OPS-01 | Explains logs, metrics, and distributed tracing, with a trace of the order request across services | draft list | S |
| FR-OPS-02 | Explains authentication with OAuth2 and JWT | draft list | C |
| FR-OPS-03 | Explains secrets management | draft list | C |

### 1.8 Common problems

| ID | Requirement | Source | Pri |
|---|---|---|---|
| FR-PROB-01 | Explains the N+1 query problem: shows the queries it fires, and the fix | user: N+1 | M |
| FR-PROB-02 | Explains cascading failures and how timeouts and circuit breakers contain them | draft list | S |
| FR-PROB-03 | Explains duplicate messages and why consumers must be idempotent | draft list | S |
| FR-PROB-04 | Explains cache stampede | draft list | C |
| FR-PROB-05 | Explains hot partitions | draft list | C |
| FR-PROB-06 | Explains why distributed transactions are hard, linking to the saga page | draft list | C |
| FR-PROB-07 | User accounts, saved progress, or anything that needs a login | intent: not now | W |

## 2. Non-functional requirements

### 2.1 Delivery

| ID | Requirement |
|---|---|
| NFR-WEB-01 | Runs entirely in the browser as static files, with no backend and no login (P4) |
| NFR-WEB-02 | Works in current Chrome, Firefox, and Safari on a desktop screen |

### 2.2 Clarity

| ID | Requirement |
|---|---|
| NFR-CLR-01 | Every technology page has at least one interactive or animated view (P1) |
| NFR-CLR-02 | Every technology page opens with the problem it solves in the example system (P2) |

### 2.3 Accessibility

| ID | Requirement |
|---|---|
| NFR-A11Y-01 | Animations honour `prefers-reduced-motion`, with a static view that still shows each step |
| NFR-A11Y-02 | Every interactive diagram element can be focused and operated with the keyboard alone |

## 3. Open questions

<!-- A question that is a decision goes to docs/decisions.md "Still open" (with a BACKLOG.md line). One that needs research goes to BACKLOG.md as a spike. -->

