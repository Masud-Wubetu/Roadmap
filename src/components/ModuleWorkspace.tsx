"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FastForward,
  FileCode2,
  Gamepad2,
  GitCommit,
  Lock,
  Rocket,
  Save,
  Sparkles,
} from "lucide-react";
import { Navbar, type NavUser } from "./Navbar";
import { BOOK_THEMES, ExerciseBookReader, getCategoryBookColor } from "./ExerciseBookReader";
import { CompletionArcade } from "./CompletionArcade";

interface TaskItem {
  id: string;
  title: string;
  description: string;
  acceptanceCriteria: string;
  order: number;
  isRequired: boolean;
}

interface StageItem {
  id: string;
  type: "TUTORIAL" | "MICRO_TASKS" | "COMMITMENT" | "PROJECT";
  title: string;
  order: number;
  timeSplitPct: number;
  contentMarkdown: string;
  gateSummary: string;
  status: "LOCKED" | "IN_PROGRESS" | "COMPLETED";
  completedTaskIds: string[];
  notesMarkdown: string;
  commitmentProofUrl: string;
  commitmentReflection: string;
  passedViaTestOut: boolean;
  tasks: TaskItem[];
}

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  topicTag: string;
  correctIndex?: number;
  explanation?: string;
}

interface ModuleDetail {
  id: string;
  slug: string;
  code: string;
  title: string;
  description: string;
  estimatedHours: number;
  isCapstone: boolean;
  learningOutcomes: string[];
  tier: { name: string; slug: string; weeksLabel: string; order?: number };
  prerequisiteModule: { slug: string; code: string; title: string } | null;
  unlocked: boolean;
  stages: StageItem[];
  quiz: {
    id: string;
    title: string;
    passingScore: number;
    questions: QuizQuestion[];
  } | null;
  latestAttempt: {
    score: number;
    totalQuestions: number;
    passed: boolean;
    tradeoffNote: string | null;
  } | null;
  submission: {
    repoUrl: string;
    liveUrl: string;
    architectureNotes: string;
    rubricChecklist: string[];
    status: string;
  } | null;
}

