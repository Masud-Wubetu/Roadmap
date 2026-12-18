"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, GitBranch, ShieldCheck, Users } from "lucide-react";
import { Navbar, type NavUser } from "@/components/Navbar";
import { NOTE_CARD_PALETTES, PushPin } from "@/components/PushPin";

interface SubmissionRow {
  id: string;
  repoUrl: string;
  liveUrl: string;
  architectureNotes: string;
  status: string;
  user: { id: string; name: string; username: string; githubUsername: string | null };
  module: { id: string; slug: string; code: string; title: string };
  peerReviews: Array<{
    id: string;
    readabilityScore: number;
    edgeCasesScore: number;
    securityScore: number;
    feedback: string;
    approved: boolean;
    reviewer: { name: string; username: string };
  }>;
}

export default function PeerReviewsPage() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionRow[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [readability, setReadability] = useState(4);
  const [edgeCases, setEdgeCases] = useState(4);
  const [security, setSecurity] = useState(4);
  const [feedback, setFeedback] = useState("");
  const [approved, setApproved] = useState(true);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const [meRes, revRes] = await Promise.all([
      fetch("/api/auth/me", { cache: "no-store" }),
      fetch("/api/reviews", { cache: "no-store" }),
    ]);
    const meJson = await meRes.json();
    const revJson = await revRes.json();
    setUser(meJson.user ?? null);
    setSubmissions(revJson.submissions ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmitReview = async (e: React.FormEvent, submissionId: string) => {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        submissionId,
        readabilityScore: readability,
        edgeCasesScore: edgeCases,
        securityScore: security,
        feedback,
        approved,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(json.error || "Failed to submit review.");
    } else {
      setMsg("Peer review submitted! (+Streak)");
      setActiveId(null);
      setFeedback("");
      load();
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} onAuthChange={load} />

      {/* Clean Unified Header */}
      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
            Accountability & Code Quality Gate
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Peer PR <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Review Hub</span>
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Review fellow builders&apos; deployed projects using the 3-axis engineering rubric
            (Readability, Edge Cases, Security) before advancing to production tiers.
          </p>
        </div>
      </section>

      {/* Exercise-Book Canvas with PushPin Note Cards */}
      <section className="bg-exercise-book w-full px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          {msg && (
            <div className="rounded-xl border border-teal-200 bg-white p-4 text-xs font-semibold text-[#0F7F8E] shadow-xs dark:border-teal-900 dark:bg-[#0b1733] dark:text-teal-300">
              {msg}
            </div>
          )}

          <div className="grid gap-8 pt-2 md:grid-cols-2">
            {submissions.map((sub, idx) => {
              const isOwn = user?.id === sub.user.id;
              const isReviewing = activeId === sub.id;
              const pal = NOTE_CARD_PALETTES[idx % NOTE_CARD_PALETTES.length];
              const tiltClass = idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";

              return (
                <div
                  key={sub.id}
                  className={`group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] ${tiltClass}`}
                >
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color={pal.pinColor} />
                  </span>

                  <div className={`relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                    >
                      ♞
                    </span>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${pal.num}`}>
                        {sub.module.code} &nbsp;•&nbsp; @{sub.user.username}
                      </span>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${pal.iconBase}`}>
                        <Users className="h-5 w-5" />
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold tracking-tight text-[#0B132B] dark:text-white">
                      {sub.module.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {sub.architectureNotes}
                    </p>

                    {sub.peerReviews.length > 0 && (
                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Reviews ({sub.peerReviews.length})
                        </div>
                        {sub.peerReviews.map((pr) => (
                          <div
                            key={pr.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 p-2.5 text-xs dark:bg-slate-900/60"
                          >
                            <div>
                              <span className="font-semibold">@{pr.reviewer.username}</span>:{" "}
                              <span className="text-slate-600 dark:text-slate-400">
                                {pr.feedback}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 font-mono text-[11px]">
                              <span>R:{pr.readabilityScore}/5</span>
                              <span>E:{pr.edgeCasesScore}/5</span>
                              <span>S:{pr.securityScore}/5</span>
                              {pr.approved && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <a
                        href={sub.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        Repo
                      </a>
                      <a
                        href={sub.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </a>
                    </div>

                    {!isOwn && (
                      <button
                        onClick={() => setActiveId(isReviewing ? null : sub.id)}
                        className="rounded-full border border-blue-600 px-4 py-1.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400"
                      >
                        {isReviewing ? "Cancel" : "Review PR"}
                      </button>
                    )}
                  </div>

                  {isReviewing && (
                    <form
                      onSubmit={(e) => handleSubmitReview(e, sub.id)}
                      className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800"
                    >
                      <div className="grid grid-cols-3 gap-2">
                        <label className="text-xs font-semibold">
                          Readability
                          <input
                            type="number"
                            min={1}
                            max={5}
                            value={readability}
                            onChange={(e) => setReadability(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-transparent px-2.5 py-1.5 dark:border-slate-700"
                          />
                        </label>
                        <label className="text-xs font-semibold">
                          Edge Cases
                          <input
                            type="number"
                            min={1}
                            max={5}
                            value={edgeCases}
                            onChange={(e) => setEdgeCases(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-transparent px-2.5 py-1.5 dark:border-slate-700"
                          />
                        </label>
                        <label className="text-xs font-semibold">
                          Security
                          <input
                            type="number"
                            min={1}
                            max={5}
                            value={security}
                            onChange={(e) => setSecurity(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-transparent px-2.5 py-1.5 dark:border-slate-700"
                          />
                        </label>
                      </div>
                      <textarea
                        required
                        rows={3}
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Give specific feedback on structure, edge cases, and security..."
                        className="w-full rounded-xl border border-slate-200 bg-transparent p-2.5 text-xs dark:border-slate-700"
                      />
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-xs font-semibold">
                          <input
                            type="checkbox"
                            checked={approved}
                            onChange={(e) => setApproved(e.target.checked)}
                            className="accent-blue-600"
                          />
                          <ShieldCheck className="h-4 w-4 text-emerald-500" />
                          Approve
                        </label>
                        <button
                          type="submit"
                          className="rounded-full bg-[#0F7F8E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0C6A77]"
                        >
                          Submit Review
                        </button>
                      </div>
                    </form>
                  )}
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
