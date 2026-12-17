import "dotenv/config";
import dns from "dns";
dns.setDefaultResultOrder("ipv4first");
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient, ProgressStatus, StageType, SubmissionStatus, TaskType } from "../src/generated/prisma/client";
import { EXTRA_TRACKS, NODE_TS_TRACK } from "./curriculum-data";
import { CS_CORE_GFG_TRACK } from "./cs-core-curriculum";
import { APPLIED_AI_TRACK } from "./applied-ai-curriculum";
import type { TrackContentDef } from "../src/lib/curriculum-schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 30000,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function seedTrack(trackDef: TrackContentDef) {
  const track = await prisma.track.upsert({
    where: { slug: trackDef.slug },
    update: {
      name: trackDef.name,
      description: trackDef.description,
      stackBadge: trackDef.stackBadge,
      isDefault: Boolean(trackDef.isDefault),
    },
    create: {
      slug: trackDef.slug,
      name: trackDef.name,
      description: trackDef.description,
      stackBadge: trackDef.stackBadge,
      isDefault: Boolean(trackDef.isDefault),
    },
  });

  const slugToModuleId = new Map<string, string>();

  for (const tierDef of trackDef.tiers) {
    const tier = await prisma.tier.upsert({
      where: { trackId_slug: { trackId: track.id, slug: tierDef.slug } },
      update: {
        name: tierDef.name,
        order: tierDef.order,
        weeksLabel: tierDef.weeksLabel,
        goal: tierDef.goal,
      },
      create: {
        trackId: track.id,
        slug: tierDef.slug,
        name: tierDef.name,
        order: tierDef.order,
        weeksLabel: tierDef.weeksLabel,
        goal: tierDef.goal,
      },
    });

    for (let idx = 0; idx < tierDef.modules.length; idx++) {
      const modDef = tierDef.modules[idx];
      const prerequisiteModuleId = modDef.prerequisiteSlug
        ? slugToModuleId.get(modDef.prerequisiteSlug) ?? null
        : null;

      const mod = await prisma.module.upsert({
        where: { slug: modDef.slug },
        update: {
          tierId: tier.id,
          code: modDef.code,
          title: modDef.title,
          description: modDef.description,
          estimatedHours: modDef.estimatedHours,
          order: idx + 1,
          isCapstone: Boolean(modDef.isCapstone),
          prerequisiteModuleId,
          learningOutcomes: modDef.learningOutcomes,
          spacedRepetitionPrompts: modDef.spacedRepetitionPrompts as unknown as object,
        },
        create: {
          tierId: tier.id,
          slug: modDef.slug,
          code: modDef.code,
          title: modDef.title,
          description: modDef.description,
          estimatedHours: modDef.estimatedHours,
          order: idx + 1,
          isCapstone: Boolean(modDef.isCapstone),
          prerequisiteModuleId,
          learningOutcomes: modDef.learningOutcomes,
          spacedRepetitionPrompts: modDef.spacedRepetitionPrompts as unknown as object,
        },
      });

      slugToModuleId.set(modDef.slug, mod.id);

      const stageConfigs: Array<{
        type: StageType;
        title: string;
        order: number;
        timeSplitPct: number;
        contentMarkdown: string;
        gateSummary: string;
      }> = [
        {
          type: StageType.TUTORIAL,
          title: "1. Tutorial Phase",
          order: 1,
          timeSplitPct: 20,
          contentMarkdown: modDef.tutorial.contentMarkdown,
          gateSummary: modDef.tutorial.gateSummary,
        },
        {
          type: StageType.MICRO_TASKS,
          title: "2. Guided Micro-Tasks",
          order: 2,
          timeSplitPct: 20,
          contentMarkdown: modDef.microTasks.contentMarkdown,
          gateSummary: modDef.microTasks.gateSummary,
        },
        {
          type: StageType.COMMITMENT,
          title: "3. Commitment Task",
          order: 3,
          timeSplitPct: 15,
          contentMarkdown: modDef.commitment.contentMarkdown,
          gateSummary: modDef.commitment.gateSummary,
        },
        {
          type: StageType.PROJECT,
          title: "4. Project Phase",
          order: 4,
          timeSplitPct: 45,
          contentMarkdown: modDef.project.contentMarkdown,
          gateSummary: modDef.project.gateSummary,
        },
      ];

      for (const st of stageConfigs) {
        const stage = await prisma.stage.upsert({
          where: { moduleId_type: { moduleId: mod.id, type: st.type } },
          update: {
            title: st.title,
            order: st.order,
            timeSplitPct: st.timeSplitPct,
            contentMarkdown: st.contentMarkdown,
            gateSummary: st.gateSummary,
          },
          create: {
            moduleId: mod.id,
            type: st.type,
            title: st.title,
            order: st.order,
            timeSplitPct: st.timeSplitPct,
            contentMarkdown: st.contentMarkdown,
            gateSummary: st.gateSummary,
          },
        });

        await prisma.task.deleteMany({ where: { stageId: stage.id } });

        if (st.type === StageType.MICRO_TASKS) {
          for (let tIdx = 0; tIdx < modDef.microTasks.tasks.length; tIdx++) {
            const t = modDef.microTasks.tasks[tIdx];
            await prisma.task.create({
              data: {
                stageId: stage.id,
                type: TaskType.MICRO_TASK,
                title: t.title,
                description: t.description,
                acceptanceCriteria: t.acceptanceCriteria,
                order: tIdx + 1,
                isRequired: t.isRequired ?? true,
              },
            });
          }
        } else if (st.type === StageType.COMMITMENT) {
          await prisma.task.create({
            data: {
              stageId: stage.id,
              type: TaskType.COMMITMENT_TASK,
              title: modDef.commitment.task.title,
              description: modDef.commitment.task.description,
              acceptanceCriteria: modDef.commitment.task.acceptanceCriteria,
              order: 1,
              isRequired: true,
            },
          });
        } else if (st.type === StageType.PROJECT) {
          for (let rIdx = 0; rIdx < modDef.project.rubricItems.length; rIdx++) {
            await prisma.task.create({
              data: {
                stageId: stage.id,
                type: TaskType.MICRO_TASK,
                title: modDef.project.rubricItems[rIdx],
                description: "Project grading rubric criterion",
                acceptanceCriteria: "Self-verified and documented in README.md",
                order: rIdx + 1,
                isRequired: true,
              },
            });
          }
        }
      }

      // Seed quiz for the module (replace existing non-testout quiz)
      const existingQuiz = await prisma.quiz.findFirst({
        where: { moduleId: mod.id, isTestOut: false },
      });
      if (existingQuiz) {
        await prisma.quiz.update({
          where: { id: existingQuiz.id },
          data: {
            title: modDef.tutorial.quizTitle,
            passingScore: 4,
            questions: modDef.tutorial.questions as unknown as object,
          },
        });
      } else {
        await prisma.quiz.create({
          data: {
            moduleId: mod.id,
            title: modDef.tutorial.quizTitle,
            passingScore: 4,
            isTestOut: false,
            questions: modDef.tutorial.questions as unknown as object,
          },
        });
      }
    }
  }

  return track;
}

