"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, Flame, Rocket, ShieldCheck, Trophy } from "lucide-react";
import { Navbar, type NavUser } from "@/components/Navbar";
import { NOTE_CARD_PALETTES, PushPin } from "@/components/PushPin";

interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
  githubUsername: string | null;
  trackBadge: string;
  completedStages: number;
  projectsDeployed: number;
  peerReviews: number;
  currentStreak: number;
  longestStreak: number;
  freezesRemaining: number;
  activityDates: string[];
  xp: number;
}

export default function LeaderboardPage() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [rows, setRows] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [last14Days, setLast14Days] = useState<string[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leaderboard", { cache: "no-store" });
      const json = await res.json();
      setUser(json.user ?? null);
      setRows(json.leaderboard ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const myEntry = user ? rows.find((r) => r.id === user.id) ?? null : null;

  // Last 14 calendar days for streak strip (computed on client to satisfy Cache Components prerender)
  useEffect(() => {
    const days = Array.from({ length: 14 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (13 - i));
      return d.toISOString().slice(0, 10);
    });
    setLast14Days(days);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar
        user={user}
        streak={
          myEntry
            ? {
                currentStreak: myEntry.currentStreak,
                freezesRemaining: myEntry.freezesRemaining,
              }
            : null
        }
        onAuthChange={load}
      />

      {/* Clean Unified Header */}
      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
            Proof-of-Work Rankings &amp; Consistency
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Builder <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Leaderboard</span> &amp; Streaks
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Ranked by real engineering signals: completed module gates (+25 XP), deployed
            projects (+100 XP), peer reviews (+40 XP), and active daily streaks (+15 XP/day).
          </p>
        </div>
      </section>

      <main className="bg-exercise-book w-full px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
        {/* Personal Streak & Activity Strip */}
        {myEntry && (
          <div className="relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-700/70 dark:bg-[#111c33]">
            <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
              <PushPin color="orange" />
            </span>
            <div className={`rounded-xl p-5 ${NOTE_CARD_PALETTES[0].inner}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500 dark:bg-orange-950/50">
                  <Flame className="h-6 w-6" />
                </span>
                <div>
                  <div className="text-sm font-extrabold">
                    Your Streak: {myEntry.currentStreak} day{myEntry.currentStreak === 1 ? "" : "s"}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Rank #{myEntry.rank} • {myEntry.xp} XP • Longest: {myEntry.longestStreak}d •{" "}
                    {myEntry.freezesRemaining} freezes left
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {last14Days.map((day) => {
                  const active = myEntry.activityDates.includes(day);
                  return (
                    <span
                      key={day}
                      title={day}
                      className={`h-6 w-3.5 rounded-sm transition ${
                        active
                          ? "bg-[#0F7F8E] dark:bg-teal-400"
                          : "bg-slate-100 dark:bg-slate-800"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
            </div>
          </div>
        )}

        {/* Leaderboard Table */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-2xl bg-white dark:bg-[#0b1733]"
              />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0b1733]">
            No builders ranked yet. Complete a module stage or sign in to appear on the leaderboard.
          </div>
        ) : (
          <div className="space-y-6 pt-2">
            {rows.map((entry, idx) => {
              const isMe = user?.id === entry.id;
              const pal = NOTE_CARD_PALETTES[idx % NOTE_CARD_PALETTES.length];
              return (
                <div
                  key={entry.id}
                  className={`group relative rounded-2xl border bg-white p-3 shadow-[0_14px_34px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 dark:bg-[#111c33] ${
                    isMe
                      ? "border-[#0F7F8E] ring-2 ring-[#0F7F8E]/30 dark:border-teal-500"
                      : "border-slate-200/70 dark:border-slate-700/70"
                  }`}
                >
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color={pal.pinColor} />
                  </span>
                  <div className={`relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-xl px-5 py-4 ${pal.inner}`}>
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold ${
                        entry.rank === 1
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                          : entry.rank === 2
                          ? "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          : entry.rank === 3
                          ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400"
                      }`}
                    >
                      {entry.rank <= 3 ? <Trophy className="h-4 w-4" /> : `#${entry.rank}`}
                    </span>

                    {entry.avatarUrl && (
                      <img
                        src={entry.avatarUrl}
                        alt={entry.username}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/portfolio/${entry.username}`}
                          className="text-sm font-extrabold hover:text-[#0F7F8E] dark:hover:text-teal-400"
                        >
                          {entry.name}
                        </Link>
                        <span className="font-mono text-xs text-slate-400">
                          @{entry.username}
                        </span>
                        <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">
                          {entry.trackBadge}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          {entry.completedStages} stages
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Rocket className="h-3.5 w-3.5 text-[#0F7F8E] dark:text-teal-400" />
                          {entry.projectsDeployed} projects
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5 text-violet-500" />
                          {entry.peerReviews} reviews
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-sm font-extrabold text-orange-500">
                        <Flame className="h-4 w-4" />
                        {entry.currentStreak}d
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Best {entry.longestStreak}d
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/80 px-3.5 py-2 text-right dark:bg-slate-900/70">
                      <div className="inline-flex items-center gap-1 font-mono text-sm font-extrabold text-[#0F7F8E] dark:text-teal-300">
                        <Award className="h-4 w-4" />
                        {entry.xp} XP
                      </div>
                    </div>
                  </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        </div>
      </main>
    </div>
  );
}

