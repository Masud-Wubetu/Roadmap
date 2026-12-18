import { NextResponse } from "next/server";
import { ProgressStatus } from "@/generated/prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const currentUser = await getSessionUser();
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        avatarUrl: true,
        githubUsername: true,
        activeTrack: { select: { stackBadge: true } },
        streak: {
          select: {
            currentStreak: true,
            longestStreak: true,
            freezesRemaining: true,
            activityDates: true,
          },
        },
        progress: {
          where: { status: ProgressStatus.COMPLETED },
          select: { id: true },
        },
        projectSubmissions: {
          select: { id: true },
        },
        peerReviews: {
          select: { id: true },
        },
      },
      take: 50,
    });

    const ranked = users
      .map((u) => {
        const completedStages = u.progress.length;
        const projectsDeployed = u.projectSubmissions.length;
        const peerReviews = u.peerReviews.length;
        const currentStreak = u.streak?.currentStreak ?? 0;
        const longestStreak = u.streak?.longestStreak ?? 0;
        const xp =
          completedStages * 25 +
          projectsDeployed * 100 +
          peerReviews * 40 +
          currentStreak * 15;

        return {
          id: u.id,
          name: u.name,
          username: u.username,
          avatarUrl: u.avatarUrl,
          githubUsername: u.githubUsername,
          trackBadge: u.activeTrack?.stackBadge ?? "Full-Stack",
          completedStages,
          projectsDeployed,
          peerReviews,
          currentStreak,
          longestStreak,
          freezesRemaining: u.streak?.freezesRemaining ?? 2,
          activityDates: u.streak?.activityDates ?? [],
          xp,
        };
      })
      .sort((a, b) => b.xp - a.xp || b.currentStreak - a.currentStreak)
      .map((row, idx) => ({ ...row, rank: idx + 1 }));

    return NextResponse.json({
      user: currentUser,
      leaderboard: ranked,
    });
  } catch (err) {
    console.error("Leaderboard GET error:", err);
    return NextResponse.json({ error: "Failed to load leaderboard." }, { status: 500 });
  }
}

