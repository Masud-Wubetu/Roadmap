import { ProgressStatus, StageType } from "@/generated/prisma/client";
import { prisma } from "./prisma";

export const STAGE_ORDER: StageType[] = [
  StageType.TUTORIAL,
  StageType.MICRO_TASKS,
  StageType.COMMITMENT,
  StageType.PROJECT,
];

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidGitHubUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (parsed.hostname === "github.com" || parsed.hostname === "www.github.com") &&
      parsed.pathname.split("/").filter(Boolean).length >= 2
    );
  } catch {
    return false;
  }
}

export async function recordUserActivity(userId: string) {
  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);
  const twoDaysAgo = new Date(today);
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  const twoDaysAgoKey = twoDaysAgo.toISOString().slice(0, 10);

  const existing = await prisma.streak.findUnique({ where: { userId } });
  if (!existing) {
    return prisma.streak.create({
      data: {
        userId,
        currentStreak: 1,
        longestStreak: 1,
        freezesRemaining: 2,
        lastActiveDate: today,
        activityDates: [todayKey],
      },
    });
  }

  const dates = new Set(existing.activityDates);
  if (dates.has(todayKey)) {
    return existing;
  }

  dates.add(todayKey);
  let nextStreak = 1;
  let freezesRemaining = existing.freezesRemaining;
  const currentMonth = todayKey.slice(0, 7);

  if (existing.freezesUsedMonth !== currentMonth) {
    freezesRemaining = 2;
  }

  if (existing.activityDates.includes(yesterdayKey)) {
    nextStreak = existing.currentStreak + 1;
  } else if (
    existing.activityDates.includes(twoDaysAgoKey) &&
    freezesRemaining > 0
  ) {
    // Auto-apply a streak freeze for a 1-day gap
    freezesRemaining -= 1;
    nextStreak = existing.currentStreak + 1;
  }

  const longestStreak = Math.max(existing.longestStreak, nextStreak);

  return prisma.streak.update({
    where: { userId },
    data: {
      currentStreak: nextStreak,
      longestStreak,
      freezesRemaining,
      freezesUsedMonth: currentMonth,
      lastActiveDate: today,
      activityDates: Array.from(dates).sort().slice(-90),
    },
  });
}

export function computeModuleGateStates(
  stages: Array<{ id: string; type: StageType; order: number }>,
  progressList: Array<{ stageId: string; status: ProgressStatus }>,
  moduleUnlocked: boolean
) {
  const progressMap = new Map(progressList.map((p) => [p.stageId, p.status]));
  const sorted = [...stages].sort((a, b) => a.order - b.order);

  const result: Record<string, ProgressStatus> = {};
  let previousCompleted = moduleUnlocked;

  for (const stage of sorted) {
    if (!moduleUnlocked) {
      result[stage.id] = ProgressStatus.LOCKED;
      continue;
    }

    const saved = progressMap.get(stage.id);
    if (saved === ProgressStatus.COMPLETED) {
      result[stage.id] = ProgressStatus.COMPLETED;
      previousCompleted = true;
    } else if (previousCompleted) {
      result[stage.id] = ProgressStatus.IN_PROGRESS;
      previousCompleted = false;
    } else {
      result[stage.id] = ProgressStatus.LOCKED;
    }
  }

  return result;
}

