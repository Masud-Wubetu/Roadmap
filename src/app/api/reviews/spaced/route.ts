import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { recordUserActivity } from "@/lib/roadmap-engine";

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await req.json();
    const attemptId = String(body.attemptId ?? "");

    const attempt = await prisma.quizAttempt.findUnique({
      where: { id: attemptId },
    });

    if (!attempt || attempt.userId !== user.id) {
      return NextResponse.json({ error: "Review item not found." }, { status: 404 });
    }

    await prisma.quizAttempt.update({
      where: { id: attemptId },
      data: {
        missedTopics: [],
        nextReviewAt: new Date(Date.now() + 7 * 86400000),
      },
    });

    const streak = await recordUserActivity(user.id);

    return NextResponse.json({ ok: true, streak });
  } catch (err) {
    console.error("Spaced review error:", err);
    return NextResponse.json({ error: "Failed to complete review." }, { status: 500 });
  }
}

