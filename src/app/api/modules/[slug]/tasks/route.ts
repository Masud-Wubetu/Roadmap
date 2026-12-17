import { NextResponse } from "next/server";
import { ProgressStatus, StageType } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { recordUserActivity } from "@/lib/roadmap-engine";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Sign in to save progress." }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = await req.json();
    const stageId = String(body.stageId ?? "");
    const completedTaskIds = Array.isArray(body.completedTaskIds)
      ? (body.completedTaskIds as string[])
      : undefined;
    const notesMarkdown =
      typeof body.notesMarkdown === "string" ? body.notesMarkdown : undefined;

    const mod = await prisma.module.findUnique({
      where: { slug },
      include: {
        stages: {
          include: { tasks: true },
        },
      },
    });

    if (!mod) {
      return NextResponse.json({ error: "Module not found." }, { status: 404 });
    }

    const stage = mod.stages.find((s) => s.id === stageId);
    if (!stage) {
      return NextResponse.json({ error: "Stage not found." }, { status: 404 });
    }

    const existing = await prisma.userProgress.findUnique({
      where: { userId_stageId: { userId: user.id, stageId: stage.id } },
    });

    const nextTaskIds = completedTaskIds ?? existing?.completedTaskIds ?? [];
    const nextNotes = notesMarkdown ?? existing?.notesMarkdown ?? "";

    let nextStatus = existing?.status ?? ProgressStatus.IN_PROGRESS;
    let completedAt = existing?.completedAt ?? null;

    if (stage.type === StageType.MICRO_TASKS) {
      const requiredIds = stage.tasks.filter((t) => t.isRequired).map((t) => t.id);
      const allDone =
        requiredIds.length > 0 &&
        requiredIds.every((id) => nextTaskIds.includes(id));

      if (allDone) {
        nextStatus = ProgressStatus.COMPLETED;
        completedAt = completedAt ?? new Date();
      } else {
        nextStatus = ProgressStatus.IN_PROGRESS;
        completedAt = null;
      }
    }

    const updated = await prisma.userProgress.upsert({
      where: { userId_stageId: { userId: user.id, stageId: stage.id } },
      update: {
        completedTaskIds: nextTaskIds,
        notesMarkdown: nextNotes,
        status: nextStatus,
        completedAt,
      },
      create: {
        userId: user.id,
        moduleId: mod.id,
        stageId: stage.id,
        completedTaskIds: nextTaskIds,
        notesMarkdown: nextNotes,
        status: nextStatus,
        completedAt,
      },
    });

    if (completedTaskIds && completedTaskIds.length > 0) {
      await recordUserActivity(user.id);
    }

    return NextResponse.json({ progress: updated });
  } catch (err) {
    console.error("Tasks update error:", err);
    return NextResponse.json({ error: "Failed to save tasks." }, { status: 500 });
  }
}

