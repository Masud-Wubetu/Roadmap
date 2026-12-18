"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Braces,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  Gamepad2,
  Gauge,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Network,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { Navbar, type NavUser } from "./Navbar";
import { CompletionArcade } from "./CompletionArcade";
import { BOOK_THEMES, ExerciseBookReader, getCategoryBookColor } from "./ExerciseBookReader";
import { PushPin, type PinColor } from "./PushPin";

interface SectionModule {
  id: string;
  slug: string;
  code: string;
  title: string;
  description: string;
  estimatedHours: number;
  isCapstone: boolean;
  learningOutcomes: string[];
  tutorialMarkdown: string;
  unlocked: boolean;
  completedStages: number;
  totalStages: number;
  isCompleted: boolean;
}

interface SectionData {
  id: string;
  slug: string;
  name: string;
  order?: number;
  weeksLabel: string;
  goal: string;
  track: { name: string; stackBadge: string };
  phaseMeta?: {
    letterToYourself: string;
    shareYourWork: string;
    qualificationChecklist: string[];
  } | null;
  modules: SectionModule[];
}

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

export function SectionPageView({ slug }: { slug: string }) {
  const [user, setUser] = useState<NavUser | null>(null);
  const [section, setSection] = useState<SectionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [arcadeOpen, setArcadeOpen] = useState(false);
  const [activeNoteIdx, setActiveNoteIdx] = useState(0);

  useEffect(() => {
    fetch(`/api/sections/${slug}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((json) => {
        setUser(json.user ?? null);
        setSection(json.section ?? null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#061128]">
        <Navbar user={user} />
        <div className="mx-auto max-w-6xl p-12">
          <div className="h-56 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
        </div>
      </div>
    );
  }

  if (!section) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#061128]">
        <Navbar user={user} />
        <div className="mx-auto max-w-3xl p-16 text-center">
          <h1 className="text-xl font-bold">Section not found</h1>
          <Link href="/" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
            ← Back to Roadmap
          </Link>
        </div>
      </div>
    );
  }

  const totalHours = section.modules.reduce((acc, m) => acc + m.estimatedHours, 0);
  const doneModules = section.modules.filter((m) => m.isCompleted).length;
  const bookColor = getCategoryBookColor(section.order);
  const bookTheme = BOOK_THEMES[bookColor];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} />

      {/* Clean Simple Section Header Matching Category Exercise Book */}
      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:text-[#0B132B] dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All Sections
              </Link>
              <span className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${bookTheme.pill}`}>
                {section.weeksLabel} • {section.track.stackBadge}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>{section.modules.length} Modules</span>
              <span>•</span>
              <span>{totalHours}h Study</span>
              <span>•</span>
              <span className={bookTheme.accentText}>
                {doneModules}/{section.modules.length} Done
              </span>
              {doneModules > 0 && (
                <button
                  onClick={() => setArcadeOpen(true)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition ${bookTheme.nextBtn}`}
                >
                  <Gamepad2 className="h-3.5 w-3.5" />
                  Arcade
                </button>
              )}
            </div>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {section.name}
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {section.goal}
          </p>

          {section.phaseMeta && (
            <details className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-[#0b1733]/70">
              <summary className={`cursor-pointer font-semibold select-none ${bookTheme.accentText}`}>
                Phase Guide & Qualification Checklist
              </summary>
              <div className="mt-3 grid gap-6 border-t border-slate-200/70 pt-3 dark:border-slate-800 md:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Letter to Yourself
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                    {section.phaseMeta.letterToYourself}
                  </p>
                  <p className="mt-2 text-slate-500 dark:text-slate-400">
                    <strong className="text-[#0B132B] dark:text-white">Share Your Work: </strong>
                    {section.phaseMeta.shareYourWork}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Qualification Checklist
                  </div>
                  <ul className="mt-1.5 space-y-1.5 text-slate-600 dark:text-slate-300">
                    {section.phaseMeta.qualificationChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${bookTheme.accentText}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          )}
        </div>
      </section>

      {/* Clean Exercise-Book Study Workspace */}
      <section className="w-full px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-12">
          {/* Section Notes as Horizontal Book Tabs Above Large Exercise Book */}
          {section.modules.length > 0 && (() => {
            const activeMod = section.modules[activeNoteIdx] ?? section.modules[0];
            return (
              <div className="space-y-5">
                {/* Book Tabs Row */}
                <div>
                  <div className={`mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${bookTheme.accentText}`}>
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Section Note Books ({section.modules.length})</span>
                  </div>
                  <div
                    style={{ perspective: "1200px" }}
                    className="flex gap-5 overflow-x-auto px-2 pt-3 pb-5"
                  >
                    {section.modules.map((m, idx) => {
                      const selected = idx === activeNoteIdx;
                      const coverPalettes = [
                        {
                          cover: "from-[#0F7F8E] via-[#0D6E7B] to-[#09535D]",
                          spine: "bg-[#073E46]",
                          badge: "bg-teal-200/20 text-teal-100 border-teal-200/30",
                          ring: "ring-[#0F7F8E]/50",
                        },
                        {
                          cover: "from-[#D95D24] via-[#C2410C] to-[#9A3412]",
                          spine: "bg-[#7C2D12]",
                          badge: "bg-orange-200/20 text-orange-100 border-orange-200/30",
                          ring: "ring-orange-500/50",
                        },
                        {
                          cover: "from-[#3B5BDB] via-[#2563EB] to-[#1D4ED8]",
                          spine: "bg-[#1E3A8A]",
                          badge: "bg-blue-200/20 text-blue-100 border-blue-200/30",
                          ring: "ring-blue-500/50",
                        },
                        {
                          cover: "from-[#7C3AED] via-[#6D28D9] to-[#5B21B6]",
                          spine: "bg-[#4C1D95]",
                          badge: "bg-violet-200/20 text-violet-100 border-violet-200/30",
                          ring: "ring-violet-500/50",
                        },
                        {
                          cover: "from-[#059669] via-[#047857] to-[#065F46]",
                          spine: "bg-[#064E3B]",
                          badge: "bg-emerald-200/20 text-emerald-100 border-emerald-200/30",
                          ring: "ring-emerald-500/50",
                        },
                        {
                          cover: "from-[#D97706] via-[#B45309] to-[#92400E]",
                          spine: "bg-[#78350F]",
                          badge: "bg-amber-200/20 text-amber-100 border-amber-200/30",
                          ring: "ring-amber-500/50",
                        },
                      ];
                      const coverPal = coverPalettes[idx % coverPalettes.length];

                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setActiveNoteIdx(idx)}
                          style={{ transformStyle: "preserve-3d" }}
                          className={`group relative h-44 w-36 shrink-0 text-left transition-all duration-300 focus:outline-none ${
                            selected
                              ? "-translate-y-2.5 scale-[1.04]"
                              : "hover:-translate-y-2"
                          }`}
                        >
                          {/* 3D Back Cover + Stacked Paper Pages Block */}
                          <span
                            aria-hidden="true"
                            className="absolute top-1.5 right-0 bottom-0 left-2 rounded-r-lg rounded-l-sm bg-slate-800/85 shadow-[8px_12px_22px_rgba(15,23,42,0.28)] dark:bg-black/80"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-1 right-0.5 bottom-1 left-2 rounded-r-md border-r border-b border-slate-300"
                            style={{
                              backgroundImage:
                                "repeating-linear-gradient(to right, #f8fafc 0px, #f8fafc 2px, #cbd5e1 3px)",
                            }}
                          />

                          {/* 3D Colored Hardcover Front */}
                          <span
                            className={`relative flex h-full w-[calc(100%-6px)] flex-col justify-between overflow-hidden rounded-r-lg rounded-l-[3px] bg-gradient-to-br p-3.5 pl-5 text-white shadow-[3px_4px_12px_rgba(15,23,42,0.25)] transition-transform duration-300 group-hover:[transform:rotateY(-14deg)] ${
                              coverPal.cover
                            } ${
                              selected
                                ? `ring-4 ${coverPal.ring} [transform:rotateY(-12deg)]`
                                : ""
                            }`}
                            style={{ transformOrigin: "left center" }}
                          >
                            {/* 3D Spine Binding & Crease */}
                            <span
                              aria-hidden="true"
                              className={`absolute inset-y-0 left-0 w-3.5 ${coverPal.spine}`}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-0 left-3.5 w-[2px] bg-white/25"
                            />
                            {/* Embossed Inner Cover Frame */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-2 left-5 rounded-sm border border-white/20"
                            />

                            {/* Bookmark Ribbon when Open */}
                            {selected && (
                              <span
                                aria-hidden="true"
                                className="absolute -top-0.5 right-3 h-5 w-2.5 rounded-b-xs bg-amber-300 shadow-xs"
                              />
                            )}

                            <div className="relative flex items-center justify-between gap-1">
                              <span
                                className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider ${coverPal.badge}`}
                              >
                                {m.code}
                              </span>
                              {m.isCompleted ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                              ) : !m.unlocked ? (
                                <Lock className="h-3 w-3 shrink-0 text-white/60" />
                              ) : null}
                            </div>

                            <div className="relative line-clamp-3 text-xs font-extrabold leading-snug text-white drop-shadow-xs">
                              {m.title}
                            </div>

                            <div className="relative flex items-center justify-between border-t border-white/15 pt-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white/80">
                              <span>{m.estimatedHours}h</span>
                              <span>{selected ? "Open" : "Read →"}</span>
                            </div>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Book Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-2xs dark:border-slate-800 dark:bg-[#0b1733]">
                  <div>
                    <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${bookTheme.accentText}`}>
                      {activeMod.code} • {activeMod.estimatedHours}H •{" "}
                      {activeMod.completedStages}/{activeMod.totalStages} STAGES
                    </span>
                    <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-[#0B132B] dark:text-white">
                      {activeMod.title}
                    </h2>
                  </div>

                  <Link
                    href={`/modules/${activeMod.slug}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white shadow-xs transition ${bookTheme.nextBtn}`}
                  >
                    Take Quiz &amp; Labs
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Full-Width Large Exercise Book */}
                <ExerciseBookReader
                  content={activeMod.tutorialMarkdown}
                  themeColor={bookColor}
                  topicTitle={activeMod.title}
                />
              </div>
            );
          })()}

          <div className="border-t border-slate-200/80 pt-10 dark:border-slate-800">
            <h2 className="mb-8 text-center text-2xl font-extrabold tracking-tight">
              Section <span className="text-blue-600 dark:text-blue-400">Module Path</span>
            </h2>
          <div className="mx-auto max-w-5xl space-y-6 pb-4">
            {section.modules.map((mod, idx) => {
              const isLeft = idx % 2 === 0;
              const tiltClass = isLeft ? "-rotate-[1.5deg]" : "rotate-[1.5deg]";
              const TopicIcon = getModuleIcon(mod.code);
              const palettes: Array<{
                inner: string;
                num: string;
                pinColor: PinColor;
                iconBase: string;
              }> = [
                {
                  inner: "bg-[#FFF1EA] dark:bg-orange-950/30",
                  num: "text-[#EA580C] dark:text-orange-400",
                  pinColor: "orange",
                  iconBase: "bg-white/80 text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white",
                },
                {
                  inner: "bg-[#EAF1FF] dark:bg-blue-950/35",
                  num: "text-[#2563EB] dark:text-blue-400",
                  pinColor: "blue",
                  iconBase: "bg-white/80 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white",
                },
                {
                  inner: "bg-[#F3EAFF] dark:bg-violet-950/30",
                  num: "text-[#7C3AED] dark:text-violet-400",
                  pinColor: "purple",
                  iconBase: "bg-white/80 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white",
                },
              ];
              const pal = palettes[idx % palettes.length];

              return (
                <div key={mod.id} className="relative">
                  {idx < section.modules.length - 1 && (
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
                    href={`/modules/${mod.slug}`}
                    className={`group relative block rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-800 dark:bg-[#0b1733] md:w-[48%] ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    } ${tiltClass}`}
                  >
                    <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                      <PushPin color={pal.pinColor} />
                    </span>

                    <div className={`relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-xl p-6 sm:p-7 ${pal.inner}`}>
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
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <span>{mod.code}</span>
                            <span>•</span>
                            <span>{mod.estimatedHours}H</span>
                            {mod.isCompleted ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            ) : !mod.unlocked ? (
                              <Lock className="h-3.5 w-3.5 text-slate-400" />
                            ) : null}
                          </div>
                        </div>

                        <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-[#0B132B] dark:text-white">
                          {mod.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {mod.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B132B] transition group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-blue-400">
                          <span className="-rotate-12 inline-block text-xl leading-none" aria-hidden="true">♞</span>
                          {mod.completedStages}/{mod.totalStages} stages • Open workspace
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
          </div>

          {section.phaseMeta && (
            <div className="grid gap-8 pt-6 md:grid-cols-2">
              <div className="relative rounded-sm border border-slate-100 bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-[#0b1733]">
                <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 bg-blue-600/25" />
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
                  Letter to Yourself & Share Your Work
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {section.phaseMeta.letterToYourself}
                </p>
                <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <strong className="text-[#0B132B] dark:text-white">Share Your Work: </strong>
                  {section.phaseMeta.shareYourWork}
                </div>
              </div>

              <div className="relative rounded-sm border border-slate-100 bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-[#0b1733]">
                <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-1 bg-blue-600/25" />
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
                  Phase Qualification Checklist
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {section.phaseMeta.qualificationChecklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>
      <CompletionArcade
        open={arcadeOpen}
        onClose={() => setArcadeOpen(false)}
        unlockReason={`Unlocked in ${section.name} (${doneModules} module${doneModules === 1 ? "" : "s"} completed).`}
      />
    </div>
  );
}

