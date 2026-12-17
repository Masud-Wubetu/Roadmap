import { NextResponse } from "next/server";
import { ProgressStatus } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeModuleGateStates } from "@/lib/roadmap-engine";
import type { QuizQuestionDef } from "@/lib/curriculum-schema";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const user = await getSessionUser();
  try {
    const { slug } = await context.params;

    const mod = await prisma.module.findUnique({
      where: { slug },
      include: {
        tier: true,
        prerequisiteModule: {
          select: { id: true, slug: true, code: true, title: true, stages: { select: { id: true } } },
        },
        stages: {
          orderBy: { order: "asc" },
          include: {
            tasks: { orderBy: { order: "asc" } },
          },
        },
        quizzes: {
          where: { isTestOut: false },
          take: 1,
        },
      },
    });

    if (!mod) {
      return NextResponse.json({ error: "Module not found." }, { status: 404 });
    }

    let moduleUnlocked = !mod.prerequisiteModuleId;
    if (user && mod.prerequisiteModuleId && mod.prerequisiteModule) {
      const prereqCompletedCount = await prisma.userProgress.count({
        where: {
          userId: user.id,
          moduleId: mod.prerequisiteModuleId,
          status: ProgressStatus.COMPLETED,
        },
      });
      moduleUnlocked =
        prereqCompletedCount >= mod.prerequisiteModule.stages.length &&
        mod.prerequisiteModule.stages.length > 0;
    }

    const userProgress = user
      ? await prisma.userProgress.findMany({
          where: { userId: user.id, moduleId: mod.id },
        })
      : [];

    const gateStates = computeModuleGateStates(mod.stages, userProgress, moduleUnlocked);

    const quiz = mod.quizzes[0] ?? null;
    const latestAttempt =
      user && quiz
        ? await prisma.quizAttempt.findFirst({
            where: { userId: user.id, quizId: quiz.id },
            orderBy: { createdAt: "desc" },
          })
        : null;

    const submission = user
      ? await prisma.projectSubmission.findUnique({
          where: { userId_moduleId: { userId: user.id, moduleId: mod.id } },
        })
      : null;

    const rawQuestions = (quiz?.questions as unknown as QuizQuestionDef[]) ?? [];
    const sanitizedQuestions = rawQuestions.map((q) => ({
      id: q.id,
      question: q.question,
      options: q.options,
      topicTag: q.topicTag,
      ...(latestAttempt?.passed
        ? { correctIndex: q.correctIndex, explanation: q.explanation }
        : {}),
    }));

    return NextResponse.json({
      module: {
        id: mod.id,
        slug: mod.slug,
        code: mod.code,
        title: mod.title,
        description: mod.description,
        estimatedHours: mod.estimatedHours,
        isCapstone: mod.isCapstone,
        learningOutcomes: mod.learningOutcomes,
        spacedRepetitionPrompts: mod.spacedRepetitionPrompts,
        tier: mod.tier,
        prerequisiteModule: mod.prerequisiteModule
          ? {
              slug: mod.prerequisiteModule.slug,
              code: mod.prerequisiteModule.code,
              title: mod.prerequisiteModule.title,
            }
          : null,
        unlocked: moduleUnlocked,
        stages: mod.stages.map((s) => {
          const prog = userProgress.find((p) => p.stageId === s.id);
          return {
            id: s.id,
            type: s.type,
            title: s.title,
            order: s.order,
            timeSplitPct: s.timeSplitPct,
            contentMarkdown: s.contentMarkdown,
            gateSummary: s.gateSummary,
            status: gateStates[s.id] ?? ProgressStatus.LOCKED,
            completedTaskIds: prog?.completedTaskIds ?? [],
            notesMarkdown: prog?.notesMarkdown ?? "",
            commitmentProofUrl: prog?.commitmentProofUrl ?? "",
            commitmentReflection: prog?.commitmentReflection ?? "",
            passedViaTestOut: prog?.passedViaTestOut ?? false,
            tasks: s.tasks,
          };
        }),
        quiz: quiz
          ? {
              id: quiz.id,
              title: quiz.title,
              passingScore: quiz.passingScore,
              questions: sanitizedQuestions,
            }
          : null,
        latestAttempt,
        submission,
      },
    });
  } catch (err) {
    console.error("Module GET error:", err);
    return NextResponse.json({ error: "Failed to load module." }, { status: 500 });
  }
}

