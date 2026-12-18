export type CompanyTier = "Big Tech" | "AI-First" | "FinTech & Infra" | "General";

export type TargetRole =
  | "Full-Stack Engineer"
  | "Backend Engineer"
  | "Frontend Engineer"
  | "System Design"
  | "DevOps & Cloud"
  | "AI Engineer";

export interface PrepQuestion {
  id: string;
  topic: string;
  difficulty: "Junior" | "Mid" | "Senior";
  question: string;
  answer: string;
  tradeoff: string;
}

export interface PrepRound {
  id: string;
  title: string;
  timing: string;
  tutorial: string;
  questions: PrepQuestion[];
}

export interface CompanyPrepTrack {
  id: string;
  name: string;
  shortCode: string;
  tier: CompanyTier;
  roles: TargetRole[];
  summary: string;
  resumeProjects: string[];
  rounds: PrepRound[];
  faqs: Array<{ q: string; a: string }>;
}

const SHARED_CORE_QUESTIONS: PrepQuestion[] = [
  {
    id: "core-1",
    topic: "CS Core & Concurrency",
    difficulty: "Junior",
    question: "What is the difference between a process and a thread, and when do you use each?",
    answer:
      "A process has its own isolated virtual memory space, file descriptors, and OS resources. A thread executes inside a process and shares its heap/memory with sibling threads while keeping its own stack and registers.",
    tradeoff:
      "Processes give fault isolation and crash safety at higher memory/IPC overhead; threads give fast shared-memory communication at the risk of race conditions and deadlocks.",
  },
  {
    id: "core-2",
    topic: "Networking & HTTP",
    difficulty: "Mid",
    question: "Walk through everything that happens when a user types a URL and presses Enter.",
    answer:
      "DNS resolves the domain to an IP -> TCP 3-way handshake + TLS 1.3 handshake -> HTTP request/response -> Browser parses HTML to DOM and CSS to CSSOM -> builds Render Tree -> computes Layout -> Paints & Composites.",
    tradeoff:
      "Render-blocking scripts pause HTML parsing; using `defer` or streaming SSR improves Time to First Byte and Largest Contentful Paint.",
  },
  {
    id: "core-3",
    topic: "Databases & SQL",
    difficulty: "Mid",
    question: "How does a B-Tree index speed up queries, and when does an index hurt performance?",
    answer:
      "A B-Tree keeps sorted keys in balanced pages for O(log n) lookups and fast range scans (`WHERE created_at > ...`). However, every INSERT, UPDATE, and DELETE must also update each index on that table.",
    tradeoff:
      "Over-indexing slows write-heavy tables and increases storage/VACUUM work; always verify with `EXPLAIN ANALYZE` before adding indexes.",
  },
  {
    id: "core-4",
    topic: "Security & Auth",
    difficulty: "Junior",
    question: "Compare stateful Sessions vs. stateless JWTs, and how to defend against XSS and CSRF.",
    answer:
      "Sessions store an opaque ID in an `httpOnly` cookie pointing to Redis/DB state—allowing instant revocation. JWTs encode signed claims for stateless verification. Defend against XSS with output escaping + strict CSP, and CSRF with `SameSite=Lax/Strict` cookies.",
    tradeoff:
      "Pure JWTs cannot be revoked before expiry without a deny-list; short-lived access tokens + revocable refresh tokens combine both strengths.",
  },
  {
    id: "core-5",
    topic: "SQL Window Functions",
    difficulty: "Mid",
    question: "Write a SQL query to find the Top 3 highest-paid employees per department.",
    answer:
      "Use `DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk` inside a CTE, then filter `WHERE rnk <= 3`. `DENSE_RANK` handles ties without skipping ranks.",
    tradeoff:
      "`ROW_NUMBER()` picks arbitrarily on ties, whereas `DENSE_RANK()` includes tied top earners; index `(department_id, salary DESC)` for speed.",
  },
  {
    id: "core-6",
    topic: "Backend Reliability",
    difficulty: "Senior",
    question: "How do you diagnose and fix an N+1 query bottleneck in a REST or GraphQL API?",
    answer:
      "Enable query logging / `EXPLAIN ANALYZE` to spot repeated `SELECT ... WHERE id = ?` loops. Fix by eager loading (`include` / SQL `JOIN`), batching (`WHERE id IN (...)`), or DataLoader per-request batching.",
    tradeoff:
      "Deep nested `JOIN`s can multiply row counts; two batched queries (`parents` + `children WHERE parent_id IN (...)`) often scale more predictably.",
  },
];

