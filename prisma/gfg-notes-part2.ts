export const GFG_NOTES_PART2 = {
  BE1: `## GeeksforGeeks Comprehensive Notes: Server Fundamentals & API Design

### 1. Server Fundamentals (Validation, Error Handling, Logging, Config & Testing)
- **Boundary Validation**: Never trust \`req.body\`, \`req.query\`, or \`req.params\`. Parse every input with a schema validator (Zod in TS, Pydantic in Python) and return \`400 Bad Request\` with structured field errors.
- **Centralized Error Handling**: Distinguish **Operational Errors** (validation failure, 404 not found, upstream timeout) from **Programmer Bugs** (null dereference). Return safe JSON envelopes without leaking stack traces or SQL errors in production.
- **Structured Logging & Configuration**: Validate all required environment variables (\`DATABASE_URL\`, \`SESSION_SECRET\`) at startup and fail fast if missing. Emit single-line JSON logs containing \`timestamp\`, \`level\`, \`requestId\`, \`method\`, \`path\`, \`status\`, and \`durationMs\`.
- **Backend Testing**: Combine fast unit tests for pure business rules with **integration tests** executing real HTTP calls against a real test PostgreSQL database.

### 2. API Design: REST vs. GraphQL vs. gRPC & OpenAPI
| Dimension | REST | GraphQL | gRPC |
| --- | --- | --- | --- |
| **Protocol / Payload** | HTTP/1.1 or 2 + JSON | HTTP POST + JSON | HTTP/2 + Binary **Protobuf** |
| **Contract** | OpenAPI (Swagger) | GraphQL SDL Schema | \`.proto\` interface definitions |
| **Caching** | Native HTTP (\`ETag\`, \`Cache-Control\`, CDN) | Harder (client normalized cache) | Custom |
| **Strength** | Resource CRUD, public APIs, browser-friendly | Flexible nested queries, avoids over-fetching | Ultra-low-latency internal microservices |
| **Pitfall** | Over/under-fetching | N+1 resolvers & deep-query DoS | Poor direct browser support (needs gRPC-Web) |

GFG Reference: [REST vs GraphQL](https://www.geeksforgeeks.org/rest-vs-graphql/) | [gRPC](https://www.geeksforgeeks.org/what-is-grpc/)

### 3. Pagination, Versioning, Idempotency & Rate Limiting
- **Cursor (Keyset) Pagination vs. Offset**: \`OFFSET 100000 LIMIT 20\` forces Postgres to scan and discard 100k rows and shifts items when rows are inserted. **Cursor pagination** (\`WHERE (created_at, id) < ($cursorTs, $cursorId) ORDER BY created_at DESC, id DESC LIMIT 20\`) uses an index seek in $O(\\log n)$.
- **API Versioning**: Use URI prefixing (\`/api/v1/...\`) or header versioning; never break existing fields—add new optional fields and deprecate old ones with \`Sunset\` headers.
- **Idempotency**: \`GET\`, \`PUT\`, \`DELETE\` are idempotent by HTTP semantics; \`POST\` is not. Clients send \`Idempotency-Key: <uuid>\`; the server stores \`(key, userId, requestHash, responseBody)\` in DB/Redis so network retries return the original response without double-charging.
- **Rate Limiting Algorithms**:
  - **Token Bucket**: Refills tokens at steady rate up to burst capacity—smooths traffic while allowing short bursts.
  - **Sliding Window Log/Counter** (in Redis): Prevents the 2× boundary spike of Fixed Window counters. Return \`429 Too Many Requests\` + \`Retry-After\`.
GFG Reference: [Rate Limiting in System Design](https://www.geeksforgeeks.org/rate-limiting-in-system-design/) | [Idempotency](https://www.geeksforgeeks.org/what-is-idempotency/)`,

  BE2: `## GeeksforGeeks Comprehensive Notes: Auth, Identity & Databases in Practice

### 1. Authentication & Identity (Sessions vs. JWT, OAuth2/OIDC, RBAC/ABAC, Argon2)
| Mechanism | Storage & Revocation | Best For |
| --- | --- | --- |
| **Opaque Server Session** | Random token in \`HttpOnly\` cookie; state in Redis/DB. **Instant revocation**. | Web apps, SaaS dashboards |
| **Stateless JWT** | Signed header.payload.signature; **cannot be revoked** before \`exp\` without blocklist. | Short-lived (5–15m) service-to-service tokens |

- **OAuth 2.0 vs. OpenID Connect (OIDC)**:
  - **OAuth 2.0** is an **authorization** framework (grants an app scoped \`access_token\` to call an API on a user's behalf via Authorization Code + PKCE flow).
  - **OIDC** builds an **authentication** layer on top of OAuth 2.0, adding a signed **ID Token (JWT)** and \`/userinfo\` endpoint proving *who* the user is.
- **RBAC vs. ABAC**: **RBAC** assigns permissions to roles (\`admin\`, \`member\`); **ABAC** evaluates attributes dynamically (\`resource.tenantId === user.tenantId && (user.role === 'admin' || resource.ownerId === user.id)\`).
- **Password Hashing**: Never use SHA-256/MD5 (too fast—billions of GPU guesses/sec). Use **Argon2id** (memory-hard + CPU-hard + per-user random salt) or **bcrypt**.
GFG Reference: [OAuth 2.0](https://www.geeksforgeeks.org/oauth-2-0/) | [JSON Web Token (JWT)](https://www.geeksforgeeks.org/json-web-token-jwt/)

### 2. PostgreSQL Deep Dive, Migrations, Redis Caching & Full-Text Search
- **Connection Pooling**: Each Postgres connection spawns a ~10MB OS process. Put PgBouncer or an app pool (\`max: 10–20\`) in front of Postgres to avoid connection exhaustion.
- **Zero-Downtime Schema Migrations (Expand-and-Contract)**:
  1. **Expand**: Add new nullable column/table (old code still works).
  2. **Migrate**: Deploy code writing both old & new, backfill existing rows in batches.
  3. **Contract**: Add \`NOT NULL\` / drop old column once all old replicas are gone.
- **Query Tuning with \`EXPLAIN (ANALYZE, BUFFERS)\`**: Watch for \`Seq Scan\` on large tables, high \`actual rows\` vs \`planned rows\` (run \`ANALYZE\`), and **N+1 queries** (replace loop queries with \`JOIN\` or \`WHERE id = ANY($1)\`).
- **Redis Caching Strategies**:
  - **Cache-Aside (Lazy Loading)**: Read Redis -> on miss, query Postgres -> \`SET key val EX 60\` (add random jitter to avoid mass expiration) -> \`DEL key\` on write.
  - **Cache Stampede Mitigation**: Use singleflight/mutex lock so only 1 request rebuilds an expired hot key while others wait.
- **Full-Text Search**: PostgreSQL **\`tsvector\` + \`tsquery\` + \`GIN\` index** handles stemming, ranking (\`ts_rank\`), and phrase matching natively inside ACID transactions. Move to **Elasticsearch/OpenSearch** only when you need multi-tenant faceted aggregations, typo-tolerance at massive scale, or vector+BM25 hybrid search.
GFG Reference: [Redis Cache](https://www.geeksforgeeks.org/redis-cache/) | [PostgreSQL Full-Text Search](https://www.geeksforgeeks.org/postgresql-full-text-search/)`,

  BE3: `## GeeksforGeeks Comprehensive Notes: Background Systems & Architecture

### 1. Job Queues, Webhooks, Event-Driven Systems & Message Brokers
- **Background Job Queues**: Decouple slow/flaky I/O (transactional emails, PDF generation, video transcoding, billing sync) from the HTTP request path.
  - **Retries**: Use **exponential backoff with jitter** (\`2^attempt * baseMs + random\`) so recovering downstream services aren't slammed simultaneously.
  - **Dead Letter Queue (DLQ)**: After $N$ failed attempts, move poison messages to a DLQ for inspection and manual replay without blocking healthy jobs.
- **Webhooks**: Verify cryptographic HMAC signatures (\`X-Signature-256\` using constant-time \`timingSafeEqual\`), return \`200 OK\` quickly, and deduplicate by \`event.id\` with a \`UNIQUE\` DB constraint (**at-least-once delivery** means duplicates WILL happen).
- **Transactional Outbox Pattern**: When you must update Postgres AND publish an event to Kafka/SQS, write both the domain row and an \`outbox_events\` row inside **one ACID transaction**, then have a relay worker publish and mark them sent.

| Message Broker | Architecture | Retention & Replay | Ordering | Best For |
| --- | --- | --- | --- | --- |
| **Apache Kafka** | Distributed append-only commit log | Days/weeks on disk; **full replay** via consumer offsets | Per partition | High-throughput event streaming, audit logs, CDC |
| **RabbitMQ** | Smart broker (AMQP exchanges & bindings) | Deleted upon consumer ACK | Per queue (single consumer) | Complex routing, priority queues, RPC |
| **AWS SQS** | Managed distributed queue | Deleted upon \`DeleteMessage\` | FIFO queues only | Serverless/cloud background task queues |

GFG Reference: [Message Queues in System Design](https://www.geeksforgeeks.org/message-queues-system-design/) | [Apache Kafka](https://www.geeksforgeeks.org/apache-kafka/)

### 2. File Uploads & Object Storage
Never buffer large user uploads through your API server RAM. Instead:
1. Client requests an upload intent (\`POST /api/uploads/presign\` with filename, size, MIME).
2. Server validates auth/quota and generates a short-lived **Presigned S3/R2 PUT URL** with signed \`Content-Length\` and \`Content-Type\` conditions.
3. Client uploads directly to Object Storage; server verifies completion and stores the object key.

### 3. Monolith vs. Microservices, Scaling & Sharding
- **Modular Monolith First**: One deployable unit with strict internal module boundaries and a single ACID Postgres DB. Microservices introduce network latency, distributed tracing, eventual consistency, and deployment overhead—adopt them only when independent scaling or org boundaries demand it.
- **Horizontal Scaling**: Keep API servers **stateless** (sessions in Redis/DB, files in S3) behind a load balancer. Scale reads with **Read Replicas**; scale writes with **Sharding** (partitioning rows across DB instances by \`tenant_id\` or **Consistent Hashing** to minimize key movement when nodes scale).
GFG Reference: [Monolithic vs Microservices](https://www.geeksforgeeks.org/monolithic-vs-microservices-architecture/) | [Database Sharding](https://www.geeksforgeeks.org/what-is-database-sharding/)`,

  OPS1: `## GeeksforGeeks Comprehensive Notes: Linux, Docker & CI/CD

### 1. Linux Daily Usage, Shell Scripting, Permissions & systemd
- **File Permissions (\`chmod\` / \`chown\`)**: Three scopes (**User**, **Group**, **Others**), three bits (**Read=4**, **Write=2**, **Execute=1**). E.g. \`chmod 600 ~/.ssh/id_ed25519\` (owner read/write only), \`chmod 755 deploy.sh\`.
- **Essential Diagnostics**:
  - \`ps aux | grep node\` / \`htop\` — inspect CPU & memory per process.
  - \`ss -tulpn\` — list listening TCP/UDP sockets and owning PIDs.
  - \`df -h\` (disk usage), \`du -sh *\` (folder sizes), \`free -m\` (RAM & swap).
  - \`journalctl -u api.service -f\` — tail live \`systemd\` service logs.
- **Defensive Bash Scripting**: Always begin scripts with \`set -euo pipefail\` (\`-e\` exit on error, \`-u\` error on unset variable, \`-o pipefail\` catch failed commands inside pipes) and quote variables (\`"$VAR"\`).
- **systemd Units**: Manage production daemons with \`Restart=always\`, \`RestartSec=5\`, \`User=appuser\`, and \`EnvironmentFile=/etc/app.env\`.
GFG Reference: [Linux Commands](https://www.geeksforgeeks.org/linux-commands/) | [Shell Scripting](https://www.geeksforgeeks.org/introduction-linux-shell-shell-scripting/)

### 2. Docker, Dockerfile Best Practices & Docker Compose
Containers package an app and its dependencies using Linux **Namespaces** (process/network/filesystem isolation) and **cgroups** (CPU/RAM limits), sharing the host kernel for near-native speed.
- **Image Layers & Caching**: Each \`RUN\`, \`COPY\`, \`ADD\` creates a cached immutable layer. Copy \`package.json\` + lockfile and run \`pnpm install --frozen-lockfile\` **before** \`COPY . .\` so code edits don't re-download dependencies.
- **Multi-Stage Builds & Security**: Build in a \`builder\` stage, copy only compiled output into a slim \`alpine\`/\`distroless\` \`runner\` stage, exclude secrets via \`.dockerignore\`, and run as non-root \`USER node\`.
- **Docker Compose**: Orchestrate multi-container dev/staging stacks with \`healthcheck\` (\`pg_isready\`) and \`depends_on: { db: { condition: service_healthy } }\`.
GFG Reference: [Docker Tutorial](https://www.geeksforgeeks.org/docker-tutorial/)

### 3. CI/CD Pipelines & Deployment Strategies
Order CI gates from fastest to slowest: **Lint -> Typecheck -> Unit/Integration Tests -> Build -> E2E -> Deploy**.

| Strategy | How It Works | Rollback | Trade-Off |
| --- | --- | --- | --- |
| **Rolling Update** | Replaces instances in batches | Re-deploy previous version | Old & new versions run simultaneously (requires backward-compatible DB migrations) |
| **Blue-Green** | Two identical prod environments; LB flips 100% traffic | **Instant** (flip LB back) | 2× compute cost during switch |
| **Canary** | Routes 1–5% traffic to new release; monitors error rate before ramping | Fast (drain canary) | Requires automated metrics/error-rate monitoring |
| **Feature Flags** | Runtime \`if (flagEnabled)\` decoupling deploy from release | **Instant** (toggle flag off) | Must clean up stale flags |

GFG Reference: [CI/CD Pipelines](https://www.geeksforgeeks.org/what-is-ci-cd/) | [Blue-Green Deployment](https://www.geeksforgeeks.org/blue-green-deployment/)`,

  OPS2: `## GeeksforGeeks Comprehensive Notes: Cloud, Observability & Infrastructure

### 1. Cloud Fundamentals (IAM, VPC, Compute/Storage) & Cost Awareness
- **IAM (Identity & Access Management)**: Follow **Principle of Least Privilege**. Attach short-lived IAM Roles to compute instances/containers instead of embedding long-lived access keys.
- **VPC Networking**: Place public load balancers in **Public Subnets** (with Internet Gateway) and databases/workers in **Private Subnets** (with NAT Gateway for outbound updates, Security Groups allowing DB port 5432 *only* from the app security group).
- **Compute & Storage**: Stateless containers/VMs (EC2/Cloud Run/ECS) + Managed Postgres (RDS/Cloud SQL) + Object Storage (S3/GCS).
- **Cost Awareness**: Set billing alerts, cap auto-scaling max replicas, delete unattached EBS volumes/snapshots, and configure S3 lifecycle rules to expire temp uploads.
GFG Reference: [AWS Fundamentals](https://www.geeksforgeeks.org/amazon-web-services-aws/)

### 2. Observability (Logs, Metrics, Traces, Alerting & SLOs)
- **Logs**: Structured JSON events with \`requestId\`, \`userId\`, \`latencyMs\`, and \`error\`—searchable in Loki/CloudWatch/Datadog.
- **Metrics**: Low-overhead numeric time-series (**RED Method**: **R**ate of requests, **E**rror rate, **D**uration percentiles p50/p95/p99) scraped by Prometheus and visualized in Grafana.
- **Distributed Tracing**: OpenTelemetry propagates a \`traceparent\` header across HTTP/queues so you can view a waterfall of every DB query and RPC call in a slow request.
- **SLIs, SLOs & Error Budgets**:
  - **SLI**: Actual measured indicator (e.g., \`99.96%\` non-5xx responses).
  - **SLO**: Reliability target (e.g., \`99.9%\` over 30 days = **43.2 minutes** error budget/month).
  - **Alerting**: Page on-call engineers on **SLO burn-rate / user-facing symptoms**, not transient CPU spikes.
GFG Reference: [Monitoring & Logging in DevOps](https://www.geeksforgeeks.org/monitoring-and-logging-in-devops/)

### 3. Nginx, Terraform (IaC), Kubernetes & Secrets Management
- **Nginx Reverse Proxy**: Terminates TLS, compresses responses (gzip/brotli), buffers slow clients, enforces \`limit_req\` rate limits, and forwards \`X-Forwarded-For\` / \`X-Real-IP\`.
- **Terraform (Infrastructure as Code)**: Declarative HCL (\`terraform plan\` -> \`terraform apply\`) stored in Git. Always use **remote state with locking** (e.g., S3 + DynamoDB) so teammates never corrupt shared state.
- **Kubernetes Basics**:
  - **Pod**: Smallest deployable unit (1+ containers sharing network/IP). Ephemeral!
  - **Deployment**: Manages ReplicaSets, rolling updates, \`resources.requests/limits\`, \`readinessProbe\` (traffic routing), and \`livenessProbe\` (restart deadlocked container).
  - **Service**: Stable virtual IP & DNS name load-balancing across healthy Pods.
- **Secrets Management**: Store secrets in AWS Secrets Manager / GCP Secret Manager / HashiCorp Vault and inject via runtime env/volumes—never commit \`.env\` to Git.
GFG Reference: [Kubernetes Architecture](https://www.geeksforgeeks.org/kubernetes-architecture/) | [Terraform](https://www.geeksforgeeks.org/what-is-terraform/)`,

  SEC1: `## GeeksforGeeks Comprehensive Notes: Mandatory Security

### 1. OWASP Top 10 & Core Attack Vectors (Injection, CSRF, SSRF, IDOR)
| Attack | Root Cause | Concrete Defense |
| --- | --- | --- |
| **Broken Access Control / IDOR** | Trusting client-supplied \`userId\` or skipping ownership checks | Derive \`userId\` from verified server session; scope every query with \`WHERE id = $1 AND user_id = $2\` |
| **SQL / Command Injection** | String-concatenating untrusted input into SQL or shell commands | **Parameterized queries** (prepared statements) and \`execFile\` (arg array) instead of \`exec\` |
| **XSS (Cross-Site Scripting)** | Rendering unescaped user HTML/JS | Auto-escape templates, \`HttpOnly\` cookies, and strict **CSP** (\`script-src 'self' 'nonce-...'\`) |
| **CSRF (Cross-Site Request Forgery)** | Browser auto-sends cookies on cross-origin form/fetch writes | \`SameSite=Lax\` (or \`Strict\`) cookies + unpredictable anti-CSRF tokens on mutations |
| **SSRF (Server-Side Request Forgery)** | Server fetches arbitrary user-supplied URLs | Allowlist schemes (\`https:\`) & domains, resolve DNS, and **block RFC1918/loopback/link-local (\`169.254.169.254\`) IPs** |

GFG Reference: [OWASP Top 10](https://www.geeksforgeeks.org/owasp-top-10-vulnerabilities/) | [SQL Injection](https://www.geeksforgeeks.org/sql-injection/) | [CSRF](https://www.geeksforgeeks.org/cross-site-request-forgery-csrf/) | [SSRF](https://www.geeksforgeeks.org/server-side-request-forgery-ssrf/)

### 2. Threat Modeling (STRIDE) & Secure Coding
Run **STRIDE** during design before writing code:
- **S**poofing (fake identity -> strong auth, MFA, signed tokens)
- **T**ampering (modified payloads -> TLS, HMAC signatures, DB constraints)
- **R**epudiation (denying actions -> immutable audit logs)
- **I**nformation Disclosure (data leaks -> encryption at rest/transit, no stack traces in errors)
- **D**enial of Service (resource exhaustion -> rate limiting, payload size caps, query timeouts)
- **E**levation of Privilege (user acting as admin -> RBAC/ABAC on every endpoint)

### 3. TLS, HSTS, Key Management, Supply Chain & Audit Logs
- **TLS & HSTS**: Use TLS 1.2/1.3 everywhere and send \`Strict-Transport-Security: max-age=31536000; includeSubDomains\` so browsers refuse plaintext HTTP downgrade attacks.
- **Key Management**: Rotate JWT/HMAC/API keys periodically, store in KMS/Vault, and never log \`Authorization\` headers or passwords.
- **Dependency & Supply-Chain Scanning**: Commit frozen lockfiles (\`pnpm-lock.yaml\`), run \`pnpm audit\` / Dependabot / Trivy in CI, and verify container base image digests.
- **Least Privilege & Audit Logs**: App DB users shouldn't have \`DROP DATABASE\` or superuser privileges. Record \`(actorId, action, targetType, targetId, ip, timestamp)\` on all security-sensitive mutations.`,

  PROD1: `## GeeksforGeeks & Production Engineering Comprehensive Notes

### 1. Debugging Production Bugs & Handling Outages
Production failures rarely reproduce cleanly on \`localhost\`. Follow a disciplined triage loop:
1. **Mitigate Customer Impact First**: If an outage starts right after a deploy, **roll back** or **toggle off the feature flag** immediately. Do not debug live in production while users are down.
2. **Correlate Signals**: Start from the failing HTTP \`500\`/\`504\` metric spike -> filter structured logs by \`status >= 500\` and \`requestId\` -> inspect the distributed trace / slow SQL query.
3. **Reproduce Safely**: Capture anonymized request payload/state and write a failing regression test before shipping the permanent fix.

### 2. Incident Response & Blameless Postmortems
- **Incident Roles**: **Incident Commander** (coordinates response & decisions), **Ops/Engineering Lead** (investigates & applies mitigations), **Comms Lead** (updates status page & stakeholders).
- **Blameless Postmortem**: Rooted in the principle that *humans make mistakes when systems lack guardrails*. Never blame an engineer; fix the missing CI check, missing alert, or unsafe default.
  - Required sections: **Summary & Severity**, **Customer Impact**, **Minute-by-Minute Timeline**, **Root Cause (5 Whys)**, **What Went Well / Poorly**, and **Tracked Action Items with Owners & Due Dates**.

### 3. Architecture Decision Records (ADRs), Documentation & Reading Large Codebases
- **ADRs**: Short, versioned Markdown files (\`docs/adr/0001-use-postgres.md\`) capturing: **Status** (Proposed/Accepted/Superseded), **Context** (constraints & problem), **Decision**, **Alternatives Considered**, and **Consequences/Trade-offs**.
- **Reading Large Codebases**: Don't read files top-to-bottom. Pick **one vertical user flow** (e.g., \`POST /api/orders\`), trace from HTTP router -> validation middleware -> service -> DB query -> response, and read the integration tests to see real invariants and edge cases.
GFG Reference: [Software Documentation](https://www.geeksforgeeks.org/software-engineering-documentation/)

### 4. Profiling, Load Testing & Code Review Collaboration
- **Load Testing (k6 / Artillery / autocannon)**: Test realistic concurrency against staging before launch. Track **p50, p95, and p99** latency—averages mask tail-latency spikes caused by DB connection pool exhaustion, lock contention, or GC pauses.
- **CPU & Memory Profiling**: Use \`node --prof\` / Chrome DevTools Flamegraphs / \`pprof\` to locate hot loops and unexpected heap allocations.
- **Code Review Culture**: Keep PRs small (< 400 lines) with clear test evidence. Reviewers verify correctness, edge cases, security (auth/validation/SQLi), and readability—nitpicks are labeled \`nit:\` and never block urgent fixes.
GFG Reference: [Load Testing in Software Testing](https://www.geeksforgeeks.org/load-testing-in-software-testing/)`,
} as const;

