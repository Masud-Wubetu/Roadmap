import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { recordUserActivity } from "@/lib/roadmap-engine";

export async function GET() {
  const user = await getSessionUser();
  try {
    const submissions = await prisma.projectSubmission.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, name: true, username: true, githubUsername: true },
        },
        module: {
          select: { id: true, slug: true, code: true, title: true },
        },
        peerReviews: {
          include: {
            reviewer: { select: { name: true, username: true } },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return NextResponse.json({
      currentUserId: user?.id ?? null,
      submissions,
    });
  } catch (err) {
    console.error("Reviews GET error:", err);
    return NextResponse.json({ error: "Failed to load peer reviews." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Sign in to submit a peer review." }, { status: 401 });
    }

    const body = await req.json();
    const submissionId = String(body.submissionId ?? "");
    const readabilityScore = Number(body.readabilityScore ?? 0);
    const edgeCasesScore = Number(body.edgeCasesScore ?? 0);
    const securityScore = Number(body.securityScore ?? 0);
    const feedback = String(body.feedback ?? "").trim();
    const approved = Boolean(body.approved);

    const validScore = (n: number) => Number.isInteger(n) && n >= 1 && n <= 5;
    if (
      !validScore(readabilityScore) ||
      !validScore(edgeCasesScore) ||
      !validScore(securityScore) ||
      feedback.length < 15
    ) {
      return NextResponse.json(
        { error: "Scores (1-5) and constructive feedback (15+ chars) are required." },
        { status: 400 }
      );
    }

    const submission = await prisma.projectSubmission.findUnique({
      where: { id: submissionId },
    });
    if (!submission) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }
    if (submission.userId === user.id) {
      return NextResponse.json(
        { error: "You cannot peer-review your own submission." },
        { status: 400 }
      );
    }

    const review = await prisma.peerReview.upsert({
      where: {
        reviewerId_submissionId: {
          reviewerId: user.id,
          submissionId,
        },
      },
      update: {
        readabilityScore,
        edgeCasesScore,
        securityScore,
        feedback,
        approved,
      },
      create: {
        reviewerId: user.id,
        submissionId,
        readabilityScore,
        edgeCasesScore,
        securityScore,
        feedback,
        approved,
      },
    });

    await recordUserActivity(user.id);

    return NextResponse.json({ review }, { status: 201 });
  } catch (err) {
    console.error("Review POST error:", err);
    return NextResponse.json({ error: "Failed to submit peer review." }, { status: 500 });
  }
}

