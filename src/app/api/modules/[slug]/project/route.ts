import { NextResponse } from "next/server";
import { ProgressStatus, StageType, SubmissionStatus } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  isValidGitHubUrl,
  isValidHttpUrl,
  recordUserActivity,
} from "@/lib/roadmap-engine";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Sign in to submit project." }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = await req.json();
    const repoUrl = String(body.repoUrl ?? "").trim();
    const liveUrl = String(body.liveUrl ?? "").trim();
    const architectureNotes = String(body.architectureNotes ?? "").trim();
    const rubricChecklist = Array.isArray(body.rubricChecklist)
      ? (body.rubricChecklist as string[])
      : [];

    if (!isValidGitHubUrl(repoUrl)) {
      return NextResponse.json(
        { error: "Provide a valid GitHub repository URL (https://github.com/user/repo)." },
        { status: 400 }
      );
    }

    if (!isValidHttpUrl(liveUrl)) {
      return NextResponse.json(
        { error: "Provide a valid live deployed URL (https://...)." },
        { status: 400 }
      );
    }

    if (architectureNotes.length < 30) {
      return NextResponse.json(
        { error: "Architecture notes must be at least 30 characters." },
        { status: 400 }
      );
    }

    const mod = await prisma.module.findUnique({
      where: { slug },
      include: { stages: { include: { tasks: true } } },
    });

    const projectStage = mod?.stages.find((s) => s.type === StageType.PROJECT);
    if (!mod || !projectStage) {
      return NextResponse.json({ error: "Project stage not found." }, { status: 404 });
    }

    const requiredRubricIds = projectStage.tasks.map((t) => t.id);
    const allRubricChecked = requiredRubricIds.every((id) =>
      rubricChecklist.includes(id)
    );
    if (!allRubricChecked) {
      return NextResponse.json(
        { error: "Please verify all 5 project rubric checklist items before submitting." },
        { status: 400 }
      );
    }

    const now = new Date();
    const submission = await prisma.projectSubmission.upsert({
      where: { userId_moduleId: { userId: user.id, moduleId: mod.id } },
      update: {
        repoUrl,
        liveUrl,
        architectureNotes,
        rubricChecklist,
        status: SubmissionStatus.VERIFIED,
        verifiedAt: now,
      },
      create: {
        userId: user.id,
        moduleId: mod.id,
        repoUrl,
        liveUrl,
        architectureNotes,
        rubricChecklist,
        status: SubmissionStatus.VERIFIED,
        verifiedAt: now,
      },
    });

    await prisma.userProgress.upsert({
      where: { userId_stageId: { userId: user.id, stageId: projectStage.id } },
      update: {
        status: ProgressStatus.COMPLETED,
        completedTaskIds: rubricChecklist,
        completedAt: now,
      },
      create: {
        userId: user.id,
        moduleId: mod.id,
        stageId: projectStage.id,
        status: ProgressStatus.COMPLETED,
        completedTaskIds: rubricChecklist,
        completedAt: now,
      },
    });

    await recordUserActivity(user.id);

    return NextResponse.json({ submission });
  } catch (err) {
    console.error("Project submission error:", err);
    return NextResponse.json({ error: "Failed to submit project." }, { status: 500 });
  }
}

