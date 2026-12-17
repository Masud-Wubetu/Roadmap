import type { TrackContentDef } from "../src/lib/curriculum-schema";
import { GFG_NOTES_PART1 } from "./gfg-notes-part1";
import { GFG_NOTES_PART2 } from "./gfg-notes-part2";

const GFG_NOTES = { ...GFG_NOTES_PART1, ...GFG_NOTES_PART2 };

export const CS_CORE_GFG_TRACK: TrackContentDef = {
  slug: "cs-core-gfg",
  name: "I–VI: CS Core & Production Engineering (GFG-Aligned)",
  description:
    "Complete 6-part engineering curriculum: I. CS Core -> II. Frontend & III. Backend (parallel) -> IV. DevOps -> V. Security -> VI. Production Reality, with GeeksforGeeks reference content.",
  stackBadge: "CS Core (I–VI)",
  isDefault: false,
  tiers: [
    {
      slug: "cs-core",
      name: "I. Computer Science Core — Non-negotiable",
      order: 1,
      weeksLabel: "Phase I (First)",
      goal: "Master programming foundations, OS internals, networking protocols, and database theory before framework abstractions.",
      modules: [
        {
          slug: "cs1-programming-foundations",
          code: "CS1",
          title: "Programming Foundations (C, Data Structures, Algorithms & Git)",
          description:
            "C (memory, pointers, structs), Data structures (arrays, lists, trees, hash tables), Algorithmic thinking (time & space), Recursion, sorting, searching, graph basics, and Git.",
          estimatedHours: 24,
          learningOutcomes: [
            "Reason about stack vs. heap memory, pointers, and struct layout in C",
            "Choose between arrays, linked lists, trees, and hash tables using Big-O time/space",
            "Implement recursion, binary search, merge/quick sort, and BFS/DFS graph traversals",
            "Manage branches, rebases, and merge conflicts in Git",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question CS1 conceptual check (4/5+) and explain array vs. linked list vs. hash table trade-offs.",
            quizTitle: "CS1 Gate: C Memory, DSA & Git",
            contentMarkdown: GFG_NOTES.CS1,
            questions: [
              {
                id: "cs1-q1",
                question: "Why are contiguous arrays typically faster to iterate than linked lists of the same size?",
                options: [
                  "Arrays use O(1) space",
                  "Contiguous memory exhibits high CPU cache locality (spatial locality)",
                  "Linked lists cannot store integers",
                  "Arrays do not require memory allocation",
                ],
                correctIndex: 1,
                explanation: "CPU cache lines prefetch contiguous memory blocks, whereas linked list nodes are scattered on the heap.",
                topicTag: "Arrays vs Linked Lists",
              },
              {
                id: "cs1-q2",
                question: "What happens in C if you `free(ptr)` and then dereference `ptr`?",
                options: [
                  "It returns 0 safely",
                  "Undefined behavior (Use-After-Free bug / dangling pointer)",
                  "The garbage collector reallocates it",
                  "It triggers a compile-time error",
                ],
                correctIndex: 1,
                explanation: "Accessing freed heap memory is undefined behavior and a classic security vulnerability.",
                topicTag: "C Memory & Pointers",
              },
              {
                id: "cs1-q3",
                question: "What is the worst-case time complexity of Merge Sort?",
                options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
                correctIndex: 1,
                explanation: "Merge Sort always divides in half and merges in linear time, guaranteeing O(n log n).",
                topicTag: "Sorting",
              },
              {
                id: "cs1-q4",
                question: "Which graph traversal guarantees the shortest path (fewest edges) in an unweighted graph?",
                options: ["DFS", "BFS", "In-order traversal", "Binary search"],
                correctIndex: 1,
                explanation: "BFS explores vertices level by level in order of distance from the source.",
                topicTag: "Graph Basics",
              },
              {
                id: "cs1-q5",
                question: "In a Hash Table, what degrades lookup time from O(1) toward O(n)?",
                options: [
                  "Too many collisions (poor hash function or high load factor)",
                  "Using integer keys",
                  "Sorted input",
                  "Too much RAM",
                ],
                correctIndex: 0,
                explanation: "Excessive hash collisions force linear scanning of buckets or probe sequences.",
                topicTag: "Hash Tables",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 CS1 drills.",
            contentMarkdown: `Implement core structures without high-level library shortcuts.`,
            tasks: [
              {
                title: "C Struct & Dynamic Array (Heap)",
                description: "Write a C program allocating a dynamic array of structs with malloc/realloc and freeing without leaks.",
                acceptanceCriteria: "Compiles cleanly with -Wall -Wextra and passes valgrind/AddressSanitizer with 0 leaks.",
              },
              {
                title: "Binary Search & Merge Sort",
                description: "Implement recursive/iterative binary search and merge sort from scratch and verify time complexity.",
                acceptanceCriteria: "Handles empty, 1-element, and duplicate-element arrays.",
              },
              {
                title: "BFS Shortest Path on Adjacency List",
                description: "Build an unweighted graph with an adjacency list and compute shortest hop distance via BFS.",
                acceptanceCriteria: "Returns -1 for unreachable nodes and exact hop count for reachable nodes.",
              },
            ],
          },
          commitment: {
            gateSummary: "Push your C + DSA implementations to GitHub with a Big-O comparison table.",
            contentMarkdown: `### Commitment Task: Memory & Big-O Proof
Commit your C memory-safe dynamic array and BFS/sorting implementations to GitHub and write a 3-sentence reflection on cache locality vs. pointer indirection.`,
            task: {
              title: "C + DSA GitHub Commit & Reflection",
              description: "Push clean C/DSA code and document time/space trade-offs.",
              acceptanceCriteria: "Verified GitHub commit URL + 20+ char reflection.",
            },
          },
          project: {
            gateSummary: "Build an in-memory Key-Value Store (Hash Table + LRU Cache) with CLI benchmark.",
            contentMarkdown: `### CS1 Project: In-Memory Hash Table & LRU Cache
Build a hash table with chaining/open addressing paired with a doubly-linked list for $O(1)$ \`get\`/\`put\` LRU eviction, plus Git history with feature branches.`,
            rubricItems: [
              "O(1) average get/put operations verified",
              "Clean collision handling & resizing",
              "Zero memory leaks (if C) or strict type safety",
              "Git history shows feature branch + merge",
              "README documents time/space complexity",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "cs1-sr1",
              topic: "Hash Tables",
              prompt: "Why do hash tables resize when load factor exceeds ~0.75?",
              expectedKeyPoints: "To keep collision chains short and preserve O(1) average lookup/insert time.",
            },
          ],
        },
        {
          slug: "cs2-operating-systems",
          code: "CS2",
          title: "Operating Systems (Processes, Virtual Memory, Concurrency & IPC)",
          description:
            "Processes vs threads, Virtual memory (stack, heap, mmap), File systems, Syscalls, CPU scheduling, Concurrency (race conditions, locks, deadlocks), IPC and signals.",
          estimatedHours: 22,
          prerequisiteSlug: "cs1-programming-foundations",
          learningOutcomes: [
            "Differentiate process isolation vs. shared-memory threads",
            "Explain virtual memory paging, page faults, and mmap",
            "Trace syscalls, file descriptors, and CPU scheduling algorithms",
            "Diagnose race conditions and Coffman deadlock conditions",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question OS gate (4/5+) and explain processes vs. threads + deadlocks in 2–3 sentences.",
            quizTitle: "CS2 Gate: Operating Systems",
            contentMarkdown: GFG_NOTES.CS2,
            questions: [
              {
                id: "cs2-q1",
                question: "Which memory region is private to each thread inside the same process?",
                options: ["Heap", "Global Data segment", "Thread Stack & Registers", "Text/Code segment"],
                correctIndex: 2,
                explanation: "Threads share code, data, and heap, but each thread needs its own stack and CPU registers.",
                topicTag: "Processes vs Threads",
              },
              {
                id: "cs2-q2",
                question: "What triggers a Page Fault in virtual memory?",
                options: [
                  "A syntax error in C",
                  "Accessing a valid virtual page that is not currently mapped in physical RAM",
                  "Calling printf()",
                  "Running out of disk space",
                ],
                correctIndex: 1,
                explanation: "The OS handles the page fault by loading the page from disk into a physical frame.",
                topicTag: "Virtual Memory",
              },
              {
                id: "cs2-q3",
                question: "Which of the following is NOT one of the four Coffman conditions for deadlock?",
                options: [
                  "Mutual Exclusion",
                  "Hold and Wait",
                  "Circular Wait",
                  "Preemptive Scheduling",
                ],
                correctIndex: 3,
                explanation: "Deadlock requires NO preemption (alongside Mutual Exclusion, Hold & Wait, Circular Wait).",
                topicTag: "Deadlocks",
              },
              {
                id: "cs2-q4",
                question: "Why can't a process catch or ignore `SIGKILL` (kill -9), unlike `SIGTERM`?",
                options: [
                  "SIGTERM is only for Windows",
                  "SIGKILL is handled directly by the kernel to guarantee forced termination",
                  "SIGTERM is synchronous",
                  "SIGKILL only pauses threads",
                ],
                correctIndex: 1,
                explanation: "Send SIGTERM first for graceful shutdown; SIGKILL cannot be trapped.",
                topicTag: "IPC & Signals",
              },
              {
                id: "cs2-q5",
                question: "What happens during a System Call like `read()`?",
                options: [
                  "The CPU switches from User Mode to Kernel Mode via a trap/syscall instruction",
                  "The browser restarts",
                  "JavaScript garbage collects",
                  "The MMU is disabled",
                ],
                correctIndex: 0,
                explanation: "Syscalls safely cross the user/kernel privilege boundary.",
                topicTag: "Syscalls",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 OS drills.",
            contentMarkdown: `Observe syscalls, concurrency races, and graceful signal handling.`,
            tasks: [
              {
                title: "Trace Syscalls with strace",
                description: "Run `strace -c ls` (or similar command) and identify openat, read, write, and mmap syscalls.",
                acceptanceCriteria: "Document top 5 syscalls and their purpose.",
              },
              {
                title: "Fix a Race Condition & Deadlock",
                description: "Create a 2-thread counter race, observe lost updates, and fix with a mutex + consistent lock ordering.",
                acceptanceCriteria: "100% deterministic final count across 10 runs.",
              },
              {
                title: "Graceful SIGTERM Handler",
                description: "Write a server/script that catches SIGTERM, closes resources cleanly, and exits 0.",
                acceptanceCriteria: "kill -TERM <pid> logs clean shutdown message.",
              },
            ],
          },
          commitment: {
            gateSummary: "Submit a GitHub commit with your concurrency fix + deadlock prevention note.",
            contentMarkdown: `### Commitment Task: Concurrency & Syscall Lab
Push your mutex/deadlock lab and \`strace\` analysis to GitHub with a 3-line explanation of how lock ordering prevents circular wait.`,
            task: {
              title: "Concurrency & Syscall Lab Proof",
              description: "Commit concurrency fix and syscall trace notes.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Build a multi-threaded HTTP/task worker pool with bounded queue and graceful SIGTERM shutdown.",
            contentMarkdown: `### CS2 Project: Bounded Worker Pool & Graceful Shutdown
Implement a producer-consumer worker pool using mutexes/condition variables (or worker threads) that handles \`SIGTERM\` without dropping in-flight jobs.`,
            rubricItems: [
              "Zero race conditions under concurrent load",
              "Bounded queue with backpressure",
              "Deadlock-free lock acquisition",
              "Graceful SIGTERM draining",
              "README explaining thread/memory model",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "cs2-sr1",
              topic: "Deadlocks",
              prompt: "How does global lock ordering prevent deadlocks?",
              expectedKeyPoints: "It breaks the Circular Wait condition because no thread can acquire a lower-ranked lock while holding a higher-ranked one.",
            },
          ],
        },
        {
          slug: "cs3-networking",
          code: "CS3",
          title: "Networking (TCP/UDP, HTTP/1-3, DNS, TLS, WebSockets, CDN & CORS)",
          description:
            "TCP/IP, UDP, HTTP/1.1, HTTP/2, HTTP/3, DNS, TLS handshake, Proxies & load balancers, Sockets, WebSockets, SSE, CDNs & cache headers, CORS & cookies.",
          estimatedHours: 20,
          prerequisiteSlug: "cs2-operating-systems",
          learningOutcomes: [
            "Compare TCP (reliable, ordered) vs. UDP (low-overhead) and HTTP/1.1, HTTP/2, HTTP/3 (QUIC)",
            "Trace DNS resolution and TLS 1.3 handshake",
            "Choose between Reverse Proxies, Load Balancers, WebSockets, and SSE",
            "Configure Cache-Control, CDN caching, CORS, and SameSite cookies accurately",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question Networking gate (4/5+) and explain TCP vs. UDP and WebSockets vs. SSE.",
            quizTitle: "CS3 Gate: Networking & Web Protocols",
            contentMarkdown: GFG_NOTES.CS3,
            questions: [
              {
                id: "cs3-q1",
                question: "Why does HTTP/3 use QUIC over UDP instead of TCP?",
                options: [
                  "UDP is always encrypted by default",
                  "To eliminate TCP-level Head-of-Line blocking across multiplexed streams and reduce connection setup RTT",
                  "Because browsers no longer support TCP",
                  "To disable DNS",
                ],
                correctIndex: 1,
                explanation: "Packet loss on one QUIC stream does not stall independent streams.",
                topicTag: "HTTP/3 & QUIC",
              },
              {
                id: "cs3-q2",
                question: "When is Server-Sent Events (SSE) a better choice than WebSockets?",
                options: [
                  "When you need binary peer-to-peer gaming",
                  "When updates flow only from server to client (e.g., live feeds, AI streaming) over standard HTTP",
                  "When you want to bypass TLS",
                  "Never",
                ],
                correctIndex: 1,
                explanation: "SSE is lightweight, auto-reconnects, and works over standard HTTP.",
                topicTag: "WebSockets vs SSE",
              },
              {
                id: "cs3-q3",
                question: "What triggers a browser CORS preflight `OPTIONS` request?",
                options: [
                  "Every same-origin GET request",
                  "Cross-origin requests with non-simple methods (PUT/DELETE) or custom headers like Authorization/Content-Type: application/json",
                  "Loading an <img> tag",
                  "DNS lookup",
                ],
                correctIndex: 1,
                explanation: "Browsers send an OPTIONS preflight to check server permission before non-simple cross-origin writes.",
                topicTag: "CORS",
              },
              {
                id: "cs3-q4",
                question: "What does `HTTP 304 Not Modified` with an `ETag` accomplish?",
                options: [
                  "Forces the browser to clear cookies",
                  "Lets the client reuse its cached response without re-downloading the body",
                  "Indicates a server crash",
                  "Upgrades HTTP to WebSocket",
                ],
                correctIndex: 1,
                explanation: "Conditional requests save bandwidth when the resource hasn't changed.",
                topicTag: "Cache Headers",
              },
              {
                id: "cs3-q5",
                question: "What is the role of asymmetric cryptography during a TLS handshake?",
                options: [
                  "Encrypting every video frame forever",
                  "Authenticating the server certificate and securely exchanging/deriving a fast symmetric session key",
                  "Compressing HTML",
                  "Assigning IP addresses",
                ],
                correctIndex: 1,
                explanation: "TLS uses asymmetric crypto for auth/key-exchange, then fast symmetric AES/ChaCha20 for data.",
                topicTag: "TLS Handshake",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 Networking drills.",
            contentMarkdown: `Inspect DNS, TLS, and HTTP cache/CORS headers using \`curl\` and \`dig\`.`,
            tasks: [
              {
                title: "Trace DNS & TLS with dig + curl -v",
                description: "Inspect A/AAAA/CNAME records with `dig` and TLS handshake headers with `curl -vI https://example.com`.",
                acceptanceCriteria: "Document resolved IP, TLS version, and cipher suite.",
              },
              {
                title: "Configure ETag & Cache-Control",
                description: "Return ETag and Cache-Control headers from an endpoint and verify 304 Not Modified on If-None-Match.",
                acceptanceCriteria: "Second curl with If-None-Match returns 304 with empty body.",
              },
              {
                title: "SSE Live Stream Endpoint",
                description: "Build a `/api/events` endpoint emitting `text/event-stream` heartbeats every second.",
                acceptanceCriteria: "Browser EventSource receives events and reconnects cleanly.",
              },
            ],
          },
          commitment: {
            gateSummary: "Submit a GitHub commit with your SSE/caching lab + packet/handshake trace.",
            contentMarkdown: `### Commitment Task: Protocol Trace & SSE Lab
Commit your SSE + ETag endpoint and document a full DNS -> TCP -> TLS -> HTTP/2 request lifecycle.`,
            task: {
              title: "Protocol Trace & SSE Lab Proof",
              description: "Push SSE/ETag code and document full request lifecycle.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Build a lightweight Reverse Proxy or TCP/WebSocket chat relay with rate-limiting & health checks.",
            contentMarkdown: `### CS3 Project: Reverse Proxy / Real-Time Relay
Build a Node/Go HTTP reverse proxy with round-robin load balancing, backend health checks, and \`X-Forwarded-For\` headers (or a WebSocket/SSE room server).`,
            rubricItems: [
              "Distributes requests across 2+ upstream targets",
              "Detects unhealthy upstream and fails over",
              "Preserves X-Forwarded-For and proper HTTP status codes",
              "Handles connection timeouts gracefully",
              "README documents protocol & proxy behavior",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "cs3-sr1",
              topic: "CORS",
              prompt: "Why does `curl` succeed against an API without CORS headers while `fetch()` in Chrome fails?",
              expectedKeyPoints: "CORS is a browser-enforced security policy (Same-Origin Policy); CLI tools like curl do not enforce browser origin rules.",
            },
          ],
        },
        {
          slug: "cs4-databases-theory",
          code: "CS4",
          title: "Databases (Theory: ACID, B-Trees, Isolation, WAL & CAP)",
          description:
            "ACID & transactions, Indexes (B-Tree, Hash), Isolation levels, Query planning, Locks & deadlocks, Relational model & normalization, SQL fundamentals (joins, aggregates, window functions), Replication, WAL, CAP theorem.",
          estimatedHours: 24,
          prerequisiteSlug: "cs3-networking",
          learningOutcomes: [
            "Explain ACID properties, Write-Ahead Logging (WAL), and MVCC isolation levels",
            "Design B-Tree/Hash indexes and read EXPLAIN query plans",
            "Write complex SQL using JOINs, GROUP BY aggregates, and Window Functions",
            "Analyze replication lag and CP vs. AP trade-offs under the CAP theorem",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question Database Theory gate (4/5+) and explain B+ Trees vs. Hash Indexes + CAP theorem.",
            quizTitle: "CS4 Gate: Database Internals & SQL",
            contentMarkdown: GFG_NOTES.CS4,
            questions: [
              {
                id: "cs4-q1",
                question: "Why do relational databases use B+ Trees instead of Hash Indexes as their default index?",
                options: [
                  "Hash indexes cannot handle strings",
                  "B+ Trees support both equality (=) and range/ordered queries (<, >, BETWEEN, ORDER BY)",
                  "B+ Trees use zero disk space",
                  "Hash indexes don't work on primary keys",
                ],
                correctIndex: 1,
                explanation: "Linked leaf nodes in B+ Trees make range scans fast; hash indexes only support exact equality.",
                topicTag: "B-Tree vs Hash Index",
              },
              {
                id: "cs4-q2",
                question: "How does Write-Ahead Logging (WAL) guarantee Atomicity and Durability?",
                options: [
                  "It caches everything in the browser",
                  "Changes are appended sequentially to an fsync'd log BEFORE modifying heap pages, enabling crash recovery",
                  "It disables indexes during writes",
                  "It replicates to S3 synchronously",
                ],
                correctIndex: 1,
                explanation: "WAL lets the DB redo committed transactions and undo uncommitted ones after a crash.",
                topicTag: "WAL & ACID",
              },
              {
                id: "cs4-q3",
                question: "What is the key difference between `GROUP BY` and SQL Window Functions (`OVER (...)`)?",
                options: [
                  "Window functions collapse rows into one row per group",
                  "Window functions compute aggregates across a window while preserving every individual row",
                  "GROUP BY is only for NoSQL",
                  "Window functions cannot use SUM()",
                ],
                correctIndex: 1,
                explanation: "Window functions retain row-level granularity alongside group/running calculations.",
                topicTag: "SQL Window Functions",
              },
              {
                id: "cs4-q4",
                question: "Under the CAP Theorem, when a network partition occurs, a distributed database must choose between:",
                options: [
                  "SQL and NoSQL",
                  "Consistency (CP) and Availability (AP)",
                  "Latency and Disk Size",
                  "B-Trees and Hash Tables",
                ],
                correctIndex: 1,
                explanation: "Network partitions are unavoidable; systems must trade off strict consistency vs. availability.",
                topicTag: "CAP Theorem",
              },
              {
                id: "cs4-q5",
                question: "Which anomaly is prevented by `Repeatable Read` that can still happen in `Read Committed`?",
                options: [
                  "Reading the same row twice within one transaction and seeing different committed values",
                  "Syntax errors",
                  "Disk corruption",
                  "Slow DNS",
                ],
                correctIndex: 0,
                explanation: "Non-Repeatable Reads occur under Read Committed when another transaction commits an update between two reads.",
                topicTag: "Isolation Levels",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 Database Theory drills.",
            contentMarkdown: `Practice SQL window functions, EXPLAIN plans, and deadlock reproduction.`,
            tasks: [
              {
                title: "Window Functions & CTEs",
                description: "Write a SQL query using a CTE and RANK() OVER (PARTITION BY ...) to find top-3 items per category.",
                acceptanceCriteria: "Returns exact top-3 per category without collapsing rows.",
              },
              {
                title: "B-Tree Index + EXPLAIN ANALYZE",
                description: "Insert 50k rows into a Postgres table, compare Seq Scan vs. B-Tree Index Scan with EXPLAIN ANALYZE.",
                acceptanceCriteria: "Document execution time drop and buffer reads.",
              },
              {
                title: "3NF Normalization Exercise",
                description: "Normalize an unnormalized invoice table into 3NF with foreign keys.",
                acceptanceCriteria: "Zero transitive or partial dependencies.",
              },
            ],
          },
          commitment: {
            gateSummary: "Submit your SQL + EXPLAIN ANALYZE benchmark and CAP theorem trade-off note.",
            contentMarkdown: `### Commitment Task: Query Plan & Normalization Log
Commit your SQL window-function + index benchmark and explain when you'd choose CP vs. AP in a real product.`,
            task: {
              title: "SQL Benchmark & CAP Reflection",
              description: "Commit EXPLAIN ANALYZE results and CAP trade-off note.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Design & benchmark a normalized PostgreSQL Ledger Schema with transactional transfers and audit log.",
            contentMarkdown: `### CS4 Project: ACID Double-Entry Ledger
Build a PostgreSQL-backed double-entry ledger supporting concurrent transfers with \`SERIALIZABLE\` or \`SELECT ... FOR UPDATE\` row locking, zero negative balances, and window-function balance history.`,
            rubricItems: [
              "Normalized 3NF schema with foreign keys and check constraints",
              "Atomic transfers inside transactions with row-level locks",
              "Deadlock-free lock ordering on multi-account transfers",
              "Running balance computed via SQL window functions",
              "EXPLAIN ANALYZE report in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "cs4-sr1",
              topic: "Isolation Levels",
              prompt: "What is the difference between a Non-Repeatable Read and a Phantom Read?",
              expectedKeyPoints: "Non-Repeatable Read sees modified values in an existing row; Phantom Read sees newly inserted/deleted rows matching a WHERE range.",
            },
          ],
        },
      ],
    },
    {
      slug: "frontend-engineering",
      name: "II. Frontend — Browser-level Understanding",
      order: 2,
      weeksLabel: "Phase II (Parallel with III)",
      goal: "Understand browser internals, JS runtime mechanics, TypeScript, modern React/Next.js, accessibility, testing, and frontend security.",
      modules: [
        {
          slug: "fe1-web-basics",
          code: "FE1",
          title: "Web Basics (HTML Semantics, CSS Cascade/Grid/Flex & TypeScript)",
          description:
            "HTML semantics and forms, CSS: cascade, flexbox, grid, responsive design, TypeScript.",
          estimatedHours: 16,
          prerequisiteSlug: "cs4-databases-theory",
          learningOutcomes: [
            "Build accessible HTML5 forms with native validation and ARIA labels",
            "Master CSS cascade, specificity, Flexbox, Grid, and responsive breakpoints",
            "Use TypeScript generics, discriminated unions, and type narrowing",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question FE1 gate (4/5+) and explain CSS specificity + TypeScript discriminated unions.",
            quizTitle: "FE1 Gate: HTML, CSS & TypeScript",
            contentMarkdown: GFG_NOTES.FE1,
            questions: [
              {
                id: "fe1-q1",
                question: "Which CSS selector has higher specificity?",
                options: [".card .title", "#main-title", "div h2", "*"],
                correctIndex: 1,
                explanation: "An ID selector (#main-title) outweighs class and element selectors.",
                topicTag: "CSS Specificity",
              },
              {
                id: "fe1-q2",
                question: "Why should every `<input>` have an associated `<label for='...'>`?",
                options: [
                  "To enable CSS Grid",
                  "For screen-reader announcements and larger clickable focus targets",
                  "To encrypt form data",
                  "Because browsers refuse to submit without it",
                ],
                correctIndex: 1,
                explanation: "Explicit labels are essential for WCAG accessibility and usability.",
                topicTag: "HTML Forms & A11y",
              },
              {
                id: "fe1-q3",
                question: "Why is `unknown` safer than `any` in TypeScript?",
                options: [
                  "unknown forces type narrowing before you access properties or call methods",
                  "unknown compiles to faster CSS",
                  "any is deprecated in JS",
                  "unknown skips runtime checks automatically",
                ],
                correctIndex: 0,
                explanation: "any disables type checking; unknown requires explicit narrowing.",
                topicTag: "TypeScript",
              },
              {
                id: "fe1-q4",
                question: "What is a TypeScript discriminated union?",
                options: [
                  "A union of object types sharing a common literal tag property (e.g., `status`) for exhaustive narrowing",
                  "Combining two CSS files",
                  "A SQL JOIN",
                  "Using var instead of const",
                ],
                correctIndex: 0,
                explanation: "Discriminated unions eliminate impossible UI state combinations.",
                topicTag: "TypeScript Unions",
              },
              {
                id: "fe1-q5",
                question: "Which CSS unit scales relative to the root `<html>` font-size?",
                options: ["px", "em", "rem", "vh"],
                correctIndex: 2,
                explanation: "rem (root em) respects user browser font-size preferences consistently.",
                topicTag: "Responsive CSS",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 FE1 drills.",
            contentMarkdown: `Practice accessible forms, Grid/Flexbox layouts, and TypeScript narrowing.`,
            tasks: [
              {
                title: "Accessible Multi-Step Form",
                description: "Build a semantic form with fieldsets, explicit labels, and native constraint attributes.",
                acceptanceCriteria: "100% keyboard navigable via Tab/Enter.",
              },
              {
                title: "Responsive Dashboard Shell",
                description: "Build a sidebar + topbar + card grid layout using CSS Grid areas and Flexbox.",
                acceptanceCriteria: "Adapts cleanly at 375px, 768px, and 1280px.",
              },
              {
                title: "Discriminated Union Async State",
                description: "Model idle/loading/error/success with a TS discriminated union and exhaustive switch.",
                acceptanceCriteria: "Zero `any` types; tsc --noEmit passes.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your typed UI shell and explain your CSS Grid vs. Flexbox boundaries.",
            contentMarkdown: `### Commitment Task: Strict-TS + Zero-Framework Layout
Commit your semantic form + responsive layout to GitHub with strict TypeScript enabled.`,
            task: {
              title: "Strict-TS & Layout Commit",
              description: "Push semantic HTML/CSS/TS shell to GitHub.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship a typed, accessible, responsive Design-System Component Showcase.",
            contentMarkdown: `### FE1 Project: Accessible Component Library Showcase
Build and deploy a responsive showcase of buttons, modals, forms, and cards using semantic HTML, CSS Grid/Flexbox, and strict TypeScript.`,
            rubricItems: [
              "Semantic HTML5 landmarks and labeled form controls",
              "Zero horizontal overflow from 375px to 1440px",
              "Strict TypeScript with discriminated unions",
              "Live deployed URL",
              "README with CSS architecture notes",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "fe1-sr1",
              topic: "TypeScript",
              prompt: "How does `never` help catch missing cases in a `switch (state.status)`?",
              expectedKeyPoints: "Assigning state to `never` in the default branch causes a compile error if any union variant is unhandled.",
            },
          ],
        },
        {
          slug: "fe2-js-deep-dive",
          code: "FE2",
          title: "JavaScript Deep Dive (Event Loop, Memory, Async & Browser APIs)",
          description:
            "Event loop and microtasks, Memory management, Async patterns, Browser APIs (fetch, storage, workers).",
          estimatedHours: 18,
          prerequisiteSlug: "fe1-web-basics",
          learningOutcomes: [
            "Predict execution order across Call Stack, Microtask Queue, and Macrotask Queue",
            "Identify memory leaks (detached DOM nodes, uncleaned listeners, closures)",
            "Coordinate concurrent async flows with Promise.all, Promise.allSettled, and AbortController",
            "Offload heavy CPU work to Web Workers without blocking the main thread",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question FE2 gate (4/5+) and explain Microtasks vs. Macrotasks.",
            quizTitle: "FE2 Gate: JS Runtime & Browser APIs",
            contentMarkdown: GFG_NOTES.FE2,
            questions: [
              {
                id: "fe2-q1",
                question: "In `console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);`, what is logged?",
                options: ["1, 2, 3, 4", "1, 4, 3, 2", "1, 4, 2, 3", "3, 1, 4, 2"],
                correctIndex: 1,
                explanation: "Synchronous (1, 4) runs first, then microtasks (3), then macrotasks (2).",
                topicTag: "Event Loop & Microtasks",
              },
              {
                id: "fe2-q2",
                question: "Why use a Web Worker for parsing a 50MB CSV in the browser?",
                options: [
                  "Web Workers have direct access to the DOM",
                  "It runs on a background OS thread so the main UI thread stays responsive at 60fps",
                  "It bypasses CORS",
                  "It doubles localStorage quota",
                ],
                correctIndex: 1,
                explanation: "Offloading CPU-bound work keeps scrolling, clicks, and animations smooth.",
                topicTag: "Web Workers",
              },
              {
                id: "fe2-q3",
                question: "Which Promise combinator waits for ALL promises to settle regardless of rejections?",
                options: ["Promise.all", "Promise.race", "Promise.allSettled", "Promise.any"],
                correctIndex: 2,
                explanation: "Promise.allSettled returns status/value/reason for every input promise.",
                topicTag: "Async Patterns",
              },
              {
                id: "fe2-q4",
                question: "Which structure avoids leaking memory when associating metadata with DOM element objects?",
                options: ["Global Array", "WeakMap", "localStorage", "Set"],
                correctIndex: 1,
                explanation: "WeakMap holds weak key references, allowing GC once the DOM node is removed.",
                topicTag: "Memory Management",
              },
              {
                id: "fe2-q5",
                question: "How do you cancel an in-flight `fetch()` request?",
                options: [
                  "clearTimeout()",
                  "Pass an AbortController.signal to fetch() and call controller.abort()",
                  "Call promise.cancel()",
                  "Delete the URL string",
                ],
                correctIndex: 1,
                explanation: "AbortController is the standard Web API for cancelling fetch requests.",
                topicTag: "Fetch & AbortController",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 JS Deep Dive drills.",
            contentMarkdown: `Build microtask traces, AbortController cancellation, and a Web Worker.`,
            tasks: [
              {
                title: "Web Worker Offload",
                description: "Move a heavy prime-number or CSV parse computation into a Web Worker and measure UI responsiveness.",
                acceptanceCriteria: "UI animations stay smooth while worker computes.",
              },
              {
                title: "Concurrent Fetch Pool with Abort",
                description: "Implement a concurrency-limited fetcher (max 3 in flight) using Promise.allSettled + AbortController.",
                acceptanceCriteria: "Cancelling aborts pending requests cleanly.",
              },
              {
                title: "Heap Snapshot Leak Hunt",
                description: "Create and fix a detached DOM node leak using Chrome DevTools Memory tab.",
                acceptanceCriteria: "Heap snapshot confirms detached nodes drop to 0 after GC.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your Web Worker + Heap Snapshot findings to GitHub.",
            contentMarkdown: `### Commitment Task: Main-Thread Offload & Leak Fix
Push your Web Worker demo and document how you verified zero detached DOM leaks in DevTools.`,
            task: {
              title: "Web Worker & Memory Audit Proof",
              description: "Commit worker code and DevTools memory findings.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship a client-side Dataset Explorer powered by Web Workers and IndexedDB/localStorage.",
            contentMarkdown: `### FE2 Project: Worker-Powered CSV/JSON Explorer
Build a browser app that parses large JSON/CSV files in a Web Worker, caches results, and supports instant debounced filtering.`,
            rubricItems: [
              "Heavy parsing runs off the main thread in a Web Worker",
              "Debounced search with AbortController/cancellation",
              "Clean memory cleanup on unmount/reset",
              "Live deployed URL",
              "README with Event Loop & Worker notes",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "fe2-sr1",
              topic: "Microtasks",
              prompt: "What happens if a recursive function schedules itself with `queueMicrotask` infinitely?",
              expectedKeyPoints: "It starves the Macrotask queue and browser rendering forever, freezing the tab.",
            },
          ],
        },
        {
          slug: "fe3-browser-internals",
          code: "FE3",
          title: "Browser Internals (Rendering Pipeline, Reflow/Repaint, LCP/CLS & Bundling)",
          description:
            "Rendering pipeline, Reflow vs repaint, Web performance (LCP, CLS), Bundling and tree shaking.",
          estimatedHours: 14,
          prerequisiteSlug: "fe2-js-deep-dive",
          learningOutcomes: [
            "Trace Style -> Layout (Reflow) -> Paint -> Composite",
            "Avoid layout thrashing and animate GPU-composited properties (transform/opacity)",
            "Optimize Core Web Vitals (LCP, CLS, INP)",
            "Configure ES module tree shaking and code splitting",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question FE3 gate (4/5+) and explain Reflow vs. Repaint + Core Web Vitals.",
            quizTitle: "FE3 Gate: Browser Internals & Web Perf",
            contentMarkdown: GFG_NOTES.FE3,
            questions: [
              {
                id: "fe3-q1",
                question: "Which CSS properties can be animated on the GPU compositor without triggering Reflow or Repaint?",
                options: [
                  "width and height",
                  "top and left",
                  "transform and opacity",
                  "margin and padding",
                ],
                correctIndex: 2,
                explanation: "transform and opacity skip Layout and Paint, running directly on the compositor.",
                topicTag: "Reflow vs Repaint",
              },
              {
                id: "fe3-q2",
                question: "What causes 'Layout Thrashing' in JavaScript?",
                options: [
                  "Interleaving DOM style writes with synchronous layout reads (like `offsetHeight`) inside a loop",
                  "Using CSS Grid",
                  "Using Web Workers",
                  "Setting explicit image dimensions",
                ],
                correctIndex: 0,
                explanation: "Reading geometry after dirtying styles forces the browser to flush layout synchronously.",
                topicTag: "Layout Thrashing",
              },
              {
                id: "fe3-q3",
                question: "How do you prevent Cumulative Layout Shift (CLS) on images?",
                options: [
                  "Remove alt attributes",
                  "Set explicit width/height or CSS aspect-ratio so space is reserved before load",
                  "Load images via setTimeout",
                  "Use inline styles only",
                ],
                correctIndex: 1,
                explanation: "Reserving box dimensions prevents content below from jumping when the image arrives.",
                topicTag: "CLS & Web Vitals",
              },
              {
                id: "fe3-q4",
                question: "Why does ES Module syntax (`import`/`export`) enable Tree Shaking better than CommonJS (`require`)?",
                options: [
                  "ESM dependencies are static and analyzable at build time",
                  "ESM runs in SQL",
                  "CommonJS is only for CSS",
                  "ESM minifies images",
                ],
                correctIndex: 0,
                explanation: "Static module graphs let bundlers safely drop unused exports.",
                topicTag: "Tree Shaking",
              },
              {
                id: "fe3-q5",
                question: "What does LCP (Largest Contentful Paint) measure?",
                options: [
                  "Total JavaScript bundle size",
                  "Time until the largest visible image or text block in the viewport renders",
                  "Number of DOM nodes",
                  "Time to first DNS packet",
                ],
                correctIndex: 1,
                explanation: "LCP tracks perceived loading speed of the main above-the-fold content.",
                topicTag: "LCP",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 Browser Internals drills.",
            contentMarkdown: `Profile layout shifts, compositor animations, and bundle size.`,
            tasks: [
              {
                title: "Eliminate Layout Thrashing",
                description: "Batch DOM reads before writes in a 100-card animation and verify in DevTools Performance panel.",
                acceptanceCriteria: "Zero forced synchronous layout warnings.",
              },
              {
                title: "Fix CLS to < 0.01",
                description: "Add aspect-ratio and font-display: swap to a media-heavy page and measure with Lighthouse.",
                acceptanceCriteria: "Lighthouse CLS <= 0.01 and LCP <= 2.5s.",
              },
              {
                title: "Dynamic Import Code Splitting",
                description: "Split a heavy chart/editor component with dynamic `import()` and verify separate chunk output.",
                acceptanceCriteria: "Initial bundle size reduced measurably.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit a before/after Lighthouse + Performance trace optimization.",
            contentMarkdown: `### Commitment Task: Core Web Vitals Optimization
Take a slow page, fix LCP/CLS/reflow issues, and commit the Lighthouse before/after metrics.`,
            task: {
              title: "Lighthouse Before/After Optimization",
              description: "Commit perf fixes and Lighthouse score improvements.",
              acceptanceCriteria: "GitHub commit URL + metrics reflection.",
            },
          },
          project: {
            gateSummary: "Ship a 98+ Lighthouse Performance media gallery with GPU animations and code splitting.",
            contentMarkdown: `### FE3 Project: High-Performance Media Showcase
Build a fast gallery/landing app with zero CLS, preloaded LCP hero, GPU-composited transitions, and lazy-loaded route chunks.`,
            rubricItems: [
              "Lighthouse Performance >= 95",
              "CLS <= 0.05",
              "Animations use transform/opacity only",
              "Code splitting verified in build output",
              "README with Performance trace notes",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "fe3-sr1",
              topic: "Rendering Pipeline",
              prompt: "Why is animating `left: 100px` slower than `transform: translateX(100px)`?",
              expectedKeyPoints: "`left` triggers Layout (Reflow) and Paint on the main thread; `transform` runs on the GPU compositor.",
            },
          ],
        },
        {
          slug: "fe4-frameworks-uiux",
          code: "FE4",
          title: "Frameworks & UI/UX (React, Next.js SSR/SSG, WCAG, Testing & XSS/CSP)",
          description:
            "React (hooks, reconciliation), State management, Routing & data fetching, SSR/SSG/hydration (Next.js), Accessibility (WCAG), Design systems, Frontend testing (unit, component, e2e), Frontend security (XSS, CSP).",
          estimatedHours: 24,
          prerequisiteSlug: "fe3-browser-internals",
          learningOutcomes: [
            "Explain React reconciliation, keys, hooks, and hydration",
            "Build SSR/SSG/App Router apps with clean server/client boundaries",
            "Enforce WCAG accessibility, design system tokens, and unit/component/E2E tests",
            "Prevent XSS using safe escaping and Content Security Policy (CSP)",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question FE4 gate (4/5+) and explain React reconciliation + XSS/CSP defenses.",
            quizTitle: "FE4 Gate: React, Next.js, A11y & Frontend Security",
            contentMarkdown: GFG_NOTES.FE4,
            questions: [
              {
                id: "fe4-q1",
                question: "Why does using array `index` as a React `key` break stateful list items when reordering or deleting?",
                options: [
                  "React throws a syntax error",
                  "React matches components by key, so shifting indices causes state to stick to the wrong item",
                  "It disables CSS",
                  "It prevents SSR",
                ],
                correctIndex: 1,
                explanation: "Stable unique IDs let React track item identity across insertions/reorders.",
                topicTag: "React Reconciliation",
              },
              {
                id: "fe4-q2",
                question: "What is 'Hydration' in SSR/Next.js?",
                options: [
                  "Clearing browser cache",
                  "Attaching React event listeners and state to server-rendered HTML on the client",
                  "Compiling TypeScript to C",
                  "Compressing PNGs",
                ],
                correctIndex: 1,
                explanation: "Hydration makes static SSR HTML interactive without re-rendering from scratch.",
                topicTag: "SSR & Hydration",
              },
              {
                id: "fe4-q3",
                question: "How does a strong Content Security Policy (CSP) mitigate XSS?",
                options: [
                  "It hashes passwords",
                  "It restricts which script sources and inline scripts the browser is allowed to execute",
                  "It replaces HTTPS",
                  "It formats JSON",
                ],
                correctIndex: 1,
                explanation: "Even if markup is injected, CSP blocks unauthorized inline/external scripts.",
                topicTag: "XSS & CSP",
              },
              {
                id: "fe4-q4",
                question: "What is the minimum WCAG AA contrast ratio for normal body text?",
                options: ["1.5:1", "3.0:1", "4.5:1", "10:1"],
                correctIndex: 2,
                explanation: "WCAG AA requires 4.5:1 for normal text (3:1 for large text).",
                topicTag: "WCAG Accessibility",
              },
              {
                id: "fe4-q5",
                question: "In React Testing Library, why query elements with `getByRole('button', { name: /save/i })`?",
                options: [
                  "It tests accessibility semantics and user-facing behavior rather than implementation details",
                  "It skips rendering",
                  "It runs without a DOM",
                  "It disables TypeScript",
                ],
                correctIndex: 0,
                explanation: "Role queries ensure controls are accessible and survive internal refactors.",
                topicTag: "Frontend Testing",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 FE4 drills.",
            contentMarkdown: `Build accessible React components, RTL tests, and CSP headers.`,
            tasks: [
              {
                title: "Accessible Modal + Focus Trap",
                description: "Build a dialog with Escape-to-close, aria-modal, and focus restoration.",
                acceptanceCriteria: "Keyboard-only users never tab behind the open modal.",
              },
              {
                title: "Component + E2E Test",
                description: "Write a React Testing Library test + Playwright flow for a filtered list.",
                acceptanceCriteria: "Both tests pass headless.",
              },
              {
                title: "CSP Header Verification",
                description: "Configure a strict Content-Security-Policy header and verify inline script blocking.",
                acceptanceCriteria: "DevTools reports 0 CSP violations for legitimate app scripts.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your WCAG + XSS/CSP audit and component test suite.",
            contentMarkdown: `### Commitment Task: Accessibility & Security Audit
Run an accessibility + CSP check on your React/Next app and commit all fixes.`,
            task: {
              title: "WCAG & CSP Audit Commit",
              description: "Push A11y + CSP fixes and tests.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship a full Next.js SSR/SSG app with design system tokens, WCAG compliance, CSP, and E2E tests.",
            contentMarkdown: `### FE4 Project: Accessible Next.js Dashboard
Build a multi-route Next.js application with SSR/SSG, design tokens, WCAG AA contrast, CSP headers, and Playwright E2E coverage.`,
            rubricItems: [
              "SSR/SSG with zero hydration mismatches",
              "WCAG AA contrast and keyboard navigation",
              "Strict CSP header configured",
              "Unit + Component + E2E tests passing",
              "Live deployed URL + README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "fe4-sr1",
              topic: "Hydration",
              prompt: "Why does rendering `new Date().toLocaleTimeString()` directly in a Client Component during SSR cause a hydration warning?",
              expectedKeyPoints: "Server and client timestamps/timezones differ, producing mismatched HTML.",
            },
          ],
        },
      ],
    },
    {
      slug: "backend-engineering",
      name: "III. Backend — System Thinking",
      order: 3,
      weeksLabel: "Phase III (Parallel with II)",
      goal: "Design resilient APIs, authentication, production PostgreSQL/Redis, background queues, and scalable architectures.",
      modules: [
        {
          slug: "be1-server-api-design",
          code: "BE1",
          title: "Server Fundamentals & API Design (REST/GraphQL, Idempotency, Rate Limiting, gRPC)",
          description:
            "One server language (Node.js, Python or Go), Validation & error handling, Logging & configuration, Backend testing, REST vs GraphQL, Pagination & filtering, API versioning, Idempotency, Rate limiting, gRPC & OpenAPI.",
          estimatedHours: 22,
          prerequisiteSlug: "cs4-databases-theory",
          learningOutcomes: [
            "Structure clean server apps with schema validation, structured logging, and centralized errors",
            "Compare REST, GraphQL, and gRPC + OpenAPI contracts",
            "Implement cursor pagination, API versioning, idempotency keys, and rate limiting",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question BE1 gate (4/5+) and explain REST vs. GraphQL vs. gRPC + Idempotency.",
            quizTitle: "BE1 Gate: Server Fundamentals & API Design",
            contentMarkdown: GFG_NOTES.BE1,
            questions: [
              {
                id: "be1-q1",
                question: "Why is cursor-based pagination preferred over `OFFSET 100000 LIMIT 20` on large tables?",
                options: [
                  "OFFSET still scans and discards 100,000 rows and drifts when rows are inserted",
                  "Cursor pagination disables indexes",
                  "OFFSET only works in GraphQL",
                  "Cursor pagination removes SQL",
                ],
                correctIndex: 0,
                explanation: "Keyset/cursor pagination seeks directly via an indexed WHERE clause in O(log n).",
                topicTag: "Pagination",
              },
              {
                id: "be1-q2",
                question: "How does an `Idempotency-Key` protect a `POST /payments` endpoint?",
                options: [
                  "It encrypts credit cards",
                  "Retries with the same key return the stored original response instead of charging twice",
                  "It bypasses authentication",
                  "It disables TLS",
                ],
                correctIndex: 1,
                explanation: "Clients can safely retry after network timeouts without duplicate side effects.",
                topicTag: "Idempotency",
              },
              {
                id: "be1-q3",
                question: "When is gRPC typically chosen over JSON/REST?",
                options: [
                  "Public SEO web pages",
                  "High-throughput, strongly typed internal service-to-service communication over HTTP/2",
                  "Static HTML forms",
                  "CSS delivery",
                ],
                correctIndex: 1,
                explanation: "Protobuf binary serialization + HTTP/2 streaming excel in microservice meshes.",
                topicTag: "gRPC",
              },
              {
                id: "be1-q4",
                question: "What HTTP status code and header should a rate-limited endpoint return?",
                options: [
                  "200 OK",
                  "429 Too Many Requests with Retry-After",
                  "301 Redirect",
                  "500 Internal Server Error",
                ],
                correctIndex: 1,
                explanation: "429 + Retry-After tells well-behaved clients when to back off.",
                topicTag: "Rate Limiting",
              },
              {
                id: "be1-q5",
                question: "Why generate an OpenAPI spec for your REST API?",
                options: [
                  "It replaces PostgreSQL",
                  "It provides machine-readable documentation, client SDK generation, and contract testing",
                  "It speeds up bcrypt",
                  "It disables CORS",
                ],
                correctIndex: 1,
                explanation: "OpenAPI keeps backend contracts and frontend/partner consumers in sync.",
                topicTag: "OpenAPI",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 BE1 drills.",
            contentMarkdown: `Build cursor pagination, idempotency middleware, and token-bucket rate limiting.`,
            tasks: [
              {
                title: "Cursor Pagination Endpoint",
                description: "Implement GET /api/items?cursor=...&limit=20 returning nextCursor.",
                acceptanceCriteria: "Consistent pages even when new rows are inserted.",
              },
              {
                title: "Idempotency-Key Middleware",
                description: "Store idempotency key + response in DB/Redis so duplicate POSTs replay safely.",
                acceptanceCriteria: "Two identical POSTs with same key create only 1 record.",
              },
              {
                title: "Integration Test Suite",
                description: "Test 201, 400 validation, 429 rate-limit, and cursor pagination.",
                acceptanceCriteria: "All tests pass against test DB.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your OpenAPI spec + idempotency/rate-limit integration tests.",
            contentMarkdown: `### Commitment Task: Contract-First API + Tests
Publish an OpenAPI YAML/JSON spec alongside passing integration tests for pagination, validation, and idempotency.`,
            task: {
              title: "OpenAPI + Integration Test Proof",
              description: "Commit OpenAPI spec and passing API tests.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship a versioned `/api/v1` service with OpenAPI docs, cursor pagination, idempotency, and rate limiting.",
            contentMarkdown: `### BE1 Project: Production-Ready REST Service
Build a typed Node/Python/Go API with \`/v1\` routing, OpenAPI docs, structured logging, cursor pagination, idempotency keys, and rate limiting.`,
            rubricItems: [
              "Input validation + zero stack-trace leaks",
              "Cursor pagination + filtering",
              "Idempotency-Key support on mutations",
              "Rate limiter returning 429 + Retry-After",
              "OpenAPI spec + integration tests",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "be1-sr1",
              topic: "Rate Limiting",
              prompt: "Why does a Fixed Window counter allow 2x burst traffic at window boundaries, and how does Sliding Window / Token Bucket fix it?",
              expectedKeyPoints: "Requests at 00:59 and 01:01 fall in adjacent windows; sliding window or token bucket smooths bursts.",
            },
          ],
        },
        {
          slug: "be2-auth-databases-practice",
          code: "BE2",
          title: "Auth, Identity & Databases in Practice (OAuth2/OIDC, Argon2, Postgres, Redis, Search)",
          description:
            "Sessions vs JWT, OAuth2 & OIDC, RBAC vs ABAC, Password hashing (argon2), PostgreSQL deep dive, Redis caching, Schema migrations, Query tuning with EXPLAIN, Caching strategies & invalidation, Search (Postgres FTS, Elasticsearch).",
          estimatedHours: 24,
          prerequisiteSlug: "be1-server-api-design",
          learningOutcomes: [
            "Implement Argon2 password hashing, OAuth2/OIDC flows, and RBAC/ABAC",
            "Tune PostgreSQL queries with EXPLAIN ANALYZE and safe zero-downtime migrations",
            "Apply Redis cache-aside, write-through, and stampede prevention",
            "Implement full-text search with Postgres FTS (tsvector) or Elasticsearch",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question BE2 gate (4/5+) and explain Sessions vs. JWT + Cache Invalidation.",
            quizTitle: "BE2 Gate: Auth & Production Databases",
            contentMarkdown: GFG_NOTES.BE2,
            questions: [
              {
                id: "be2-q1",
                question: "Why is Argon2id preferred over SHA-256 for password hashing?",
                options: [
                  "SHA-256 is reversible",
                  "Argon2id is salted and memory-hard/slow, resisting GPU brute-force attacks",
                  "Argon2id runs in CSS",
                  "SHA-256 cannot hash strings",
                ],
                correctIndex: 1,
                explanation: "Fast hashes like SHA-256 can be brute-forced at billions of guesses/sec on GPUs.",
                topicTag: "Password Hashing",
              },
              {
                id: "be2-q2",
                question: "What does OpenID Connect (OIDC) add on top of OAuth 2.0?",
                options: [
                  "SQL migrations",
                  "An Identity layer (ID Token + /userinfo) proving who the user is",
                  "Redis caching",
                  "WebSockets",
                ],
                correctIndex: 1,
                explanation: "OAuth2 alone is for delegated authorization; OIDC standardizes authentication.",
                topicTag: "OAuth2 & OIDC",
              },
              {
                id: "be2-q3",
                question: "What is a 'Cache Stampede' (Thundering Herd) and how do you mitigate it?",
                options: [
                  "When a hot cache key expires and thousands of concurrent requests hit the DB simultaneously; mitigate with singleflight/locking or probabilistic early refresh",
                  "When Redis runs out of strings",
                  "When SQL tables have too many rows",
                  "When cookies expire",
                ],
                correctIndex: 0,
                explanation: "Coalescing concurrent misses prevents DB overload.",
                topicTag: "Caching Strategies",
              },
              {
                id: "be2-q4",
                question: "How do you accelerate PostgreSQL Full-Text Search (`to_tsvector`)?",
                options: [
                  "With a GIN index on the tsvector column",
                  "With LIKE '%term%'",
                  "With a Hash index",
                  "By disabling WAL",
                ],
                correctIndex: 0,
                explanation: "GIN indexes map lexemes to row pointers for sub-millisecond text search.",
                topicTag: "Postgres FTS",
              },
              {
                id: "be2-q5",
                question: "Why use expand-and-contract for zero-downtime schema migrations?",
                options: [
                  "So old and new app versions can run simultaneously during rolling deploys without breaking queries",
                  "To skip backups",
                  "To delete indexes",
                  "Because Postgres doesn't support ALTER TABLE",
                ],
                correctIndex: 0,
                explanation: "Additive changes first keep backward compatibility during zero-downtime rollouts.",
                topicTag: "Schema Migrations",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 BE2 drills.",
            contentMarkdown: `Practice Argon2/RBAC, Redis cache-aside, and Postgres GIN FTS.`,
            tasks: [
              {
                title: "RBAC + ABAC Ownership Guard",
                description: "Enforce role + resource ownership checks on protected endpoints.",
                acceptanceCriteria: "Cross-user access returns 403 Forbidden.",
              },
              {
                title: "Redis Cache-Aside with Invalidation",
                description: "Cache a query with TTL + jitter and invalidate on PATCH/DELETE.",
                acceptanceCriteria: "Cache hit verified; update immediately reflects new data.",
              },
              {
                title: "Postgres FTS with GIN Index",
                description: "Add a tsvector + GIN index and verify Index Scan with EXPLAIN ANALYZE.",
                acceptanceCriteria: "Ranked search results returned in < 10ms.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your EXPLAIN ANALYZE FTS + Redis cache invalidation benchmark.",
            contentMarkdown: `### Commitment Task: Search & Cache Benchmark
Commit your GIN FTS + Redis cache-aside implementation with before/after latency measurements.`,
            task: {
              title: "Search & Cache Benchmark Proof",
              description: "Commit FTS + Redis code and latency metrics.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship an authenticated Knowledge Base API with OAuth2/Argon2, Postgres FTS, and Redis caching.",
            contentMarkdown: `### BE2 Project: Authenticated Search & Cache API
Build a multi-user Knowledge Base API featuring Argon2/session auth, RBAC/ABAC, Postgres FTS with GIN index, and Redis cache-aside.`,
            rubricItems: [
              "Argon2/bcrypt + HttpOnly sessions + RBAC/ABAC",
              "Postgres FTS with GIN index",
              "Redis cache-aside with write invalidation",
              "Versioned schema migrations",
              "EXPLAIN ANALYZE notes in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "be2-sr1",
              topic: "OAuth2 vs OIDC",
              prompt: "Why shouldn't you use a raw OAuth2 access token intended for GitHub's API as your own app's session?",
              expectedKeyPoints: "OAuth2 access tokens are scoped for the provider's API; use OIDC ID tokens / userinfo to establish your own app session.",
            },
          ],
        },
        {
          slug: "be3-background-architecture",
          code: "BE3",
          title: "Background Systems & Architecture (Queues, Brokers, Storage, Sharding)",
          description:
            "Job queues, Webhooks, Event-driven systems, Message brokers (Kafka, RabbitMQ, SQS), File uploads & object storage, Monolith vs microservices, Scaling: horizontal, sharding, queues, System design practice.",
          estimatedHours: 24,
          prerequisiteSlug: "be2-auth-databases-practice",
          learningOutcomes: [
            "Design reliable background job queues with retries, backoff, and Dead Letter Queues (DLQ)",
            "Compare Kafka (log/stream), RabbitMQ (routing), and SQS (managed queue)",
            "Use presigned S3 URLs for direct-to-object-storage file uploads",
            "Evaluate Monolith vs. Microservices, horizontal scaling, and database sharding",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question BE3 gate (4/5+) and explain Kafka vs. SQS + Monolith vs. Microservices.",
            quizTitle: "BE3 Gate: Background Systems & Architecture",
            contentMarkdown: GFG_NOTES.BE3,
            questions: [
              {
                id: "be3-q1",
                question: "Why use S3 presigned URLs instead of uploading 50MB files through your Node/Express API?",
                options: [
                  "Presigned URLs bypass TLS",
                  "The client uploads directly to object storage, keeping API workers and memory free",
                  "S3 cannot store files under 1MB",
                  "Express cannot parse JSON",
                ],
                correctIndex: 1,
                explanation: "Direct-to-storage uploads eliminate API bandwidth and memory bottlenecks.",
                topicTag: "Object Storage",
              },
              {
                id: "be3-q2",
                question: "What is the purpose of a Dead Letter Queue (DLQ)?",
                options: [
                  "To delete messages immediately",
                  "To isolate messages that repeatedly fail processing so they don't block healthy jobs",
                  "To speed up DNS",
                  "To store SQL migrations",
                ],
                correctIndex: 1,
                explanation: "DLQs preserve failing payloads for inspection and replay without stalling the main queue.",
                topicTag: "Job Queues & DLQ",
              },
              {
                id: "be3-q3",
                question: "What distinguishes Apache Kafka from a traditional queue like SQS?",
                options: [
                  "Kafka is a partitioned, persistent commit log where consumers track offsets and can replay events",
                  "Kafka deletes messages the instant one consumer reads them",
                  "SQS runs only in the browser",
                  "Kafka cannot scale horizontally",
                ],
                correctIndex: 0,
                explanation: "Kafka retains events for a configured period, allowing multiple consumer groups to replay.",
                topicTag: "Message Brokers",
              },
              {
                id: "be3-q4",
                question: "Why should most teams start with a Modular Monolith rather than Microservices?",
                options: [
                  "Microservices cannot use PostgreSQL",
                  "Monoliths avoid distributed network latency, partial failures, and operational complexity early on",
                  "Monoliths cannot be containerized",
                  "Microservices don't support TypeScript",
                ],
                correctIndex: 1,
                explanation: "Distributed systems add network, tracing, and deployment overhead.",
                topicTag: "Monolith vs Microservices",
              },
              {
                id: "be3-q5",
                question: "What problem does Consistent Hashing solve when sharding databases or caches?",
                options: [
                  "It minimizes key remapping when shard nodes are added or removed",
                  "It replaces primary keys",
                  "It eliminates SQL JOINs",
                  "It encrypts passwords",
                ],
                correctIndex: 0,
                explanation: "Consistent hashing only moves ~1/N of keys when a node joins/leaves.",
                topicTag: "Sharding & Scaling",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 BE3 drills.",
            contentMarkdown: `Build a retry+DLQ worker, idempotent webhook consumer, and system design doc.`,
            tasks: [
              {
                title: "Worker with Exponential Backoff + DLQ",
                description: "Implement a job queue consumer that retries 3 times with backoff before moving to DLQ.",
                acceptanceCriteria: "Poison job lands in DLQ after 3 attempts without crashing worker.",
              },
              {
                title: "Presigned Upload Flow",
                description: "Generate a time-limited signed upload URL with MIME/size constraints.",
                acceptanceCriteria: "Expired or oversized upload is rejected.",
              },
              {
                title: "System Design Diagram (URL Shortener / Notification System)",
                description: "Draft a Mermaid architecture diagram with load balancers, cache, DB, and queues.",
                acceptanceCriteria: "Includes capacity estimates and bottleneck analysis.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your DLQ worker + System Design ADR to GitHub.",
            contentMarkdown: `### Commitment Task: System Design & Queue Resilience
Commit your retry/DLQ worker and a system design doc justifying why you kept a modular monolith or split a worker service.`,
            task: {
              title: "DLQ Worker & System Design Proof",
              description: "Commit worker code and system design ADR.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship an Event-Driven Media/Notification Pipeline with queues, webhooks, and object storage.",
            contentMarkdown: `### BE3 Project: Event-Driven Pipeline
Build an API + background worker system supporting presigned uploads, idempotent webhook ingestion, retries with DLQ, and horizontal worker scaling.`,
            rubricItems: [
              "Async job queue with exponential backoff + DLQ",
              "Idempotent webhook receiver",
              "Presigned object storage flow",
              "Stateless API ready for horizontal scaling",
              "System design diagram in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "be3-sr1",
              topic: "Outbox Pattern",
              prompt: "How does the Transactional Outbox pattern prevent dual-write inconsistency between PostgreSQL and Kafka/SQS?",
              expectedKeyPoints: "Write the domain change and an outbox event row in the same ACID DB transaction, then relay outbox rows asynchronously.",
            },
          ],
        },
      ],
    },
    {
      slug: "devops-infrastructure",
      name: "IV. DevOps and Infrastructure — Ship and Run It",
      order: 4,
      weeksLabel: "Phase IV",
      goal: "Master Linux, Docker, CI/CD, Cloud fundamentals, Observability, Nginx, Terraform, Kubernetes, and Secrets management.",
      modules: [
        {
          slug: "ops1-linux-docker-cicd",
          code: "OPS1",
          title: "Linux, Docker & CI/CD (Shell, systemd, Multi-Stage Docker, Blue-Green/Canary)",
          description:
            "Linux daily usage, Shell & bash scripting, Permissions/processes/systemd, Docker & containers, Dockerfile best practices & image layers, Docker Compose, CI/CD pipelines, Deploy strategies (blue-green, canary, rollbacks), Feature flags.",
          estimatedHours: 20,
          prerequisiteSlug: "be3-background-architecture",
          learningOutcomes: [
            "Navigate Linux permissions, systemd services, and defensive Bash scripts",
            "Write lean multi-stage Dockerfiles and Docker Compose stacks",
            "Design CI/CD pipelines with blue-green, canary, rollback, and feature flag strategies",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question OPS1 gate (4/5+) and explain Blue-Green vs. Canary deployments.",
            quizTitle: "OPS1 Gate: Linux, Docker & CI/CD",
            contentMarkdown: GFG_NOTES.OPS1,
            questions: [
              {
                id: "ops1-q1",
                question: "What does `set -euo pipefail` at the top of a Bash script do?",
                options: [
                  "Runs the script as root",
                  "Exits immediately on command errors, unset variables, or failed pipeline stages",
                  "Disables logging",
                  "Compresses files",
                ],
                correctIndex: 1,
                explanation: "Defensive Bash flags catch silent failures in CI/CD scripts.",
                topicTag: "Bash Scripting",
              },
              {
                id: "ops1-q2",
                question: "What is the key advantage of a Canary deployment over Big-Bang replacement?",
                options: [
                  "It requires no health checks",
                  "It limits blast radius by exposing a small % of traffic to the new release first",
                  "It deletes the database",
                  "It skips CI tests",
                ],
                correctIndex: 1,
                explanation: "Canary releases catch regressions on real traffic before 100% rollout.",
                topicTag: "Deploy Strategies",
              },
              {
                id: "ops1-q3",
                question: "How do Feature Flags reduce deployment risk?",
                options: [
                  "They decouple code deployment from user-facing feature activation, enabling instant kill-switches",
                  "They replace Docker",
                  "They disable authentication",
                  "They speed up SQL joins",
                ],
                correctIndex: 0,
                explanation: "Broken features can be toggled off without waiting for a full redeploy.",
                topicTag: "Feature Flags",
              },
              {
                id: "ops1-q4",
                question: "In Linux, what does `chmod 600 ~/.ssh/id_ed25519` grant?",
                options: [
                  "Read/write for owner only; zero access for group and others",
                  "Full execute for everyone",
                  "Read-only for everyone",
                  "Deletes the file",
                ],
                correctIndex: 0,
                explanation: "SSH requires private keys to be unreadable by group/world (600).",
                topicTag: "Linux Permissions",
              },
              {
                id: "ops1-q5",
                question: "Why use `systemd` for a bare-metal Linux service?",
                options: [
                  "It compiles TypeScript",
                  "It manages auto-restart on crash, boot startup, resource limits, and journald logging",
                  "It is a CSS framework",
                  "It replaces PostgreSQL",
                ],
                correctIndex: 1,
                explanation: "systemd supervises daemons reliably in Linux.",
                topicTag: "systemd",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 OPS1 drills.",
            contentMarkdown: `Write a defensive Bash script, multi-stage Dockerfile, and CI workflow.`,
            tasks: [
              {
                title: "Defensive Bash Backup Script",
                description: "Write a backup/healthcheck script with `set -euo pipefail` and exit trap.",
                acceptanceCriteria: "Exits non-zero on missing env var or failed command.",
              },
              {
                title: "Multi-Stage Dockerfile + Compose",
                description: "Containerize app + Postgres with healthcheck and non-root user.",
                acceptanceCriteria: "docker compose up boots cleanly.",
              },
              {
                title: "CI/CD + Feature Flag Toggle",
                description: "Add a feature flag config and automated CI lint/test/build workflow.",
                acceptanceCriteria: "CI workflow passes on PR.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your Docker Compose stack + Bash script + rollback runbook.",
            contentMarkdown: `### Commitment Task: One-Command Boot & Rollback Plan
Commit your Compose stack and document your exact rollback procedure.`,
            task: {
              title: "Compose & Rollback Proof",
              description: "Commit Docker Compose + rollback runbook.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship a containerized app with automated CI/CD, healthchecks, and feature flags.",
            contentMarkdown: `### OPS1 Project: Zero-Downtime CI/CD Stack
Containerize a full-stack app with multi-stage Docker, Compose healthchecks, GitHub Actions CI/CD, and a runtime feature flag.`,
            rubricItems: [
              "Multi-stage non-root Dockerfile",
              "Docker Compose with DB healthchecks",
              "CI pipeline (lint -> test -> build)",
              "Feature flag kill-switch working",
              "Rollback steps in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "ops1-sr1",
              topic: "Docker Layers",
              prompt: "Why should you combine `apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/*` in one `RUN` layer?",
              expectedKeyPoints: "Deleting files in a later RUN layer doesn't shrink earlier layers; cleaning in the same RUN keeps image size small.",
            },
          ],
        },
        {
          slug: "ops2-cloud-observability-infra",
          code: "OPS2",
          title: "Cloud, Observability & Infrastructure (AWS/GCP, SLOs, Nginx, Terraform, K8s)",
          description:
            "Cloud fundamentals (AWS/GCP), Compute/storage/IAM/VPC basics, Cost awareness, Monitoring & logging, Metrics/tracing/alerting, SLOs & dashboards, Nginx & reverse proxies, Infrastructure as code (Terraform), Kubernetes basics, Secrets management.",
          estimatedHours: 24,
          prerequisiteSlug: "ops1-linux-docker-cicd",
          learningOutcomes: [
            "Design basic VPCs, least-privilege IAM roles, and cost-aware cloud compute/storage",
            "Instrument logs, Prometheus metrics, OpenTelemetry traces, and SLO error budgets",
            "Configure Nginx reverse proxies, Terraform IaC, Kubernetes Pods/Services, and Secrets managers",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question OPS2 gate (4/5+) and explain SLIs/SLOs + Terraform state.",
            quizTitle: "OPS2 Gate: Cloud, Observability & IaC",
            contentMarkdown: GFG_NOTES.OPS2,
            questions: [
              {
                id: "ops2-q1",
                question: "What are the Three Pillars of Observability?",
                options: [
                  "HTML, CSS, JS",
                  "Logs, Metrics, and Distributed Traces",
                  "DNS, TCP, UDP",
                  "Git, Docker, Nginx",
                ],
                correctIndex: 1,
                explanation: "Logs, metrics, and traces together answer what broke, how often, and where.",
                topicTag: "Observability",
              },
              {
                id: "ops2-q2",
                question: "What is an 'Error Budget' in SRE?",
                options: [
                  "100% - SLO (the acceptable amount of unreliability before halting risky feature releases)",
                  "Cloud billing limit",
                  "Number of unit tests",
                  "Max database connections",
                ],
                correctIndex: 0,
                explanation: "Error budgets balance feature velocity against reliability.",
                topicTag: "SLOs",
              },
              {
                id: "ops2-q3",
                question: "Why must Terraform remote state (e.g., S3 + locking) be used in teams?",
                options: [
                  "To run SQL queries",
                  "To prevent concurrent `terraform apply` runs from corrupting infrastructure state",
                  "To speed up Nginx",
                  "To replace Docker",
                ],
                correctIndex: 1,
                explanation: "State locking ensures only one engineer mutates infra at a time.",
                topicTag: "Terraform",
              },
              {
                id: "ops2-q4",
                question: "In Kubernetes, why use a `Service` in front of a `Deployment`'s Pods?",
                options: [
                  "Pod IPs are ephemeral and change on restarts; a Service provides a stable virtual IP/DNS and load balancing",
                  "Services store PostgreSQL data",
                  "Pods cannot run HTTP",
                  "To disable TLS",
                ],
                correctIndex: 0,
                explanation: "Services decouple clients from ephemeral Pod lifecycles.",
                topicTag: "Kubernetes",
              },
              {
                id: "ops2-q5",
                question: "Where should production databases live inside a cloud VPC?",
                options: [
                  "Public subnet with 0.0.0.0/0 open",
                  "Private subnet with security group allowing access only from the app tier",
                  "Inside the browser",
                  "In GitHub",
                ],
                correctIndex: 1,
                explanation: "Databases should never be exposed directly to the public internet.",
                topicTag: "Cloud VPC",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 OPS2 drills.",
            contentMarkdown: `Configure Nginx, Kubernetes manifests/Terraform, and a metrics/SLO spec.`,
            tasks: [
              {
                title: "Nginx Reverse Proxy Config",
                description: "Write an nginx.conf proxying /api to backend with timeouts, gzip, and security headers.",
                acceptanceCriteria: "nginx -t passes validation.",
              },
              {
                title: "Kubernetes Deployment + Service YAML",
                description: "Write Deployment (with liveness/readiness probes + resource limits) and ClusterIP Service.",
                acceptanceCriteria: "Validates cleanly with kubectl apply --dry-run=client.",
              },
              {
                title: "SLO & Alerting Definition",
                description: "Define 2 SLIs, 2 SLOs (latency p95 & availability), and burn-rate alert thresholds.",
                acceptanceCriteria: "Documented clearly with actionable runbook links.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your Nginx + K8s/Terraform configs and SLO definitions.",
            contentMarkdown: `### Commitment Task: Infra-as-Code & SLO Spec
Commit your Nginx config, K8s/Terraform files, and SLO error-budget policy.`,
            task: {
              title: "IaC & SLO Proof",
              description: "Commit Nginx, K8s/Terraform, and SLO docs.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship a complete Infra Blueprint (Nginx + Docker/K8s + Terraform + Observability dashboard).",
            contentMarkdown: `### OPS2 Project: Production Infrastructure Blueprint
Combine Nginx reverse proxy, Terraform/K8s manifests, secret injection, and structured metrics/SLO dashboards for your app.`,
            rubricItems: [
              "Nginx reverse proxy with timeouts and headers",
              "Terraform or K8s manifests with resource limits & probes",
              "Zero hardcoded secrets in repo",
              "Metrics/logs + SLO targets documented",
              "Architecture diagram in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "ops2-sr1",
              topic: "Kubernetes Probes",
              prompt: "What is the difference between a Kubernetes `livenessProbe` and `readinessProbe`?",
              expectedKeyPoints: "Readiness removes the Pod from Service load-balancing when temporarily busy; Liveness restarts the container if it is deadlocked.",
            },
          ],
        },
      ],
    },
    {
      slug: "security-mandatory",
      name: "V. Security — Mandatory",
      order: 5,
      weeksLabel: "Phase V",
      goal: "Embed OWASP Top 10 defenses, threat modeling, supply-chain scanning, key management, and audit logging into every system.",
      modules: [
        {
          slug: "sec1-mandatory-security",
          code: "SEC1",
          title: "Mandatory Security (OWASP Top 10, Threat Modeling, SQLi/CSRF/SSRF & Audit Logs)",
          description:
            "OWASP Top 10, TLS & encryption, Threat modeling, Secure coding, Injection/CSRF/SSRF explained, Input validation & parameterized queries, Dependency & supply-chain scanning, Certificates/HSTS/key management, Least privilege & audit logs.",
          estimatedHours: 18,
          prerequisiteSlug: "ops2-cloud-observability-infra",
          learningOutcomes: [
            "Audit apps against OWASP Top 10 (Broken Access Control, Injection, SSRF, Cryptographic Failures)",
            "Perform STRIDE threat modeling on new features before coding",
            "Enforce parameterized queries, CSRF tokens/SameSite, SSRF allowlists, and HSTS",
            "Automate dependency/supply-chain scanning and tamper-evident audit logs",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question SEC1 gate (4/5+) and explain SQLi vs. CSRF vs. SSRF.",
            quizTitle: "SEC1 Gate: Mandatory Application Security",
            contentMarkdown: GFG_NOTES.SEC1,
            questions: [
              {
                id: "sec1-q1",
                question: "How does an attacker exploit SSRF (Server-Side Request Forgery) in cloud environments?",
                options: [
                  "By styling buttons with CSS",
                  "By tricking the backend into fetching internal services or cloud metadata endpoints (169.254.169.254)",
                  "By running npm install",
                  "By opening DevTools",
                ],
                correctIndex: 1,
                explanation: "SSRF abuses the server's trusted internal network position.",
                topicTag: "SSRF",
              },
              {
                id: "sec1-q2",
                question: "Which combination best defends against CSRF on cookie-authenticated endpoints?",
                options: [
                  "Using GET for state changes",
                  "SameSite=Lax/Strict cookies + unpredictable anti-CSRF tokens on mutations",
                  "Disabling HTTPS",
                  "Storing passwords in plaintext",
                ],
                correctIndex: 1,
                explanation: "SameSite + CSRF tokens prevent cross-site forged mutations.",
                topicTag: "CSRF",
              },
              {
                id: "sec1-q3",
                question: "What does the HTTP `Strict-Transport-Security` (HSTS) header enforce?",
                options: [
                  "Compresses JSON",
                  "Instructs browsers to only connect via HTTPS, preventing downgrade/SSL-stripping attacks",
                  "Disables cookies",
                  "Enables CORS *",
                ],
                correctIndex: 1,
                explanation: "HSTS upgrades all future requests to HTTPS automatically.",
                topicTag: "HSTS & TLS",
              },
              {
                id: "sec1-q4",
                question: "In STRIDE threat modeling, what does 'E' stand for?",
                options: [
                  "Encryption",
                  "Elevation of Privilege",
                  "Event Loop",
                  "Endpoint",
                ],
                correctIndex: 1,
                explanation: "STRIDE: Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege.",
                topicTag: "Threat Modeling",
              },
              {
                id: "sec1-q5",
                question: "Why run automated dependency scanning (`npm/pnpm audit`, Trivy) in CI?",
                options: [
                  "To detect known CVEs in third-party packages and container base images before shipping",
                  "To speed up CSS rendering",
                  "To bypass unit tests",
                  "To generate SQL schemas",
                ],
                correctIndex: 0,
                explanation: "Modern apps rely heavily on transitive dependencies that require continuous CVE monitoring.",
                topicTag: "Supply Chain Security",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 SEC1 drills.",
            contentMarkdown: `Run a STRIDE threat model, SSRF URL guard, and dependency CVE scan.`,
            tasks: [
              {
                title: "STRIDE Threat Model Document",
                description: "Map 5 threats (Spoofing, Tampering, IDOR, SSRF, DoS) and mitigations for a target app.",
                acceptanceCriteria: "Each threat has a concrete code/infra mitigation.",
              },
              {
                title: "SSRF-Safe URL Fetcher",
                description: "Validate user-supplied URLs: allow only https:, resolve DNS, and block private/loopback/link-local IPs.",
                acceptanceCriteria: "http://127.0.0.1 and http://169.254.169.254 are rejected.",
              },
              {
                title: "CI Supply-Chain & Audit Log",
                description: "Add `pnpm audit` to CI and write an append-only audit log helper for sensitive actions.",
                acceptanceCriteria: "Audit log captures actorId, action, targetId, and timestamp.",
              },
            ],
          },
          commitment: {
            gateSummary: "Commit your STRIDE threat model + SSRF/CSRF/Audit-Log patches.",
            contentMarkdown: `### Commitment Task: Security Audit & Threat Model
Commit your STRIDE document and verify zero high/critical CVEs and SSRF/IDOR protections.`,
            task: {
              title: "Threat Model & Security Patch Proof",
              description: "Commit STRIDE doc and security hardening.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Harden an existing full-stack app to pass an OWASP Top 10 + Supply-Chain checklist.",
            contentMarkdown: `### SEC1 Project: Full-Stack Security Hardening
Audit and harden a full-stack application with parameterized queries, HSTS/CSP, SSRF guards, CSRF/SameSite, audit logs, and CI CVE scanning.`,
            rubricItems: [
              "STRIDE threat model documented",
              "Zero SQLi, XSS, CSRF, or SSRF gaps",
              "HSTS + CSP headers configured",
              "Tamper-evident audit logs for sensitive mutations",
              "Automated dependency scan in CI",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "sec1-sr1",
              topic: "SSRF",
              prompt: "Why isn't checking `url.startsWith('https://')` enough to prevent SSRF?",
              expectedKeyPoints: "Attackers can use redirects, DNS rebinding, or private/internal hostnames over HTTPS; resolve IP and block RFC1918/loopback/link-local ranges.",
            },
          ],
        },
      ],
    },
    {
      slug: "production-reality",
      name: "VI. Production Reality — What the Job Really Is",
      order: 6,
      weeksLabel: "Phase VI (Final)",
      goal: "Build real-world engineering habits: debugging production bugs, incident postmortems, load testing, ADRs, reading large codebases, and shipping end-to-end.",
      modules: [
        {
          slug: "prod1-production-engineering",
          code: "PROD1",
          title: "Production Habits, Incident Postmortems, Load Testing, ADRs & End-to-End Capstone",
          description:
            "Debugging production bugs, Handling outages, Writing docs, Reading large codebases, Incident response & blameless postmortems, Profiling & load testing, Code review & collaboration, Architecture decision records (ADRs), Capstone: ship a real app end to end.",
          estimatedHours: 32,
          prerequisiteSlug: "sec1-mandatory-security",
          learningOutcomes: [
            "Triage production outages: mitigate first, root-cause second, and write blameless postmortems",
            "Profile CPU/memory bottlenecks and run k6/Artillery load tests",
            "Navigate unfamiliar codebases, write crisp ADRs, and give constructive code reviews",
            "Ship a complete production application end-to-end",
          ],
          tutorial: {
            gateSummary:
              "Pass the 5-question PROD1 gate (4/5+) and explain Blameless Postmortems + ADRs.",
            quizTitle: "PROD1 Gate: Production Engineering Reality",
            contentMarkdown: GFG_NOTES.PROD1,
            questions: [
              {
                id: "prod1-q1",
                question: "During a severe production outage right after a deploy, what is the FIRST priority?",
                options: [
                  "Assign blame in Slack",
                  "Restore service / mitigate impact (e.g., rollback or disable feature flag)",
                  "Refactor the database schema",
                  "Rewrite in another language",
                ],
                correctIndex: 1,
                explanation: "Stop the bleeding first; investigate root cause once users are safe.",
                topicTag: "Outage Handling",
              },
              {
                id: "prod1-q2",
                question: "Why should incident postmortems be 'blameless'?",
                options: [
                  "So engineers hide mistakes",
                  "To encourage honest reporting and fix systemic process/tooling gaps rather than punishing individuals",
                  "To skip writing action items",
                  "Because logs are deleted",
                ],
                correctIndex: 1,
                explanation: "Blameless culture surfaces real systemic weaknesses and prevents repeat incidents.",
                topicTag: "Blameless Postmortems",
              },
              {
                id: "prod1-q3",
                question: "Why track p95 and p99 latency in load tests instead of only average latency?",
                options: [
                  "Averages hide tail latency experienced by your slowest 1–5% of users",
                  "p99 is always smaller than average",
                  "Load tests cannot compute averages",
                  "Browsers only care about p50",
                ],
                correctIndex: 0,
                explanation: "Tail latency reveals lock contention, GC pauses, and N+1 bottlenecks.",
                topicTag: "Load Testing",
              },
              {
                id: "prod1-q4",
                question: "What should an Architecture Decision Record (ADR) capture?",
                options: [
                  "Only the final code diff",
                  "Context, the decision made, alternatives considered, and trade-offs/consequences",
                  "User passwords",
                  "CSS colors",
                ],
                correctIndex: 1,
                explanation: "ADRs preserve the 'why' for future engineers joining the codebase.",
                topicTag: "ADRs",
              },
              {
                id: "prod1-q5",
                question: "What is the fastest way to understand an unfamiliar large codebase?",
                options: [
                  "Read every file alphabetically",
                  "Trace a real request from router/entrypoint through services, DB queries, and integration tests",
                  "Delete tests",
                  "Disable TypeScript",
                ],
                correctIndex: 1,
                explanation: "Tracing vertical slices + reading tests reveals real architecture quickly.",
                topicTag: "Reading Codebases",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 PROD1 drills.",
            contentMarkdown: `Write an ADR, a blameless postmortem, and run a load test.`,
            tasks: [
              {
                title: "Write 2 ADRs",
                description: "Document database choice and auth/caching strategy in docs/adr/.",
                acceptanceCriteria: "Includes Context, Decision, Alternatives, and Consequences.",
              },
              {
                title: "Run a Load Test & Capture p95",
                description: "Run k6/autocannon against your API, record p95 latency and req/sec.",
                acceptanceCriteria: "Document bottleneck and optimization.",
              },
              {
                title: "Blameless Postmortem Drill",
                description: "Simulate an outage (e.g., bad env/DB pool exhaustion), recover, and write a blameless postmortem.",
                acceptanceCriteria: "Includes timeline, root cause, and 3 concrete action items.",
              },
            ],
          },
          commitment: {
            gateSummary: "Complete 2 peer code reviews + publish your load test & postmortem report.",
            contentMarkdown: `### Commitment Task: Peer Review & Production Readiness
Complete 2 structured peer reviews in the Peer Review Hub and commit your ADR + load test report.`,
            task: {
              title: "ADRs, Load Test & Peer Review Proof",
              description: "Commit ADRs + load test results and review 2 peers.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Capstone: Ship a real app end to end with CI/CD, security hardening, observability, load tests, and ADRs.",
            contentMarkdown: `### VI. Final Capstone: Ship a Real App End-to-End
Build, containerize, secure, load-test, and deploy a real production application from scratch with ADRs, CI/CD, observability, and runbooks.`,
            rubricItems: [
              "Production app live with automated CI/CD & Docker",
              "Security hardened (OWASP Top 10, least privilege, audit logs)",
              "Observability (structured logs, metrics, SLO targets)",
              "Load test report (p95/p99) + ADRs committed",
              "Blameless postmortem / incident runbook in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "prod1-sr1",
              topic: "Tail Latency",
              prompt: "Why can a service with 20ms average latency still have a 1,500ms p99?",
              expectedKeyPoints: "Occasional GC pauses, lock contention, cold caches, or DB connection pool queueing affect 1% of requests.",
            },
          ],
        },
      ],
    },
  ],
};
