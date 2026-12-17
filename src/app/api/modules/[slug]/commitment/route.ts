import { NextResponse } from "next/server";
import { ProgressStatus, StageType } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isValidHttpUrl, recordUserActivity } from "@/lib/roadmap-engine";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Sign in to submit commitment proof." }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = await req.json();
    const proofUrl = String(body.proofUrl ?? "").trim();
    const reflection = String(body.reflection ?? "").trim();

    if (!isValidHttpUrl(proofUrl)) {
      return NextResponse.json(
        { error: "Provide a valid HTTP/HTTPS GitHub commit, PR, or proof URL." },
        { status: 400 }
      );
    }

    if (reflection.length < 20) {
      return NextResponse.json(
        { error: "Reflection must be at least 20 characters explaining what you built or debugged." },
        { status: 400 }
      );
    }

    const mod = await prisma.module.findUnique({
      where: { slug },
      include: { stages: { include: { tasks: true } } },
    });

    const stage = mod?.stages.find((s) => s.type === StageType.COMMITMENT);
    if (!mod || !stage) {
      return NextResponse.json({ error: "Commitment stage not found." }, { status: 404 });
    }

    const updated = await prisma.userProgress.upsert({
      where: { userId_stageId: { userId: user.id, stageId: stage.id } },
      update: {
        commitmentProofUrl: proofUrl,
        commitmentReflection: reflection,
        completedTaskIds: stage.tasks.map((t) => t.id),
        status: ProgressStatus.COMPLETED,
        completedAt: new Date(),
      },
      create: {
        userId: user.id,
        moduleId: mod.id,
        stageId: stage.id,
        commitmentProofUrl: proofUrl,
        commitmentReflection: reflection,
        completedTaskIds: stage.tasks.map((t) => t.id),
        status: ProgressStatus.COMPLETED,
        completedAt: new Date(),
      },
    });

    await recordUserActivity(user.id);

    return NextResponse.json({ progress: updated });
  } catch (err) {
    console.error("Commitment submit error:", err);
    return NextResponse.json({ error: "Failed to submit commitment." }, { status: 500 });
  }
}

