import { NextResponse } from "next/server";
import { ProgressStatus } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeModuleGateStates } from "@/lib/roadmap-engine";
import { PHASE_METADATA_BY_SLUG } from "../../../../../prisma/applied-ai-curriculum";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const user = await getSessionUser();
  try {
    const { slug } = await context.params;
    const tier = await prisma.tier.findFirst({
      where: { slug },
      include: {
        track: { select: { id: true, slug: true, name: true, stackBadge: true } },
        modules: {
          orderBy: { order: "asc" },
          include: {
            stages: {
              orderBy: { order: "asc" },
              select: {
                id: true,
                type: true,
                title: true,
                order: true,
                timeSplitPct: true,
                contentMarkdown: true,
              },
            },
          },
        },
      },
    });

    if (!tier) {
      return NextResponse.json({ error: "Section not found." }, { status: 404 });
    }

    const userProgress = user
      ? await prisma.userProgress.findMany({ where: { userId: user.id } })
      : [];

    const completedModules = new Set<string>();
    const allTrackModules = await prisma.module.findMany({
      where: { tier: { trackId: tier.trackId } },
      include: { stages: { select: { id: true } } },
    });

    for (const m of allTrackModules) {
      const doneCount = m.stages.filter((s) =>
        userProgress.some(
          (p) => p.stageId === s.id && p.status === ProgressStatus.COMPLETED
        )
      ).length;
      if (m.stages.length > 0 && doneCount === m.stages.length) {
        completedModules.add(m.id);
      }
    }

    const modules = tier.modules.map((mod) => {
      const unlocked =
        !mod.prerequisiteModuleId || completedModules.has(mod.prerequisiteModuleId);
      const modProg = userProgress.filter((p) => p.moduleId === mod.id);
      const gateStates = computeModuleGateStates(mod.stages, modProg, unlocked);
      const completedStages = Object.values(gateStates).filter(
        (st) => st === ProgressStatus.COMPLETED
      ).length;

      const tutorialStage = mod.stages.find((s) => s.type === "TUTORIAL");
      return {
        id: mod.id,
        slug: mod.slug,
        code: mod.code,
        title: mod.title,
        description: mod.description,
        estimatedHours: mod.estimatedHours,
        order: mod.order,
        isCapstone: mod.isCapstone,
        learningOutcomes: mod.learningOutcomes,
        tutorialMarkdown: tutorialStage?.contentMarkdown ?? mod.description,
        unlocked,
        completedStages,
        totalStages: mod.stages.length,
        isCompleted: completedStages === mod.stages.length && mod.stages.length > 0,
      };
    });

    return NextResponse.json({
      user,
      section: {
        id: tier.id,
        slug: tier.slug,
        name: tier.name,
        order: tier.order,
        weeksLabel: tier.weeksLabel,
        goal: tier.goal,
        track: tier.track,
        phaseMeta: PHASE_METADATA_BY_SLUG.get(tier.slug) ?? null,
        modules,
      },
    });
  } catch (err) {
    console.error("Section GET error:", err);
    return NextResponse.json({ error: "Failed to load section." }, { status: 500 });
  }
}

