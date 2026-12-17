import type {
  ModuleContentDef,
  TierContentDef,
  TrackContentDef,
} from "../src/lib/curriculum-schema";
import rawData from "./applied-ai-roadmap.json";

interface RawPhase {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  letterToYourself: string;
  shareYourWork: string;
  qualificationChecklist: string[];
}

interface RawResource {
  title: string;
  url: string;
  kind?: string;
}

interface RawNode {
  id: string;
  phaseId: string;
  sequence: number;
  title: string;
  category: string;
  objective: string;
  primaryUrl?: string;
  resourceDescription?: string;
  effortHours: number;
  prerequisites?: string[];
  mastery: {
    explain: string;
    build: string;
    debug: string;
  };
  labOutcome: string;
  checklist: string[];
  resources?: RawResource[];
  secondaryResources?: RawResource[];
}

interface RawCapstone {
  id?: string;
  phaseId: string;
  title: string;
  description?: string;
  summary?: string;
  stack?: string[];
  acceptanceCriteria?: string[];
}

const phases = rawData.yn as RawPhase[];
const normalizeVi = (rawData.vi as Array<{
  id: string;
  title: string;
  category: string;
  objective: string;
  lab: string;
}>).map((item, idx): RawNode => ({
  id: item.id,
  phaseId: "backend",
  sequence: idx + 1,
  title: item.title,
  category: item.category,
  objective: item.objective,
  effortHours: 10,
  mastery: {
    explain: `Explain the core trade-offs, failure modes, and architecture of ${item.title}.`,
    build: item.lab,
    debug: `Reproduce and diagnose a realistic production failure in ${item.title}.`,
  },
  labOutcome: item.lab,
  checklist: [
    `Study core concepts and trade-offs for ${item.title}`,
    item.lab,
    `Document failure modes and observability for ${item.title}`,
  ],
  resources: [
    {
      title: `GeeksforGeeks — ${item.title}`,
      url: `https://www.geeksforgeeks.org/?s=${encodeURIComponent(item.title)}`,
      kind: "documentation",
    },
  ],
}));

const normalizeOg = (rawData.Og as Array<{
  slug: string;
  title: string;
  category: string;
  effort?: number;
}>).map((item, idx): RawNode => ({
  id: item.slug,
  phaseId: "applied-ai",
  sequence: idx + 1,
  title: item.title,
  category: item.category,
  objective: `Master ${item.title} (${item.category}) and integrate it into a reproducible ML/AI engineering workflow.`,
  effortHours: item.effort ?? 12,
  mastery: {
    explain: `Explain the mathematical intuition, assumptions, and failure modes of ${item.title}.`,
    build: `Implement a working, reproducible ${item.title} notebook/service from scratch.`,
    debug: `Diagnose data leakage, evaluation drift, or runtime bottlenecks in ${item.title}.`,
  },
  labOutcome: `A tested, reproducible ${item.title} implementation with evaluation metrics.`,
  checklist: [
    `Implement ${item.title} without copy-pasting black-box solutions`,
    `Verify outputs with quantitative evaluation metrics`,
    `Commit reproducible code and README notes to GitHub`,
  ],
  resources: [
    {
      title: `GeeksforGeeks — ${item.title}`,
      url: `https://www.geeksforgeeks.org/?s=${encodeURIComponent(item.title)}`,
      kind: "documentation",
    },
  ],
}));

const allNodes: RawNode[] = [
  ...(rawData.SE as RawNode[]),
  ...(rawData.jE as RawNode[]),
  ...(rawData.OE as RawNode[]),
  ...(rawData.CE as RawNode[]),
  ...(rawData.EE as RawNode[]),
  ...normalizeVi,
  ...normalizeOg,
];
const capstones = rawData.Xd as RawCapstone[];

export const PHASE_METADATA_BY_SLUG = new Map<string, RawPhase>(
  phases.map((p) => [`phase-${p.id}`, p])
);