export const COMPANY_PREP_TRACKS: CompanyPrepTrack[] = [
  {
    id: "amazon",
    name: "Amazon",
    shortCode: "AMZN",
    tier: "Big Tech",
    roles: ["Backend Engineer", "Full-Stack Engineer", "System Design", "DevOps & Cloud"],
    summary:
      "Amazon loops combine Leadership Principles (scored in every round by a Bar Raiser) with practical OOP/coding, SQL & data modeling, and resilient AWS-style distributed architecture.",
    resumeProjects: [
      "Event-driven order/webhook pipeline with idempotency keys, exponential backoff, and dead-letter queues",
      "Containerized multi-service app with CI/CD, health probes, and structured JSON logging",
      "High-throughput PostgreSQL analytics/dashboard using window functions and composite indexes",
    ],
    rounds: [
      {
        id: "amzn-r1",
        title: "1. Recruiter Screen, Leadership Principles & Bar Raiser",
        timing: "30–45 min screen + LP questions embedded in EVERY round + dedicated Bar Raiser",
        tutorial:
          "Leadership Principles are weighted equally with coding at Amazon. Prepare 6–8 concrete STAR stories (Situation, Task, Action, Result with real numbers) covering Customer Obsession, Ownership, Disagree & Commit, Dive Deep, and Bias for Action. The Bar Raiser comes from outside the hiring team and will ask fast, multi-layer follow-ups ('What did YOU personally build? What metric moved?').",
        questions: [
          {
            id: "amzn-lp-1",
            topic: "Customer Obsession",
            difficulty: "Junior",
            question: "Tell me about a time you simplified a complex workflow or made something noticeably easier for users.",
            answer:
              "Structure with STAR: explain the user friction (e.g., high drop-off on a multi-step form or slow page load), your personal investigation, the simplification you shipped, and the measurable before/after outcome (e.g., completion rate +28%, latency -60%).",
            tradeoff:
              "Highlight what complexity you absorbed in backend code so the user interface stayed effortless.",
          },
          {
            id: "amzn-lp-2",
            topic: "Ownership & Failure",
            difficulty: "Mid",
            question: "Tell me about a project or deployment that failed or caused an incident. How did you handle it?",
            answer:
              "Own the root cause directly without blaming teammates. Walk through detection, immediate mitigation (rollback/feature flag), blameless postmortem, and the automated guardrail (test, CI check, alert) you added so it could never recur.",
            tradeoff:
              "Interviewers look for accountability and systemic fixes rather than perfection.",
          },
          {
            id: "amzn-lp-3",
            topic: "Bias for Action",
            difficulty: "Mid",
            question: "Describe a time you had to make a technical decision with incomplete or ambiguous data.",
            answer:
              "Explain how you separated reversible ('two-way door') decisions from irreversible ones, ran a quick prototype or canary to gather signal, and documented the assumptions.",
            tradeoff:
              "Moving fast on a reversible choice beats waiting weeks for 100% certainty.",
          },
          {
            id: "amzn-lp-4",
            topic: "Disagree & Commit",
            difficulty: "Senior",
            question: "Tell me about a time you strongly disagreed with a teammate or manager on architecture.",
            answer:
              "Show how you brought benchmarks, cost estimates, or failure-mode analysis to the discussion, listened to their constraints, and—once the team decided—committed fully to making the chosen approach succeed.",
            tradeoff:
              "Data and customer impact resolve technical disagreements faster than opinion.",
          },
        ],
      },
      {
        id: "amzn-r2",
        title: "2. Coding, OOP & SQL / Data Manipulation",
        timing: "55–60 min (clean modular code + complexity analysis)",
        tutorial:
          "Expect LeetCode Easy-to-Medium problems (trees, BFS/DFS, hash maps, sliding window, intervals) or clean OOP design (parking lot, LRU cache, rate limiter), plus SQL window functions (`RANK`, `LAG`, `SUM OVER`) on data/backend-heavy teams. Always clarify constraints, state time/space Big-O before coding, and walk through edge cases.",
        questions: [
          {
            id: "amzn-code-1",
            topic: "Graphs & BFS/DFS",
            difficulty: "Mid",
            question: "Number of Islands / Connected Components in a 2D Grid.",
            answer:
              "Iterate over every cell; when you see `'1'`, increment `count` and run DFS or BFS to mark all 4-directionally connected `'1'`s as visited (`'0'`). Time: O(R × C), Space: O(R × C) worst-case recursion/queue.",
            tradeoff:
              "Iterative BFS avoids call-stack overflow on huge grids compared to recursive DFS.",
          },
          {
            id: "amzn-code-2",
            topic: "OOP & Data Structures",
            difficulty: "Mid",
            question: "Design an LRU Cache with O(1) `get` and `put`.",
            answer:
              "Pair a HashMap (`key -> node`) with a Doubly Linked List. On `get` or `put`, move the node to the head; when capacity is exceeded, remove the tail node and delete its key from the map.",
            tradeoff:
              "O(1) time per operation at the cost of two pointer fields per cached entry.",
          },
          ...SHARED_CORE_QUESTIONS.slice(2, 6),
        ],
      },
      {
        id: "amzn-r3",
        title: "3. Resilient APIs & Distributed System Design",
        timing: "45–60 min open-ended architecture design",
        tutorial:
          "Start by clarifying scale (QPS, read/write ratio, payload size, SLA). Sketch the high-level API + data model first, then dive into bottlenecks: idempotency, caching, message queues, dead-letter queues, and observability. Always explain *why* you chose each component.",
        questions: [
          {
            id: "amzn-sys-1",
            topic: "Idempotency & Payments",
            difficulty: "Mid",
            question: "How do you prevent duplicate charges or side effects when retrying failed API/webhook calls?",
            answer:
              "Require an `Idempotency-Key` header stored in a unique DB index. Wrap state mutation + key insertion in a single ACID transaction so retries return the original stored outcome.",
            tradeoff:
              "Requires TTL cleanup on idempotency records, but guarantees at-most-once business execution.",
          },
          {
            id: "amzn-sys-2",
            topic: "Async Queues",
            difficulty: "Senior",
            question: "Design a distributed job queue with retries, exponential backoff, and dead-letter handling.",
            answer:
              "Producers enqueue messages into partitioned queues (SQS/Kafka). Workers lease jobs with visibility timeouts, retry transient errors with exponential backoff + jitter, and route poison messages to a DLQ after N attempts.",
            tradeoff:
              "At-least-once delivery is simple and durable, so downstream consumers must be idempotent.",
          },
          {
            id: "amzn-sys-3",
            topic: "Rate Limiting",
            difficulty: "Senior",
            question: "Design a distributed rate limiter for an e-commerce API.",
            answer:
              "Use a Token Bucket or Sliding Window Counter in Redis keyed by `userId` or API key using an atomic Lua script (`INCR` + `EXPIRE`), returning `429 Too Many Requests` with `Retry-After`.",
            tradeoff:
              "Centralized Redis adds ~1ms latency per check; local in-memory buckets are faster but drift across horizontally scaled instances.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How does the Amazon Bar Raiser round work?",
        a: "The Bar Raiser is a trained interviewer from another team with veto power who ensures candidates raise the long-term engineering and Leadership Principles bar.",
      },
      {
        q: "Which Leadership Principles come up most for engineers?",
        a: "Customer Obsession, Ownership, Dive Deep, Bias for Action, Invent and Simplify, and Disagree & Commit.",
      },
    ],
  },
  {
    id: "google",
    name: "Google",
    shortCode: "GOOG",
    tier: "Big Tech",
    roles: ["Full-Stack Engineer", "Backend Engineer", "Frontend Engineer", "System Design"],
    summary:
      "Google loops test algorithmic fluency without hints, browser & networking internals, clean modular code, and global-scale distributed system design.",
    resumeProjects: [
      "Real-time collaborative editor or WebSocket canvas with conflict resolution",
      "High-throughput URL shortener / rate-limited API benchmarked with load tests",
    ],
    rounds: [
      {
        id: "goog-r1",
        title: "1. Algorithmic Coding & Complexity",
        timing: "45 min phone screen + 2–3 onsite coding rounds",
        tutorial:
          "Google interviewers care deeply about clean code structure, edge-case testing, and exact time/space complexity. Think out loud, start with a clear brute-force baseline if needed, then optimize with hash maps, two pointers, heaps, or BFS/DFS.",
        questions: [
          ...SHARED_CORE_QUESTIONS.slice(0, 3),
          {
            id: "goog-c-1",
            topic: "Sliding Window",
            difficulty: "Mid",
            question: "Find the length of the longest substring without repeating characters.",
            answer:
              "Maintain a sliding window `[left, right]` and a Map of `char -> lastSeenIndex`. When a duplicate is inside the window (`last >= left`), jump `left = last + 1`. Update `maxLen` at each step in O(n) time, O(min(n, charset)) space.",
            tradeoff:
              "Jumping `left` directly via a Map avoids the inner `while` loop shrinks.",
          },
        ],
      },
      {
        id: "goog-r2",
        title: "2. Web, Frontend & Global System Design",
        timing: "45–60 min",
        tutorial:
          "For Full-Stack/Frontend, expect deep questions on the Critical Rendering Path, LCP/CLS, caching, and WebSockets. For Backend/System Design, be ready to shard databases, design globally cached reads, and handle hot keys.",
        questions: [
          {
            id: "goog-s-1",
            topic: "Browser Performance",
            difficulty: "Mid",
            question: "How does the Critical Rendering Path work, and how do you optimize LCP and CLS?",
            answer:
              "HTML -> DOM, CSS -> CSSOM -> Render Tree -> Layout -> Paint -> Composite. Optimize LCP with SSR/streaming, preloading hero assets, and deferring non-critical JS; prevent CLS by reserving explicit aspect-ratio/dimensions on media.",
            tradeoff:
              "Inlining critical CSS speeds up first paint but reduces cross-page cache reuse.",
          },
          {
            id: "goog-s-2",
            topic: "Distributed Systems",
            difficulty: "Senior",
            question: "Design a globally distributed URL shortener handling 100k writes/sec.",
            answer:
              "Allocate collision-free ID ranges (Snowflake or ZooKeeper/etcd counter blocks) encoded in base62, write to partitioned storage, cache hot redirects in Redis + CDN edge, and stream click analytics via Kafka.",
            tradeoff:
              "Pre-allocated ID blocks avoid central DB bottlenecks at the cost of non-sequential short codes.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Google allow choosing your own programming language?",
        a: "Yes—TypeScript/JavaScript, Python, Go, Java, or C++ are all fine as long as you write idiomatic, bug-free code.",
      },
    ],
  },
  {
    id: "meta",
    name: "Meta",
    shortCode: "META",
    tier: "Big Tech",
    roles: ["Frontend Engineer", "Full-Stack Engineer", "System Design"],
    summary:
      "Meta coding rounds expect 2 clean solutions in 45 minutes, while product architecture rounds probe React state, optimistic UI, and real-time feed scaling.",
    resumeProjects: [
      "Real-time social feed or Kanban board with optimistic UI updates and caching",
      "Accessible, keyboard-navigable design system or rich-text/canvas app",
    ],
    rounds: [
      {
        id: "meta-r1",
        title: "1. Fast-Paced Coding & Frontend Architecture",
        timing: "45 min (usually 2 problems) + Product Architecture",
        tutorial:
          "Speed and accuracy matter at Meta. Practice writing clean code without an IDE autocomplete, then dry-run your code line by line with a small test case before saying 'I'm done'.",
        questions: [
          {
            id: "meta-q-1",
            topic: "Frontend & React",
            difficulty: "Mid",
            question: "How do you implement optimistic UI updates safely without leaving stale state on error?",
            answer:
              "Cancel in-flight refetches, snapshot previous cache state, apply the optimistic update immediately, send the mutation, and roll back to the snapshot on error (or invalidate on settle).",
            tradeoff:
              "Delivers instant UI responsiveness, but concurrent edits to the same item need careful query cancellation.",
          },
          {
            id: "meta-q-2",
            topic: "System Design",
            difficulty: "Senior",
            question: "Design a real-time social newsfeed (fan-out on write vs. fan-out on read).",
            answer:
              "Use hybrid fan-out: push posts to followers' Redis timelines on write for normal users, and merge celebrity posts on read to avoid writing to millions of timelines.",
            tradeoff:
              "Balances read latency and write amplification at the cost of feed-merging logic.",
          },
          ...SHARED_CORE_QUESTIONS.slice(0, 2),
        ],
      },
    ],
    faqs: [
      {
        q: "What is tested in Meta's Frontend Product Architecture round?",
        a: "Component boundaries, state normalization, pagination/virtualization, optimistic updates, accessibility, and caching.",
      },
    ],
  },
  {
    id: "stripe",
    name: "Stripe",
    shortCode: "STRP",
    tier: "FinTech & Infra",
    roles: ["Backend Engineer", "Full-Stack Engineer", "System Design"],
    summary:
      "Stripe interviews test real-world engineering instead of trick puzzles: debugging a real codebase, integrating live APIs, ACID transactions, and webhook security.",
    resumeProjects: [
      "Multi-tenant SaaS with Stripe webhooks, HMAC verification, and double-entry ledger tables",
      "REST API with strict schema validation, structured logging, and integration tests",
    ],
    rounds: [
      {
        id: "strp-r1",
        title: "1. Bug Hunt, Integration & Ledger Design",
        timing: "60 min practical coding + 60 min bug hunt + 60 min architecture",
        tutorial:
          "Unlike LeetCode-heavy companies, Stripe lets you run tests locally in your own editor. Focus on clean, readable code, defensive edge-case checks, clear error messages, and rock-solid ACID database reasoning.",
        questions: [
          {
            id: "strp-q-1",
            topic: "Databases & ACID",
            difficulty: "Senior",
            question: "How do you prevent double-spending or race conditions in a wallet/ledger transfer?",
            answer:
              "Wrap debit, credit, and immutable ledger insert inside an ACID transaction using row-level locks (`SELECT ... FOR UPDATE`) acquired in deterministic ID order to avoid deadlocks.",
            tradeoff:
              "Row locks serialize hot accounts; ultra-high-throughput systems use append-only ledger rows with async balance snapshots.",
          },
          {
            id: "strp-q-2",
            topic: "Security & Webhooks",
            difficulty: "Mid",
            question: "How do you verify incoming webhook signatures and guard against replay attacks?",
            answer:
              "Compute HMAC-SHA256 over `timestamp + '.' + rawBody`, compare with `crypto.timingSafeEqual`, and reject timestamps older than ~5 minutes.",
            tradeoff:
              "Requires reading the raw request body before JSON parsing alters whitespace.",
          },
          ...SHARED_CORE_QUESTIONS.slice(2, 6),
        ],
      },
    ],
    faqs: [
      {
        q: "Does Stripe ask LeetCode Hard algorithms?",
        a: "Rarely—Stripe focuses on practical parsing, debugging real repos, API integration, and reliable backend/database design.",
      },
    ],
  },
  {
    id: "vercel",
    name: "Vercel",
    shortCode: "VRCL",
    tier: "FinTech & Infra",
    roles: ["Full-Stack Engineer", "Frontend Engineer", "DevOps & Cloud"],
    summary:
      "Vercel probes Next.js App Router internals, Edge/CDN caching, streaming SSR, build pipelines, and developer experience.",
    resumeProjects: [
      "Next.js App Router platform with streaming SSR, cache revalidation, and PostgreSQL",
      "CI/CD preview-deployment workflow or edge-cached API gateway",
    ],
    rounds: [
      {
        id: "vrcl-r1",
        title: "1. Next.js, Edge Caching & DX Architecture",
        timing: "45–60 min",
        tutorial:
          "Know the exact boundary between Server Components and Client Components, how `Cache-Control` headers (`s-maxage`, `stale-while-revalidate`) behave at CDN edges, and how streaming reduces Time to First Byte.",
        questions: [
          {
            id: "vrcl-q-1",
            topic: "Next.js & Rendering",
            difficulty: "Mid",
            question: "Compare CSR, SSR, SSG, and Streaming RSC—when do you choose each?",
            answer:
              "SSG for static docs/marketing, SSR/Streaming RSC for personalized or dynamic data with fast TTFB, and CSR for local interactive tools.",
            tradeoff:
              "Streaming RSC shrinks client JS bundles and avoids request waterfalls, while SSG minimizes origin compute.",
          },
          {
            id: "vrcl-q-2",
            topic: "CDN & Caching",
            difficulty: "Mid",
            question: "Explain `Cache-Control: s-maxage=60, stale-while-revalidate=300`.",
            answer:
              "CDNs serve the cached response as fresh for 60s; between 60s and 360s, the CDN serves the stale copy immediately while revalidating asynchronously in the background.",
            tradeoff:
              "Absorbs traffic spikes with near-zero p99 latency at the cost of brief eventual consistency.",
          },
          ...SHARED_CORE_QUESTIONS.slice(1, 4),
        ],
      },
    ],
    faqs: [
      {
        q: "What should I review before a Vercel interview?",
        a: "HTTP caching headers, Next.js App Router rendering & caching, TypeScript ergonomics, and debugging build/runtime issues.",
      },
    ],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    shortCode: "ANTH",
    tier: "AI-First",
    roles: ["AI Engineer", "Backend Engineer", "Full-Stack Engineer", "System Design"],
    summary:
      "Anthropic weighs clean modular code, concurrency, streaming APIs, tool-use reliability, and practical AI systems engineering.",
    resumeProjects: [
      "Streaming AI assistant with tool-calling, citations, and structured output validation",
      "Evaluation harness comparing prompt/retrieval accuracy, cost, and latency",
    ],
    rounds: [
      {
        id: "anth-r1",
        title: "1. Modular Coding, Streaming & AI Systems",
        timing: "60 min coding + 60 min AI systems design",
        tutorial:
          "Focus on clean, well-typed modular functions, proper async concurrency & backpressure handling, and practical reliability patterns around LLM APIs (SSE streaming, retries with jitter, structured validation, and evals).",
        questions: [
          {
            id: "anth-q-1",
            topic: "Streaming & Protocols",
            difficulty: "Mid",
            question: "Compare WebSockets vs. Server-Sent Events (SSE) for streaming LLM responses.",
            answer:
              "SSE runs over standard HTTP, auto-reconnects, works cleanly through proxies/HTTP2, and fits server-to-client token streaming. WebSockets are needed only for bidirectional real-time collaboration.",
            tradeoff:
              "SSE is simpler to scale and debug; WebSockets add stateful connection management.",
          },
          {
            id: "anth-q-2",
            topic: "Reliability & Rate Limits",
            difficulty: "Senior",
            question: "How do you handle upstream LLM 429 rate limits and slow streams in production?",
            answer:
              "Combine token-aware rate limiting, exponential backoff with jitter, AbortController timeouts, and circuit breakers with graceful fallback models.",
            tradeoff:
              "Aggressive retries can amplify queues unless bounded by per-user quotas and circuit breakers.",
          },
          ...SHARED_CORE_QUESTIONS.slice(0, 3),
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need PhD-level ML research for Full-Stack/AI Engineer roles?",
        a: "No—practical engineering roles focus on modular coding, concurrency, streaming APIs, evals, and reliable tool-use orchestration.",
      },
    ],
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    shortCode: "NET",
    tier: "FinTech & Infra",
    roles: ["Backend Engineer", "DevOps & Cloud", "System Design"],
    summary:
      "Cloudflare focuses on TCP/IP, TLS, DNS, HTTP/2 & HTTP/3, reverse proxies, DDoS mitigation, and low-level systems performance.",
    resumeProjects: [
      "Custom HTTP reverse proxy or token-bucket rate limiter with benchmarks",
      "Dockerized observability stack with structured logs, metrics, and health probes",
    ],
    rounds: [
      {
        id: "net-r1",
        title: "1. Networking, TLS & Edge Systems",
        timing: "45–60 min",
        tutorial:
          "Master the OSI/TCP layers, DNS resolution, TLS 1.3 1-RTT handshakes, reverse proxy headers (`X-Forwarded-For`), and memory-safe rate limiting.",
        questions: [
          {
            id: "net-q-1",
            topic: "Networking & TLS",
            difficulty: "Mid",
            question: "Walk through a TLS 1.3 handshake and why it is faster than TLS 1.2.",
            answer:
              "TLS 1.3 completes key exchange in 1-RTT by sending the client's key share inside ClientHello, drops legacy RSA/CBC ciphers, and supports 0-RTT resumption.",
            tradeoff:
              "0-RTT lowers latency further but is vulnerable to replay attacks unless restricted to idempotent GETs.",
          },
          ...SHARED_CORE_QUESTIONS.slice(0, 4),
        ],
      },
    ],
    faqs: [
      {
        q: "Which protocols should I know cold for Cloudflare?",
        a: "DNS, TCP, UDP/QUIC (HTTP/3), TLS 1.3, HTTP caching headers, and reverse proxying.",
      },
    ],
  },
  {
    id: "general-fullstack",
    name: "Full-Stack Core (General)",
    shortCode: "FULL",
    tier: "General",
    roles: [
      "Full-Stack Engineer",
      "Backend Engineer",
      "Frontend Engineer",
      "System Design",
      "DevOps & Cloud",
    ],
    summary:
      "Complete end-to-end interview readiness track aligned with our 95-module roadmap: CS Core, React/Next.js, Node/Express, PostgreSQL, Auth/Security, and Docker/CI.",
    resumeProjects: [
      "Gated Full-Stack Learning Platform or Multi-Tenant SaaS with Auth & Postgres",
      "Automated Playwright E2E + CI/CD pipeline with Docker Compose",
    ],
    rounds: [
      {
        id: "gen-r1",
        title: "1. CS Core, JavaScript & Browser Foundations",
        timing: "45 min",
        tutorial:
          "Covers processes vs. threads, HTTP/DNS, the JavaScript Event Loop (microtasks vs. macrotasks), closures, and React hooks/rendering.",
        questions: SHARED_CORE_QUESTIONS.slice(0, 3),
      },
      {
        id: "gen-r2",
        title: "2. Backend APIs, PostgreSQL, Auth & DevOps",
        timing: "45–60 min",
        tutorial:
          "Covers REST conventions, idempotency, SQL joins & window functions, N+1 fixes, Sessions vs. JWTs, OWASP Top 10 defenses, and multi-stage Dockerfiles.",
        questions: SHARED_CORE_QUESTIONS.slice(3, 6),
      },
    ],
    faqs: [
      {
        q: "How many projects should be on my full-stack portfolio?",
        a: "2–3 deployed, well-documented projects with real authentication, database migrations/queries, tests, and architecture trade-off notes.",
      },
    ],
  },
];

export const ALL_TIERS: Array<"All" | CompanyTier> = [
  "All",
  "Big Tech",
  "AI-First",
  "FinTech & Infra",
  "General",
];

export const ALL_ROLES: Array<"All" | TargetRole> = [
  "All",
  "Full-Stack Engineer",
  "Backend Engineer",
  "Frontend Engineer",
  "System Design",
  "DevOps & Cloud",
  "AI Engineer",
];