async function main() {
  console.log("Seeding Full-Stack Roadmap Platform...");

  const nodeTrack = await seedTrack(NODE_TS_TRACK);
  const csTrack = await seedTrack(CS_CORE_GFG_TRACK);
  const defaultTrack = await seedTrack(APPLIED_AI_TRACK);
  void nodeTrack;
  void csTrack;

  for (const extra of EXTRA_TRACKS) {
    await prisma.track.upsert({
      where: { slug: extra.slug },
      update: {
        name: extra.name,
        description: extra.description,
        stackBadge: extra.stackBadge,
        isDefault: false,
      },
      create: {
        slug: extra.slug,
        name: extra.name,
        description: extra.description,
        stackBadge: extra.stackBadge,
        isDefault: false,
      },
    });
  }

  const passwordHash = await bcrypt.hash("password123", 10);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@roadmap.dev" },
    update: { activeTrackId: defaultTrack.id },
    create: {
      email: "demo@roadmap.dev",
      username: "demobuilder",
      name: "Demo Builder",
      passwordHash,
      githubUsername: "demobuilder",
      bio: "Shipping full-stack projects through the 4-stage mastery loop.",
      activeTrackId: defaultTrack.id,
    },
  });

  const peerUser = await prisma.user.upsert({
    where: { email: "alex@roadmap.dev" },
    update: { activeTrackId: defaultTrack.id },
    create: {
      email: "alex@roadmap.dev",
      username: "alexchen",
      name: "Alex Chen",
      passwordHash,
      githubUsername: "alexchen-dev",
      bio: "Building Tier 2 issue tracker and reviewing peer PRs.",
      activeTrackId: defaultTrack.id,
    },
  });

  const today = new Date();
  const dateStr = (daysAgo: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().slice(0, 10);
  };

  await prisma.streak.upsert({
    where: { userId: demoUser.id },
    update: {
      currentStreak: 5,
      longestStreak: 9,
      freezesRemaining: 2,
      lastActiveDate: today,
      activityDates: [dateStr(4), dateStr(3), dateStr(2), dateStr(1), dateStr(0)],
    },
    create: {
      userId: demoUser.id,
      currentStreak: 5,
      longestStreak: 9,
      freezesRemaining: 2,
      lastActiveDate: today,
      activityDates: [dateStr(4), dateStr(3), dateStr(2), dateStr(1), dateStr(0)],
    },
  });

  // Seed M1 completed for demoUser and M2 in progress
  const m1 = await prisma.module.findUnique({
    where: { slug: "m1-web-mechanics-html-css" },
    include: { stages: { include: { tasks: true } }, quizzes: true },
  });

  if (m1) {
    for (const stage of m1.stages) {
      await prisma.userProgress.upsert({
        where: { userId_stageId: { userId: demoUser.id, stageId: stage.id } },
        update: {},
        create: {
          userId: demoUser.id,
          moduleId: m1.id,
          stageId: stage.id,
          status: ProgressStatus.COMPLETED,
          completedTaskIds: stage.tasks.map((t) => t.id),
          notesMarkdown:
            stage.type === StageType.TUTORIAL
              ? "Key insight: border-box prevents padding from breaking fluid grids."
              : "",
          commitmentProofUrl:
            stage.type === StageType.COMMITMENT
              ? "https://github.com/demobuilder/m1-3way-layout/commit/a1b2c3d"
              : null,
          commitmentReflection:
            stage.type === StageType.COMMITMENT
              ? "Flexbox-only needed nested wrappers for 2D alignment; Grid-only handled page regions cleanly; Hybrid (Grid macro + Flex micro) was the most maintainable."
              : null,
          completedAt: today,
        },
      });
    }

    if (m1.quizzes[0]) {
      const existingAttempt = await prisma.quizAttempt.findFirst({
        where: { userId: demoUser.id, quizId: m1.quizzes[0].id },
      });
      if (!existingAttempt) {
        await prisma.quizAttempt.create({
          data: {
            userId: demoUser.id,
            quizId: m1.quizzes[0].id,
            score: 4,
            totalQuestions: 5,
            passed: true,
            answers: { "m1-q1": 1, "m1-q2": 1, "m1-q3": 1, "m1-q4": 0, "m1-q5": 1 },
            missedTopics: ["Browser Rendering"],
            tradeoffNote:
              "Use Flexbox for 1D component alignment (navbars, button groups) and CSS Grid for 2D page/card layouts where rows and columns align simultaneously.",
            nextReviewAt: new Date(Date.now() - 86400000), // due for spaced repetition!
          },
        });
      }
    }

    await prisma.projectSubmission.upsert({
      where: { userId_moduleId: { userId: demoUser.id, moduleId: m1.id } },
      update: {},
      create: {
        userId: demoUser.id,
        moduleId: m1.id,
        repoUrl: "https://github.com/demobuilder/dev-portfolio-m1",
        liveUrl: "https://demobuilder-portfolio.vercel.app",
        architectureNotes:
          "Built with semantic HTML5 landmarks, CSS custom properties, and hybrid Grid+Flexbox layout. Zero horizontal overflow from 375px to 1440px.",
        rubricChecklist: m1.stages
          .find((s) => s.type === StageType.PROJECT)
          ?.tasks.map((t) => t.id) ?? [],
        status: SubmissionStatus.VERIFIED,
        verifiedAt: today,
      },
    });
  }

  // Seed a peer submission from Alex Chen for Peer Review Hub
  const m2 = await prisma.module.findUnique({
    where: { slug: "m2-javascript-dom" },
  });
  if (m2) {
    await prisma.projectSubmission.upsert({
      where: { userId_moduleId: { userId: peerUser.id, moduleId: m2.id } },
      update: {},
      create: {
        userId: peerUser.id,
        moduleId: m2.id,
        repoUrl: "https://github.com/alexchen-dev/kanban-dom-board",
        liveUrl: "https://alexchen-kanban.vercel.app",
        architectureNotes:
          "Implemented event delegation on the board container, HTML5 drag-and-drop with keyboard move fallback, and safe JSON.parse localStorage persistence.",
        rubricChecklist: [],
        status: SubmissionStatus.SUBMITTED,
      },
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

