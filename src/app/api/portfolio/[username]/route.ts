import { NextResponse } from "next/server";
import { ProgressStatus } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  context: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await context.params;
    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        name: true,
        githubUsername: true,
        bio: true,
        createdAt: true,
        activeTrack: {
          select: { name: true, stackBadge: true },
        },
        streak: true,
        projectSubmissions: {
          orderBy: { createdAt: "desc" },
          include: {
            module: {
              select: {
                code: true,
                title: true,
                slug: true,
                isCapstone: true,
                tier: { select: { name: true, slug: true } },
              },
            },
            peerReviews: {
              select: {
                readabilityScore: true,
                edgeCasesScore: true,
                securityScore: true,
                approved: true,
              },
            },
          },
        },
        progress: {
          where: { status: ProgressStatus.COMPLETED },
          select: {
            moduleId: true,
            commitmentProofUrl: true,
            passedViaTestOut: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "Developer profile not found." }, { status: 404 });
    }

    return NextResponse.json({ profile: user });
  } catch (err) {
    console.error("Portfolio GET error:", err);
    return NextResponse.json({ error: "Failed to load portfolio." }, { status: 500 });
  }
}

