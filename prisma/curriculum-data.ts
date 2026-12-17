import type { TrackContentDef } from "../src/lib/curriculum-schema";

export const NODE_TS_TRACK: TrackContentDef = {
  slug: "node-ts",
  name: "TypeScript + React/Next.js + Node/Express + PostgreSQL",
  description:
    "Modern 2026 full-stack engineering path: from semantic HTML/CSS and DOM mechanics to typed REST APIs, PostgreSQL, testing gates, Docker, and distributed SaaS architecture.",
  stackBadge: "TS / Next.js / Postgres",
  isDefault: false,
  tiers: [
    {
      slug: "beginner",
      name: "Tier 1: Beginner — Web & JavaScript Foundations",
      order: 1,
      weeksLabel: "Weeks 1–8",
      goal: "Go from zero to building, styling, and deploying interactive client-side apps using version control.",
      modules: [
        {
          slug: "m1-web-mechanics-html-css",
          code: "M1",
          title: "Web Mechanics & Semantic HTML/CSS",
          description:
            "How HTTP/DNS work, semantic HTML5, Box Model, Flexbox, CSS Grid, and responsive media queries.",
          estimatedHours: 14,
          learningOutcomes: [
            "Trace a browser request from DNS resolution to HTTP response and DOM paint",
            "Structure accessible documents using semantic HTML5 landmarks",
            "Build responsive 1D and 2D layouts using Flexbox and CSS Grid",
            "Eliminate layout overflow bugs using box-sizing and fluid sizing",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain the Flexbox vs. CSS Grid trade-off in 2–3 sentences.",
            quizTitle: "M1 Conceptual Gate: Web Mechanics & Layout",
            contentMarkdown: `## GeeksforGeeks Comprehensive Notes: Web Mechanics, HTML5 & CSS Layout

### 1. How the Browser Turns a URL into Pixels (DNS, TCP/TLS, HTTP & CRP)
When you enter \`https://example.com\` in the address bar, the browser executes four distinct phases:
1. **DNS Resolution**: Checks Browser Cache -> OS \`/etc/hosts\` -> Recursive Resolver -> Root (\`.\`) -> TLD (\`.com\`) -> Authoritative Nameserver to resolve the domain into an IPv4 (\`A\`) or IPv6 (\`AAAA\`) address.
2. **TCP 3-Way Handshake + TLS 1.3**: Client & server exchange \`SYN -> SYN-ACK -> ACK\` to open a reliable TCP stream, then negotiate cipher suites, verify the X.509 certificate, and derive symmetric encryption keys in 1-RTT.
3. **HTTP Request / Response**: Browser sends \`GET / HTTP/2\` with headers (\`Host\`, \`Accept\`, \`Cookie\`); server responds \`200 OK\` with \`Content-Type: text/html\` and the HTML byte stream.
4. **Critical Rendering Path (CRP)**:
   - Parses HTML into the **DOM (Document Object Model)**.
   - Parses CSS into the **CSSOM (CSS Object Model)**.
   - Merges visible DOM + CSSOM into the **Render Tree** (excludes \`display: none\`).
   - Runs **Layout (Reflow)** to compute exact \`(x, y, width, height)\` boxes, then **Paint** pixels and **Composite** GPU layers.

GFG Reference: [How DNS Works](https://www.geeksforgeeks.org/domain-name-system-dns-in-application-layer/) | [Critical Rendering Path](https://www.geeksforgeeks.org/what-is-reflow-and-repaint-in-the-browser/)

### 2. Semantic HTML5 & Accessibility Landmarks
Semantic tags describe **meaning**, not appearance. Screen readers, keyboard users, and search crawlers rely on landmark regions:
- **\`<header>\`**: Introductory content or site banner/logo.
- **\`<nav>\`**: Primary navigation links.
- **\`<main>\`**: Unique primary content of the page (one per page).
- **\`<article>\` vs. \`<section>\`**: \`<article>\` is self-contained & syndicatable (blog post, product card); \`<section>\` groups thematically related content with a heading.
- **\`<aside>\` & \`<footer>\`**: Complementary sidebars and closing metadata/links.
- **Forms**: Always pair \`<label for="id">\` with \`<input id="id">\` and keep heading levels sequential (\`h1\` -> \`h2\` -> \`h3\`).

GFG Reference: [HTML5 Semantics](https://www.geeksforgeeks.org/html5-semantics/) | [HTML Forms](https://www.geeksforgeeks.org/html-forms/)

### 3. CSS Box Model, Specificity, Flexbox & CSS Grid
Every element is a rectangular box: **Content + Padding + Border + Margin**.
- By default, \`box-sizing: content-box\` adds padding and border *outside* \`width\`, causing \`width: 100%; padding: 16px\` to overflow horizontally! Always reset \`box-sizing: border-box;\` globally.

| Layout System | Axis | Best Used For | Key Properties |
| --- | --- | --- | --- |
| **Flexbox** | 1-Dimensional (row OR column) | Navbars, button groups, centering, card headers | \`justify-content\`, \`align-items\`, \`flex-wrap\`, \`gap\` |
| **CSS Grid** | 2-Dimensional (rows AND columns) | Page macro-layouts, responsive card grids | \`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))\`, \`gap\` |

**CSS Specificity Hierarchy**: Inline styles (\`1000\`) > IDs (\`100\`) > Classes/Attributes/Pseudo-classes (\`10\`) > Elements (\`1\`).

\`\`\`css
/* Always set border-box globally so padding/border don't inflate width */
*, *::before, *::after {
  box-sizing: border-box;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
\`\`\`

### 4. Common Beginner Traps
1. Using \`display: flex\` with brittle percentage widths and negative margins to fake a 2D grid instead of CSS Grid.
2. Forgetting \`box-sizing: border-box\`, causing horizontal scrollbars on mobile viewports.
3. Placing render-blocking \`<script>\` tags in \`<head>\` without \`defer\`, pausing HTML parsing and delaying First Contentful Paint.

GFG Reference: [CSS Box Model](https://www.geeksforgeeks.org/css-box-model/) | [CSS Grid vs Flexbox](https://www.geeksforgeeks.org/comparison-between-css-grid-css-flexbox/)`,
            questions: [
              {
                id: "m1-q1",
                question:
                  "Which CSS property ensures that an element's declared width includes its padding and border?",
                options: [
                  "box-sizing: content-box",
                  "box-sizing: border-box",
                  "display: inline-block",
                  "overflow: hidden",
                ],
                correctIndex: 1,
                explanation:
                  "border-box includes content, padding, and border inside the declared width/height.",
                topicTag: "CSS Box Model",
              },
              {
                id: "m1-q2",
                question:
                  "When should you prefer CSS Grid over Flexbox for a layout?",
                options: [
                  "When aligning items along a single row or column axis",
                  "When you need explicit 2D control over both rows and columns simultaneously",
                  "Only when supporting Internet Explorer",
                  "Whenever you have fewer than 3 child elements",
                ],
                correctIndex: 1,
                explanation:
                  "Flexbox excels at 1D distribution along a single axis; Grid excels at 2D row + column placement.",
                topicTag: "Flexbox vs Grid",
              },
              {
                id: "m1-q3",
                question:
                  "What is the primary purpose of semantic HTML elements like <main> and <nav>?",
                options: [
                  "They automatically apply default CSS Grid styles",
                  "They communicate document structure to assistive tech and crawlers",
                  "They prevent JavaScript from mutating the DOM",
                  "They speed up DNS resolution",
                ],
                correctIndex: 1,
                explanation:
                  "Semantic landmarks give screen readers and browsers meaningful structural context.",
                topicTag: "Semantic HTML",
              },
              {
                id: "m1-q4",
                question:
                  "During the Critical Rendering Path, what does the browser combine to form the Render Tree?",
                options: [
                  "DNS records and TCP packets",
                  "The DOM and the CSSOM",
                  "LocalStorage and Cookies",
                  "JavaScript AST and WebAssembly",
                ],
                correctIndex: 1,
                explanation:
                  "The Render Tree merges visible DOM nodes with their computed CSSOM styles.",
                topicTag: "Browser Rendering",
              },
              {
                id: "m1-q5",
                question:
                  "What does `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` achieve?",
                options: [
                  "Fixes the layout to exactly 3 columns on all screens",
                  "Creates responsive columns that wrap automatically without media queries",
                  "Hides columns narrower than 260px",
                  "Forces vertical scrolling inside each card",
                ],
                correctIndex: 1,
                explanation:
                  "auto-fit + minmax lets Grid pack as many >=260px columns as fit and wrap cleanly.",
                topicTag: "Responsive CSS Grid",
              },
            ],
          },
          microTasks: {
            gateSummary:
              "Complete all 3 isolated layout & semantic HTML drills.",
            contentMarkdown: `Complete these focused drills without copying a full template. Verify each in DevTools responsive mode (375px mobile and 1280px desktop).`,
            tasks: [
              {
                title: "Build a Semantic Article Shell",
                description:
                  "Create an HTML5 page using <header>, <nav>, <main>, <article>, <aside>, and <footer> with zero <div> wrappers for primary landmarks.",
                acceptanceCriteria:
                  "Lighthouse Accessibility landmark check passes; heading hierarchy (h1 -> h2 -> h3) has no skipped levels.",
              },
              {
                title: "Responsive Flexbox Navbar",
                description:
                  "Build a sticky navigation bar with brand on the left, 3 links in the center/right, and a clean wrap or stack below 640px.",
                acceptanceCriteria:
                  "Zero horizontal scrollbar at 375px width; items vertically centered using align-items: center.",
              },
              {
                title: "Auto-Fit Pricing Card Grid",
                description:
                  "Create a 3-card feature/pricing grid using CSS Grid minmax() so cards stretch to equal height in each row.",
                acceptanceCriteria:
                  "All cards in a row share equal height; CTA buttons align at the bottom of each card.",
              },
            ],
          },
          commitment: {
            gateSummary:
              "Submit a verified GitHub commit URL + 3-line breakdown comparing Flexbox-only, Grid-only, and hybrid layouts.",
            contentMarkdown: `### Commitment Task: 3-Way Layout Challenge
Build the exact same landing page layout three ways:
1. **Flexbox-only**
2. **CSS Grid-only**
3. **Hybrid (Grid for page macro-layout, Flexbox for component internals)**

Push all three variants (or branches) to GitHub and write a 3-line engineering breakdown of when to pick each.`,
            task: {
              title: "3-Way Layout Comparison + Commit Proof",
              description:
                "Implement the same landing layout with Flexbox-only, Grid-only, and Hybrid approaches, then commit to GitHub.",
              acceptanceCriteria:
                "Verified GitHub commit/repo URL and a 3-line trade-off reflection.",
            },
          },
          project: {
            gateSummary:
              "Submit live deployed URL, GitHub repo URL, and structured README architecture notes.",
            contentMarkdown: `### Mini-Project: Responsive Developer Portfolio Landing Page
Build and deploy a clean, fast developer portfolio landing page with zero CSS frameworks.

**Requirements:**
- Semantic HTML5 landmarks and keyboard-focusable links
- Responsive mobile-first layout (375px to 1440px)
- Project showcase grid, skills section, and contact footer
- Deployed live via Git-based hosting (Vercel, Netlify, or Cloudflare Pages)
- \`README.md\` documenting your layout decisions and Lighthouse scores`,
            rubricItems: [
              "Semantic HTML5 structure with accessible contrast and focus states",
              "Zero horizontal overflow on mobile (375px) and desktop (1440px)",
              "Hybrid CSS Grid + Flexbox layout with custom CSS variables",
              "Live deployed URL returning HTTP 200",
              "README.md includes architecture notes and screenshot/metrics",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m1-sr1",
              topic: "Box Model",
              prompt:
                "A 300px-wide card suddenly becomes 340px wide after adding 20px padding. Why, and what single rule fixes it?",
              expectedKeyPoints:
                "Default box-sizing is content-box; switching to box-sizing: border-box includes padding in the 300px width.",
            },
            {
              id: "m1-sr2",
              topic: "Flexbox vs Grid",
              prompt:
                "You need a 2D dashboard layout where cards span multiple rows and columns. Why is Grid better than nested Flex containers?",
              expectedKeyPoints:
                "Grid aligns both axes in one flat container without wrapper divs or brittle percentage widths.",
            },
            {
              id: "m1-sr3",
              topic: "Critical Rendering Path",
              prompt:
                "What happens if a render-blocking <script> is placed in <head> without defer?",
              expectedKeyPoints:
                "HTML parsing pauses while the script downloads and executes, delaying First Contentful Paint.",
            },
          ],
        },
        {
          slug: "m2-javascript-dom",
          code: "M2",
          title: "JavaScript Essentials & DOM Manipulation",
          description:
            "Variables, functions, arrays/objects, ES6+, async/await, event listeners, and DOM updates.",
          estimatedHours: 18,
          prerequisiteSlug: "m1-web-mechanics-html-css",
          learningOutcomes: [
            "Manipulate arrays and objects immutably with map, filter, and reduce",
            "Handle asynchronous operations cleanly with async/await and try/catch",
            "Use event delegation to handle dynamic DOM lists efficiently",
            "Debug scope, closure, and promise bugs using Browser DevTools",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain event delegation vs. per-item listeners in 2–3 sentences.",
            quizTitle: "M2 Conceptual Gate: JS, Async & DOM",
            contentMarkdown: `## Modern JavaScript & Event-Driven DOM

JavaScript in the browser is single-threaded with an **Event Loop**. Synchronous code runs on the Call Stack; asynchronous callbacks (\`fetch\`, timers, DOM events) are queued and executed when the stack clears.

### Event Delegation & Immutable State

Instead of attaching 100 listeners to 100 \`<li>\` buttons, attach **one listener** to the parent \`<ul>\` and inspect \`event.target.closest('[data-action]')\`.

\`\`\`ts
const board = document.querySelector("#kanban-board");

board?.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const deleteBtn = target.closest<HTMLButtonElement>("[data-delete-id]");
  if (!deleteBtn) return;

  const id = deleteBtn.dataset.deleteId;
  tasks = tasks.filter((t) => t.id !== id);
  saveAndRender();
});
\`\`\`

### Common Beginner Trap
Mutating state directly in place (\`items.push()\`) without re-rendering or persisting, or forgetting \`await\` on \`response.json()\`, which leaves you with a pending \`Promise\` instead of data.`,
            questions: [
              {
                id: "m2-q1",
                question:
                  "Why is event delegation on a parent container preferred for dynamic lists?",
                options: [
                  "It prevents CSS styles from cascading",
                  "It uses a single listener that automatically handles newly added child elements",
                  "It makes localStorage synchronous",
                  "It bypasses the browser event loop",
                ],
                correctIndex: 1,
                explanation:
                  "Events bubble up to the parent, so one listener works for existing and future child nodes.",
                topicTag: "Event Delegation",
              },
              {
                id: "m2-q2",
                question:
                  "What does `fetch(url)` resolve to before you call `.json()`?",
                options: [
                  "The parsed JSON object",
                  "A Response object containing status, headers, and a readable body stream",
                  "An array of DOM nodes",
                  "undefined if the status is 404",
                ],
                correctIndex: 1,
                explanation:
                  "fetch() resolves to a Response object (even on 404/500!); you must check response.ok and await response.json().",
                topicTag: "Async/Await & Fetch",
              },
              {
                id: "m2-q3",
                question:
                  "Which array method returns a NEW array of the same length with transformed items?",
                options: ["forEach", "filter", "map", "splice"],
                correctIndex: 2,
                explanation:
                  "map() transforms each element and returns a new array without mutating the original.",
                topicTag: "Array Methods",
              },
              {
                id: "m2-q4",
                question:
                  "What happens if you pass an object directly to `localStorage.setItem('tasks', tasks)` without `JSON.stringify`?",
                options: [
                  "It stores a compressed binary blob",
                  "It coerces the object to '[object Object]', losing the data",
                  "It throws a syntax error at compile time",
                  "It automatically serializes nested arrays",
                ],
                correctIndex: 1,
                explanation:
                  "localStorage only stores strings; objects must be serialized with JSON.stringify() and parsed with JSON.parse().",
                topicTag: "Web Storage",
              },
              {
                id: "m2-q5",
                question:
                  "In a closure, what does an inner function retain access to even after the outer function returns?",
                options: [
                  "Only global window variables",
                  "The lexical scope variables of its outer function",
                  "Only primitive numbers",
                  "The caller's CSSOM",
                ],
                correctIndex: 1,
                explanation:
                  "Closures capture references to variables in their enclosing lexical environment.",
                topicTag: "Closures & Scope",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 JS & DOM drills.",
            contentMarkdown: `Practice pure data transformations, safe async error handling, and DOM delegation.`,
            tasks: [
              {
                title: "Immutable Array Pipeline",
                description:
                  "Given a list of tasks, write pure functions to filter by status, sort by priority, and compute completion percentage using filter/sort/reduce.",
                acceptanceCriteria:
                  "Original input array is never mutated; edge case of 0 tasks returns 0% without NaN.",
              },
              {
                title: "Event-Delegated Todo List",
                description:
                  "Build a dynamic list where adding, toggling, and deleting items all run through a single click listener on <ul>.",
                acceptanceCriteria:
                  "Adding 50 items creates 0 new event listeners; deleting an item removes it from DOM and state.",
              },
              {
                title: "Safe Fetch Wrapper with Timeout",
                description:
                  "Write an async fetchJSON(url) helper that checks response.ok, handles network errors, and aborts after 5 seconds via AbortController.",
                acceptanceCriteria:
                  "404/500 responses throw a descriptive Error rather than returning undefined.",
              },
            ],
          },
          commitment: {
            gateSummary:
              "Complete 'No-AI Debugging Day': fix 5 broken JS snippets using only Browser DevTools and log root causes.",
            contentMarkdown: `### Commitment Task: No-AI Debugging Day
Open Chrome/Firefox DevTools and fix 5 intentionally broken JS snippets (scope bug, unhandled promise rejection, off-by-one loop, stale closure, \`this\` binding loss) using breakpoints and the Call Stack panel—zero AI hints.`,
            task: {
              title: "No-AI Debugging Day (5 Snippets)",
              description:
                "Fix 5 broken JS snippets using only Browser DevTools breakpoints and console inspection.",
              acceptanceCriteria:
                "GitHub commit URL with fixed snippets + brief root-cause note for each bug.",
            },
          },
          project: {
            gateSummary:
              "Deploy an interactive Kanban/Todo board with localStorage persistence, filters, and drag-and-drop.",
            contentMarkdown: `### Mini-Project: Interactive Kanban / Todo Board
Build a 3-column Kanban board (Todo, In Progress, Done) in vanilla JS/TS.

**Requirements:**
- Create, edit, delete, and move tasks across columns
- Drag-and-drop reordering using HTML5 Drag & Drop API (plus keyboard move buttons for accessibility)
- Filter by search text or priority tag
- Persist full state in \`localStorage\` with safe \`try/catch\` parsing`,
            rubricItems: [
              "Tasks persist across page reloads via localStorage",
              "Drag-and-drop + accessible button fallback move cards between columns",
              "Event delegation used for card actions",
              "Search/tag filtering updates the UI without losing underlying state",
              "Live deployed URL + README explaining state architecture",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m2-sr1",
              topic: "Closures",
              prompt:
                "Why does a `for (var i = 0; i < 3; i++)` loop with `setTimeout` log `3, 3, 3` instead of `0, 1, 2`?",
              expectedKeyPoints:
                "var is function-scoped so all callbacks share the same binding; let creates a fresh block-scoped binding per iteration.",
            },
            {
              id: "m2-sr2",
              topic: "Fetch Error Handling",
              prompt:
                "Why doesn't `try { await fetch('/missing'); } catch (e) {}` catch a 404 response?",
              expectedKeyPoints:
                "fetch only rejects on network failures; HTTP 4xx/5xx resolve normally with response.ok === false.",
            },
            {
              id: "m2-sr3",
              topic: "Event Delegation",
              prompt:
                "What happens if you check `e.target.matches('button')` when the button contains an `<svg>` icon?",
              expectedKeyPoints:
                "e.target may be the inner <svg>/<path>; use e.target.closest('button') instead.",
            },
          ],
        },
        {
          slug: "m3-git-github-tooling",
          code: "M3",
          title: "Git, GitHub & Developer Tooling",
          description:
            "Commits, branches, merging, pull requests, npm/package.json, and Node version management.",
          estimatedHours: 10,
          prerequisiteSlug: "m2-javascript-dom",
          learningOutcomes: [
            "Work safely with feature branches, staging, and atomic commits",
            "Resolve merge conflicts cleanly without losing teammate changes",
            "Manage dependencies, scripts, and lockfiles in package.json",
            "Configure ESLint and Prettier for automated code quality",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain why lockfiles matter in 2–3 sentences.",
            quizTitle: "M3 Conceptual Gate: Git & Tooling",
            contentMarkdown: `## Version Control & Reproducible Environments

Git tracks snapshots of your repository. Never commit directly to \`main\` once a project is live—create a feature branch, make small atomic commits, and open a Pull Request.

\`\`\`bash
git checkout -b feat/search-debounce
git add -p
git commit -m "feat: add 300ms debounce to search input"
git push -u origin feat/search-debounce
\`\`\`

### Common Beginner Trap
Committing \`node_modules/\` or \`.env\` secrets to Git, or deleting \`pnpm-lock.yaml\` / \`package-lock.json\` when resolving a conflict instead of regenerating it cleanly.`,
            questions: [
              {
                id: "m3-q1",
                question: "Why should you commit your lockfile (`pnpm-lock.yaml` or `package-lock.json`)?",
                options: [
                  "It speeds up CSS rendering",
                  "It guarantees every developer and CI runner installs identical dependency versions",
                  "It stores database passwords securely",
                  "Git requires it to create branches",
                ],
                correctIndex: 1,
                explanation:
                  "Lockfiles pin exact transitive dependency versions for reproducible builds.",
                topicTag: "Package Management",
              },
              {
                id: "m3-q2",
                question: "When does a Git merge conflict occur?",
                options: [
                  "Whenever two branches exist in a repo",
                  "When two branches modify the same lines (or delete/modify the same file) differently",
                  "Every time you run git pull",
                  "Only when pushing to GitHub",
                ],
                correctIndex: 1,
                explanation:
                  "Git auto-merges non-overlapping changes; conflicts only happen when overlapping lines diverge.",
                topicTag: "Merge Conflicts",
              },
              {
                id: "m3-q3",
                question: "Which file prevents `.env` and `node_modules/` from being tracked by Git?",
                options: [".gitconfig", ".gitignore", "package.json", "tsconfig.json"],
                correctIndex: 1,
                explanation: ".gitignore tells Git which untracked paths to ignore.",
                topicTag: "Git Hygiene",
              },
              {
                id: "m3-q4",
                question: "What is the difference between `dependencies` and `devDependencies`?",
                options: [
                  "devDependencies are only needed during development/build/test, not at runtime",
                  "dependencies are never installed by npm",
                  "devDependencies are ignored by TypeScript",
                  "There is no difference",
                ],
                correctIndex: 0,
                explanation:
                  "Tools like ESLint, TypeScript, and test runners belong in devDependencies.",
                topicTag: "package.json",
              },
              {
                id: "m3-q5",
                question: "What does `git add -p` let you do?",
                options: [
                  "Push directly to production",
                  "Interactively stage specific hunks of changes for cleaner atomic commits",
                  "Delete all untracked files",
                  "Create a pull request from the terminal",
                ],
                correctIndex: 1,
                explanation:
                  "git add -p lets you review and stage individual hunks rather than dumping unrelated edits into one commit.",
                topicTag: "Atomic Commits",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 Git & tooling drills.",
            contentMarkdown: `Practice branching, PR workflows, and lint automation.`,
            tasks: [
              {
                title: "Configure .gitignore & Scripts",
                description:
                  "Set up a repo with .gitignore (ignoring node_modules, .env, dist) and add lint + format scripts to package.json.",
                acceptanceCriteria: "git status shows clean working tree; npm run lint exits 0.",
              },
              {
                title: "Atomic Branching & Revert",
                description:
                  "Create a feature branch, make 2 commits, and practice reverting a bad commit safely with git revert.",
                acceptanceCriteria: "History shows clean revert commit without force-pushing main.",
              },
              {
                title: "GitHub Actions Lint Workflow",
                description:
                  "Add .github/workflows/ci.yml to run lint on every pull request.",
                acceptanceCriteria: "PR triggers GitHub Actions and shows green check.",
              },
            ],
          },
          commitment: {
            gateSummary:
              "Open a PR from a feature branch, intentionally trigger & resolve a merge conflict, and write a clean PR description.",
            contentMarkdown: `### Commitment Task: Intentional Merge Conflict Resolution
Modify the same function on \`main\` and a \`feature/*\` branch, merge \`main\` into your feature branch, resolve the conflict markers (\`<<<<<<<\`, \`=======\`, \`>>>>>>>\`), verify tests/lint pass, and merge via PR.`,
            task: {
              title: "Resolve a Real Merge Conflict in a PR",
              description:
                "Trigger, resolve, and document a merge conflict in a GitHub Pull Request.",
              acceptanceCriteria:
                "Merged GitHub PR URL with clean PR summary and zero leftover conflict markers.",
            },
          },
          project: {
            gateSummary: "Complete the Tier 1 Capstone below or verify your tooling repo.",
            contentMarkdown: `### Mini-Project: Team-Ready Starter Template
Publish a clean, linted starter repository with PR template, GitHub Actions CI, and documented setup steps in \`README.md\`.`,
            rubricItems: [
              "Valid .gitignore with zero committed secrets or build artifacts",
              "Working lint and typecheck scripts in package.json",
              "GitHub Actions workflow runs on pull_request",
              "Pull Request template in .github/pull_request_template.md",
              "Clear README with prerequisites and local setup commands",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m3-sr1",
              topic: "Git Revert vs Reset",
              prompt:
                "Why should you use `git revert` instead of `git reset --hard` on a shared branch?",
              expectedKeyPoints:
                "git revert creates a new inverse commit preserving shared history; reset rewrites history and breaks teammates' branches.",
            },
            {
              id: "m3-sr2",
              topic: "Lockfiles",
              prompt:
                "A teammate's build passes locally but fails in CI with a dependency error. What is the first file to check?",
              expectedKeyPoints:
                "Check if the lockfile was updated and committed alongside package.json.",
            },
            {
              id: "m3-sr3",
              topic: "Secrets Hygiene",
              prompt:
                "You accidentally committed an API key to GitHub. Is deleting it in the next commit enough?",
              expectedKeyPoints:
                "No—the key remains in Git history; you must rotate/revoke the key immediately and scrub history if needed.",
            },
          ],
        },
        {
          slug: "t1-capstone-public-api-explorer",
          code: "T1-CAP",
          title: "Tier 1 Capstone: Public API Explorer",
          description:
            "Blank-Slate Boss Fight: Build a debounced weather/movie/GitHub explorer with loading/error states, CI lint check, and live deployment.",
          estimatedHours: 16,
          isCapstone: true,
          prerequisiteSlug: "m3-git-github-tooling",
          learningOutcomes: [
            "Integrate a real public REST API with debounced search and AbortController",
            "Design resilient UI states: idle, loading skeleton, empty, error retry, and success",
            "Ship a zero-starter-code project with automated CI lint checks and live hosting",
          ],
          tutorial: {
            gateSummary:
              "Pass the Tier 1 Readiness Check (4/5+) and outline your API state machine in 2–3 sentences.",
            quizTitle: "Tier 1 Capstone Readiness Gate",
            contentMarkdown: `## Blank-Slate Boss Fight: Tier 1 Capstone

At the end of Tier 1, you build from a stripped-down specification with **zero starter code**.

### Architecture Checklist
- **Debounced Search (300ms)**: Prevent firing an API call on every keystroke.
- **Race-Condition Safety**: Cancel stale in-flight requests with \`AbortController\`.
- **Explicit UI States**: Never show a blank screen—render skeletons while loading, actionable retry buttons on error, and helpful empty states.`,
            questions: [
              {
                id: "t1c-q1",
                question: "Why do we debounce search input before calling a public API?",
                options: [
                  "To slow down CSS transitions",
                  "To avoid rate-limiting and wasted requests while the user is still typing",
                  "Because localStorage only updates every 300ms",
                  "To disable browser caching",
                ],
                correctIndex: 1,
                explanation:
                  "Debouncing waits until typing pauses, reducing network chatter and API quota burn.",
                topicTag: "Debouncing",
              },
              {
                id: "t1c-q2",
                question:
                  "If request A ('reac') finishes AFTER request B ('react'), what prevents stale results from overwriting the UI?",
                options: [
                  "Using var instead of const",
                  "Aborting previous requests with AbortController before starting a new one",
                  "Increasing the debounce to 5 seconds",
                  "Disabling HTTPS",
                ],
                correctIndex: 1,
                explanation:
                  "AbortController cancels superseded requests so out-of-order responses never overwrite newer state.",
                topicTag: "Race Conditions",
              },
              {
                id: "t1c-q3",
                question: "Which HTTP status code indicates you hit an API rate limit?",
                options: ["204 No Content", "301 Moved Permanently", "429 Too Many Requests", "502 Bad Gateway"],
                correctIndex: 2,
                explanation: "429 Too Many Requests signals rate limiting.",
                topicTag: "HTTP Status Codes",
              },
              {
                id: "t1c-q4",
                question: "What should happen when a fetch request fails due to offline network?",
                options: [
                  "Silently fail with an empty screen",
                  "Display a clear error message with a Retry button",
                  "Reload the page in an infinite loop",
                  "Clear localStorage",
                ],
                correctIndex: 1,
                explanation:
                  "Good UX surfaces a clear error state and a non-destructive retry action.",
                topicTag: "Error States",
              },
              {
                id: "t1c-q5",
                question: "What should a GitHub Actions CI check run on every PR for this capstone?",
                options: [
                  "Only echo 'hello'",
                  "Install dependencies with frozen lockfile and run lint/typecheck",
                  "Delete the main branch",
                  "Publish npm packages automatically",
                ],
                correctIndex: 1,
                explanation: "CI verifies reproducible installs and code quality gates on every PR.",
                topicTag: "CI Gates",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 capstone prep drills.",
            contentMarkdown: `Verify your debounce utility, AbortController integration, and CI workflow before building the full capstone.`,
            tasks: [
              {
                title: "Implement Reusable debounce() Utility",
                description: "Write a typed debounce(fn, delayMs) helper that clears pending timers.",
                acceptanceCriteria: "Rapid calls within 300ms invoke fn exactly once with latest args.",
              },
              {
                title: "Build 4-State UI Component",
                description: "Implement distinct Loading, Error+Retry, Empty, and Data views.",
                acceptanceCriteria: "Simulating offline mode in DevTools shows Error+Retry without uncaught console errors.",
              },
              {
                title: "Add GitHub Actions CI Check",
                description: "Configure CI to run ESLint/TypeScript check on PRs.",
                acceptanceCriteria: "Passing green workflow run visible on GitHub.",
              },
            ],
          },
          commitment: {
            gateSummary: "Write a 5-bullet Rubber-Duck Architecture Note before coding.",
            contentMarkdown: `### Commitment Task: 5-Bullet Architecture Decision Log
Before writing code, document:
1. Chosen API and rate-limit constraints
2. How debouncing + AbortController prevent race conditions
3. State persistence strategy (URL params vs localStorage)
4. Error recovery UX
5. Deployment & CI pipeline`,
            task: {
              title: "5-Bullet Rubber-Duck Architecture Note",
              description: "Document your 5 key architectural decisions before coding the capstone.",
              acceptanceCriteria: "GitHub commit/README link + 5-bullet decision reflection.",
            },
          },
          project: {
            gateSummary: "Ship the live Public API Explorer with GitHub repo, CI check, and README.",
            contentMarkdown: `### Tier 1 Capstone Specification: Public API Explorer
Build a responsive Public API Explorer (e.g., Weather, Movie, or GitHub Repo Explorer) from scratch.

**Zero Starter Code.** Must include debounced search, loading/error/empty states, favorites persisted in localStorage, GitHub Actions lint check, and live deployment.`,
            rubricItems: [
              "Debounced search with AbortController preventing stale race conditions",
              "All 4 UI states handled cleanly (loading, error+retry, empty, populated)",
              "Responsive layout from 375px to 1440px",
              "GitHub Actions lint/typecheck passing on repository",
              "Live deployed URL + structured README.md architecture notes",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "t1c-sr1",
              topic: "Race Conditions",
              prompt: "How do you prevent an older slower API response from overwriting a newer search query?",
              expectedKeyPoints: "Cancel prior requests via AbortController or ignore responses whose query no longer matches current state.",
            },
          ],
        },
      ],
    },
    {
      slug: "intermediate",
      name: "Tier 2: Intermediate — Full-Stack Engineering",
      order: 2,
      weeksLabel: "Weeks 9–20",
      goal: "Connect typed frontends to authenticated REST APIs backed by relational and document databases.",
      modules: [
        {
          slug: "m4-react-state-architecture",
          code: "M4",
          title: "React & State Architecture",
          description:
            "Components, JSX, hooks (useEffect, custom hooks), Context, client-side routing, and TanStack Query / data fetching.",
          estimatedHours: 20,
          prerequisiteSlug: "t1-capstone-public-api-explorer",
          learningOutcomes: [
            "Separate server state (caching, revalidation) from local UI state",
            "Eliminate prop drilling using composition, Context, and custom hooks",
            "Sync filter/pagination state with URL search parameters",
            "Prevent unnecessary re-renders and stale useEffect closures",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain Server State vs. Client State in 2–3 sentences.",
            quizTitle: "M4 Conceptual Gate: React & State",
            contentMarkdown: `## Thinking in React State Boundaries

Most React bugs come from putting **Server State** (remote API data) into manual \`useState + useEffect\` loops without caching, deduplication, or stale-while-revalidate semantics.

### Custom Hooks & URL-Synced Filters

\`\`\`tsx
function useDebouncedParam(key: string, delay = 300) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [value, setValue] = useState(searchParams.get(key) ?? "");

  useEffect(() => {
    const id = setTimeout(() => {
      const next = new URLSearchParams(searchParams.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      router.replace(\`?\${next.toString()}\`);
    }, delay);
    return () => clearTimeout(id);
  }, [value, key, delay, router, searchParams]);

  return [value, setValue] as const;
}
\`\`\`

### Common Beginner Trap
Copying props into \`useState\` (creating two sources of truth) or omitting cleanup functions in \`useEffect\`.`,
            questions: [
              {
                id: "m4-q1",
                question: "Why should filter and pagination state live in URL search params instead of only React useState?",
                options: [
                  "URL params are encrypted automatically",
                  "Links become shareable, bookmarkable, and survive page refreshes",
                  "useState cannot store strings",
                  "It bypasses React rendering",
                ],
                correctIndex: 1,
                explanation: "URL search params make view state shareable and resilient to reloads.",
                topicTag: "URL State",
              },
              {
                id: "m4-q2",
                question: "What problem does TanStack Query solve compared to raw useEffect fetching?",
                options: [
                  "It replaces PostgreSQL",
                  "It provides caching, request deduplication, background revalidation, and loading/error states",
                  "It compiles JSX to WebAssembly",
                  "It eliminates the need for HTTP",
                ],
                correctIndex: 1,
                explanation: "Server-state libraries manage cache keys, stale times, retries, and deduplication.",
                topicTag: "Server State",
              },
              {
                id: "m4-q3",
                question: "When does a React Context update cause performance issues?",
                options: [
                  "Never, Context only updates leaf nodes",
                  "When a high-frequency value (like a timer or input keystroke) is in a top-level Provider, re-rendering all consumers",
                  "Only when using TypeScript",
                  "Only in production builds",
                ],
                correctIndex: 1,
                explanation: "Every consumer of a Context re-renders when the Provider value reference changes.",
                topicTag: "Context Performance",
              },
              {
                id: "m4-q4",
                question: "What is the purpose of returning a cleanup function from `useEffect`?",
                options: [
                  "To clear localStorage",
                  "To cancel timers, subscriptions, or listeners before the effect re-runs or unmounts",
                  "To force a synchronous re-render",
                  "To catch syntax errors",
                ],
                correctIndex: 1,
                explanation: "Cleanup prevents memory leaks and stale callbacks from previous renders.",
                topicTag: "useEffect Lifecycle",
              },
              {
                id: "m4-q5",
                question: "What is a better first alternative to Context when solving simple prop drilling?",
                options: [
                  "Global window variables",
                  "Component composition (passing children or slot props)",
                  "Duplicating fetch calls in every child",
                  "Disabling StrictMode",
                ],
                correctIndex: 1,
                explanation: "Component composition often removes prop drilling without introducing Context indirection.",
                topicTag: "Component Composition",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 React state architecture drills.",
            contentMarkdown: `Practice custom hooks, URL-synced filters, and reusable form validation.`,
            tasks: [
              {
                title: "Extract a Custom Data Hook",
                description: "Refactor a component's fetch + loading + error logic into a reusable useQuery/custom hook.",
                acceptanceCriteria: "Component JSX contains zero direct fetch() calls.",
              },
              {
                title: "URL-Synced Filter Bar",
                description: "Sync category, sort, and search query to URLSearchParams so refreshing preserves the exact view.",
                acceptanceCriteria: "Copying the URL into a new tab renders the exact same filtered state.",
              },
              {
                title: "Reusable Validated Form Component",
                description: "Build a typed form with inline field-level errors and disabled submit state while pending.",
                acceptanceCriteria: "Invalid submit highlights specific fields without clearing user input.",
              },
            ],
          },
          commitment: {
            gateSummary: "Refactor a 4-level prop-drilled tree and record before/after render counts.",
            contentMarkdown: `### Commitment Task: Prop-Drilling Refactor + Render Audit
Take a 4-level prop-drilled component tree, refactor it using custom hooks / composition / server-state caching, and use React DevTools Profiler to record before/after render counts.`,
            task: {
              title: "4-Level Prop-Drill Refactor & Render Count",
              description: "Refactor a deep prop-drilled tree and log Profiler render counts.",
              acceptanceCriteria: "GitHub PR/commit URL + before/after render count reflection.",
            },
          },
          project: {
            gateSummary: "Ship a multi-page Analytics Dashboard UI with URL-synced filters and form validation.",
            contentMarkdown: `### Mini-Project: Multi-Page Analytics Dashboard UI
Build a multi-page React/Next.js analytics dashboard with URL-synced date/status filters, reusable chart/table cards, and a settings/export form with validation.`,
            rubricItems: [
              "Clean separation of server state and local UI state",
              "URL-synced filters survive reload and shareable links",
              "Reusable form validation with accessible error messages",
              "Zero prop drilling beyond 2 levels",
              "Live deployment + README architecture notes",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m4-sr1",
              topic: "Derived State",
              prompt: "Why is storing `filteredItems` in `useState` when you already have `items` and `searchQuery` an anti-pattern?",
              expectedKeyPoints: "Derived state should be computed during render (or useMemo if expensive) to avoid synchronization bugs.",
            },
          ],
        },
        {
          slug: "m5-backend-apis-databases-ts",
          code: "M5",
          title: "Backend APIs, Databases & TypeScript Across the Stack",
          description:
            "Node.js event loop, Express routing/middleware/error handling, REST conventions, PostgreSQL schema design/normalization/joins, and shared TypeScript contracts.",
          estimatedHours: 24,
          prerequisiteSlug: "m4-react-state-architecture",
          learningOutcomes: [
            "Design normalized PostgreSQL schemas with foreign keys, join tables, and indexes",
            "Build Express/Next API routes with centralized error handling and Zod validation",
            "Share end-to-end TypeScript request/response contracts between client and server",
            "Compare relational (PostgreSQL) vs. document (NoSQL) trade-offs",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain 1N/2N/3N normalization + many-to-many join tables in 2–3 sentences.",
            quizTitle: "M5 Conceptual Gate: APIs & PostgreSQL",
            contentMarkdown: `## Relational Modeling & Typed API Boundaries

Never trust \`req.body\`. Validate every incoming payload at the API boundary, return consistent HTTP status codes (\`200\`, \`201\`, \`400\`, \`404\`, \`409\`, \`500\`), and model many-to-many relationships cleanly with an explicit join table.

\`\`\`sql
CREATE TABLE bookmarks (
  id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE bookmark_tags (
  bookmark_id TEXT NOT NULL REFERENCES bookmarks(id) ON DELETE CASCADE,
  tag_id TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (bookmark_id, tag_id)
);
\`\`\`

### Common Beginner Trap
Storing comma-separated tag IDs in a single \`TEXT\` column instead of a proper join table, making indexed filtering and referential integrity impossible.`,
            questions: [
              {
                id: "m5-q1",
                question: "How do you model a many-to-many relationship (Bookmarks <-> Tags) in PostgreSQL?",
                options: [
                  "Store a comma-separated string of tag names in the bookmarks table",
                  "Create a join table (bookmark_tags) with foreign keys referencing both tables",
                  "Duplicate the entire bookmark row for each tag",
                  "Use only CSS Grid",
                ],
                correctIndex: 1,
                explanation: "A join table with composite PK/FKs enforces referential integrity and fast indexed joins.",
                topicTag: "Many-to-Many Modeling",
              },
              {
                id: "m5-q2",
                question: "Why should you index foreign key columns in PostgreSQL?",
                options: [
                  "PostgreSQL automatically indexes every column",
                  "It speeds up JOINs and ON DELETE CASCADE checks on child tables",
                  "It encrypts the column values",
                  "It reduces disk space to zero",
                ],
                correctIndex: 1,
                explanation: "PostgreSQL auto-indexes primary keys and unique constraints, NOT foreign keys.",
                topicTag: "PostgreSQL Indexes",
              },
              {
                id: "m5-q3",
                question: "What HTTP status code should a POST endpoint return when creating a new resource?",
                options: ["200 OK", "201 Created", "304 Not Modified", "400 Bad Request"],
                correctIndex: 1,
                explanation: "201 Created semantically indicates a new resource was created.",
                topicTag: "REST Conventions",
              },
              {
                id: "m5-q4",
                question: "What happens if an Express async route handler throws without a try/catch or error-forwarding wrapper?",
                options: [
                  "Express 4 hangs the request until timeout or crashes with unhandledRejection",
                  "PostgreSQL rolls back automatically",
                  "The browser retries 10 times",
                  "TypeScript fixes it at runtime",
                ],
                correctIndex: 0,
                explanation: "Unhandled async rejections must be forwarded to centralized error middleware.",
                topicTag: "Error Handling",
              },
              {
                id: "m5-q5",
                question: "Why use cursor-based or limit/offset pagination on list endpoints?",
                options: [
                  "To prevent unbounded memory usage and slow queries as tables grow",
                  "Because JSON cannot represent arrays over 10 items",
                  "To disable SQL indexes",
                  "Only for GraphQL",
                ],
                correctIndex: 0,
                explanation: "Unbounded SELECT * queries degrade latency and OOM servers at scale.",
                topicTag: "Pagination",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 backend & SQL drills.",
            contentMarkdown: `Build schema constraints, validation middleware, and indexed queries.`,
            tasks: [
              {
                title: "Write Normalized SQL Schema",
                description: "Create users, bookmarks, tags, and bookmark_tags tables with ON DELETE CASCADE and indexes.",
                acceptanceCriteria: "Deleting a bookmark automatically cleans up bookmark_tags rows.",
              },
              {
                title: "Centralized Error & Validation Middleware",
                description: "Add request validation returning 400 with field errors and a global error handler returning 500 JSON.",
                acceptanceCriteria: "Invalid payload returns 400 JSON without stack trace leakage.",
              },
              {
                title: "Shared TypeScript API Contract",
                description: "Export shared DTO types used by both backend handlers and frontend fetchers.",
                acceptanceCriteria: "Changing a field name in the DTO causes a TypeScript compile error if either side is out of sync.",
              },
            ],
          },
          commitment: {
            gateSummary: "Design a Mermaid ER diagram BEFORE writing SQL and justify every foreign key & index.",
            contentMarkdown: `### Commitment Task: ER Diagram Before Code
Create a Mermaid \`erDiagram\` for your Bookmark Manager before writing a single line of SQL. Explain why you normalized and indexed each foreign key.`,
            task: {
              title: "Mermaid ER Diagram + Index Justification",
              description: "Design the ER diagram first and justify normalization/indexing choices.",
              acceptanceCriteria: "GitHub commit with ER diagram + 5-bullet normalization/index reflection.",
            },
          },
          project: {
            gateSummary: "Ship a Multi-Tag Bookmark Manager API + UI with search and metadata fetching.",
            contentMarkdown: `### Mini-Project: Multi-Tag Bookmark Manager (API + UI)
Build a full-stack Bookmark Manager backed by PostgreSQL with many-to-many tags, full-text/substring search, pagination, and server-side URL metadata fetching.`,
            rubricItems: [
              "Normalized PostgreSQL schema with many-to-many bookmark_tags join table",
              "Typed REST API with input validation and proper HTTP status codes",
              "Search + tag filtering + pagination working end-to-end",
              "Server-side metadata fetch (title/description) with timeout handling",
              "Live deployment + README with ER diagram",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m5-sr1",
              topic: "N+1 Queries",
              prompt: "You fetch 50 bookmarks and then run 50 separate queries to load each bookmark's tags. What is this called and how do you fix it?",
              expectedKeyPoints: "N+1 query problem; fix with a SQL JOIN, WHERE IN (...), or ORM include/batching.",
            },
          ],
        },
        {
          slug: "m6-auth-security-nextjs",
          code: "M6",
          title: "Authentication, Security & Full-Stack Frameworks",
          description:
            "Password hashing, sessions vs. JWTs, OAuth 2.0, RBAC, defending against SQLi/XSS/CORS, and Next.js App Router.",
          estimatedHours: 22,
          prerequisiteSlug: "m5-backend-apis-databases-ts",
          learningOutcomes: [
            "Hash passwords safely with bcrypt/argon2 and issue HttpOnly session cookies",
            "Implement authorization checks (ownership & RBAC) on every protected mutation",
            "Defend against SQL injection, XSS, CSRF, and overly permissive CORS",
            "Choose appropriately between Next.js Server Components and Client Components",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain Sessions vs. JWTs in 2–3 sentences.",
            quizTitle: "M6 Conceptual Gate: Auth & Security",
            contentMarkdown: `## Authentication, Authorization & App Router

Authentication proves **who** the user is; Authorization (RBAC / ownership checks) proves **what** they are allowed to touch. Never trust a \`userId\` sent in \`req.body\`—derive it from the verified server session.

\`\`\`ts
// Always scope mutations to the authenticated session user
const existing = await prisma.projectSubmission.findUnique({ where: { id } });
if (!existing || existing.userId !== session.userId) {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
\`\`\`

### Common Beginner Trap
Storing JWTs in \`localStorage\` (vulnerable to XSS theft) instead of \`HttpOnly; Secure; SameSite=Lax\` cookies, or forgetting ownership checks on \`DELETE /api/items/:id\`.`,
            questions: [
              {
                id: "m6-q1",
                question: "Why should session tokens be stored in `HttpOnly` cookies rather than `localStorage`?",
                options: [
                  "localStorage is deleted on every page refresh",
                  "HttpOnly cookies cannot be read by JavaScript, mitigating token theft via XSS",
                  "HttpOnly cookies have unlimited 100MB storage",
                  "Browsers do not send cookies on HTTPS",
                ],
                correctIndex: 1,
                explanation: "HttpOnly blocks document.cookie access from injected scripts.",
                topicTag: "XSS & Cookies",
              },
              {
                id: "m6-q2",
                question: "What is IDOR (Insecure Direct Object Reference)?",
                options: [
                  "A CSS layout bug",
                  "Allowing an authenticated user to access/modify another user's record by changing an ID in the URL/body",
                  "Using parameterized SQL queries",
                  "Hashing passwords with bcrypt",
                ],
                correctIndex: 1,
                explanation: "Always verify record.userId === session.userId (or role permissions) on the server.",
                topicTag: "Authorization / IDOR",
              },
              {
                id: "m6-q3",
                question: "How do parameterized queries (and Prisma/Drizzle) prevent SQL Injection?",
                options: [
                  "By deleting special characters from user input",
                  "By separating SQL command structure from bound user data parameters",
                  "By running queries in the browser",
                  "By disabling PostgreSQL indexes",
                ],
                correctIndex: 1,
                explanation: "Bound parameters are never parsed as executable SQL syntax.",
                topicTag: "SQL Injection",
              },
              {
                id: "m6-q4",
                question: "In Next.js App Router, when MUST you add `'use client'` to a component?",
                options: [
                  "On every single component file",
                  "When the component uses React hooks (useState, useEffect) or browser event handlers",
                  "When fetching data from PostgreSQL directly",
                  "Only in layout.tsx",
                ],
                correctIndex: 1,
                explanation: "Components are Server Components by default; interactive hooks/events require 'use client'.",
                topicTag: "Next.js App Router",
              },
              {
                id: "m6-q5",
                question: "Why is `Access-Control-Allow-Origin: *` combined with `Access-Control-Allow-Credentials: true` invalid/dangerous?",
                options: [
                  "Browsers block wildcard origin with credentials; explicit allowlisted origins are required",
                  "It disables TLS encryption",
                  "It prevents GET requests",
                  "It breaks CSS Flexbox",
                ],
                correctIndex: 0,
                explanation: "Credentialed CORS requires an explicit origin allowlist.",
                topicTag: "CORS Security",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 auth & security drills.",
            contentMarkdown: `Implement password hashing, session middleware, and IDOR protection.`,
            tasks: [
              {
                title: "Secure Password Hashing",
                description: "Hash passwords with bcryptjs (cost >= 10) and verify on login without leaking whether email or password failed.",
                acceptanceCriteria: "Plaintext passwords never stored or logged; generic 401 message returned.",
              },
              {
                title: "Require Auth + Ownership Middleware",
                description: "Protect PATCH/DELETE routes so only the resource owner can modify records.",
                acceptanceCriteria: "Request from User B on User A's resource returns 403 Forbidden.",
              },
              {
                title: "Server vs Client Component Split",
                description: "Fetch initial data in a Server Component and pass props to a small interactive Client Component.",
                acceptanceCriteria: "Database client is never imported into any 'use client' file.",
              },
            ],
          },
          commitment: {
            gateSummary: "Perform a self-security audit on your API and patch every gap in one PR.",
            contentMarkdown: `### Commitment Task: Self-Security Audit PR
Test your API against missing auth headers, invalid payloads, SQLi strings, and cross-user IDOR access. Document every finding and patch all gaps in a single PR.`,
            task: {
              title: "API Self-Security Audit & Patch PR",
              description: "Test auth, validation, SQLi, and IDOR on your API and patch in one PR.",
              acceptanceCriteria: "GitHub PR URL + audit checklist reflection.",
            },
          },
          project: {
            gateSummary: "Complete the Tier 2 Capstone or build an authenticated Next.js CRUD app.",
            contentMarkdown: `### Mini-Project: Role-Based Team Notes App
Build an authenticated Next.js App Router app with login/signup, role-based permissions, and protected server mutations.`,
            rubricItems: [
              "Bcrypt password hashing + HttpOnly signed session cookies",
              "Server-side ownership/RBAC checks on all mutations",
              "Clean Server/Client Component boundary",
              "Parameterized DB queries + input validation",
              "Live deployment + security notes in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m6-sr1",
              topic: "Sessions vs JWT",
              prompt: "Why is instant session revocation (e.g., 'Log out all devices') easier with opaque server sessions than stateless JWTs?",
              expectedKeyPoints: "Server sessions can be deleted from DB/Redis immediately; stateless JWTs remain valid until expiry unless a blocklist is kept.",
            },
          ],
        },
        {
          slug: "t2-capstone-multi-user-app",
          code: "T2-CAP",
          title: "Tier 2 Capstone: Multi-User Issue Tracker",
          description:
            "Blank-Slate Boss Fight: Full-stack multi-user app with auth, protected routes, file uploads, transactional DB writes, and automated deployment.",
          estimatedHours: 24,
          isCapstone: true,
          prerequisiteSlug: "m6-auth-security-nextjs",
          learningOutcomes: [
            "Coordinate multi-table writes inside PostgreSQL transactions",
            "Implement full auth, RBAC, file attachments, and audit history",
            "Deploy a full-stack Next.js + PostgreSQL app with migrations",
          ],
          tutorial: {
            gateSummary:
              "Pass the Tier 2 Readiness Check (4/5+) and explain database transactions in 2–3 sentences.",
            quizTitle: "Tier 2 Capstone Readiness Gate",
            contentMarkdown: `## Blank-Slate Boss Fight: Tier 2 Capstone

Combine typed React UI, REST/App Router APIs, PostgreSQL transactions, and authentication with zero starter code.`,
            questions: [
              {
                id: "t2c-q1",
                question: "When updating an issue status AND inserting an audit log entry, why wrap both in a database transaction?",
                options: [
                  "To make the UI load faster",
                  "To guarantee either both writes succeed or both roll back atomically",
                  "To skip foreign key checks",
                  "Because Prisma requires it for SELECTs",
                ],
                correctIndex: 1,
                explanation: "ACID transactions prevent partial writes when one step fails.",
                topicTag: "Transactions",
              },
              {
                id: "t2c-q2",
                question: "Why validate uploaded file MIME type and size on the server, not just in HTML `<input accept>`?",
                options: [
                  "HTML accept is only a UI hint and can be bypassed with curl",
                  "Browsers ignore accept on Linux",
                  "Server validation compresses images",
                  "It is required by CSS",
                ],
                correctIndex: 0,
                explanation: "Client-side checks are UX; server-side checks are security.",
                topicTag: "File Uploads",
              },
              {
                id: "t2c-q3",
                question: "What does `409 Conflict` indicate in a REST API?",
                options: [
                  "Server crashed",
                  "The request conflicts with current resource state (e.g., duplicate email/slug)",
                  "User is not logged in",
                  "Route does not exist",
                ],
                correctIndex: 1,
                explanation: "409 signals a state conflict such as unique constraint violation.",
                topicTag: "HTTP Semantics",
              },
              {
                id: "t2c-q4",
                question: "Why run `prisma migrate deploy` in production instead of `prisma db push`?",
                options: [
                  "migrate deploy applies versioned, auditable SQL migrations safely",
                  "db push only works with MongoDB",
                  "migrate deploy deletes all data first",
                  "There is no difference",
                ],
                correctIndex: 0,
                explanation: "Versioned migrations provide deterministic, reviewable schema evolution.",
                topicTag: "Database Migrations",
              },
              {
                id: "t2c-q5",
                question: "Before advancing to Tier 3, what peer accountability step is required?",
                options: [
                  "Clicking 'Mark Complete' 10 times",
                  "Reviewing two other learners' Pull Requests using a structured rubric",
                  "Deleting your GitHub repo",
                  "Disabling TypeScript",
                ],
                correctIndex: 1,
                explanation: "Peer PR reviews train code reading, edge-case spotting, and security awareness.",
                topicTag: "Peer Review",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 Tier 2 capstone prep drills.",
            contentMarkdown: `Verify transactional writes, file validation, and migration safety.`,
            tasks: [
              {
                title: "Transactional Status + Audit Log",
                description: "Wrap issue update + audit log creation inside prisma.$transaction().",
                acceptanceCriteria: "Simulated failure in step 2 rolls back step 1 completely.",
              },
              {
                title: "Server-Side Upload Validator",
                description: "Reject files > 5MB or non-image/PDF MIME types with 400.",
                acceptanceCriteria: "curl upload of a 6MB file returns 400 Bad Request.",
              },
              {
                title: "2 Peer PR Reviews",
                description: "Complete 2 structured peer reviews in the Peer Review Hub.",
                acceptanceCriteria: "2 peer_reviews records submitted with readability, edge-case, and security scores.",
              },
            ],
          },
          commitment: {
            gateSummary: "Write a 5-bullet architecture decision log covering auth, transactions, and deployment.",
            contentMarkdown: `### Commitment Task: Tier 2 Architecture Log
Document your schema, transaction boundaries, upload security, and deployment pipeline.`,
            task: {
              title: "Tier 2 Architecture Decision Log",
              description: "Write 5 architectural decisions + trade-offs before shipping.",
              acceptanceCriteria: "GitHub commit URL + 5-bullet reflection.",
            },
          },
          project: {
            gateSummary: "Ship the Multi-User Issue Tracker with live URL, repo, and README.",
            contentMarkdown: `### Tier 2 Capstone: Multi-User Issue Tracker
Build a full-stack multi-user issue tracker or booking platform with auth, protected routes, file attachments, transactional writes, and automated deployment.`,
            rubricItems: [
              "Auth + RBAC protecting all private routes and mutations",
              "Transactional database writes for multi-step operations",
              "Validated file upload support",
              "Automated deployment with PostgreSQL migrations",
              "Structured README with ER diagram & API docs",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "t2c-sr1",
              topic: "Transactions",
              prompt: "When does a Prisma `$transaction` roll back automatically?",
              expectedKeyPoints: "Whenever any awaited query inside the interactive transaction callback throws an error.",
            },
          ],
        },
      ],
    },
    {
      slug: "advanced",
      name: "Tier 3: Advanced — Production, Scale & System Design",
      order: 3,
      weeksLabel: "Weeks 21–32",
      goal: "Ship resilient, tested, containerized systems that handle real traffic, payments, and team workflows.",
      modules: [
        {
          slug: "m7-automated-testing-quality-gates",
          code: "M7",
          title: "Automated Testing & Quality Gates",
          description:
            "Arrange-Act-Assert unit testing, mocking, React component testing, API integration testing, and End-to-End testing (Playwright/Cypress).",
          estimatedHours: 20,
          prerequisiteSlug: "t2-capstone-multi-user-app",
          learningOutcomes: [
            "Write deterministic unit tests using Arrange-Act-Assert",
            "Test React components from the user's perspective with Testing Library",
            "Run API integration tests against a real test database",
            "Automate critical auth & checkout journeys with Playwright E2E tests",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain the Testing Trophy trade-off in 2–3 sentences.",
            quizTitle: "M7 Conceptual Gate: Testing & Quality Gates",
            contentMarkdown: `## Testing That Catches Real Regressions

Follow the **Testing Trophy**: static types (TypeScript) at the base, unit tests for pure business rules, **integration tests** for the bulk of API + DB behavior, and focused **E2E tests** for critical user journeys.

\`\`\`ts
// Arrange-Act-Assert for pure pricing logic
test("applies 20% coupon only once and never below $0", () => {
  // Arrange
  const cartTotalCents = 1500;
  // Act
  const discounted = applyCoupon(cartTotalCents, { percentOff: 20 });
  // Assert
  expect(discounted).toBe(1200);
});
\`\`\`

### Common Beginner Trap
Mocking the database in every test so heavily that your tests pass even when your SQL queries are completely broken.`,
            questions: [
              {
                id: "m7-q1",
                question: "Why are integration tests against a real test DB often more valuable than heavily mocked unit tests for APIs?",
                options: [
                  "They require no setup",
                  "They verify SQL queries, constraints, serialization, and HTTP status codes together",
                  "They run faster than pure functions",
                  "They replace TypeScript",
                ],
                correctIndex: 1,
                explanation: "Over-mocking hides real schema, constraint, and query bugs.",
                topicTag: "Integration Testing",
              },
              {
                id: "m7-q2",
                question: "What does the 'Arrange-Act-Assert' pattern structure?",
                options: [
                  "CSS Grid columns",
                  "Test setup, executing the behavior under test, and verifying the outcome",
                  "Docker multi-stage builds",
                  "Git rebase steps",
                ],
                correctIndex: 1,
                explanation: "AAA keeps every test readable and focused on one behavior.",
                topicTag: "AAA Pattern",
              },
              {
                id: "m7-q3",
                question: "What is the Red-Green-Refactor TDD cycle?",
                options: [
                  "Write a failing test, write minimal code to pass it, then clean up while keeping tests green",
                  "Deploy to prod, wait for errors, hotfix",
                  "Write 100% of the app first, then add tests",
                  "Delete failing tests",
                ],
                correctIndex: 0,
                explanation: "Red-Green-Refactor ensures tests actually fail when behavior is missing.",
                topicTag: "TDD",
              },
              {
                id: "m7-q4",
                question: "In Playwright E2E tests, why prefer `getByRole` / `getByLabel` over brittle CSS class selectors?",
                options: [
                  "Class selectors don't work in Chrome",
                  "Accessible role/label locators mirror how users interact and survive CSS refactors",
                  "getByRole skips waiting for elements",
                  "It disables JavaScript",
                ],
                correctIndex: 1,
                explanation: "Semantic locators test accessibility and resist styling changes.",
                topicTag: "E2E Testing",
              },
              {
                id: "m7-q5",
                question: "What makes a test 'flaky'?",
                options: [
                  "Using TypeScript",
                  "Non-deterministic dependencies like fixed sleeps, shared mutable DB state, or real clock time",
                  "Running tests in CI",
                  "Using expect()",
                ],
                correctIndex: 1,
                explanation: "Isolate test data per test and wait on assertions rather than arbitrary sleep() calls.",
                topicTag: "Test Reliability",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 testing drills.",
            contentMarkdown: `Write AAA unit tests, an API integration test, and a Playwright E2E auth spec.`,
            tasks: [
              {
                title: "Pure Business Rule Unit Tests",
                description: "Write 5 AAA unit tests covering edge cases for a pricing or seat-reservation function.",
                acceptanceCriteria: "All 5 cases pass including boundary/negative inputs.",
              },
              {
                title: "API Integration Test",
                description: "Test POST + GET /api/items against a test DB verifying 201 and 400 validation errors.",
                acceptanceCriteria: "Test cleans up its own records and passes repeatedly.",
              },
              {
                title: "Playwright Auth Flow E2E",
                description: "Automate signup -> login -> protected page access -> logout in Playwright.",
                acceptanceCriteria: "npx playwright test passes headless in CI.",
              },
            ],
          },
          commitment: {
            gateSummary: "Practice Red-Green-Refactor TDD on a critical business rule and block PR merges on test failure.",
            contentMarkdown: `### Commitment Task: TDD + Required CI Gate
Implement a critical business rule (pricing/coupon or seat-reservation) using Red-Green-Refactor TDD and configure GitHub branch protection / CI to block merges when tests fail.`,
            task: {
              title: "Red-Green-Refactor TDD + CI Block",
              description: "Ship a TDD-built business rule with failing-test PR blocking.",
              acceptanceCriteria: "GitHub PR URL showing test commits + passing CI gate.",
            },
          },
          project: {
            gateSummary: "Add a comprehensive test suite (80%+ core routes + 3 E2E journeys) to your Tier 2 Capstone.",
            contentMarkdown: `### Mini-Project: Tier 2 Capstone Test Suite
Add integration and E2E test coverage to your Tier 2 Capstone covering 80%+ of core backend routes plus 3 critical E2E user journeys.`,
            rubricItems: [
              "80%+ of core API routes covered by integration tests",
              "3 critical E2E journeys passing in Playwright/Cypress",
              "Zero arbitrary sleep() calls in E2E suite",
              "CI pipeline runs tests automatically on every PR",
              "README documents test commands and coverage",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m7-sr1",
              topic: "Flaky Tests",
              prompt: "Why does `await page.waitForTimeout(2000)` cause flaky E2E tests in CI?",
              expectedKeyPoints: "CI runners vary in speed; 2s may be too short under load or wasteful when fast. Use auto-retrying web-first assertions instead.",
            },
          ],
        },
        {
          slug: "m8-devops-containers-cloud",
          code: "M8",
          title: "DevOps, Containers & Cloud Infrastructure",
          description:
            "Dockerfiles/Docker Compose, CI/CD pipelines, multi-environment configs, managed cloud databases, structured logging, and monorepo basics.",
          estimatedHours: 22,
          prerequisiteSlug: "m7-automated-testing-quality-gates",
          learningOutcomes: [
            "Write multi-stage Dockerfiles for lean, non-root Node.js production images",
            "Orchestrate frontend, backend, PostgreSQL, and Redis via Docker Compose",
            "Build zero-manual-step CI/CD pipelines (lint -> typecheck -> test -> build -> deploy)",
            "Emit structured JSON logs with request IDs for production observability",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain multi-stage Docker builds in 2–3 sentences.",
            quizTitle: "M8 Conceptual Gate: Docker & CI/CD",
            contentMarkdown: `## Reproducible Containers & Zero-Manual-Step CI/CD

A **multi-stage Dockerfile** separates build-time compilers/devDependencies from the slim runtime image, cutting image size and attack surface dramatically.

\`\`\`dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=builder /app/.next/standalone ./
CMD ["node", "server.js"]
\`\`\`

### Common Beginner Trap
Copying \`.env\` into the Docker image (\`COPY . .\`) instead of injecting environment variables at runtime, baking secrets into image layers.`,
            questions: [
              {
                id: "m8-q1",
                question: "Why use a multi-stage Dockerfile for Next.js/Node apps?",
                options: [
                  "To run PostgreSQL inside the browser",
                  "To exclude build tools and devDependencies from the final production image",
                  "Because Docker only supports 2 commands per file",
                  "To disable healthchecks",
                ],
                correctIndex: 1,
                explanation: "Multi-stage builds keep production images small and reduce security surface.",
                topicTag: "Docker Multi-Stage",
              },
              {
                id: "m8-q2",
                question: "Why should containers run as a non-root user (`USER node`)?",
                options: [
                  "Root cannot bind to port 3000",
                  "Principle of least privilege limits blast radius if the app is compromised",
                  "It speeds up pnpm install",
                  "It is required by CSS",
                ],
                correctIndex: 1,
                explanation: "Non-root execution reduces container breakout risk.",
                topicTag: "Container Security",
              },
              {
                id: "m8-q3",
                question: "What is the purpose of a `healthcheck` in Docker Compose?",
                options: [
                  "To verify a service (like Postgres) is actually accepting connections before dependent services start",
                  "To format TypeScript code",
                  "To compress logs",
                  "To create Git branches",
                ],
                correctIndex: 0,
                explanation: "depends_on with condition: service_healthy prevents race conditions at startup.",
                topicTag: "Docker Compose",
              },
              {
                id: "m8-q4",
                question: "Why emit structured JSON logs instead of plain `console.log('error!')` in production?",
                options: [
                  "JSON logs can be parsed, filtered, and correlated by requestId in log aggregators",
                  "console.log does not work in Node 22",
                  "JSON logs are always smaller",
                  "It replaces unit tests",
                ],
                correctIndex: 0,
                explanation: "Structured logs enable fast querying by userId, requestId, status, and latency.",
                topicTag: "Observability",
              },
              {
                id: "m8-q5",
                question: "What order should a CI/CD pipeline gate run?",
                options: [
                  "deploy -> test -> lint",
                  "lint -> typecheck -> test -> build -> deploy",
                  "build -> deploy -> delete tests",
                  "Only deploy",
                ],
                correctIndex: 1,
                explanation: "Fast static checks fail early before expensive builds and deployments.",
                topicTag: "CI/CD Pipelines",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 DevOps drills.",
            contentMarkdown: `Build a multi-stage Dockerfile, Compose healthcheck, and structured logger.`,
            tasks: [
              {
                title: "Multi-Stage Dockerfile + .dockerignore",
                description: "Exclude node_modules/.env/.git in .dockerignore and build a non-root production image.",
                acceptanceCriteria: "docker build succeeds and container runs as non-root user.",
              },
              {
                title: "Compose with Postgres Healthcheck",
                description: "Add pg_isready healthcheck so the app service waits until Postgres is ready.",
                acceptanceCriteria: "docker compose up boots cleanly on first try with zero manual restarts.",
              },
              {
                title: "Structured Request Logger",
                description: "Log method, path, status, durationMs, and requestId as single-line JSON.",
                acceptanceCriteria: "Every API request emits valid JSON log line.",
              },
            ],
          },
          commitment: {
            gateSummary: "Containerize the entire stack so one `docker compose up` boots frontend, backend, DB, and seed.",
            contentMarkdown: `### Commitment Task: One-Command Stack Boot
Containerize your full stack so a teammate can clone the repo and run \`docker compose up\` to boot frontend, backend, PostgreSQL, and seed data with zero manual steps.`,
            task: {
              title: "One-Command Docker Compose Stack",
              description: "Containerize app + DB + seed script with docker compose up.",
              acceptanceCriteria: "GitHub commit URL + Compose verification notes.",
            },
          },
          project: {
            gateSummary: "Ship a zero-manual-step CI/CD pipeline with preview deployments per PR.",
            contentMarkdown: `### Mini-Project: Zero-Manual-Step CI/CD Pipeline
Set up an automated pipeline (lint -> typecheck -> test -> build -> deploy) with preview URLs on every Pull Request.`,
            rubricItems: [
              "Multi-stage Dockerfile with .dockerignore and non-root user",
              "Docker Compose boots full stack cleanly",
              "CI runs lint, typecheck, and tests before build/deploy",
              "Preview deployment generated per Pull Request",
              "README documents env vars and deployment runbook",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m8-sr1",
              topic: "Docker Layer Caching",
              prompt: "Why do we `COPY package.json pnpm-lock.yaml` and run `pnpm install` BEFORE `COPY . .` in a Dockerfile?",
              expectedKeyPoints: "So Docker caches the dependency layer and only re-installs packages when lockfile/package.json changes, not on every source code edit.",
            },
          ],
        },
        {
          slug: "m9-system-design-performance-integrations",
          code: "M9",
          title: "System Design, Performance & Third-Party Integrations",
          description:
            "Rendering strategies (CSR/SSR/SSG), Redis caching, background queues, payment webhooks & idempotency, transactional email, object storage, and API versioning.",
          estimatedHours: 24,
          prerequisiteSlug: "m8-devops-containers-cloud",
          learningOutcomes: [
            "Profile slow SQL queries with EXPLAIN ANALYZE and eliminate bottlenecks",
            "Implement Redis cache-aside and rate-limiting patterns safely",
            "Handle payment webhooks with signature verification and idempotency keys",
            "Offload slow work (emails, exports) to background queues",
          ],
          tutorial: {
            gateSummary:
              "Pass a 5-question conceptual check (4/5+) and explain webhook idempotency in 2–3 sentences.",
            quizTitle: "M9 Conceptual Gate: System Design & Scale",
            contentMarkdown: `## Performance, Caching & Idempotent Integrations

Third-party providers (like Stripe) deliver webhooks **at-least-once**—meaning duplicates WILL arrive. Always verify the webhook signature and store the processed \`eventId\` in a unique database column so replays are safe no-ops.

\`\`\`ts
// Idempotent webhook handler pattern
const alreadyProcessed = await prisma.webhookEvent.findUnique({
  where: { externalId: event.id },
});
if (alreadyProcessed) return NextResponse.json({ received: true });
\`\`\`

### Common Beginner Trap
Adding Redis caching before checking \`EXPLAIN ANALYZE\`, or failing to set a TTL / invalidation strategy, serving stale billing state forever.`,
            questions: [
              {
                id: "m9-q1",
                question: "Why must payment webhook handlers be idempotent?",
                options: [
                  "To skip signature verification",
                  "Because providers retry webhooks (at-least-once delivery), so duplicate events must not double-credit users",
                  "To avoid using PostgreSQL",
                  "To make webhooks run in the browser",
                ],
                correctIndex: 1,
                explanation: "Idempotency ensures processing the same event ID twice produces the same state.",
                topicTag: "Webhook Idempotency",
              },
              {
                id: "m9-q2",
                question: "What does `EXPLAIN ANALYZE` in PostgreSQL tell you?",
                options: [
                  "Your TypeScript bundle size",
                  "The actual query execution plan, index usage (Seq Scan vs Index Scan), and row timings",
                  "Your Redis memory limit",
                  "Your CSS specificity",
                ],
                correctIndex: 1,
                explanation: "EXPLAIN ANALYZE executes the query and reveals real scan costs and bottlenecks.",
                topicTag: "Query Optimization",
              },
              {
                id: "m9-q3",
                question: "In the Cache-Aside pattern, what happens on a cache miss?",
                options: [
                  "Return 404 immediately",
                  "Read from the database, write the result to Redis with a TTL, and return it",
                  "Restart the server",
                  "Delete the database row",
                ],
                correctIndex: 1,
                explanation: "Cache-aside populates Redis lazily on miss and expires entries via TTL or explicit invalidation.",
                topicTag: "Redis Caching",
              },
              {
                id: "m9-q4",
                question: "Why offload transactional emails and PDF generation to a background queue?",
                options: [
                  "To keep HTTP request latency low and allow automatic retries on transient failures",
                  "Because Node.js cannot send HTTP requests",
                  "To bypass authentication",
                  "To increase database locks",
                ],
                correctIndex: 0,
                explanation: "Queues decouple slow/flaky third-party I/O from the user-facing request path.",
                topicTag: "Background Queues",
              },
              {
                id: "m9-q5",
                question: "When should you choose SSG/ISR over dynamic SSR?",
                options: [
                  "For user-specific private dashboards",
                  "For public content (docs, marketing, catalog) that changes infrequently and benefits from CDN edge caching",
                  "For WebSocket chat rooms",
                  "Never",
                ],
                correctIndex: 1,
                explanation: "Static/ISR pages serve from CDN edge with minimal origin compute.",
                topicTag: "Rendering Strategies",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 performance & integration drills.",
            contentMarkdown: `Profile a query with EXPLAIN ANALYZE, implement cache-aside, and verify webhook signatures.`,
            tasks: [
              {
                title: "EXPLAIN ANALYZE Bottleneck Fix",
                description: "Run EXPLAIN ANALYZE on a filtered/sorted query, add a composite index, and compare execution time.",
                acceptanceCriteria: "Seq Scan replaced by Index Scan with documented ms drop.",
              },
              {
                title: "Idempotent Webhook Endpoint",
                description: "Verify HMAC signature and deduplicate by event.id inside a DB transaction.",
                acceptanceCriteria: "Sending the exact same webhook payload twice triggers the side effect only once.",
              },
              {
                title: "Cache-Aside with TTL",
                description: "Cache an expensive read endpoint with a 60s TTL and invalidate on write.",
                acceptanceCriteria: "Second read hits cache; mutation invalidates stale entry.",
              },
            ],
          },
          commitment: {
            gateSummary: "Run EXPLAIN ANALYZE or load test on your slowest endpoint, add an index/cache, and document the latency drop.",
            contentMarkdown: `### Commitment Task: Measure -> Optimize -> Document
Measure p95 latency or \`EXPLAIN ANALYZE\` cost on your slowest endpoint, apply an index or cache layer, and document the before/after numbers.`,
            task: {
              title: "Latency & Query Plan Optimization Log",
              description: "Profile, optimize, and document before/after latency on your slowest endpoint.",
              acceptanceCriteria: "GitHub commit URL + before/after metrics reflection.",
            },
          },
          project: {
            gateSummary: "Complete the Tier 3 Capstone below.",
            contentMarkdown: `### Mini-Project: Idempotent Billing & Notification Service
Build a webhook + background queue service with S3-compatible presigned uploads and Redis rate limiting.`,
            rubricItems: [
              "Signature-verified, idempotent webhook handler",
              "Indexed PostgreSQL queries verified with EXPLAIN ANALYZE",
              "Redis cache or rate-limiter with TTL",
              "Background job retry handling",
              "Architecture notes in README",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "m9-sr1",
              topic: "Idempotency",
              prompt: "What happens if you check `alreadyProcessed` before starting a transaction instead of enforcing a UNIQUE constraint on `external_event_id`?",
              expectedKeyPoints: "Two concurrent webhook deliveries can race past the SELECT check; a DB UNIQUE constraint guarantees only one inserts.",
            },
          ],
        },
        {
          slug: "t3-capstone-multi-tenant-saas",
          code: "T3-CAP",
          title: "Tier 3 Capstone: Production Multi-Tenant SaaS",
          description:
            "Blank-Slate Boss Fight: Multi-tenant SaaS or real-time collaboration app with WebSockets, RBAC, Stripe webhooks with idempotency, Docker, CI/CD, E2E tests, and an architecture design doc.",
          estimatedHours: 36,
          isCapstone: true,
          prerequisiteSlug: "m9-system-design-performance-integrations",
          learningOutcomes: [
            "Architect strict tenant isolation and RBAC across APIs and real-time channels",
            "Integrate idempotent billing webhooks, background jobs, and observability",
            "Ship a containerized, E2E-tested production system via automated CI/CD",
          ],
          tutorial: {
            gateSummary:
              "Pass the Tier 3 Final Readiness Check (4/5+) and outline your multi-tenant isolation strategy.",
            quizTitle: "Tier 3 Capstone Readiness Gate",
            contentMarkdown: `## Final Boss Fight: Production Multi-Tenant SaaS

Zero starter code. You are shipping a production-grade SaaS with tenant isolation, billing idempotency, containers, CI/CD, and E2E tests.`,
            questions: [
              {
                id: "t3c-q1",
                question: "What is the #1 security invariant in a multi-tenant SaaS database?",
                options: [
                  "Every tenant-owned query and mutation is strictly scoped by verified tenantId from the session/membership",
                  "Using dark mode",
                  "Storing tenantId only in localStorage",
                  "Disabling foreign keys",
                ],
                correctIndex: 0,
                explanation: "Cross-tenant data leaks happen when queries omit verified tenant scoping.",
                topicTag: "Multi-Tenancy",
              },
              {
                id: "t3c-q2",
                question: "Why use an architecture design doc before building a distributed SaaS?",
                options: [
                  "To surface failure modes, data boundaries, and scaling bottlenecks before writing code",
                  "Because Docker requires a PDF",
                  "To avoid writing tests",
                  "To replace Git",
                ],
                correctIndex: 0,
                explanation: "Design docs catch costly architectural mistakes early.",
                topicTag: "System Design",
              },
              {
                id: "t3c-q3",
                question: "How should WebSocket rooms enforce authorization?",
                options: [
                  "Verify session + tenant membership on handshake AND before joining/broadcasting to a room",
                  "Trust the roomId sent by the client",
                  "Disable TLS",
                  "Allow anonymous writes",
                ],
                correctIndex: 0,
                explanation: "Real-time channels need the same strict auth/tenant checks as REST endpoints.",
                topicTag: "WebSocket Security",
              },
              {
                id: "t3c-q4",
                question: "What should happen if a Stripe checkout succeeds but the webhook arrives 5 seconds later?",
                options: [
                  "The UI polls or shows a 'Confirming subscription' state while the webhook updates DB idempotently",
                  "Throw a 500 error",
                  "Trust a query param `?paid=true` to unlock pro features",
                  "Delete the user account",
                ],
                correctIndex: 0,
                explanation: "Never trust client redirect params for billing state; wait for verified webhook.",
                topicTag: "Billing Security",
              },
              {
                id: "t3c-q5",
                question: "What makes your Tier 3 Capstone portfolio-ready?",
                options: [
                  "Live URL, passing CI/CD + E2E tests, Docker Compose, and a clear architecture design doc",
                  "Only a localhost screenshot",
                  "200 console.log statements",
                  "No README",
                ],
                correctIndex: 0,
                explanation: "Production engineering signals—tests, CI, containers, and design docs—prove real capability.",
                topicTag: "Production Readiness",
              },
            ],
          },
          microTasks: {
            gateSummary: "Complete all 3 final capstone readiness drills.",
            contentMarkdown: `Verify tenant isolation, billing webhook idempotency, and E2E CI pipeline.`,
            tasks: [
              {
                title: "Tenant Isolation Test",
                description: "Write an integration test proving Tenant A cannot read or mutate Tenant B's records.",
                acceptanceCriteria: "Cross-tenant access returns 403/404 and test passes in CI.",
              },
              {
                title: "Idempotent Billing Webhook Test",
                description: "Simulate duplicate Stripe/payment webhook delivery in tests.",
                acceptanceCriteria: "Plan upgrades exactly once; duplicate event returns 200 no-op.",
              },
              {
                title: "Architecture Design Doc (ADR)",
                description: "Write docs/architecture.md covering tenancy, caching, failure modes, and observability.",
                acceptanceCriteria: "Committed to GitHub with Mermaid system diagram.",
              },
            ],
          },
          commitment: {
            gateSummary: "Publish your Architecture Design Doc and 72-hour public milestone build log.",
            contentMarkdown: `### Commitment Task: Architecture Design Doc + Public Build Log
Commit \`docs/architecture.md\` and share a concise milestone summary (what you built, what broke, and how you fixed it).`,
            task: {
              title: "Architecture Design Doc + Build Log",
              description: "Commit docs/architecture.md and log your hardest production bug + fix.",
              acceptanceCriteria: "GitHub commit URL + reflection.",
            },
          },
          project: {
            gateSummary: "Ship the Production Multi-Tenant SaaS with live URL, repo, Docker, CI/CD, E2E tests, and design doc.",
            contentMarkdown: `### Tier 3 Capstone: Production-Grade Multi-Tenant SaaS
Ship a complete multi-tenant SaaS or real-time collaboration app featuring WebSockets, RBAC, idempotent payment webhooks, Docker Compose, CI/CD, E2E tests, and an architecture design doc.`,
            rubricItems: [
              "Strict multi-tenant isolation & RBAC verified by automated tests",
              "Idempotent payment/webhook integration with signature verification",
              "Docker Compose + multi-stage production Dockerfile",
              "CI/CD pipeline running lint, typecheck, integration, and E2E tests",
              "Live deployed URL + Architecture Design Doc in README/docs",
            ],
          },
          spacedRepetitionPrompts: [
            {
              id: "t3c-sr1",
              topic: "Multi-Tenancy",
              prompt: "What are the trade-offs between shared-schema (tenant_id column) vs. schema-per-tenant in PostgreSQL?",
              expectedKeyPoints: "Shared-schema is simpler to migrate and pool connections for thousands of tenants; schema-per-tenant offers stronger isolation at higher migration/connection overhead.",
            },
          ],
        },
      ],
    },
  ],
};

export const EXTRA_TRACKS: Omit<TrackContentDef, "tiers">[] = [
  {
    slug: "python-django",
    name: "TypeScript + React + Python/Django + PostgreSQL",
    description:
      "Same 4-stage gated mastery loop and system design rigor, swapping the backend track to Python 3.12, Django/DRF, and Celery.",
    stackBadge: "TS / React / Django",
  },
  {
    slug: "go-postgres",
    name: "TypeScript + React + Go + PostgreSQL",
    description:
      "Same 4-stage gated mastery loop and system design rigor, swapping the backend track to Go, chi/Fiber, sqlc, and PostgreSQL.",
    stackBadge: "TS / React / Go",
  },
];

