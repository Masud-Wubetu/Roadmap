import { NextResponse } from "next/server";
import { ProgressStatus, StageType } from "@/generated/prisma/client";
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
      return NextResponse.json({ error: "Sign in to submit quiz." }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = await req.json();
    const answers = (body.answers ?? {}) as Record<string, number>;
    const tradeoffNote = String(body.tradeoffNote ?? "").trim();

    if (tradeoffNote.length < 20) {
      return NextResponse.json(
        { error: "Please write a 2–3 sentence trade-off explanation (at least 20 characters)." },
        { status: 400 }
      );
    }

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
    const missedTopics: string[] = [];
    const results: Array<{
      id: string;
      correct: boolean;
      correctIndex: number;
      explanation: string;
    }> = [];

    for (const q of questions) {
      const chosen = answers[q.id];
      const correct = chosen === q.correctIndex;
      if (correct) {
        score += 1;
      } else if (!missedTopics.includes(q.topicTag)) {
        missedTopics.push(q.topicTag);
      }
      results.push({
        id: q.id,
        correct,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      });
    }

    const passed = score >= quiz.passingScore;
    const nextReviewAt =
      missedTopics.length > 0
        ? new Date(Date.now() + 3 * 86400000)
        : new Date(Date.now() + 7 * 86400000);

    const attempt = await prisma.quizAttempt.create({
      data: {
        userId: user.id,
        quizId: quiz.id,
        score,
        totalQuestions: questions.length,
        passed,
        answers,
        missedTopics,
        tradeoffNote,
        nextReviewAt,
      },
    });

    const tutorialStage = mod.stages.find((s) => s.type === StageType.TUTORIAL);
    if (passed && tutorialStage) {
      await prisma.userProgress.upsert({
        where: { userId_stageId: { userId: user.id, stageId: tutorialStage.id } },
        update: {
          status: ProgressStatus.COMPLETED,
          completedAt: new Date(),
        },
        create: {
          userId: user.id,
          moduleId: mod.id,
          stageId: tutorialStage.id,
          status: ProgressStatus.COMPLETED,
          completedAt: new Date(),
        },
      });
      await recordUserActivity(user.id);
    }

    return NextResponse.json({
      attempt,
      passed,
      score,
      totalQuestions: questions.length,
      missedTopics,
      results,
    });
  } catch (err) {
    console.error("Quiz submit error:", err);
    return NextResponse.json({ error: "Failed to grade quiz." }, { status: 500 });
  }
}

