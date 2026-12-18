"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Braces,
  Brain,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  Gamepad2,
  Gauge,
  GitBranch,
  GitCommit,
  Globe,
  KeyRound,
  Layers,
  List,
  Lock,
  MessageSquare,
  Network,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  Trophy,
  Unlock,
  Users,
  Workflow,
} from "lucide-react";
import { Navbar, type NavUser } from "./Navbar";
import { PushPin, type PinColor } from "./PushPin";

interface StageSummary {
  id: string;
  type: "TUTORIAL" | "MICRO_TASKS" | "COMMITMENT" | "PROJECT";
  title: string;
  order: number;
  timeSplitPct: number;
  status: "LOCKED" | "IN_PROGRESS" | "COMPLETED";
}

interface ModuleSummary {
  id: string;
  slug: string;
  code: string;
  title: string;
  description: string;
  estimatedHours: number;
  order: number;
  isCapstone: boolean;
  prerequisiteModuleId: string | null;
  learningOutcomes: string[];
  unlocked: boolean;
  completedStages: number;
  totalStages: number;
  isCompleted: boolean;
  hasLiveDeployment: boolean;
  stages: StageSummary[];
}

interface TierSummary {
  id: string;
  slug: string;
  name: string;
  order: number;
  weeksLabel: string;
  goal: string;
  modules: ModuleSummary[];
}

interface TrackSummary {
  id: string;
  slug: string;
  name: string;
  description: string;
  stackBadge: string;
  isDefault: boolean;
}

interface DueReview {
  attemptId: string;
  moduleSlug: string;
  moduleCode: string;
  moduleTitle: string;
  missedTopics: string[];
  prompts: Array<{ id: string; topic: string; prompt: string; expectedKeyPoints: string }>;
}

const CARD_PALETTES: Array<{
  inner: string;
  num: string;
  pinColor: PinColor;
  iconBase: string;
}> = [
  {
    inner: "bg-[#FFF1EA] dark:bg-orange-950/45 dark:border dark:border-orange-900/40",
    num: "text-[#EA580C] dark:text-orange-400",
    pinColor: "orange",
    iconBase: "bg-white/80 text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white",
  },
  {
    inner: "bg-[#EAF1FF] dark:bg-blue-950/50 dark:border dark:border-blue-900/40",
    num: "text-[#2563EB] dark:text-blue-400",
    pinColor: "blue",
    iconBase: "bg-white/80 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white",
  },
  {
    inner: "bg-[#F3EAFF] dark:bg-violet-950/45 dark:border dark:border-violet-900/40",
    num: "text-[#7C3AED] dark:text-violet-400",
    pinColor: "purple",
    iconBase: "bg-white/80 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white",
  },
];

function getModuleIcon(code: string) {
  const map: Record<string, React.ComponentType<{ className?: string }>> = {
    CS1: Code2,
    CS2: Cpu,
    CS3: Network,
    CS4: Database,
    FE1: Globe,
    FE2: Braces,
    FE3: Gauge,
    FE4: Layers,
    BE1: Server,
    BE2: KeyRound,
    BE3: Workflow,
    OPS1: Terminal,
    OPS2: Cloud,
    SEC1: ShieldCheck,
    PROD1: Flame,
    M1: Globe,
    M2: Braces,
    M3: GitBranch,
    "T1-CAP": Rocket,
    M4: Layers,
    M5: Database,
    M6: ShieldCheck,
    "T2-CAP": Rocket,
    M7: CheckCircle2,
    M8: Terminal,
    M9: Gauge,
    "T3-CAP": Rocket,
  };
  return map[code] ?? Code2;
}

