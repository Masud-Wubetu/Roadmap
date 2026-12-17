import { NextResponse } from "next/server";
import { ProgressStatus } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeModuleGateStates } from "@/lib/roadmap-engine";

export async function GET(req: Request) {
  const user = await getSessionUser();
  try {
    const url = new URL(req.url);
    const requestedTrackId = url.searchParams.get("trackId");
    const tracks = await prisma.track.findMany({
      orderBy: [{ isDefault: "desc" }, { name: "asc" }],
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        stackBadge: true,
        isDefault: true,
      },
    });

    const activeTrackId =
      requestedTrackId ??
      user?.activeTrackId ??
      tracks.find((t) => t.isDefault)?.id ??
      tracks[0]?.id;

    // For tracks without their own seeded tiers yet, fall back to the default track's core curriculum
    const defaultTrack = tracks.find((t) => t.isDefault) ?? tracks[0];
    const curriculumTrackId = activeTrackId ?? defaultTrack?.id;

    let tiers = await prisma.tier.findMany({
      where: { trackId: curriculumTrackId },
      orderBy: { order: "asc" },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: {
            stages: {
              orderBy: { order: "asc" },
              select: { id: true, type: true, title: true, order: true, timeSplitPct: true },
            },
          },
        },
      },
    });

    if (tiers.length === 0 && defaultTrack && curriculumTrackId !== defaultTrack.id) {
      tiers = await prisma.tier.findMany({
        where: { trackId: defaultTrack.id },
        orderBy: { order: "asc" },
        include: {
          modules: {
            orderBy: { order: "asc" },
            include: {
              stages: {
                orderBy: { order: "asc" },
                select: { id: true, type: true, title: true, order: true, timeSplitPct: true },
              },
            },
          },
        },
      });
    }

    const userProgress = user
      ? await prisma.userProgress.findMany({
          where: { userId: user.id },
        })
      : [];

    const submissions = user
      ? await prisma.projectSubmission.findMany({
          where: { userId: user.id },
        })
      : [];

    const streak = user
      ? await prisma.streak.findUnique({ where: { userId: user.id } })
      : null;

    const peerReviewCount = user
      ? await prisma.peerReview.count({ where: { reviewerId: user.id } })
      : 0;

    const dueAttempts = user
      ? await prisma.quizAttempt.findMany({
          where: {
            userId: user.id,
            nextReviewAt: { lte: new Date() },
            missedTopics: { isEmpty: false },
          },
          include: {
            quiz: {
              include: {
                module: {
                  select: {
                    slug: true,
                    code: true,
                    title: true,
                    spacedRepetitionPrompts: true,
                  },
                },
              },
            },
          },
          orderBy: { nextReviewAt: "asc" },
          take: 5,
        })
      : [];

    const progressByModule = new Map<string, typeof userProgress>();
    for (const p of userProgress) {
      const list = progressByModule.get(p.moduleId) ?? [];
      list.push(p);
      progressByModule.set(p.moduleId, list);
    }

    const completedModules = new Set<string>();

    // First pass: determine which modules have all 4 stages completed
    for (const tier of tiers) {
      for (const mod of tier.modules) {
        const modProg = progressByModule.get(mod.id) ?? [];
        const completedCount = mod.stages.filter((s) =>
          modProg.some((p) => p.stageId === s.id && p.status === ProgressStatus.COMPLETED)
        ).length;
        if (mod.stages.length > 0 && completedCount === mod.stages.length) {
          completedModules.add(mod.id);
        }
      }
    }

    const enrichedTiers = tiers.map((tier) => ({
      ...tier,
      modules: tier.modules.map((mod) => {
        const unlocked =
          !mod.prerequisiteModuleId || completedModules.has(mod.prerequisiteModuleId);
        const modProg = progressByModule.get(mod.id) ?? [];
        const gateStates = computeModuleGateStates(mod.stages, modProg, unlocked);
        const completedStages = Object.values(gateStates).filter(
          (st) => st === ProgressStatus.COMPLETED
        ).length;

        const submission = submissions.find((s) => s.moduleId === mod.id);

        return {
          id: mod.id,
          slug: mod.slug,
          code: mod.code,
          title: mod.title,
          description: mod.description,
          estimatedHours: mod.estimatedHours,
          order: mod.order,
          isCapstone: mod.isCapstone,
          prerequisiteModuleId: mod.prerequisiteModuleId,
          learningOutcomes: mod.learningOutcomes,
          unlocked,
          completedStages,
          totalStages: mod.stages.length,
          isCompleted: completedStages === mod.stages.length && mod.stages.length > 0,
          hasLiveDeployment: Boolean(submission?.liveUrl),
          stages: mod.stages.map((s) => ({
            ...s,
            status: gateStates[s.id] ?? ProgressStatus.LOCKED,
          })),
        };
      }),
    }));

    const verifiedCommits = userProgress.filter((p) => Boolean(p.commitmentProofUrl)).length;
    const projectsDeployed = submissions.length;

    return NextResponse.json({
      user,
      tracks,
      activeTrackId,
      tiers: enrichedTiers,
      streak: streak ?? {
        currentStreak: 0,
        longestStreak: 0,
        freezesRemaining: 2,
        activityDates: [],
      },
      metrics: {
        verifiedCommits,
        projectsDeployed,
        peerReviewsCompleted: peerReviewCount,
        modulesCompleted: completedModules.size,
      },
      dueReviews: dueAttempts.map((a) => ({
        attemptId: a.id,
        moduleSlug: a.quiz.module.slug,
        moduleCode: a.quiz.module.code,
        moduleTitle: a.quiz.module.title,
        missedTopics: a.missedTopics,
        prompts: a.quiz.module.spacedRepetitionPrompts,
      })),
    });
  } catch (err) {
    console.error("Roadmap GET error:", err);
    return NextResponse.json({ error: "Failed to load roadmap." }, { status: 500 });
  }
}

