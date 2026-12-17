export interface TutorialLink {
  label: string;
  source: string;
  url: string;
}

const TOPIC_LINK_RULES: Array<{
  keywords: string[];
  links: TutorialLink[];
}> = [
  {
    keywords: ["c ", "pointer", "memory", "data structure", "algorithm", "programming foundation", "sorting", "tree", "graph"],
    links: [
      { label: "GeeksforGeeks: C Programming", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/c-programming-language/" },
      { label: "GeeksforGeeks: DSA Tutorial", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/data-structures/" },
      { label: "Visualgo: Algorithms", source: "VisuAlgo", url: "https://visualgo.net/en" },
    ],
  },
  {
    keywords: ["operating system", "process", "thread", "virtual memory", "syscall", "concurrency", "linux", "shell", "bash"],
    links: [
      { label: "GeeksforGeeks: Operating Systems", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/operating-systems/" },
      { label: "GeeksforGeeks: Linux Tutorial", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/linux-tutorial/" },
      { label: "OSTEP Free Book", source: "OSTEP", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
    ],
  },
  {
    keywords: ["network", "http", "tcp", "dns", "tls", "websocket", "cors", "cdn"],
    links: [
      { label: "GeeksforGeeks: Computer Networks", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
      { label: "MDN: HTTP Overview", source: "MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
      { label: "Cloudflare: What is DNS?", source: "Cloudflare", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    ],
  },
  {
    keywords: ["database", "sql", "postgres", "acid", "index", "normalization", "redis"],
    links: [
      { label: "GeeksforGeeks: SQL Tutorial", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sql-tutorial/" },
      { label: "GeeksforGeeks: DBMS & ACID", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/dbms/" },
      { label: "PostgreSQL Official Tutorial", source: "PostgreSQL", url: "https://www.postgresql.org/docs/current/tutorial.html" },
    ],
  },
  {
    keywords: ["html", "css", "flexbox", "grid", "responsive", "accessibility", "dom", "browser"],
    links: [
      { label: "GeeksforGeeks: HTML & CSS", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/html-tutorial/" },
      { label: "MDN: Learn Web Development", source: "MDN", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
      { label: "web.dev: Learn CSS", source: "web.dev", url: "https://web.dev/learn/css" },
    ],
  },
  {
    keywords: ["javascript", "typescript", "event loop", "async", "closure"],
    links: [
      { label: "GeeksforGeeks: JavaScript", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/javascript/" },
      { label: "GeeksforGeeks: TypeScript", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/typescript/" },
      { label: "JavaScript.info", source: "JS.info", url: "https://javascript.info/" },
    ],
  },
  {
    keywords: ["react", "next", "frontend", "state", "ssr", "ssg"],
    links: [
      { label: "GeeksforGeeks: ReactJS", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/react/" },
      { label: "GeeksforGeeks: Next.js", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/nextjs/" },
      { label: "React Official Docs", source: "React", url: "https://react.dev/learn" },
    ],
  },
  {
    keywords: ["node", "express", "backend", "api", "rest", "graphql", "auth", "jwt", "oauth", "webhook", "queue"],
    links: [
      { label: "GeeksforGeeks: Node.js", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/nodejs/" },
      { label: "GeeksforGeeks: REST API", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/rest-api-introduction/" },
      { label: "Node.js Learn", source: "Node.js", url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs" },
    ],
  },
  {
    keywords: ["docker", "container", "ci/cd", "devops", "cloud", "aws", "kubernetes", "nginx", "terraform", "observability"],
    links: [
      { label: "GeeksforGeeks: Docker", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/docker-tutorial/" },
      { label: "GeeksforGeeks: DevOps", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/devops-tutorial/" },
      { label: "Docker Get Started", source: "Docker", url: "https://docs.docker.com/get-started/" },
    ],
  },
  {
    keywords: ["security", "owasp", "xss", "csrf", "ssrf", "injection", "tls"],
    links: [
      { label: "GeeksforGeeks: Web Security", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/cyber-security-tutorial/" },
      { label: "OWASP Top 10", source: "OWASP", url: "https://owasp.org/www-project-top-ten/" },
      { label: "PortSwigger Web Academy", source: "PortSwigger", url: "https://portswigger.net/web-security" },
    ],
  },
  {
    keywords: ["git", "github", "testing", "playwright", "system design", "scaling", "production", "ai", "llm", "rag", "agent"],
    links: [
      { label: "GeeksforGeeks: System Design", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/system-design-tutorial/" },
      { label: "GeeksforGeeks: Git Tutorial", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/git-tutorial/" },
      { label: "roadmap.sh Full Stack", source: "roadmap.sh", url: "https://roadmap.sh/full-stack" },
    ],
  },
];

export function getTutorialLinks(topicTitle?: string): TutorialLink[] {
  const normalized = (topicTitle ?? "").toLowerCase();
  const matched = TOPIC_LINK_RULES.find((rule) =>
    rule.keywords.some((kw) => normalized.includes(kw))
  );

  const gfgSearchUrl = topicTitle
    ? `https://www.geeksforgeeks.org/search/${encodeURIComponent(topicTitle)}/`
    : "https://www.geeksforgeeks.org/web-development/";

  const baseLinks: TutorialLink[] = matched
    ? matched.links
    : [
        {
          label: "GeeksforGeeks: Web Development",
          source: "GeeksforGeeks",
          url: "https://www.geeksforgeeks.org/web-development/",
        },
        {
          label: "MDN Web Docs",
          source: "MDN",
          url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        },
        {
          label: "roadmap.sh Full Stack",
          source: "roadmap.sh",
          url: "https://roadmap.sh/full-stack",
        },
      ];

  const hasExactSearch = baseLinks.some((l) => l.url === gfgSearchUrl);
  return hasExactSearch
    ? baseLinks
    : [
        ...baseLinks,
        {
          label: topicTitle ? `Search "${topicTitle}" on GFG` : "GeeksforGeeks Articles",
          source: "GeeksforGeeks",
          url: gfgSearchUrl,
        },
      ];
}

