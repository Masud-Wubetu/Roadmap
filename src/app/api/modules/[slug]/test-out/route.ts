import { NextResponse } from "next/server";
import { ProgressStatus } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { recordUserActivity } from "@/lib/roadmap-engine";
import type { QuizQuestionDef } from "@/lib/curriculum-schema";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Sign in to test out." }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = await req.json();
    const answers = (body.answers ?? {}) as Record<string, number>;

    const mod = await prisma.module.findUnique({
      where: { slug },
      include: {
        stages: true,
        quizzes: { where: { isTestOut: false }, take: 1 },
      },
    });

    if (!mod || !mod.quizzes[0]) {
      return NextResponse.json({ error: "Module quiz not found." }, { status: 404 });
    }

    const quiz = mod.quizzes[0];
    const questions = quiz.questions as unknown as QuizQuestionDef[];

    let score = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) score += 1;
    }

    const passed = score >= quiz.passingScore;
    if (!passed) {
      return NextResponse.json({
        passed: false,
        score,
        totalQuestions: questions.length,
        message: `Scored ${score}/${questions.length}. You need ${quiz.passingScore}/${questions.length} to test out of ${mod.code}.`,
      });
    }

    const now = new Date();
    for (const stage of mod.stages) {
      await prisma.userProgress.upsert({
        where: { userId_stageId: { userId: user.id, stageId: stage.id } },
        update: {
          status: ProgressStatus.COMPLETED,
          passedViaTestOut: true,
          completedAt: now,
        },
        create: {
          userId: user.id,
          moduleId: mod.id,
          stageId: stage.id,
          status: ProgressStatus.COMPLETED,
          passedViaTestOut: true,
          completedAt: now,
        },
      });
    }

    await recordUserActivity(user.id);

    return NextResponse.json({
      passed: true,
      score,
      totalQuestions: questions.length,
      message: `Passed ${mod.code} Test-Out (${score}/${questions.length})! All 4 stages marked complete.`,
    });
  } catch (err) {
    console.error("Test-out error:", err);
    return NextResponse.json({ error: "Failed to process test-out." }, { status: 500 });
  }
}

