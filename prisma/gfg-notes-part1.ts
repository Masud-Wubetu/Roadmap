export const GFG_NOTES_PART1 = {
  CS1: `## GeeksforGeeks Comprehensive Notes: Programming Foundations

### 1. C Programming: Memory Layout, Pointers & Structs
Every C process is organized into four distinct virtual memory regions:
1. **Text (Code) Segment**: Stores compiled machine instructions. Read-only and shareable across processes running the same binary.
2. **Initialized Data & BSS**: Global and \`static\` variables. Initialized globals live in Data; zero-initialized globals live in BSS.
3. **Heap**: Dynamic memory allocated at runtime via \`malloc(size)\`, \`calloc(n, size)\`, or \`realloc(ptr, newSize)\`. Grows upward toward higher addresses and must be explicitly released with \`free(ptr)\` to avoid memory leaks.
4. **Stack**: Stores function call frames—local variables, parameters, and return addresses—in LIFO order. Grows downward; exceeding stack capacity causes a **Stack Overflow** (e.g., infinite recursion).

**Pointers & Pointer Arithmetic**:
- A pointer stores the memory address of another variable (\`int *p = &x;\`).
- Incrementing a pointer (\`p + 1\`) advances by \`sizeof(*p)\` bytes, not 1 byte.
- **Null Pointer**: \`int *p = NULL;\` — always check before dereferencing.
- **Dangling Pointer (Use-After-Free)**: Calling \`free(p)\` returns memory to the allocator, but \`p\` still holds the old address. Always set \`p = NULL;\` after freeing.

**Structs & Memory Alignment**:
Compilers insert **padding bytes** between \`struct\` fields so multi-byte types align to CPU word boundaries (e.g., a \`char\` followed by an \`int\` uses 1 + 3 padding + 4 = 8 bytes). Order fields from largest to smallest alignment to minimize padding.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    double balance; // 8 bytes
    int id;         // 4 bytes (+ 4 bytes trailing padding = 16 bytes total)
} Account;

typedef struct {
    Account *items;
    size_t len;
    size_t cap;
} AccountVec;

void vec_push(AccountVec *v, Account acc) {
    if (v->len == v->cap) {
        v->cap = v->cap ? v->cap * 2 : 4;
        Account *next = realloc(v->items, v->cap * sizeof(Account));
        if (!next) exit(1);
        v->items = next;
    }
    v->items[v->len++] = acc;
}
\`\`\`
GFG Reference: [Memory Layout of C Programs](https://www.geeksforgeeks.org/memory-layout-of-c-program/) | [C Pointers](https://www.geeksforgeeks.org/c-pointers/) | [Structure Member Alignment](https://www.geeksforgeeks.org/structure-member-alignment-padding-and-data-packing/)

### 2. Data Structures & Algorithmic Thinking (Time & Space Complexity)
Big-O notation describes the upper bound of growth as input size $n \\to \\infty$, ignoring constant factors.

| Data Structure | Access | Search | Insert | Delete | Space | Key Mechanism |
| --- | --- | --- | --- | --- | --- | --- |
| **Array** | O(1) | O(n) / O(log n) sorted | O(n) | O(n) | O(n) | Contiguous memory; spatial CPU cache locality |
| **Dynamic Array** | O(1) | O(n) | O(1) amortized end | O(n) | O(n) | Doubles capacity on resize |
| **Linked List** | O(n) | O(n) | O(1) at pointer | O(1) at pointer | O(n) | Non-contiguous nodes + \`next\`/\`prev\` pointers |
| **Balanced BST (AVL/RB)** | O(log n) | O(log n) | O(log n) | O(log n) | O(n) | Maintains height balance via rotations |
| **Hash Table** | N/A | O(1) avg / O(n) worst | O(1) avg | O(1) avg | O(n) | Hash function + Separate Chaining or Open Addressing |

**Hash Table Collisions**:
- **Separate Chaining**: Each bucket holds a linked list (or balanced tree in Java 8+ when bucket size > 8).
- **Open Addressing**: Linear probing, quadratic probing, or double hashing stores all entries in the array itself; requires tombstones on deletion and resizing when load factor $\\alpha = n / m > 0.75$.
GFG Reference: [Data Structures](https://www.geeksforgeeks.org/data-structures/) | [Hashing](https://www.geeksforgeeks.org/hashing-data-structure/)

### 3. Recursion, Sorting, Searching & Graph Basics
- **Binary Search**: On a sorted array, compare \`mid = low + (high - low) / 2\` (avoids integer overflow) to halve the search space in **O(log n)** time and **O(1)** iterative space.
- **Merge Sort**: Divide-and-conquer; splits array in half, recursively sorts, and merges in linear time. **Guaranteed O(n log n)** worst-case, **stable**, uses **O(n)** extra space.
- **Quick Sort**: Partitions around a pivot. **O(n log n)** average, **in-place** (O(log n) stack), **unstable**, **O(n^2)** worst-case on already-sorted input with naive pivot (mitigated by randomized/median-of-three pivot).
- **Graph Representations & Traversals**:
  - **Adjacency List**: O(V + E) space — best for sparse real-world graphs.
  - **Adjacency Matrix**: O(V^2) space — O(1) edge lookup, best for dense graphs.
  - **BFS (Queue)**: Visits level-by-level in **O(V + E)**; finds **shortest path in unweighted graphs**.
  - **DFS (Stack/Recursion)**: Explores deep paths first in **O(V + E)**; used for **cycle detection**, **connected components**, and **topological sort (DAGs)**.
GFG Reference: [Binary Search](https://www.geeksforgeeks.org/binary-search/) | [Merge Sort](https://www.geeksforgeeks.org/merge-sort/) | [BFS vs DFS](https://www.geeksforgeeks.org/difference-between-bfs-and-dfs/)

### 4. Git & Version Control Internals
Git stores content in a content-addressable object database (\`.git/objects\`) using SHA-1/SHA-256 hashes: **blobs** (file contents), **trees** (directories), and **commits** (snapshot + parent pointer + author/message).
- **Branch**: Just a 41-byte movable pointer to a commit hash.
- **\`git merge\` vs. \`git rebase\`**: Merge preserves true branching history with a merge commit; Rebase replays commits onto a new base for a linear history (never rebase shared public branches!).
- **\`git revert\` vs. \`git reset\`**: \`revert\` creates a new inverse commit (safe for shared branches); \`reset\` rewrites branch pointers.
GFG Reference: [Git Tutorial](https://www.geeksforgeeks.org/git-tutorial/)`,

  CS2: `## GeeksforGeeks Comprehensive Notes: Operating Systems

### 1. Processes vs. Threads & CPU Scheduling
A **Process** is a program in execution. The OS kernel tracks each process using a **Process Control Block (PCB)** containing: Process ID (PID), Process State (\`New\`, \`Ready\`, \`Running\`, \`Waiting\`, \`Terminated\`), Program Counter, CPU Registers, Memory Management info (page table pointer), and Open File Descriptors.

A **Thread** is the smallest unit of CPU execution inside a process.
| Feature | Process | Thread |
| --- | --- | --- |
| **Memory Space** | Isolated virtual address space | Shares Code, Data, Heap, and File Descriptors |
| **Private State** | All segments | Own **Stack**, **Registers**, and **Program Counter** |
| **Context Switch** | Expensive (switches page tables / flushes TLB) | Fast (same address space) |
| **Crash Impact** | Isolated; one process crash doesn't kill others | One segfault kills the entire process |
| **User vs. Kernel Threads** | N/A | User-level (fast, 1 blocking syscall blocks all) vs. Kernel-level (true multi-core parallelism) |

**CPU Scheduling Algorithms**:
- **FCFS (First-Come, First-Served)**: Non-preemptive; suffers from the **Convoy Effect** (short jobs stuck behind one long CPU-bound job).
- **SJF / SRTF (Shortest Job / Remaining Time First)**: Minimizes average waiting time, but can starve long jobs and requires knowing burst times.
- **Round Robin**: Preemptive with a fixed **time quantum $q$**; too large = FCFS, too small = excessive context-switch overhead.
- **MLFQ (Multilevel Feedback Queue)**: Rewards I/O-bound interactive tasks with higher priority and demotes CPU-bound hogs.
GFG Reference: [Process vs Thread](https://www.geeksforgeeks.org/difference-between-process-and-thread/) | [CPU Scheduling](https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/)

### 2. Virtual Memory (Stack, Heap, mmap), File Systems & Syscalls
- **Virtual Memory & Paging**: Every process sees a contiguous virtual address space starting at \`0x0\`. Virtual memory is split into fixed-size **Pages** (typically 4 KB), mapped to physical RAM **Frames** via a **Page Table** managed by the **MMU (Memory Management Unit)**.
- **TLB (Translation Lookaside Buffer)**: A small, ultra-fast hardware cache inside the MMU caching recent virtual-to-physical translations.
- **Page Fault**: Occurs when a program accesses a valid virtual page not currently in physical RAM. The OS pauses the thread, loads the page from swap/disk (**demand paging**), updates the page table, and resumes.
- **\`mmap()\`**: Maps a file or anonymous memory directly into the process's virtual address space—used by databases (like LMDB/SQLite) and \`malloc\` for large allocations to avoid \`read()\`/\`write()\` buffer copies.
- **File Systems & Inodes**: Files are identified by **inodes** (storing permissions, size, timestamps, and block pointers); directories simply map filenames to inode numbers.
- **System Calls**: User-mode programs cannot touch hardware directly. Calling \`open()\`, \`read()\`, \`write()\`, \`fork()\`, or \`execve()\` executes a CPU trap instruction to switch into **Kernel Mode**, validate permissions, perform I/O, and return.
GFG Reference: [Virtual Memory](https://www.geeksforgeeks.org/virtual-memory-in-operating-systems/) | [Paging in OS](https://www.geeksforgeeks.org/paging-in-operating-system/) | [System Calls](https://www.geeksforgeeks.org/introduction-of-system-call/)

### 3. Concurrency, Synchronization, Deadlocks, IPC & Signals
- **Race Condition**: Occurs when two or more threads access shared mutable data concurrently and at least one writes, making the final result depend on execution timing.
- **Critical Section Solutions**:
  - **Mutex**: Mutual exclusion lock with ownership (only the locking thread can unlock it).
  - **Semaphore**: Signaling counter (\`wait()/P\` decrements, \`signal()/V\` increments); binary semaphore = 0/1, counting semaphore manages $N$ pooled resources.
- **Deadlock (4 Coffman Conditions)** — ALL 4 must hold simultaneously:
  1. **Mutual Exclusion**: Resource cannot be shared.
  2. **Hold and Wait**: Thread holds one resource while waiting for another.
  3. **No Preemption**: Resources cannot be forcibly taken away.
  4. **Circular Wait**: $T_1$ waits for $T_2$, $T_2$ waits for $T_1$.
  - *Prevention*: Acquire locks in a strict global order (breaks Circular Wait).
- **IPC & Signals**: **Pipes** (unidirectional byte stream between parent/child), **Unix Domain Sockets** (fast local bidirectional IPC), **Shared Memory** (fastest, zero-copy, requires mutex/semaphore sync). **Signals**: \`SIGINT\` (Ctrl+C), \`SIGTERM\` (graceful shutdown—catchable), \`SIGKILL\` (\`kill -9\`—kernel terminates immediately, uncatchable).
GFG Reference: [Deadlock in OS](https://www.geeksforgeeks.org/introduction-of-deadlock-in-operating-systems/) | [Mutex vs Semaphore](https://www.geeksforgeeks.org/mutex-vs-semaphore/) | [IPC](https://www.geeksforgeeks.org/inter-process-communication-ipc/)`,

  CS3: `## GeeksforGeeks Comprehensive Notes: Networking

### 1. TCP/IP, UDP & HTTP/1.1, HTTP/2, HTTP/3
- **TCP (Transmission Control Protocol)**: Reliable, ordered, byte-stream protocol.
  - **3-Way Handshake**: Client sends \`SYN\` -> Server replies \`SYN-ACK\` -> Client sends \`ACK\`.
  - **Flow Control** (Sliding Window) prevents overwhelming the receiver; **Congestion Control** (Slow Start, AIMD) prevents overwhelming the network.
  - **4-Way Teardown**: \`FIN\` -> \`ACK\` -> \`FIN\` -> \`ACK\` (\`TIME_WAIT\` lasts 2×MSL to drain delayed packets).
- **UDP (User Datagram Protocol)**: Connectionless, 8-byte header, no ordering or retransmission guarantees. Ideal for DNS, VoIP, live video, and **QUIC**.

| HTTP Version | Transport | Multiplexing | Head-of-Line (HoL) Blocking |
| --- | --- | --- | --- |
| **HTTP/1.1** | TCP | No (browsers open 6 parallel TCP connections) | Yes, at HTTP & TCP layers |
| **HTTP/2** | TCP | Yes (binary streams over 1 TCP connection) + HPACK header compression | Eliminated at HTTP, **still exists at TCP** on packet loss |
| **HTTP/3** | **QUIC (UDP)** | Yes (independent UDP streams) + QPACK | **Eliminated at both HTTP & transport layers** |

GFG Reference: [TCP vs UDP](https://www.geeksforgeeks.org/differences-between-tcp-and-udp/) | [HTTP/1.1 vs HTTP/2 vs HTTP/3](https://www.geeksforgeeks.org/http-1-vs-http-2-vs-http-3/)

### 2. DNS, TLS Handshake, Proxies & Load Balancers
- **DNS Resolution Flow**: Browser Cache -> OS \`/etc/hosts\` & stub resolver -> **Recursive Resolver** (ISP/1.1.1.1/8.8.8.8) -> **Root Nameserver** (\`.\`) -> **TLD Nameserver** (\`.com\`) -> **Authoritative Nameserver** returns IP (\`A\` IPv4, \`AAAA\` IPv6, \`CNAME\` alias, \`MX\` mail). Cached per **TTL**.
- **TLS 1.3 Handshake (1-RTT)**:
  1. **ClientHello**: Supported cipher suites, SNI hostname, and ECDHE public key share.
  2. **ServerHello**: Chosen cipher, server ECDHE key share, **X.509 Certificate** (verified against OS/browser root CAs), and \`Finished\` MAC.
  3. Both sides derive the same **symmetric session key** (AES-256-GCM or ChaCha20-Poly1305) for fast encrypted data transfer.
- **Forward vs. Reverse Proxy & Load Balancers**:
  - **Forward Proxy** sits in front of *clients* (corporate firewall, anonymity).
  - **Reverse Proxy / Load Balancer** (Nginx, Envoy, Cloudflare) sits in front of *servers*—terminates TLS, caches static assets, enforces rate limits, runs health checks, and distributes requests (Round Robin, Least Connections, Consistent Hash).
GFG Reference: [How DNS Works](https://www.geeksforgeeks.org/domain-name-system-dns-in-application-layer/) | [SSL/TLS Handshake](https://www.geeksforgeeks.org/secure-socket-layer-ssl/)

### 3. Sockets, WebSockets, SSE, CDNs, Cache Headers & CORS
- **WebSockets vs. SSE**:
  - **WebSockets**: Upgrades HTTP (\`101 Switching Protocols\`) to a persistent, **full-duplex** TCP channel. Best for multiplayer, collaborative editing, and bidirectional chat.
  - **SSE (Server-Sent Events)**: Standard HTTP response (\`Content-Type: text/event-stream\`), **unidirectional** server-to-client push with built-in \`EventSource\` auto-reconnect and \`Last-Event-ID\` resume.
- **CDNs & HTTP Cache Headers**:
  - \`Cache-Control: public, max-age=3600, stale-while-revalidate=60\` lets CDNs and browsers serve cached responses and refresh in the background.
  - \`Cache-Control: private, no-store\` prevents shared CDNs from caching sensitive user data.
  - **Conditional Requests**: Server sends \`ETag: "abc"\`; client sends \`If-None-Match: "abc"\`; server replies \`304 Not Modified\` with empty body.
- **CORS & Cookies**:
  - **Same-Origin Policy**: Two URLs share an origin only if **scheme + host + port** match.
  - Cross-origin non-simple requests (e.g., \`PUT\`, \`DELETE\`, \`Content-Type: application/json\`, \`Authorization\`) trigger a browser **\`OPTIONS\` preflight** checking \`Access-Control-Allow-Origin\`.
  - **Session Cookies**: Always set \`HttpOnly\` (blocks \`document.cookie\` XSS theft), \`Secure\` (HTTPS only), and \`SameSite=Lax\` (or \`Strict\`) to mitigate CSRF.
GFG Reference: [WebSocket vs SSE](https://www.geeksforgeeks.org/server-sent-events-vs-websockets/) | [CORS](https://www.geeksforgeeks.org/cross-origin-resource-sharing-cors/)`,

  CS4: `## GeeksforGeeks Comprehensive Notes: Databases (Theory)

### 1. ACID Properties, Write-Ahead Logging (WAL) & Isolation Levels
A **Transaction** groups multiple SQL operations into one logical unit of work:
- **Atomicity**: Either all operations commit or all roll back. Implemented using **Write-Ahead Logging (WAL)**—every change is written to an append-only log *before* modifying table heap pages.
- **Consistency**: Transactions transition the database from one valid state to another, respecting all \`CHECK\`, \`UNIQUE\`, \`NOT NULL\`, and \`FOREIGN KEY\` constraints.
- **Isolation**: Concurrent transactions execute as if serialized, preventing anomalies.
- **Durability**: Once \`COMMIT\` returns, data survives power loss because the WAL is \`fsync\`'d to non-volatile disk.

**Concurrency Anomalies & SQL Isolation Levels**:
- **Dirty Read**: Reading uncommitted data from another transaction that later rolls back.
- **Non-Repeatable Read**: Reading the same row twice and seeing different committed values.
- **Phantom Read**: Re-running a \`WHERE\` range query and seeing newly inserted/deleted rows.

| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Mechanism |
| --- | --- | --- | --- | --- |
| **Read Uncommitted** | Yes | Yes | Yes | No read locks |
| **Read Committed** (Postgres default) | No | Yes | Yes | Fresh snapshot per statement |
| **Repeatable Read** | No | No | No (in Postgres MVCC) | Snapshot taken at transaction start |
| **Serializable** | No | No | No | SSI (Serializable Snapshot Isolation) or 2PL |

GFG Reference: [ACID Properties](https://www.geeksforgeeks.org/acid-properties-in-dbms/) | [Transaction Isolation Levels](https://www.geeksforgeeks.org/transaction-isolation-levels-dbms/)

### 2. Indexes (B+ Tree vs. Hash), Query Planning & Locks
- **B+ Tree Index**: A self-balancing $m$-way search tree where internal nodes store only routing keys (high fan-out = shallow height of 3–4 levels even for 100M rows!), and **all data pointers live in doubly-linked leaf nodes**. Excels at both exact lookups (\`=\`) and range queries (\`<\`, \`>\`, \`BETWEEN\`, \`ORDER BY\`).
- **Hash Index**: Computes \`hash(key) % buckets\` for O(1) exact equality (\`=\`) lookups only; useless for range scans or sorting.
- **Composite Index Leftmost Prefix Rule**: An index on \`(org_id, created_at)\` accelerates queries filtering by \`org_id\` or \`(org_id, created_at)\`, but NOT \`created_at\` alone.
- **Query Planner (\`EXPLAIN ANALYZE\`)**: Estimates I/O + CPU cost using \`pg_statistic\` histograms to pick **Seq Scan**, **Index Scan**, **Index-Only Scan** (covering index), **Nested Loop**, **Hash Join**, or **Merge Join**.
- **Locks & Deadlocks**: \`SELECT ... FOR UPDATE\` acquires row-level exclusive locks. Deadlocks occur when Transaction A locks Row 1 then waits for Row 2 while Transaction B holds Row 2 and waits for Row 1.
GFG Reference: [B+ Tree in DBMS](https://www.geeksforgeeks.org/introduction-of-b-tree/) | [Indexing in Databases](https://www.geeksforgeeks.org/indexing-in-databases-set-1/)

### 3. Relational Model, Normalization & SQL Fundamentals
- **1NF**: Atomic column values, no repeating groups.
- **2NF**: 1NF + no partial dependency (every non-key column depends on the *entire* composite primary key).
- **3NF**: 2NF + no transitive dependency (non-key columns depend *only* on the primary key, not another non-key column).
- **SQL Joins**: \`INNER JOIN\` (matching rows), \`LEFT JOIN\` (all left + matching right or NULL), \`CROSS JOIN\` (Cartesian product).
- **Window Functions**: Unlike \`GROUP BY\` (which collapses rows), \`OVER (PARTITION BY ... ORDER BY ...)\` preserves every row while computing running totals, \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\`, or \`LAG()\`/\`LEAD()\`.

\`\`\`sql
SELECT
  department_id,
  employee_name,
  salary,
  RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dept_rank,
  SUM(salary) OVER (PARTITION BY department_id ORDER BY hired_at) AS running_payroll
FROM employees;
\`\`\`

### 4. Replication, WAL Shipping & CAP Theorem
- **Single-Leader Replication**: Writes go to Leader, which streams WAL to Followers. Async replication offers low write latency but risks **replication lag** (stale reads) and data loss on sudden leader crash.
- **CAP Theorem**: In any distributed system facing a **Network Partition (P)**, you must choose between:
  - **CP (Consistency + Partition Tolerance)**: Reject or stall requests on the minority partition rather than returning stale data (e.g., ZooKeeper, etcd, HBase).
  - **AP (Availability + Partition Tolerance)**: Every healthy node responds, even if data is temporarily divergent/eventually consistent (e.g., DynamoDB, Cassandra).
GFG Reference: [CAP Theorem](https://www.geeksforgeeks.org/the-cap-theorem-in-dbms/) | [Window Functions in SQL](https://www.geeksforgeeks.org/window-functions-in-sql/)`,

  FE1: `## GeeksforGeeks Comprehensive Notes: Web Basics (HTML, CSS & TypeScript)

### 1. HTML5 Semantics & Accessible Forms
Semantic tags (\`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<section>\`, \`<aside>\`, \`<footer>\`) build an **Accessibility Tree** for screen readers and improve SEO.
- Always maintain a logical heading hierarchy (\`<h1>\` -> \`<h2>\` -> \`<h3>\`) without skipping levels.
- **Forms**: Pair \`<label for="email">\` with \`<input id="email">\`, use \`<fieldset>\` + \`<legend>\` for radio/checkbox groups, and leverage native types (\`email\`, \`url\`, \`number\`, \`required\`, \`aria-describedby\` for error hints).
GFG Reference: [HTML5 Semantics](https://www.geeksforgeeks.org/html5-semantics/) | [HTML Forms](https://www.geeksforgeeks.org/html-forms/)

### 2. CSS Cascade, Specificity, Flexbox, Grid & Responsive Design
The **Cascade** resolves conflicting rules by: 1) Origin/Importance (\`!important\`), 2) **Specificity**, 3) Source Order (last rule wins).

| Selector | Specificity (A, B, C) | Example |
| --- | --- | --- |
| Inline style | (1, 0, 0, 0) | \`style="..."\` |
| ID selector | (1, 0, 0) | \`#navbar\` |
| Class / Attribute / Pseudo-class | (0, 1, 0) | \`.btn\`, \`[disabled]\`, \`:focus-visible\` |
| Element / Pseudo-element | (0, 0, 1) | \`button\`, \`::after\` |

- **Box Model**: Always set \`*, *::before, *::after { box-sizing: border-box; }\` so \`padding\` and \`border\` stay inside the declared \`width\`.
- **Flexbox (1D)**: Best for navbars, toolbars, and centering (\`display: flex; justify-content: space-between; align-items: center; gap: 1rem;\`).
- **CSS Grid (2D)**: Best for page shells and responsive card grids without media queries: \`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\`.
GFG Reference: [CSS Specificity](https://www.geeksforgeeks.org/specificity-in-css/) | [CSS Grid vs Flexbox](https://www.geeksforgeeks.org/comparison-between-css-grid-css-flexbox/)

### 3. TypeScript: Type Narrowing, Generics & Discriminated Unions
TypeScript provides structural static typing that erases completely at runtime.
- **\`unknown\` vs \`any\`**: \`any\` turns off type checking; \`unknown\` requires narrowing (\`typeof x === "string"\`, \`"id" in obj\`, or Zod validation) before use.
- **Discriminated Unions**: Model finite state machines cleanly so impossible states (e.g., \`isLoading: true\` AND \`error: "..."\`) cannot exist:

\`\`\`ts
type ApiResult<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

function renderState<T>(state: ApiResult<T>): string {
  switch (state.status) {
    case "idle": return "Ready";
    case "loading": return "Loading...";
    case "error": return state.message;
    case "success": return JSON.stringify(state.data);
  }
}
\`\`\`
GFG Reference: [TypeScript Tutorial](https://www.geeksforgeeks.org/typescript/)`,

  FE2: `## GeeksforGeeks Comprehensive Notes: JavaScript Deep Dive

### 1. Event Loop, Call Stack & Microtask Queue
JavaScript in the browser runs on a single main thread with:
1. **Call Stack**: Executes synchronous frames LIFO.
2. **Web APIs**: Browser-managed timers (\`setTimeout\`), network (\`fetch\`), and DOM events.
3. **Microtask Queue**: \`Promise.then/catch/finally\`, \`queueMicrotask\`, \`MutationObserver\`.
4. **Macrotask (Task) Queue**: \`setTimeout\`, \`setInterval\`, \`MessageChannel\`, UI events.

**Execution Rule**: After the Call Stack empties, the Event Loop **drains the entire Microtask Queue** (including new microtasks queued during draining!) *before* running **one** Macrotask or painting the next frame.
\`\`\`js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1 -> 4 -> 3 -> 2
\`\`\`
GFG Reference: [Event Loop in JS](https://www.geeksforgeeks.org/what-is-an-event-loop-in-javascript/)

### 2. Memory Management & Garbage Collection
V8 manages heap memory automatically via **Generational Garbage Collection**:
- **Young Generation (Scavenger / Cheney's algorithm)**: Short-lived objects are copied between From-Space and To-Space very fast.
- **Old Generation (Mark-Sweep-Compact)**: Long-lived objects are traced from GC Roots (\`window\`, active Call Stack); unreachable objects are swept.

**Common Memory Leaks**:
1. Forgotten \`setInterval\` or \`window.addEventListener\` without \`removeEventListener\`.
2. **Detached DOM Nodes**: Removing an element from the DOM while a JS variable/closure still references it.
3. Unbounded global \`Map\`/\`Array\` caches — prefer **\`WeakMap\`** for object-keyed metadata so entries are GC'd automatically when keys become unreachable.
GFG Reference: [Memory Management in JS](https://www.geeksforgeeks.org/memory-management-in-javascript/)

### 3. Async Patterns & Browser APIs (Fetch, Storage, Workers)
- **\`Promise.all\`**: Fail-fast; rejects as soon as one promise rejects.
- **\`Promise.allSettled\`**: Waits for all promises and returns \`{ status: "fulfilled" | "rejected" }\` for each.
- **\`Promise.race\` / \`Promise.any\`**: \`race\` settles on first settled (resolve or reject); \`any\` resolves on first *fulfilled*.
- **\`AbortController\`**: Pass \`{ signal: controller.signal }\` to \`fetch()\` to cancel stale search requests and prevent race conditions.
- **Storage**: \`localStorage\` (5MB, sync strings, shared across tabs), \`sessionStorage\` (per-tab), \`IndexedDB\` (async, large structured data/blobs).
- **Web Workers**: Run CPU-intensive JS (CSV/JSON parsing, crypto, image filters) on a separate OS thread via \`postMessage\`, keeping the UI main thread at 60fps.
GFG Reference: [JavaScript Promises](https://www.geeksforgeeks.org/javascript-promises/) | [Web Workers](https://www.geeksforgeeks.org/web-workers-in-html5/)`,

  FE3: `## GeeksforGeeks Comprehensive Notes: Browser Internals & Web Performance

### 1. The Critical Rendering Pipeline
Every visual frame goes through 5 stages:
1. **DOM & CSSOM Construction**: Browser parses HTML bytes into DOM tree and CSS into CSSOM. Render-blocking \`<script>\` pauses HTML parsing unless marked \`defer\` or \`async\`.
2. **Render Tree**: Combines visible DOM nodes with computed styles (excludes \`display: none\`, includes \`visibility: hidden\`).
3. **Layout (Reflow)**: Computes exact \`(x, y, width, height)\` geometry for every box.
4. **Paint (Repaint)**: Fills pixels (colors, borders, text, shadows) into layers.
5. **Composite**: GPU merges painted layers onto the screen.

### 2. Reflow vs. Repaint & Layout Thrashing
- **Reflow** is expensive because changing one element's size/position can cascade to children and siblings. Triggered by \`width\`, \`height\`, \`margin\`, \`padding\`, \`top\`, \`left\`, \`font-size\`, or reading layout properties (\`offsetHeight\`, \`getBoundingClientRect()\`).
- **Layout Thrashing**: Interleaving DOM writes and synchronous layout reads inside a loop forces the browser to flush layout repeatedly. Fix by batching all reads before writes (or using \`requestAnimationFrame\`).
- **Compositor-Only Animations**: Animating \`transform\` and \`opacity\` skips both Layout and Paint—running purely on the GPU thread at 60/120fps!
GFG Reference: [Reflow and Repaint in Browser](https://www.geeksforgeeks.org/what-is-reflow-and-repaint-in-the-browser/)

### 3. Core Web Vitals (LCP, CLS, INP) & Bundling / Tree Shaking
| Metric | Measures | Good Target | How to Optimize |
| --- | --- | --- | --- |
| **LCP** (Largest Contentful Paint) | Loading speed of main hero content | **<= 2.5s** | Preload hero image, inline critical CSS, SSR HTML, CDN caching |
| **CLS** (Cumulative Layout Shift) | Visual stability (unexpected jumps) | **<= 0.1** | Set \`width\`/\`height\` or \`aspect-ratio\` on images/iframes; reserve space for banners |
| **INP** (Interaction to Next Paint) | Input responsiveness | **<= 200ms** | Break up long >50ms main-thread tasks, offload heavy work to Web Workers |

- **Bundling & Tree Shaking**: Static ES Modules (\`import\`/\`export\`) allow bundlers to build a static dependency graph at compile time and eliminate dead unused exports (**tree shaking**). Use dynamic \`import()\` for route/component code splitting.
GFG Reference: [Core Web Vitals](https://www.geeksforgeeks.org/core-web-vitals/)`,

  FE4: `## GeeksforGeeks Comprehensive Notes: Frameworks, UI/UX & Frontend Security

### 1. React (Hooks, Reconciliation) & State Management
- **Reconciliation & Fiber**: React compares the previous and next Virtual DOM trees in $O(n)$ heuristic time using two assumptions: different element types produce different trees, and sibling elements are matched by their **\`key\`** prop. Never use array \`index\` as \`key\` on dynamic/sortable lists—it binds component state to the wrong item!
- **Hooks Rules**: Call hooks only at the top level (React tracks hook state by call order in a linked list on the Fiber node). Always return cleanup functions from \`useEffect\` to cancel timers/subscriptions/fetch controllers.
- **State Architecture**: Keep **Server State** (caching, deduplication, background refetch) in TanStack Query / Server Components, **URL State** (filters, pagination) in \`URLSearchParams\`, and **Local UI State** in \`useState\`/\`useReducer\`.
GFG Reference: [ReactJS Reconciliation](https://www.geeksforgeeks.org/reactjs-reconciliation/)

### 2. Routing, Data Fetching & SSR / SSG / Hydration (Next.js)
- **CSR (Client-Side Rendering)**: Minimal HTML shell; JS fetches data and renders in browser.
- **SSR (Server-Side Rendering)**: Server renders full HTML per request—fast FCP & SEO, fresh per-user data.
- **SSG / ISR**: Pre-renders HTML at build time (or revalidates in background) and serves from CDN edge.
- **Hydration**: Client React walks the server-rendered DOM and attaches event listeners without recreating nodes. Non-deterministic values (\`Date.now()\`, \`window.innerWidth\`) during initial render cause **hydration mismatches**.
- **App Router**: Components are Server Components by default (zero client JS bundle); add \`"use client"\` only for interactive leaves using hooks/events.
GFG Reference: [Next.js SSR & SSG](https://www.geeksforgeeks.org/nextjs-server-side-rendering/)

### 3. UI/UX: Accessibility (WCAG), Design Systems, Testing & Security (XSS, CSP)
- **WCAG AA**: >= 4.5:1 text contrast (3:1 large text), keyboard-accessible controls (\`Tab\`, \`Enter\`, \`Escape\`), visible \`:focus-visible\` outlines, and \`aria-live\` for dynamic status announcements.
- **Frontend Testing**: Unit tests (Vitest) for pure logic -> Component tests (React Testing Library querying \`getByRole\` / \`getByLabelText\`) -> E2E tests (Playwright) for critical auth/checkout journeys.
- **XSS (Cross-Site Scripting)**: Reflected, Stored, and DOM-based XSS inject malicious JS into the page. React auto-escapes \`{value}\`; never pass untrusted strings to \`dangerouslySetInnerHTML\` or \`href="javascript:..."\`.
- **CSP (Content Security Policy)**: HTTP header (\`Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-...'\`) instructs the browser to block unauthorized inline scripts and restrict \`connect-src\` exfiltration.
GFG Reference: [Web Accessibility](https://www.geeksforgeeks.org/web-accessibility/) | [Cross-Site Scripting (XSS)](https://www.geeksforgeeks.org/what-is-cross-site-scripting-xss/)`,
} as const;

