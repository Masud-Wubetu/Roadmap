import "dotenv/config";
import dns from "dns";
dns.setDefaultResultOrder("ipv4first");
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient, StageType, TaskType } from "../src/generated/prisma/client";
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

  // Remove legacy demo user accounts if present
  await prisma.user.deleteMany({
    where: {
      email: { in: ["demo@roadmap.dev", "alex@roadmap.dev"] },
    },
  });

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