function ModuleCardGrid({ modules }: { modules: ModuleSummary[] }) {
  return (
    <div className="grid gap-8 pt-2 md:grid-cols-2">
      {modules.map((mod, idx) => {
        const isFeatured = mod.unlocked && !mod.isCompleted;
        const tiltClass =
          idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";
        const TopicIcon = getModuleIcon(mod.code);

        return (
          <Link
            key={mod.id}
            href={`/modules/${mod.slug}`}
            className={`group relative flex min-h-[260px] flex-col justify-between rounded-sm border p-9 transition duration-200 hover:rotate-0 hover:-translate-y-1 sm:p-10 ${tiltClass} ${
              isFeatured
                ? "border-blue-100 bg-gradient-to-b from-white to-blue-50/75 shadow-[0_14px_35px_rgba(37,99,235,0.09)] dark:border-blue-900/60 dark:from-[#0b1733] dark:to-blue-950/40"
                : mod.isCompleted
                ? "border-slate-100 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:border-emerald-300 dark:border-slate-800 dark:bg-[#0b1733]"
                : "border-slate-100 bg-white/95 shadow-[0_10px_30px_rgba(15,23,42,0.05)] opacity-85 hover:opacity-100 dark:border-slate-800 dark:bg-[#0b1733]/70"
            }`}
          >
            {/* Top translucent tape */}
            <span
              className={`pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 backdrop-blur-[1px] ${
                idx % 2 === 0 ? "-rotate-2" : "rotate-2"
              } ${
                isFeatured
                  ? "bg-blue-600/25 dark:bg-blue-400/25"
                  : "bg-slate-400/25 dark:bg-slate-500/25"
              }`}
            />

            <div>
              <div className="flex items-center justify-between">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                  {mod.code} &nbsp;•&nbsp; {mod.estimatedHours}H &nbsp;•&nbsp;{" "}
                  {mod.completedStages}/{mod.totalStages} STAGES
                </div>
                {mod.isCompleted ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                ) : !mod.unlocked ? (
                  <Lock className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
                ) : null}
              </div>

              <h4
                className={`mt-4 text-xl font-bold leading-snug tracking-tight ${
                  isFeatured
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-[#0B132B] group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400"
                }`}
              >
                {mod.title}
              </h4>

              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {mod.description}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] transition group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-blue-400">
                {mod.unlocked ? "Open notes & quiz" : "Preview / test out"}
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>

              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 ease-in-out group-hover:rotate-[360deg] ${
                  mod.isCompleted
                    ? "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-emerald-600/30 dark:bg-emerald-950/60 dark:text-emerald-400"
                    : isFeatured
                    ? "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-600/30 dark:bg-blue-950/60 dark:text-blue-400"
                    : "bg-slate-100 text-slate-500 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-600/30 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                <TopicIcon className="h-6 w-6" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

interface RoadmapResponse {
  user: NavUser | null;
  tracks: TrackSummary[];
  activeTrackId: string;
  tiers: TierSummary[];
  streak: {
    currentStreak: number;
    longestStreak: number;
    freezesRemaining: number;
    activityDates: string[];
  };
  metrics: {
    verifiedCommits: number;
    projectsDeployed: number;
    peerReviewsCompleted: number;
    modulesCompleted: number;
  };
  dueReviews: DueReview[];
}

export function RoadmapDashboard() {
  const [data, setData] = useState<RoadmapResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"linear" | "graph">("linear");
  const [selectedTierSlug, setSelectedTierSlug] = useState<string>("all");
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [expandedReview, setExpandedReview] = useState<string | null>(null);
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});
  const [trackMenuOpen, setTrackMenuOpen] = useState(false);
  const [openPrepId, setOpenPrepId] = useState<string | null>("prep-1");
  const [topBuilders, setTopBuilders] = useState<
    Array<{
      rank: number;
      id: string;
      name: string;
      username: string;
      trackBadge: string;
      currentStreak: number;
      projectsDeployed: number;
      xp: number;
    }>
  >([]);
  const trackMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!trackMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (trackMenuRef.current && !trackMenuRef.current.contains(e.target as Node)) {
        setTrackMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTrackMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [trackMenuOpen]);

  const loadRoadmap = useCallback(
    async (trackOverride?: string | null) => {
      setLoading(true);
      try {
        const targetTrack = trackOverride ?? selectedTrackId;
        const url = targetTrack
          ? `/api/roadmap?trackId=${encodeURIComponent(targetTrack)}`
          : "/api/roadmap";
        const res = await fetch(url, { cache: "no-store" });
        const json = await res.json();
        setData(json);
        setSelectedTierSlug("all");
      } finally {
        setLoading(false);
      }
    },
    [selectedTrackId]
  );

  useEffect(() => {
    loadRoadmap();
    fetch("/api/leaderboard", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setTopBuilders((j.leaderboard ?? []).slice(0, 3)))
      .catch(() => {});
  }, [loadRoadmap]);

  const handleTrackSwitch = async (trackId: string) => {
    setSelectedTrackId(trackId);
    if (data?.user) {
      await fetch("/api/tracks/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackId }),
      });
    }
    loadRoadmap(trackId);
  };

  const handleCompleteSpacedReview = async (attemptId: string) => {
    await fetch("/api/reviews/spaced", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId }),
    });
    loadRoadmap();
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#061128]">
        <Navbar user={null} />
        <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="animate-pulse space-y-8">
            <div className="mx-auto h-40 max-w-2xl rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
            <div className="grid gap-6 md:grid-cols-3">
              <div className="h-52 rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
              <div className="h-52 rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
              <div className="h-52 rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  const allModules = data.tiers.flatMap((t) => t.modules);
  const totalHours = allModules.reduce((acc, m) => acc + m.estimatedHours, 0);
  const completedHours = allModules.reduce(
    (acc, m) =>
      acc + Math.round((m.estimatedHours * m.completedStages) / Math.max(m.totalStages, 1)),
    0
  );
  const overallPct =
    allModules.length > 0
      ? Math.round(
          (allModules.reduce((acc, m) => acc + m.completedStages, 0) /
            Math.max(allModules.reduce((acc, m) => acc + m.totalStages, 0), 1)) *
            100
        )
      : 0;

  const nextModule =
    allModules.find((m) => m.unlocked && !m.isCompleted) ?? allModules[0];

  const visibleTiers =
    selectedTierSlug === "all"
      ? data.tiers
      : data.tiers.filter((t) => t.slug === selectedTierSlug);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={data.user} streak={data.streak} onAuthChange={() => loadRoadmap()} />

      {/* Centered Clean Architectural Hero */}
      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:px-6 sm:py-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F7F8E] dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F7F8E] dark:bg-teal-400" />
            4-Stage Mastery Loop • GeeksforGeeks Study Notes
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B132B] dark:text-white sm:text-5xl sm:leading-[1.15]">
            <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Skip Tutorial Hell</span> and{" "}
            <br className="hidden sm:inline" />
            Ship Real Full-Stack Systems
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
            Every module pairs concise GeeksforGeeks reference notes with a 5-question gate,
            coding drills, GitHub commit proof, and a deployed project.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {nextModule && (
              <Link
                href={`/modules/${nextModule.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0F7F8E] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,127,142,0.28)] transition hover:-translate-y-0.5 hover:bg-[#0C6A77]"
              >
                Continue: {nextModule.code}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}

            {/* Custom Track Switcher Dropdown */}
            <div ref={trackMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={trackMenuOpen}
                aria-haspopup="listbox"
                onClick={() => setTrackMenuOpen((o) => !o)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-[#0F7F8E] hover:text-[#0B132B] focus:outline-none dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-200 dark:hover:border-teal-500"
              >
                <Layers className="h-4 w-4 text-[#0F7F8E] dark:text-teal-400" />
                <span>
                  Track:{" "}
                  {data.tracks.find((t) => t.id === data.activeTrackId)?.stackBadge ??
                    "Select Track"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    trackMenuOpen ? "rotate-180 text-[#0F7F8E]" : ""
                  }`}
                />
              </button>

              {trackMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Curriculum Tracks"
                  className="absolute left-1/2 z-40 mt-2.5 w-80 -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 text-left shadow-[0_20px_50px_rgba(15,23,42,0.14)] dark:border-slate-700/80 dark:bg-[#0b1733] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                  <div className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Choose Curriculum Track
                  </div>
                  {data.tracks.map((t) => {
                    const active = t.id === data.activeTrackId;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setTrackMenuOpen(false);
                          if (!active) handleTrackSwitch(t.id);
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                          active
                            ? "bg-teal-50/90 text-[#0F7F8E] dark:bg-teal-950/60 dark:text-teal-300"
                            : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold">{t.stackBadge}</div>
                          <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {t.name}
                          </div>
                        </div>
                        {active && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F7F8E] dark:text-teal-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Crisp 4-Stat Strip */}
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 border-t border-slate-200/70 pt-7 dark:border-slate-800/70 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-[#0b1733]/70">
              <div className="flex items-center justify-center gap-1.5 text-xl font-extrabold text-[#0B132B] dark:text-white">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {overallPct}%
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {completedHours}/{totalHours}h Completed
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-[#0b1733]/70">
              <div className="flex items-center justify-center gap-1.5 text-xl font-extrabold text-[#0B132B] dark:text-white">
                <GitCommit className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                {data.metrics.verifiedCommits}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Commit Proofs
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-[#0b1733]/70">
              <div className="flex items-center justify-center gap-1.5 text-xl font-extrabold text-[#0B132B] dark:text-white">
                <Rocket className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                {data.metrics.projectsDeployed}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Live Projects
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-[#0b1733]/70">
              <div className="flex items-center justify-center gap-1.5 text-xl font-extrabold text-[#0F7F8E] dark:text-teal-400">
                <Flame className="h-4 w-4 text-orange-500" />
                {data.streak.currentStreak}d
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Active Streak ({data.streak.freezesRemaining} freezes)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spaced Repetition Queue (clean minimal banner when due) */}
      {data.dueReviews.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 dark:border-blue-900/50 dark:bg-blue-950/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Brain className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <h2 className="text-sm font-bold">
                    Spaced Repetition Review ({data.dueReviews.length} due)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Quick recall check on missed quiz topics.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {data.dueReviews.map((rev) => {
                const isOpen = expandedReview === rev.attemptId;
                return (
                  <div
                    key={rev.attemptId}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1733]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm">
                        <span className="mr-2 font-mono text-xs font-bold text-blue-600">
                          {rev.moduleCode}
                        </span>
                        <span className="font-semibold">{rev.moduleTitle}</span>
                        <span className="ml-2 text-xs text-slate-500">
                          ({rev.missedTopics.join(", ")})
                        </span>
                      </div>
                      <button
                        onClick={() => setExpandedReview(isOpen ? null : rev.attemptId)}
                        className="rounded-full border border-blue-600 px-3.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        {isOpen ? "Hide" : "Review"}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                        {rev.prompts.slice(0, 2).map((p) => (
                          <div key={p.id} className="text-xs">
                            <p className="font-semibold text-blue-600">{p.topic}</p>
                            <p className="mt-0.5 text-sm font-medium">{p.prompt}</p>
                            {showAnswers[p.id] ? (
                              <p className="mt-1.5 text-emerald-700 dark:text-emerald-300">
                                {p.expectedKeyPoints}
                              </p>
                            ) : (
                              <button
                                onClick={() =>
                                  setShowAnswers((prev) => ({ ...prev, [p.id]: true }))
                                }
                                className="mt-1.5 font-semibold text-blue-600 hover:underline"
                              >
                                Show Key Points
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          onClick={() => handleCompleteSpacedReview(rev.attemptId)}
                          className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          Mark Reviewed
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Full-Screen Curriculum Explorer (Lined Exercise Book + Corner Flames) */}
      <section className="bg-exercise-book w-full border-t border-slate-200/70 px-4 py-16 dark:border-slate-800/80 sm:px-6">
        <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Curriculum <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Roadmap</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Notes and gated modules across every phase—scroll vertically over any row to browse horizontally.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-[#0b1733]">
            <button
              onClick={() => setViewMode("linear")}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                viewMode === "linear"
                  ? "bg-white text-[#0F7F8E] shadow-xs dark:bg-slate-800 dark:text-teal-400"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Modules
            </button>
            <button
              onClick={() => setViewMode("graph")}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                viewMode === "graph"
                  ? "bg-white text-[#0F7F8E] shadow-xs dark:bg-slate-800 dark:text-teal-400"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400"
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              Skill Graph
            </button>
          </div>
        </div>

        {/* Clean Top Phase Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedTierSlug("all")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedTierSlug === "all"
                ? "bg-[#0F7F8E] text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-600 hover:border-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-400"
            }`}
          >
            All Phases ({allModules.length})
          </button>
          {data.tiers.map((tier) => {
            const active = selectedTierSlug === tier.slug;
            const done = tier.modules.filter((m) => m.isCompleted).length;
            return (
              <button
                key={tier.id}
                onClick={() => setSelectedTierSlug(tier.slug)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#0F7F8E] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-400"
                }`}
              >
                {tier.name.split("—")[0].trim()} ({done}/{tier.modules.length})
              </button>
            );
          })}
        </div>

        {viewMode === "linear" ? (
          <div className="mx-auto max-w-5xl space-y-6 pt-4 pb-8">
            {visibleTiers.map((tier, tIdx) => {
              const tierHours = tier.modules.reduce((a, m) => a + m.estimatedHours, 0);
              const doneCount = tier.modules.filter((m) => m.isCompleted).length;
              const unlockedCount = tier.modules.filter((m) => m.unlocked).length;
              const isDonePhase = doneCount === tier.modules.length && tier.modules.length > 0;
              const isLeft = tIdx % 2 === 0;
              const tiltClass = isLeft ? "-rotate-[1.5deg]" : "rotate-[1.5deg]";
              const TopicIcon = getModuleIcon(tier.modules[0]?.code ?? "CS1");
              const pal = CARD_PALETTES[tIdx % CARD_PALETTES.length];

              return (
                <div key={tier.id} className="relative">
                  {/* Curved dashed connector to next phase */}
                  {tIdx < visibleTiers.length - 1 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 90"
                      className={`pointer-events-none mx-auto hidden h-16 w-72 text-slate-400/70 dark:text-slate-600 md:block ${
                        isLeft ? "translate-x-8" : "-translate-x-8"
                      }`}
                      fill="none"
                    >
                      <path
                        d={
                          isLeft
                            ? "M 40 5 C 190 10, 230 70, 360 85"
                            : "M 360 5 C 210 10, 170 70, 40 85"
                        }
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}

                  <Link
                    href={`/sections/${tier.slug}`}
                    className={`group relative block rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] md:w-[48%] ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    } ${tiltClass}`}
                  >
                    {/* 3D Slanted Push-Pin */}
                    <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                      <PushPin color={pal.pinColor} />
                    </span>

                    {/* Tinted Inner Note Pad */}
                    <div className={`relative flex min-h-[235px] flex-col justify-between overflow-hidden rounded-xl p-6 sm:p-7 ${pal.inner}`}>
                      {/* Large Slanted Chess Knight Watermark */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-8xl leading-none opacity-[0.12] transition duration-300 group-hover:scale-110 group-hover:opacity-20 ${pal.num}`}
                      >
                        ♞
                      </span>
                      <div>
                        <div className="flex items-center justify-between">
                          <span className={`font-mono text-2xl font-extrabold italic tracking-tight ${pal.num}`}>
                            {String(tier.order).padStart(2, "0")}
                          </span>
                          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <span>{tier.modules.length} MODULES</span>
                            <span>•</span>
                            <span>{tierHours}H</span>
                            {isDonePhase ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            ) : unlockedCount === 0 ? (
                              <Lock className="h-3.5 w-3.5 text-slate-400" />
                            ) : null}
                          </div>
                        </div>

                        <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-[#0B132B] dark:text-white">
                          {tier.name.replace(/^\d+\.\s*/, "")}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {tier.goal}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B132B] transition group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-blue-400">
                          <span className="-rotate-12 inline-block text-xl leading-none" aria-hidden="true">♞</span>
                          {doneCount}/{tier.modules.length} completed • Open phase
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </span>

                        <span
                          className={`flex h-14 w-14 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] group-hover:shadow-md dark:bg-slate-900 ${pal.iconBase}`}
                        >
                          <TopicIcon className="h-7 w-7" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          /* Clean Skill Graph View (matching Module Card design) */
          <div className="space-y-12 pt-4">
            {visibleTiers.map((tier, tIdx) => {
              const pal = CARD_PALETTES[tIdx % CARD_PALETTES.length];
              return (
                <div
                  key={tier.id}
                  className="space-y-6 border-b border-slate-200/70 pb-10 last:border-none last:pb-0 dark:border-slate-800"
                >
                  <div className={`font-mono text-xs font-extrabold uppercase tracking-wider ${pal.num}`}>
                    {tier.name}
                  </div>
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    {tier.modules.map((mod, idx) => {
                      const ModIcon = getModuleIcon(mod.code);
                      const tiltClass = idx % 2 === 0 ? "-rotate-[1deg]" : "rotate-[1deg]";
                      return (
                        <React.Fragment key={mod.id}>
                          <Link
                            href={`/modules/${mod.slug}`}
                            className={`group relative block w-64 rounded-2xl border border-slate-200/70 bg-white p-3 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] ${
                              !mod.unlocked && !mod.isCompleted ? "opacity-85 hover:opacity-100" : ""
                            } ${tiltClass}`}
                          >
                            <span className="pointer-events-none absolute -top-8 left-1/2 z-10 -translate-x-1/2">
                              <PushPin color={pal.pinColor} />
                            </span>

                            <div className={`relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-xl p-5 ${pal.inner}`}>
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute -right-2 -bottom-3 -rotate-12 select-none text-6xl leading-none opacity-[0.12] transition duration-300 group-hover:scale-110 group-hover:opacity-20 ${pal.num}`}
                              >
                                ♞
                              </span>

                              <div>
                                <div className="flex items-center justify-between">
                                  <span className={`font-mono text-base font-extrabold italic tracking-tight ${pal.num}`}>
                                    {mod.code}
                                  </span>
                                  {mod.isCompleted ? (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                  ) : mod.unlocked ? (
                                    <Unlock className={`h-4 w-4 ${pal.num}`} />
                                  ) : (
                                    <Lock className="h-4 w-4 text-slate-400" />
                                  )}
                                </div>
                                <div className="mt-2.5 text-sm font-extrabold leading-snug text-[#0B132B] dark:text-white">
                                  {mod.title}
                                </div>
                              </div>

                              <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                  <span>
                                    <Clock className="mr-1 inline h-3 w-3" />
                                    {mod.estimatedHours}h
                                  </span>
                                  <span>•</span>
                                  <span>
                                    {mod.completedStages}/{mod.totalStages}
                                  </span>
                                </div>
                                <span
                                  className={`flex h-10 w-10 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] group-hover:shadow-md dark:bg-slate-900 ${pal.iconBase}`}
                                >
                                  <ModIcon className="h-5 w-5" />
                                </span>
                              </div>
                            </div>
                          </Link>
                          {idx < tier.modules.length - 1 && (
                            <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-400 sm:block" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        </div>
      </section>

      {/* Interview Prep Preview (Matching Learn Exercise-Book & PushPin Card Design) */}
      <section className="bg-exercise-book w-full border-t border-slate-200/70 px-4 py-16 dark:border-slate-800/80 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7F8E] dark:text-teal-400">
                Engineering Readiness
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Interview <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Prep</span>
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Practice explaining core CS, Backend, SQL, and System Design trade-offs before revealing the answer.
              </p>
            </div>
            <Link
              href="/interview-prep"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F7F8E] px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0C6A77]"
            >
              <Briefcase className="h-3.5 w-3.5" />
              Open 8 Company &amp; Role Tracks
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Google", "Amazon", "Meta", "Stripe", "Vercel", "Anthropic", "Cloudflare", "Full-Stack Core", "Custom JD"].map((co) => (
              <Link
                key={co}
                href="/interview-prep"
                className="rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-[#0F7F8E] hover:text-[#0F7F8E] dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-300"
              >
                {co}
              </Link>
            ))}
          </div>

          <div className="grid gap-6 pt-4 md:grid-cols-3">
            {[
              {
                id: "prep-1",
                num: "01",
                tag: "Backend & APIs",
                q: "How do you make a payment webhook or POST endpoint idempotent?",
                a: "Require a unique idempotency key stored in a unique DB column inside a transaction; return the stored result on duplicate retries.",
                icon: Server,
              },
              {
                id: "prep-2",
                num: "02",
                tag: "Databases & SQL",
                q: "How does a B-Tree index speed up reads, and when can it hurt writes?",
                a: "B-Trees keep sorted keys for O(log n) lookups and range scans, but every INSERT/UPDATE/DELETE must also update each index.",
                icon: Database,
              },
              {
                id: "prep-3",
                num: "03",
                tag: "Frontend & React",
                q: "When should you use Server Components vs. Client Components in Next.js?",
                a: "Default to Server Components for data fetching and zero client bundle cost; push 'use client' down to interactive leaf components.",
                icon: Layers,
              },
            ].map((item, idx) => {
              const open = openPrepId === item.id;
              const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
              const PrepIcon = item.icon;
              const tiltClass = idx % 2 === 0 ? "-rotate-[0.8deg]" : "rotate-[0.8deg]";

              return (
                <div
                  key={item.id}
                  className={`group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] ${tiltClass}`}
                >
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color={pal.pinColor} />
                  </span>

                  <div className={`relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.12] transition duration-300 group-hover:scale-110 group-hover:opacity-20 ${pal.num}`}
                    >
                      ♞
                    </span>

                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xl font-extrabold italic tracking-tight ${pal.num}`}>
                          {item.num}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-extrabold leading-snug text-[#0B132B] dark:text-white">
                        {item.q}
                      </h3>

                      {open && (
                        <p className="mt-3 border-t border-slate-300/50 pt-3 text-xs leading-relaxed text-slate-700 dark:border-slate-700/60 dark:text-slate-200">
                          {item.a}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setOpenPrepId(open ? null : item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] transition hover:text-[#0F7F8E] dark:text-slate-200 dark:hover:text-teal-400"
                      >
                        <span className="-rotate-12 inline-block text-lg leading-none" aria-hidden="true">♞</span>
                        {open ? "Hide Answer" : "Reveal Answer →"}
                      </button>

                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] group-hover:shadow-md dark:bg-slate-900 ${pal.iconBase}`}
                      >
                        <PrepIcon className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leaderboard, Discuss & Peer Reviews (Matching Learn Exercise-Book & PushPin Card Design) */}
      <section className="bg-exercise-book w-full border-t border-slate-200/70 px-4 py-16 dark:border-slate-800/80 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-10">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7F8E] dark:text-teal-400">
              Community &amp; Proof of Work
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Leaderboard, <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Discuss</span> &amp; Peer Reviews
            </h2>
          </div>

          <div className="grid gap-6 pt-3 lg:grid-cols-12">
            {/* Leaderboard & Streaks Card */}
            <div className="group relative -rotate-[0.6deg] rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] lg:col-span-6">
              <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                <PushPin color={CARD_PALETTES[0].pinColor} />
              </span>

              <div className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-6 ${CARD_PALETTES[0].inner}`}>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-8xl leading-none opacity-[0.10] ${CARD_PALETTES[0].num}`}
                >
                  ♞
                </span>

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className={`font-mono text-xl font-extrabold italic ${CARD_PALETTES[0].num}`}>
                        TOP BUILDERS
                      </span>
                      <h3 className="mt-0.5 text-lg font-extrabold text-[#0B132B] dark:text-white">
                        Leaderboard &amp; Streaks
                      </h3>
                    </div>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${CARD_PALETTES[0].iconBase}`}
                    >
                      <Trophy className="h-6 w-6" />
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {topBuilders.length === 0 ? (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Complete module stages or sign in to appear on the leaderboard.
                      </p>
                    ) : (
                      topBuilders.map((b) => (
                        <Link
                          key={b.id}
                          href={`/portfolio/${b.username}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-orange-200/70 bg-white/80 px-4 py-2.5 transition hover:bg-white dark:border-orange-900/40 dark:bg-slate-900/70"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-xs font-extrabold text-[#0B132B] dark:text-white">
                              #{b.rank} {b.name}{" "}
                              <span className="font-mono font-normal text-slate-400">
                                @{b.username}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {b.trackBadge} • {b.projectsDeployed} projects
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-3 text-xs font-bold">
                            <span className="inline-flex items-center gap-1 text-orange-500">
                              <Flame className="h-3.5 w-3.5" />
                              {b.currentStreak}d
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[#0F7F8E] dark:text-teal-400">
                              <Award className="h-3.5 w-3.5" />
                              {b.xp} XP
                            </span>
                          </div>
                        </Link>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href="/leaderboard"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] transition hover:text-[#0F7F8E] dark:text-slate-200 dark:hover:text-teal-400"
                  >
                    <span className="-rotate-12 inline-block text-lg leading-none" aria-hidden="true">♞</span>
                    View Full Leaderboard &amp; Streaks
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Discuss & Peer Reviews Cards */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <Link
                href="/discuss"
                className="group relative block rotate-[0.6deg] rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33]"
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                  <PushPin color={CARD_PALETTES[1].pinColor} />
                </span>

                <div className={`relative flex items-center justify-between gap-4 overflow-hidden rounded-xl p-6 ${CARD_PALETTES[1].inner}`}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.12] ${CARD_PALETTES[1].num}`}
                  >
                    ♞
                  </span>
                  <div>
                    <span className={`font-mono text-xs font-extrabold uppercase tracking-wider ${CARD_PALETTES[1].num}`}>
                      Cohort Q&amp;A
                    </span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0B132B] dark:text-white">
                      Community Discuss
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Ask debugging questions &amp; share architecture trade-offs
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] group-hover:text-[#0F7F8E] dark:text-slate-200">
                      Join Discuss <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${CARD_PALETTES[1].iconBase}`}
                  >
                    <MessageSquare className="h-6 w-6" />
                  </span>
                </div>
              </Link>

              <Link
                href="/reviews"
                className="group relative block -rotate-[0.6deg] rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33]"
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                  <PushPin color={CARD_PALETTES[2].pinColor} />
                </span>

                <div className={`relative flex items-center justify-between gap-4 overflow-hidden rounded-xl p-6 ${CARD_PALETTES[2].inner}`}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.12] ${CARD_PALETTES[2].num}`}
                  >
                    ♞
                  </span>
                  <div>
                    <span className={`font-mono text-xs font-extrabold uppercase tracking-wider ${CARD_PALETTES[2].num}`}>
                      Code Quality Gate
                    </span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0B132B] dark:text-white">
                      Peer PR Review Hub
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Review deployed projects on readability, edge cases &amp; security
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] group-hover:text-[#0F7F8E] dark:text-slate-200">
                      Review PRs <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${CARD_PALETTES[2].iconBase}`}
                  >
                    <Users className="h-6 w-6" />
                  </span>
                </div>
              </Link>

              <Link
                href="/arcade"
                className="group relative block rotate-[0.6deg] rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33]"
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                  <PushPin color={CARD_PALETTES[0].pinColor} />
                </span>

                <div className={`relative flex items-center justify-between gap-4 overflow-hidden rounded-xl p-6 ${CARD_PALETTES[0].inner}`}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.12] ${CARD_PALETTES[0].num}`}
                  >
                    ♞
                  </span>
                  <div>
                    <span className={`font-mono text-xs font-extrabold uppercase tracking-wider ${CARD_PALETTES[0].num}`}>
                      Mastery Break
                    </span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0B132B] dark:text-white">
                      Reward Arcade
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Unlock mini-games by shipping modules &amp; passing gates
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] group-hover:text-[#0F7F8E] dark:text-slate-200">
                      Play Arcade <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${CARD_PALETTES[0].iconBase}`}
                  >
                    <Gamepad2 className="h-6 w-6" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MDC Bootcamp 4-Stage Execution Loop Section */}
      <section className="bg-exercise-book w-full border-t border-slate-200/70 px-4 py-16 dark:border-slate-800/80 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
              5K Muslim Bootcamp • MDC Execution Loop
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B132B] dark:text-white sm:text-5xl sm:leading-[1.12]">
              How every module <br />
              <span className="font-hand text-[#0F7F8E] dark:text-teal-400">
                locks in mastery
              </span>
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              No passive video playlists. Every module enforces a gated 4-stage execution loop
              combining GeeksforGeeks study notes with verified code shipped.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                step: "STEP 1 • 20% TIME",
                title: "GeeksforGeeks Notes & 5-Question Gate",
                desc: "Read concise reference notes, pass the 5-question conceptual quiz (4/5+), and explain the core trade-off.",
                icon: BookOpen,
              },
              {
                step: "STEP 2 • 20% TIME",
                title: "Guided Micro-Tasks",
                desc: "Complete isolated hands-on drills with clear pass/fail criteria and save personal Markdown notes.",
                icon: Code2,
              },
              {
                step: "STEP 3 • 15% TIME",
                title: "Commitment Proof-of-Work",
                desc: "Submit a verified GitHub commit or PR URL plus an engineering reflection—never a fake checkbox.",
                icon: GitCommit,
              },
              {
                step: "STEP 4 • 45% TIME",
                title: "Deployed Project & Rubric",
                desc: "Ship an end-to-end build with live URL, GitHub repo, and 5-point architecture rubric to unlock the next module.",
                icon: Rocket,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
              const tiltClass = idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";
              return (
                <div
                  key={item.step}
                  className={`group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] ${tiltClass}`}
                >
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color={pal.pinColor} />
                  </span>
                  <div className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                    >
                      ♞
                    </span>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-mono text-xs font-extrabold uppercase tracking-wider ${pal.num}`}>
                          {item.step}
                        </span>
                        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${pal.iconBase}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#0B132B] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
