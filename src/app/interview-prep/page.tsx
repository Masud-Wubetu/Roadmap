"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  FolderGit2,
  HelpCircle,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { Navbar, type NavUser } from "@/components/Navbar";
import { NOTE_CARD_PALETTES, PushPin } from "@/components/PushPin";
import {
  ALL_ROLES,
  ALL_TIERS,
  COMPANY_PREP_TRACKS,
  type CompanyPrepTrack,
  type CompanyTier,
  type PrepQuestion,
  type TargetRole,
} from "@/lib/interview-prep-data";

function getTrackQuestions(track: CompanyPrepTrack): PrepQuestion[] {
  return track.rounds.flatMap((r) => r.questions);
}

export default function InterviewPrepPage() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [tier, setTier] = useState<"All" | CompanyTier>("All");
  const [role, setRole] = useState<"All" | TargetRole>("All");
  const [search, setSearch] = useState("");
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customRoleTitle, setCustomRoleTitle] = useState("");
  const [customJdText, setCustomJdText] = useState("");
  const [customTrack, setCustomTrack] = useState<CompanyPrepTrack | null>(null);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [practiced, setPracticed] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setUser(j.user ?? null))
      .catch(() => {});

    try {
      const saved = JSON.parse(
        localStorage.getItem("bootcamp_interview_practiced") || "[]"
      );
      if (Array.isArray(saved)) setPracticed(saved);
    } catch {
      // ignore
    }
  }, []);

  const allUniqueQuestionIds = useMemo(() => {
    const ids = new Set<string>();
    COMPANY_PREP_TRACKS.forEach((t) =>
      getTrackQuestions(t).forEach((q) => ids.add(q.id))
    );
    return Array.from(ids);
  }, []);

  const togglePracticed = (id: string) => {
    setPracticed((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("bootcamp_interview_practiced", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const filteredTracks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COMPANY_PREP_TRACKS.filter((t) => {
      if (tier !== "All" && t.tier !== tier) return false;
      if (role !== "All" && !t.roles.includes(role)) return false;
      if (
        q &&
        !t.name.toLowerCase().includes(q) &&
        !t.summary.toLowerCase().includes(q) &&
        !t.roles.some((r) => r.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [tier, role, search]);

  const activeTrack: CompanyPrepTrack | null = useMemo(() => {
    if (selectedTrackId === "custom" && customTrack) return customTrack;
    return COMPANY_PREP_TRACKS.find((t) => t.id === selectedTrackId) ?? null;
  }, [selectedTrackId, customTrack]);

  const handleGenerateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const keywords = `${customRoleTitle} ${customJdText}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2);

    const uniqueMap = new Map<string, PrepQuestion>();
    COMPANY_PREP_TRACKS.forEach((t) =>
      getTrackQuestions(t).forEach((q) => uniqueMap.set(q.id, q))
    );

    const scored = Array.from(uniqueMap.values()).map((q) => {
      const text = `${q.topic} ${q.question} ${q.answer}`.toLowerCase();
      const score = keywords.reduce(
        (acc, kw) => acc + (text.includes(kw) ? 1 : 0),
        0
      );
      return { q, score };
    });

    const matched = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((s) => s.q);

    const generated: CompanyPrepTrack = {
      id: "custom",
      name: customRoleTitle.trim() || "Custom Role Plan",
      shortCode: "CUSTOM",
      tier: "General",
      roles: ["Full-Stack Engineer"],
      summary:
        "Tailored interview prep plan generated from your target role and job description.",
      resumeProjects: [
        "Deployed full-stack app matching the target stack with README architecture notes",
        "Automated test suite & CI pipeline demonstrating production readiness",
      ],
      rounds: [
        {
          id: "custom-r1",
          title: "1. Role Coding & Core Fundamentals",
          timing: "45–60 min",
          tutorial:
            "Walk through constraints, edge cases, and time/space complexity before coding. Focus on clean modular functions.",
          questions: matched.slice(0, 4),
        },
        {
          id: "custom-r2",
          title: "2. System Design, Databases & Behavioral",
          timing: "45–60 min",
          tutorial:
            "Clarify QPS/scale first, sketch the API & SQL schema, and explain every architectural trade-off clearly.",
          questions: matched.slice(4, 8),
        },
      ],
      faqs: [
        {
          q: "How should I use this custom plan?",
          a: "Practice answering each question out loud before revealing the model answer, then mark it practiced.",
        },
      ],
    };
    setCustomTrack(generated);
    setCustomModalOpen(false);
    setSelectedTrackId("custom");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} />

      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
                {COMPANY_PREP_TRACKS.length} Company &amp; Role Tracks Ready • Free Access
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Interview{" "}
                <span className="font-hand text-[#0F7F8E] dark:text-teal-400">
                  Prep
                </span>
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Pick a company, choose a role, and train for it. Each round includes a
                preparation tutorial, real interview questions, model answers, and key trade-offs.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-2xl border border-teal-200/80 bg-teal-50/70 px-4 py-2.5 text-xs font-bold text-[#0F7F8E] dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-300">
              <Briefcase className="h-4 w-4" />
              <span>
                {practiced.length}/{allUniqueQuestionIds.length} Practiced
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="bg-exercise-book w-full px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          {activeTrack ? (
            /* SELECTED COMPANY / ROLE PREP WORKSPACE */
            <div className="space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTrackId(null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-[#0F7F8E] hover:text-[#0F7F8E] dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Companies &amp; Roles
                </button>

                {(() => {
                  const trackQs = getTrackQuestions(activeTrack);
                  const readyCount = trackQs.filter((q) =>
                    practiced.includes(q.id)
                  ).length;
                  return (
                    <span className="rounded-full bg-[#0F7F8E] px-4 py-1.5 font-mono text-xs font-bold text-white">
                      {readyCount}/{trackQs.length} Questions Ready
                    </span>
                  );
                })()}
              </div>

              {/* Overview & Resume Projects */}
              <div className="grid gap-6 pt-2 md:grid-cols-2">
                <div className="group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-700/70 dark:bg-[#111c33]">
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color="orange" />
                  </span>
                  <div className={`relative h-full overflow-hidden rounded-xl p-6 ${NOTE_CARD_PALETTES[0].inner}`}>
                    <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-400">
                      How to Prepare for {activeTrack.name}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeTrack.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeTrack.roles.map((r) => (
                        <span
                          key={r}
                          className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold text-[#EA580C] dark:bg-slate-900/70 dark:text-orange-300"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-700/70 dark:bg-[#111c33]">
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color="blue" />
                  </span>
                  <div className={`relative h-full overflow-hidden rounded-xl p-6 ${NOTE_CARD_PALETTES[1].inner}`}>
                    <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                      <FolderGit2 className="h-4 w-4" />
                      <span>Resume Projects That Matter</span>
                    </div>
                    <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeTrack.resumeProjects.map((proj, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Structured Rounds (Each with Tutorial + Questions & Answers) */}
              <div className="space-y-10">
                {activeTrack.rounds.map((round, rIdx) => {
                  const roundPal =
                    NOTE_CARD_PALETTES[rIdx % NOTE_CARD_PALETTES.length];
                  return (
                    <div key={round.id} className="space-y-6">
                      {/* Round Preparation Tutorial Banner */}
                      <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b1733]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h2 className="text-lg font-extrabold tracking-tight text-[#0B132B] dark:text-white">
                            {round.title}
                          </h2>
                          <span className="rounded-full bg-teal-50 px-3 py-1 font-mono text-[10px] font-bold text-[#0F7F8E] dark:bg-teal-950/50 dark:text-teal-300">
                            {round.timing}
                          </span>
                        </div>
                        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
                          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#0F7F8E] dark:text-teal-400" />
                          <div>
                            <span className="font-bold text-[#0B132B] dark:text-white">
                              Round Preparation Guide:{" "}
                            </span>
                            {round.tutorial}
                          </div>
                        </div>
                      </div>

                      {/* Round Questions */}
                      <div className="space-y-7 pt-1">
                        {round.questions.map((item, qIdx) => {
                          const key = `${round.id}-${item.id}`;
                          const isOpen = Boolean(openIds[key]);
                          const isDone = practiced.includes(item.id);
                          const pal =
                            NOTE_CARD_PALETTES[
                              (rIdx + qIdx) % NOTE_CARD_PALETTES.length
                            ];
                          return (
                            <div
                              key={key}
                              className="group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-700/70 dark:bg-[#111c33]"
                            >
                              <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                                <PushPin color={pal.pinColor} />
                              </span>

                              <div
                                className={`relative overflow-hidden rounded-xl p-6 ${pal.inner}`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                                >
                                  ♞
                                </span>
                                <div className="relative flex flex-wrap items-start justify-between gap-3">
                                  <div className="space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                                      <span className={roundPal.num}>
                                        {item.topic}
                                      </span>
                                      <span className="text-slate-300">•</span>
                                      <span>{item.difficulty}</span>
                                    </div>
                                    <h3 className="text-base font-extrabold leading-snug text-[#0B132B] dark:text-white">
                                      {item.question}
                                    </h3>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => togglePracticed(item.id)}
                                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                                        isDone
                                          ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                                          : "border-slate-200 bg-white/80 text-slate-600 hover:border-[#0F7F8E] dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300"
                                      }`}
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5" />
                                      {isDone ? "Practiced" : "Mark Practiced"}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenIds((prev) => ({
                                          ...prev,
                                          [key]: !isOpen,
                                        }))
                                      }
                                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0F7F8E] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0C6A77]"
                                    >
                                      <span>
                                        {isOpen ? "Hide Answer" : "Reveal Answer"}
                                      </span>
                                      <ChevronDown
                                        className={`h-3.5 w-3.5 transition-transform ${
                                          isOpen ? "rotate-180" : ""
                                        }`}
                                      />
                                    </button>
                                  </div>
                                </div>

                                {isOpen && (
                                  <div className="relative mt-4 space-y-3 border-t border-slate-300/50 pt-4 text-sm leading-relaxed dark:border-slate-700/60">
                                    <p className="text-slate-800 dark:text-slate-200">
                                      {item.answer}
                                    </p>
                                    <div className="rounded-xl border border-teal-200/70 bg-white/80 px-4 py-3 text-xs text-slate-700 dark:border-teal-900/50 dark:bg-slate-900/70 dark:text-slate-300">
                                      <span className="mr-1.5 inline-flex items-center gap-1 font-bold text-[#0F7F8E] dark:text-teal-400">
                                        <Sparkles className="h-3.5 w-3.5" />
                                        Key Trade-Off:
                                      </span>
                                      {item.tradeoff}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Company FAQs */}
              {activeTrack.faqs.length > 0 && (
                <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b1733]">
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#0F7F8E] dark:text-teal-400">
                    <HelpCircle className="h-4 w-4" />
                    <span>{activeTrack.name} Interview FAQs</span>
                  </div>
                  <div className="space-y-3">
                    {activeTrack.faqs.map((f, i) => (
                      <details
                        key={i}
                        className="rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/60"
                      >
                        <summary className="cursor-pointer font-bold text-[#0B132B] dark:text-white">
                          {f.q}
                        </summary>
                        <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
                          {f.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* COMPANY & ROLE DIRECTORY */
            <>
              <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b1733]">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search companies or roles (e.g. Amazon, Google, Stripe, Backend, AI Engineer)..."
                    className="w-full rounded-xl border border-slate-200 bg-transparent py-2.5 pr-4 pl-10 text-xs focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Tier
                  </span>
                  {ALL_TIERS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTier(t)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                        tier === t
                          ? "bg-[#0F7F8E] text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-[#0F7F8E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Role
                  </span>
                  {ALL_ROLES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                        role === r
                          ? "bg-[#0F7F8E] text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-[#0F7F8E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {customModalOpen && (
                <form
                  onSubmit={handleGenerateCustom}
                  className="space-y-4 rounded-2xl border border-teal-200 bg-white p-6 shadow-md dark:border-teal-900 dark:bg-[#0b1733]"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-extrabold">
                      Create Custom Role / JD Prep Plan
                    </h2>
                    <button
                      type="button"
                      onClick={() => setCustomModalOpen(false)}
                      className="text-xs text-slate-400 hover:text-slate-600"
                    >
                      Close
                    </button>
                  </div>
                  <input
                    required
                    value={customRoleTitle}
                    onChange={(e) => setCustomRoleTitle(e.target.value)}
                    placeholder="Target Role (e.g. Junior Full-Stack Engineer at FinTech)"
                    className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-2 text-xs focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
                  />
                  <textarea
                    rows={3}
                    value={customJdText}
                    onChange={(e) => setCustomJdText(e.target.value)}
                    placeholder="Paste key skills or job description (e.g. Next.js, PostgreSQL, Redis, Docker, idempotency, REST API)..."
                    className="w-full rounded-xl border border-slate-200 bg-transparent p-3 text-xs focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#0F7F8E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0C6A77]"
                  >
                    Build Custom Prep Plan
                  </button>
                </form>
              )}

              <div className="grid gap-7 pt-2 md:grid-cols-2 lg:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setCustomModalOpen(true)}
                  className="group relative -rotate-[0.6deg] rounded-2xl border border-slate-200/70 bg-white p-3.5 text-left shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33]"
                >
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color="blue" />
                  </span>
                  <div className={`relative flex min-h-[225px] flex-col justify-between overflow-hidden rounded-xl p-6 ${NOTE_CARD_PALETTES[1].inner}`}>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-base font-extrabold italic ${NOTE_CARD_PALETTES[1].num}`}>
                          ANY ROLE
                        </span>
                        <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold text-[#2563EB] dark:bg-slate-900/70">
                          Custom JD
                        </span>
                      </div>
                      <h2 className="mt-3 text-lg font-extrabold text-[#0B132B] dark:text-white">
                        Paste Job Description
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        Paste any role or job description to generate a tailored loop,
                        round tutorials, and matched question bank.
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] group-hover:text-[#0F7F8E] dark:text-slate-200">
                        Create Plan <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${NOTE_CARD_PALETTES[1].iconBase}`}>
                        <Plus className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </button>

                {filteredTracks.map((track, idx) => {
                  const pal =
                    NOTE_CARD_PALETTES[(idx + 1) % NOTE_CARD_PALETTES.length];
                  const tiltClass =
                    idx % 2 === 0 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]";
                  const trackQs = getTrackQuestions(track);
                  const doneCount = trackQs.filter((q) =>
                    practiced.includes(q.id)
                  ).length;

                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 text-left shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] ${tiltClass}`}
                    >
                      <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                        <PushPin color={pal.pinColor} />
                      </span>

                      <div className={`relative flex min-h-[225px] flex-col justify-between overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                        >
                          ♞
                        </span>

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className={`font-mono text-base font-extrabold italic ${pal.num}`}>
                              {track.shortCode}
                            </span>
                            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
                              {track.tier} • Free
                            </span>
                          </div>
                          <h2 className="mt-3 text-lg font-extrabold text-[#0B132B] dark:text-white">
                            {track.name}
                          </h2>
                          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {track.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] group-hover:text-[#0F7F8E] dark:text-slate-200">
                            {track.rounds.length} rounds • {doneCount}/
                            {trackQs.length} ready • Prep{" "}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                          <span className={`flex h-11 w-11 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${pal.iconBase}`}>
                            <Building2 className="h-5 w-5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