export function ModuleWorkspace({ slug }: { slug: string }) {
  const [user, setUser] = useState<NavUser | null>(null);
  const [mod, setMod] = useState<ModuleDetail | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Stage 1 Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [tradeoffNote, setTradeoffNote] = useState("");
  const [quizResults, setQuizResults] = useState<
    Array<{ id: string; correct: boolean; correctIndex: number; explanation: string }> | null
  >(null);

  // Stage 2 Notes state
  const [notes, setNotes] = useState("");

  // Stage 3 Commitment state
  const [proofUrl, setProofUrl] = useState("");
  const [reflection, setReflection] = useState("");

  // Stage 4 Project state
  const [repoUrl, setRepoUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [archNotes, setArchNotes] = useState("");
  const [rubricIds, setRubricIds] = useState<string[]>([]);

  // Test Out modal & Reward Arcade
  const [testOutOpen, setTestOutOpen] = useState(false);
  const [testOutAnswers, setTestOutAnswers] = useState<Record<string, number>>({});
  const [arcadeOpen, setArcadeOpen] = useState(false);
  const [arcadeReason, setArcadeReason] = useState("");
  const [busy, setBusy] = useState(false);

  const loadModule = useCallback(async () => {
    setLoading(true);
    try {
      const [meRes, modRes] = await Promise.all([
        fetch("/api/auth/me", { cache: "no-store" }),
        fetch(`/api/modules/${slug}`, { cache: "no-store" }),
      ]);
      const meJson = await meRes.json();
      const modJson = await modRes.json();
      setUser(meJson.user ?? null);

      if (modJson.module) {
        const m: ModuleDetail = modJson.module;
        setMod(m);

        const firstIncomplete = m.stages.findIndex((s) => s.status !== "COMPLETED");
        setActiveStageIdx(firstIncomplete >= 0 ? firstIncomplete : 0);

        const micro = m.stages.find((s) => s.type === "MICRO_TASKS");
        setNotes(micro?.notesMarkdown ?? "");

        const commit = m.stages.find((s) => s.type === "COMMITMENT");
        setProofUrl(commit?.commitmentProofUrl ?? "");
        setReflection(commit?.commitmentReflection ?? "");

        if (m.latestAttempt?.tradeoffNote) {
          setTradeoffNote(m.latestAttempt.tradeoffNote);
        }

        if (m.submission) {
          setRepoUrl(m.submission.repoUrl);
          setLiveUrl(m.submission.liveUrl);
          setArchNotes(m.submission.architectureNotes);
          setRubricIds(m.submission.rubricChecklist ?? []);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadModule();
  }, [loadModule]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#061128]">
        <Navbar user={user} />
        <main className="mx-auto max-w-6xl p-6">
          <div className="h-96 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
        </main>
      </div>
    );
  }

  if (!mod) {
    return (
      <div className="min-h-screen">
        <Navbar user={user} />
        <main className="mx-auto max-w-3xl p-8 text-center">
          <h1 className="text-xl font-bold">Module not found</h1>
          <Link href="/" className="mt-4 inline-block text-sm text-indigo-600 hover:underline">
            ← Back to Roadmap
          </Link>
        </main>
      </div>
    );
  }

  const activeStage = mod.stages[activeStageIdx] ?? mod.stages[0];

  const handleQuizSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch(`/api/modules/${mod.slug}/quiz`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, tradeoffNote }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedbackMsg({ type: "err", text: json.error || "Quiz submission failed." });
      } else {
        setQuizResults(json.results);
        setFeedbackMsg({
          type: json.passed ? "ok" : "err",
          text: json.passed
            ? `Passed ${json.score}/${json.totalQuestions}! Stage 2 (Guided Micro-Tasks) is now unlocked.`
            : `Scored ${json.score}/${json.totalQuestions}. You need ${mod.quiz?.passingScore ?? 4}/${json.totalQuestions} to unlock Stage 2.`,
        });
        if (json.passed) {
          await loadModule();
          setArcadeReason(`Passed ${mod.code} Tutorial Gate! Enjoy a quick Builder Arcade break.`);
          setArcadeOpen(true);
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleToggleTask = async (taskId: string) => {
    if (!activeStage) return;
    const current = new Set(activeStage.completedTaskIds);
    if (current.has(taskId)) current.delete(taskId);
    else current.add(taskId);

    const res = await fetch(`/api/modules/${mod.slug}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        stageId: activeStage.id,
        completedTaskIds: Array.from(current),
        notesMarkdown: notes,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedbackMsg({ type: "err", text: json.error || "Sign in to save task progress." });
    } else {
      await loadModule();
      if (json.progress?.status === "COMPLETED") {
        setArcadeReason(`All ${mod.code} Micro-Tasks cleared! Reward Arcade unlocked.`);
        setArcadeOpen(true);
      }
    }
  };

  const handleSaveNotes = async () => {
    if (!activeStage) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/modules/${mod.slug}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageId: activeStage.id,
          notesMarkdown: notes,
        }),
      });
      const json = await res.json();
      if (!res.ok) setFeedbackMsg({ type: "err", text: json.error });
      else setFeedbackMsg({ type: "ok", text: "Study notes saved." });
    } finally {
      setBusy(false);
    }
  };

  const handleCommitmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch(`/api/modules/${mod.slug}/commitment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proofUrl, reflection }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedbackMsg({ type: "err", text: json.error });
      } else {
        setFeedbackMsg({
          type: "ok",
          text: "Commitment proof verified! Stage 4 (Project Phase) is unlocked.",
        });
        await loadModule();
        setArcadeReason(`Commitment Proof verified for ${mod.code}!`);
        setArcadeOpen(true);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch(`/api/modules/${mod.slug}/project`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoUrl,
          liveUrl,
          architectureNotes: archNotes,
          rubricChecklist: rubricIds,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedbackMsg({ type: "err", text: json.error });
      } else {
        setFeedbackMsg({
          type: "ok",
          text: "Project verified & added to your public portfolio! Next module unlocked.",
        });
        await loadModule();
        setArcadeReason(`Project shipped for ${mod.code}! Celebrate with a round in the Arcade.`);
        setArcadeOpen(true);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleTestOutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch(`/api/modules/${mod.slug}/test-out`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: testOutAnswers }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedbackMsg({ type: "err", text: json.error });
      } else {
        setFeedbackMsg({
          type: json.passed ? "ok" : "err",
          text: json.message,
        });
        if (json.passed) {
          setTestOutOpen(false);
          await loadModule();
          setArcadeReason(`Tested out of ${mod.code}!`);
          setArcadeOpen(true);
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const bookColor = getCategoryBookColor(mod.tier.order);
  const bookTheme = BOOK_THEMES[bookColor];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} onAuthChange={loadModule} />

      {/* Clean Minimal Module Header Matching Category Exercise Book */}
      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:text-[#0B132B] dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-300"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Roadmap
                </Link>
                <Link
                  href={`/sections/${mod.tier.slug}`}
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition ${bookTheme.pill}`}
                >
                  {mod.tier.name.split("—")[0].trim()}
                </Link>
                <span className={`font-mono text-xs font-bold uppercase tracking-wider ${bookTheme.accentText}`}>
                  {mod.code}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Clock className="mr-1 inline h-3 w-3" /> {mod.estimatedHours}h
                </span>
              </div>

              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {mod.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {mod.stages.some((s) => s.status === "COMPLETED") && (
                <button
                  onClick={() => {
                    setArcadeReason(`Unlocked by completing a stage in ${mod.code}.`);
                    setArcadeOpen(true);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-xs transition ${bookTheme.nextBtn}`}
                >
                  <Gamepad2 className="h-3.5 w-3.5" />
                  Reward Arcade
                </button>
              )}
              {mod.quiz && (
                <button
                  onClick={() => setTestOutOpen(true)}
                  className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-2 text-xs font-semibold transition dark:bg-transparent ${bookTheme.pill}`}
                >
                  <FastForward className="h-3.5 w-3.5" />
                  Test Out
                </button>
              )}
            </div>
          </div>

          {!mod.unlocked && mod.prerequisiteModule && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
              <span>
                <Lock className="mr-1.5 inline h-3.5 w-3.5" />
                Locked until you complete{" "}
                <strong>
                  {mod.prerequisiteModule.code}: {mod.prerequisiteModule.title}
                </strong>{" "}
                (or pass Test Out).
              </span>
              <Link
                href={`/modules/${mod.prerequisiteModule.slug}`}
                className={`font-semibold underline ${bookTheme.accentText}`}
              >
                Go to {mod.prerequisiteModule.code}
              </Link>
            </div>
          )}

          {/* Clean 4-Stage Notebook Tabs */}
          <div className="mt-5 grid gap-2.5 sm:grid-cols-4">
            {mod.stages.map((st, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                    active
                      ? `${bookTheme.tabActive} shadow-xs`
                      : "border-slate-200/80 bg-white/80 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0b1733]/80"
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#0B132B] dark:text-white">
                      {st.title}
                    </div>
                    <div className="text-[11px] text-slate-500">{st.timeSplitPct}% time</div>
                  </div>
                  {st.status === "COMPLETED" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : st.status === "IN_PROGRESS" ? (
                    <Sparkles className={`h-4 w-4 shrink-0 ${bookTheme.accentText}`} />
                  ) : (
                    <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Exercise Book Workspace */}
      <main className="w-full px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-7xl space-y-6">
          {feedbackMsg && (
            <div
              className={`rounded-xl border p-4 text-sm font-medium shadow-xs ${
                feedbackMsg.type === "ok"
                  ? "border-emerald-300 bg-white text-emerald-800 dark:border-emerald-900 dark:bg-[#0b1733] dark:text-emerald-200"
                  : "border-rose-300 bg-white text-rose-800 dark:border-rose-900 dark:bg-[#0b1733] dark:text-rose-200"
              }`}
            >
              {feedbackMsg.text}
            </div>
          )}

          {/* Full-Page Exercise Book + Gate Controls Below */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2.5 text-xs shadow-2xs dark:border-slate-800 dark:bg-[#0b1733]">
                <span className={`font-mono text-[11px] font-bold uppercase tracking-wider ${bookTheme.accentText}`}>
                  Gate:
                </span>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {activeStage.gateSummary}
                </span>
              </div>

              <ExerciseBookReader
                content={activeStage.contentMarkdown}
                themeColor={bookColor}
                topicTitle={mod.title}
              />

              {mod.learningOutcomes.length > 0 && (
                <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b1733]">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                    Module Learning Outcomes
                  </h3>
                  <ul className="mt-3 grid gap-2 text-xs text-slate-600 dark:text-slate-400 sm:grid-cols-2">
                    {mod.learningOutcomes.map((o, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* INTERACTIVE GATE CONTROLS */}
            <div className="relative space-y-5 rounded-sm border border-slate-100 bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-[#0b1733]">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-1 bg-blue-600/25 backdrop-blur-[1px]" />
            {activeStage.status === "LOCKED" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Lock className="h-10 w-10 text-slate-400" />
                <h3 className="mt-3 text-base font-bold">Stage Locked</h3>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Complete the previous stage gate to unlock {activeStage.title}.
                </p>
              </div>
            ) : activeStage.type === "TUTORIAL" && mod.quiz ? (
              /* STAGE 1: QUIZ + TRADEOFF REFLECTION */
              <form onSubmit={handleQuizSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">{mod.quiz.title}</h3>
                  <span className="text-xs text-slate-500">
                    Pass: {mod.quiz.passingScore}/{mod.quiz.questions.length}
                  </span>
                </div>

                <div className="space-y-4">
                  {mod.quiz.questions.map((q, qIdx) => {
                    const resItem = quizResults?.find((r) => r.id === q.id);
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
                      >
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {qIdx + 1}. {q.question}
                        </p>
                        <div className="mt-2.5 space-y-1.5">
                          {q.options.map((opt, optIdx) => {
                            const selected = answers[q.id] === optIdx;
                            return (
                              <label
                                key={optIdx}
                                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-xs transition ${
                                  selected
                                    ? "border-[#0F7F8E] bg-teal-50/70 font-medium text-teal-950 dark:border-teal-500 dark:bg-teal-950/40 dark:text-teal-100"
                                    : "border-transparent bg-slate-50/70 text-slate-700 hover:border-slate-200 dark:bg-slate-950/50 dark:text-slate-300 dark:hover:border-slate-800"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={q.id}
                                  checked={selected}
                                  onChange={() =>
                                    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                  }
                                  className="mt-0.5 accent-[#0F7F8E]"
                                />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>
                        {resItem && (
                          <p
                            className={`mt-2 text-[11px] font-medium ${
                              resItem.correct ? "text-emerald-600" : "text-rose-500"
                            }`}
                          >
                            {resItem.correct ? "Correct: " : "Review: "}
                            {resItem.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Core Trade-Off Explanation (2–3 sentences)
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={tradeoffNote}
                    onChange={(e) => setTradeoffNote(e.target.value)}
                    placeholder="Explain the core architectural trade-off in your own words..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent p-2.5 text-xs focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-full bg-[#0F7F8E] py-2.5 text-xs font-semibold text-white transition hover:bg-[#0C6A77] disabled:opacity-50"
                >
                  {busy ? "Grading..." : "Submit Conceptual Gate"}
                </button>
              </form>
            ) : activeStage.type === "MICRO_TASKS" ? (
              /* STAGE 2: CHECKABLE MICRO-TASKS + MARKDOWN NOTES */
              <div className="space-y-5">
                <div>
                  <h3 className="flex items-center gap-1.5 text-sm font-bold">
                    <FileCode2 className="h-4 w-4 text-[#0F7F8E]" />
                    Guided Micro-Tasks
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {activeStage.tasks.map((task) => {
                      const checked = activeStage.completedTaskIds.includes(task.id);
                      return (
                        <label
                          key={task.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                            checked
                              ? "border-emerald-300 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20"
                              : "border-slate-200 dark:border-slate-800"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleTask(task.id)}
                            className="mt-1"
                          />
                          <div className="text-xs">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {task.title}
                            </div>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                              {task.description}
                            </p>
                            <p className="mt-1 text-[11px] font-medium text-[#0F7F8E] dark:text-teal-400">
                              Pass criteria: {task.acceptanceCriteria}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold">Personal Markdown Notes</label>
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      disabled={busy}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F7F8E] hover:underline dark:text-teal-400"
                    >
                      <Save className="h-3 w-3" />
                      Save Notes
                    </button>
                  </div>
                  <textarea
                    rows={5}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Jot down commands, edge cases, or debugging notes..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-transparent p-2.5 font-mono text-xs dark:border-slate-700"
                  />
                </div>
              </div>
            ) : activeStage.type === "COMMITMENT" ? (
              /* STAGE 3: COMMITMENT PROOF-OF-WORK */
              <form onSubmit={handleCommitmentSubmit} className="space-y-4">
                <h3 className="flex items-center gap-1.5 text-sm font-bold">
                  <GitCommit className="h-4 w-4 text-emerald-500" />
                  Commitment Proof-of-Work
                </h3>
                {activeStage.tasks[0] && (
                  <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950">
                    <div className="font-bold">{activeStage.tasks[0].title}</div>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      {activeStage.tasks[0].acceptanceCriteria}
                    </p>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold">
                    Verified GitHub Commit / PR URL
                  </label>
                  <input
                    required
                    type="url"
                    value={proofUrl}
                    onChange={(e) => setProofUrl(e.target.value)}
                    placeholder="https://github.com/username/repo/commit/..."
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-xs dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold">
                    Engineering Reflection / Root-Cause Breakdown
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="What broke, how did you debug it, and what trade-off did you choose?"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-2.5 text-xs dark:border-slate-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                >
                  {busy ? "Verifying..." : "Submit Commitment Proof"}
                </button>
              </form>
            ) : (
              /* STAGE 4: PROJECT SUBMISSION & RUBRIC */
              <form onSubmit={handleProjectSubmit} className="space-y-4">
                <h3 className="flex items-center gap-1.5 text-sm font-bold">
                  <Rocket className="h-4 w-4 text-[#0F7F8E]" />
                  Project Submission & Rubric
                </h3>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    5-Point Grading Rubric (Verify all before submitting)
                  </div>
                  {activeStage.tasks.map((rubricItem) => {
                    const checked = rubricIds.includes(rubricItem.id);
                    return (
                      <label
                        key={rubricItem.id}
                        className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 p-2 text-xs dark:border-slate-800"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setRubricIds((prev) =>
                              prev.includes(rubricItem.id)
                                ? prev.filter((id) => id !== rubricItem.id)
                                : [...prev, rubricItem.id]
                            )
                          }
                          className="mt-0.5"
                        />
                        <span>{rubricItem.title}</span>
                      </label>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs font-semibold">GitHub Repository URL</label>
                  <input
                    required
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/username/project-repo"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-xs dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold">Live Deployed URL</label>
                  <input
                    required
                    type="url"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="https://my-project.vercel.app"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-xs dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold">
                    Rubber-Duck Architecture Notes (README Summary)
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={archNotes}
                    onChange={(e) => setArchNotes(e.target.value)}
                    placeholder="Summarize your schema, state boundaries, error handling, and deployment..."
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-2.5 text-xs dark:border-slate-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-full bg-[#0F7F8E] py-2.5 text-xs font-semibold text-white transition hover:bg-[#0C6A77] disabled:opacity-50"
                >
                  {busy ? "Submitting..." : "Ship & Verify Project"}
                </button>

                {mod.submission && (
                  <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
                    <span>Verified Submission</span>
                    <a
                      href={mod.submission.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold underline"
                    >
                      View Live <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </form>
            )}
            </div>
          </div>
        </div>
      </main>

      {/* REWARD ARCADE MODAL */}
      <CompletionArcade
        open={arcadeOpen}
        onClose={() => setArcadeOpen(false)}
        unlockReason={arcadeReason}
      />

      {/* TEST-OUT MODAL */}
      {testOutOpen && mod.quiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Test Out: {mod.code}</h2>
              <button
                onClick={() => setTestOutOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Score {mod.quiz.passingScore}/{mod.quiz.questions.length} to bypass {mod.code} and unlock the next module immediately.
            </p>

            <form onSubmit={handleTestOutSubmit} className="mt-4 space-y-3">
              {mod.quiz.questions.map((q, idx) => (
                <div key={q.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <p className="text-xs font-semibold">
                    {idx + 1}. {q.question}
                  </p>
                  <div className="mt-2 space-y-1">
                    {q.options.map((opt, optIdx) => (
                      <label key={optIdx} className="flex items-start gap-2 text-xs">
                        <input
                          type="radio"
                          name={`to-${q.id}`}
                          checked={testOutAnswers[q.id] === optIdx}
                          onChange={() =>
                            setTestOutAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-amber-600 py-2.5 text-xs font-semibold text-white hover:bg-amber-500"
              >
                {busy ? "Grading..." : "Attempt Test-Out Bypass"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