function buildModuleMarkdown(node: RawNode, phase: RawPhase): string {
  const checklistSteps = node.checklist
    .map((item, idx) => `${idx + 1}. **Step ${idx + 1}**: ${item}`)
    .join("\n");

  return `## ${node.title} — GeeksforGeeks Study Notes

### Page 1: Core Concept & Intuition (${node.category})
**Objective**: ${node.objective}

In **Phase ${phase.number} (${phase.title})**, **${node.title}** establishes the mental model you need before moving to higher-level abstractions. Rather than memorizing syntax, focus on *why* the mechanism works this way, what invariants it preserves, and what breaks when those invariants are violated.

- **Domain**: ${node.category}
- **Estimated Effort**: ${node.effortHours || 6} hours of focused study + hands-on building
- **Core Rule**: Never treat an abstraction as magic—trace the inputs, state transitions, and failure modes end-to-end.

### Page 2: Step-by-Step Mechanics & Implementation Path
Follow these concrete engineering steps in order to master **${node.title}**:

${checklistSteps}

${node.resourceDescription ? `**Study Focus**: ${node.resourceDescription}` : ""}

### Page 3: Three-Pillar Mastery & Trade-Offs
To pass this module without falling into "tutorial hell", you must satisfy all three mastery dimensions independently:

| Mastery Pillar | Concrete Engineering Standard |
| --- | --- |
| **Explain** | ${node.mastery.explain} |
| **Build** | ${node.mastery.build} |
| **Debug** | ${node.mastery.debug} |

### Page 4: Common Pitfalls & Debugging Playbook
When engineers struggle with **${node.title}**, it is usually one of three traps:
1. **Skipping Edge Cases**: Only testing the happy path instead of empty, malformed, concurrent, or timeout inputs.
2. **Copy-Paste Without Tracing**: Using a pattern without being able to explain its time/space cost or failure behavior.
3. **Silent Failures**: Ignoring return codes, error states, or logs until a downstream step crashes.

**Debugging Exercise**: ${node.mastery.debug}

### Page 5: Target Lab Outcome & Verification
**Expected Deliverable**: ${node.labOutcome}

Before marking this module complete, verify your implementation runs cleanly from a fresh state, handles invalid inputs gracefully, and documents key architectural trade-offs in your \`README.md\`.`;
}

function buildModuleQuestions(node: RawNode) {
  return [
    {
      id: `${node.id}-q1`,
      question: `What is the primary engineering objective of "${node.title}"?`,
      options: [
        "Memorizing syntax without building anything",
        node.objective,
        "Skipping prerequisite fundamentals",
        "Avoiding automated checks and documentation",
      ],
      correctIndex: 1,
      explanation: node.objective,
      topicTag: node.category,
    },
    {
      id: `${node.id}-q2`,
      question: `Which of the following demonstrates "Explain" mastery for ${node.title}?`,
      options: [
        "Copying boilerplate without reading it",
        node.mastery.explain,
        "Watching a 10-hour video passively",
        "Disabling error handling",
      ],
      correctIndex: 1,
      explanation: node.mastery.explain,
      topicTag: `${node.title} Concepts`,
    },
    {
      id: `${node.id}-q3`,
      question: `Which deliverable satisfies the "Build" gate for ${node.title}?`,
      options: [
        "Clicking Mark Complete",
        node.mastery.build,
        "Only reading documentation",
        "Leaving broken tests commented out",
      ],
      correctIndex: 1,
      explanation: node.mastery.build,
      topicTag: `${node.title} Implementation`,
    },
    {
      id: `${node.id}-q4`,
      question: `How should you verify "Debug" mastery in ${node.title}?`,
      options: [
        "Ignore failing edge cases",
        node.mastery.debug,
        "Delete failing assertions",
        "Restart the server blindly",
      ],
      correctIndex: 1,
      explanation: node.mastery.debug,
      topicTag: `${node.title} Debugging`,
    },
    {
      id: `${node.id}-q5`,
      question: `What is the concrete Lab Outcome expected at the end of ${node.title}?`,
      options: [
        "A blank repository",
        node.labOutcome,
        "Uncommitted local notes only",
        "An untested screenshot",
      ],
      correctIndex: 1,
      explanation: node.labOutcome,
      topicTag: "Lab Deliverable",
    },
  ];
}

const tiers: TierContentDef[] = phases.map((phase, pIdx) => {
  const phaseNodes = allNodes
    .filter((n) => n.phaseId === phase.id)
    .sort((a, b) => a.sequence - b.sequence);

  const modules: ModuleContentDef[] = phaseNodes.map((node, nIdx) => {
    const code = `P${phase.number}-${nIdx + 1}`;
    const prevNodeSlug =
      nIdx > 0
        ? `ai-${phaseNodes[nIdx - 1].id}`
        : pIdx > 0
        ? `ai-cap-${phases[pIdx - 1].id}`
        : undefined;

    return {
      slug: `ai-${node.id}`,
      code,
      title: node.title,
      description: node.objective,
      estimatedHours: node.effortHours || 6,
      isCapstone: false,
      prerequisiteSlug: prevNodeSlug,
      learningOutcomes: [
        node.mastery.explain,
        node.mastery.build,
        node.mastery.debug,
      ],
      tutorial: {
        contentMarkdown: buildModuleMarkdown(node, phase),
        gateSummary: `Pass the 5-question conceptual check (4/5+) and explain the core trade-off for ${node.title}.`,
        quizTitle: `${code} Gate: ${node.title}`,
        questions: buildModuleQuestions(node),
      },
      microTasks: {
        contentMarkdown: `Complete all hands-on checklist drills for **${node.title}** before submitting your commitment proof.`,
        gateSummary: `Complete all ${node.checklist.length} checklist drills.`,
        tasks: node.checklist.map((item) => ({
          title: item,
          description: `Hands-on drill for ${node.title}`,
          acceptanceCriteria: "Verified working locally and committed to Git.",
          isRequired: true,
        })),
      },
      commitment: {
        contentMarkdown: `### Commitment Proof: Build & Debug\n- **Build**: ${node.mastery.build}\n- **Debug**: ${node.mastery.debug}\n\nPush your work to GitHub and document what broke and how you fixed it.`,
        gateSummary: "Submit a verified GitHub commit URL + debugging reflection.",
        task: {
          title: `${node.title} — Build & Debug Proof`,
          description: node.mastery.debug,
          acceptanceCriteria: "Verified GitHub commit URL + 20+ char engineering reflection.",
        },
      },
      project: {
        contentMarkdown: `### Lab Deliverable: ${node.title}\n${node.labOutcome}\n\n**Stack & Verification**: Document your architecture, edge cases, and test results in \`README.md\`.`,
        gateSummary: `Ship "${node.labOutcome}" with GitHub repo + live URL.`,
        rubricItems: [
          node.mastery.explain,
          node.mastery.build,
          node.mastery.debug,
          `Deliverable matches: ${node.labOutcome}`,
          "Clean README.md with architecture & setup notes",
        ],
      },
      spacedRepetitionPrompts: [
        {
          id: `${node.id}-sr1`,
          topic: node.category,
          prompt: node.mastery.explain,
          expectedKeyPoints: node.objective,
        },
      ],
    };
  });

  const cap = capstones.find((c) => c.phaseId === phase.id);
  if (cap) {
    const lastModuleSlug =
      modules.length > 0 ? modules[modules.length - 1].slug : undefined;
    const criteria = cap.acceptanceCriteria ?? [
      "Deployed live with working end-to-end flow",
      "Clean GitHub repository with structured README",
    ];
    const capDesc =
      cap.description ?? cap.summary ?? phase.description;
    const capId = cap.id ?? `cap-${phase.id}`;
    modules.push({
      slug: `ai-cap-${phase.id}`,
      code: `P${phase.number}-CAP`,
      title: cap.title,
      description: capDesc,
      estimatedHours: 16,
      isCapstone: true,
      prerequisiteSlug: lastModuleSlug,
      learningOutcomes: criteria,
      tutorial: {
        contentMarkdown: `## Phase ${phase.number} Capstone: ${cap.title}\n\n${capDesc}\n\n### Target Stack\n${(cap.stack ?? []).map((s) => `- ${s}`).join("\n")}\n\n### Letter to Yourself\n> ${phase.letterToYourself}`,
        gateSummary: "Pass the Phase Capstone Readiness Check (4/5+) and outline your architecture.",
        quizTitle: `Phase ${phase.number} Capstone Readiness Gate`,
        questions: [
          {
            id: `${capId}-q1`,
            question: `What is the primary goal of ${cap.title}?`,
            options: [
              "Copying a tutorial line by line",
              capDesc,
              "Skipping tests and deployment",
              "Hardcoding secrets",
            ],
            correctIndex: 1,
            explanation: capDesc,
            topicTag: "Capstone Architecture",
          },
          {
            id: `${capId}-q2`,
            question: "Which verification step is mandatory before sharing your Phase Capstone?",
            options: [
              "Only running on localhost",
              criteria[0] ?? "Live deployment + passing checks",
              "Deleting README.md",
              "Disabling Git",
            ],
            correctIndex: 1,
            explanation: criteria[0] ?? "Verify live deployment and all acceptance criteria.",
            topicTag: "Acceptance Criteria",
          },
          {
            id: `${capId}-q3`,
            question: "Why write a public milestone post ('Share Your Work') after finishing a phase?",
            options: [
              "To build accountability and a verifiable public proof-of-work portfolio",
              "To avoid writing code",
              "To skip Phase 2",
              "It is required by CSS",
            ],
            correctIndex: 0,
            explanation: "Public proof-of-work reinforces learning and builds engineering credibility.",
            topicTag: "Accountability",
          },
          {
            id: `${capId}-q4`,
            question: "What should your capstone README.md include?",
            options: [
              "Only emojis",
              "Architecture notes, trade-offs, setup instructions, and live URL",
              "Database passwords",
              "Nothing",
            ],
            correctIndex: 1,
            explanation: "Clear architecture docs demonstrate systems thinking.",
            topicTag: "Documentation",
          },
          {
            id: `${capId}-q5`,
            question: "How do you qualify to advance to the next phase?",
            options: [
              "Click through without building",
              "Meet every item on the Phase Qualification Checklist and ship the capstone",
              "Watch videos at 2x speed",
              "Skip debugging",
            ],
            correctIndex: 1,
            explanation: "Advancing requires verified skills and shipped code.",
            topicTag: "Phase Qualification",
          },
        ],
      },
      microTasks: {
        contentMarkdown: `Verify you meet every qualification requirement for **Phase ${phase.number}: ${phase.title}**:`,
        gateSummary: "Verify all Phase Qualification Checklist items.",
        tasks: phase.qualificationChecklist.map((item) => ({
          title: item,
          description: `Phase ${phase.number} qualification gate`,
          acceptanceCriteria: "Verified in your capstone project.",
          isRequired: true,
        })),
      },
      commitment: {
        contentMarkdown: `### Share Your Work\n${phase.shareYourWork}\n\nSubmit your GitHub PR/commit URL and milestone reflection.`,
        gateSummary: "Submit GitHub proof + milestone reflection.",
        task: {
          title: `Phase ${phase.number} Public Build Log`,
          description: phase.shareYourWork,
          acceptanceCriteria: "GitHub URL + reflection.",
        },
      },
      project: {
        contentMarkdown: `### ${cap.title}\n${capDesc}\n\n**Acceptance Criteria:**\n${criteria.map((c) => `- ${c}`).join("\n")}`,
        gateSummary: `Ship ${cap.title} with live URL, GitHub repo, and README.`,
        rubricItems: criteria.slice(0, 5),
      },
      spacedRepetitionPrompts: [
        {
          id: `${capId}-sr1`,
          topic: phase.title,
          prompt: `Summarize the biggest architectural lesson you learned in Phase ${phase.number}: ${phase.title}.`,
          expectedKeyPoints: phase.description,
        },
      ],
    });
  }

  return {
    slug: `phase-${phase.id}`,
    name: `${phase.number}. ${phase.title}`,
    order: pIdx + 1,
    weeksLabel: phase.eyebrow,
    goal: phase.description,
    modules,
  };
});

export const APPLIED_AI_TRACK: TrackContentDef = {
  slug: "fullstack-applied-ai",
  name: "Full-Stack Applied AI Roadmap (7 Phases, 95 Modules)",
  description:
    "Project-led, dependency-ordered learning roadmap from Foundations, HTML/CSS/JS, Full Stack Open, and Backend Systems to Applied ML & AI Engineering.",
  stackBadge: "Full-Stack + AI",
  isDefault: true,
  tiers,
};
