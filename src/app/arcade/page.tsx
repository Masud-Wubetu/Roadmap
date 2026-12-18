"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Gamepad2, Sparkles, Trophy } from "lucide-react";
import { Navbar, type NavUser } from "@/components/Navbar";
import { NOTE_CARD_PALETTES, PushPin } from "@/components/PushPin";
import { CompletionArcade } from "@/components/CompletionArcade";

export default function ArcadePage() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [arcadeOpen, setArcadeOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setUser(j.user ?? null))
      .catch(() => {});
  }, []);

  const games = [
    {
      num: "01",
      tag: "Memory & Speed",
      title: "Engineering Recall Sprint",
      desc: "Test your reflexes and pattern recognition after finishing a tough module gate.",
      icon: Gamepad2,
    },
    {
      num: "02",
      tag: "Logic & Strategy",
      title: "Builder Break Arcade",
      desc: "Take a quick mental reset between coding drills and keep your daily streak alive.",
      icon: Sparkles,
    },
    {
      num: "03",
      tag: "Mastery Reward",
      title: "Stage Completion Bonus",
      desc: "Earn arcade access automatically whenever you pass a Tutorial Quiz or Ship a Project.",
      icon: Trophy,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} />

      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
                Earned Mastery Break
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Reward{" "}
                <span className="font-hand text-[#0F7F8E] dark:text-teal-400">
                  Arcade
                </span>
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Play interactive mini-games unlocked by shipping real code, passing
                conceptual gates, and completing bootcamp modules.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setArcadeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F7F8E] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0C6A77]"
            >
              <Gamepad2 className="h-4 w-4" />
              Launch Arcade Now
            </button>
          </div>
        </div>
      </section>

      <main className="bg-exercise-book w-full px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="grid gap-7 pt-2 md:grid-cols-3">
            {games.map((g, idx) => {
              const pal = NOTE_CARD_PALETTES[idx % NOTE_CARD_PALETTES.length];
              const Icon = g.icon;
              const tiltClass = idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";
              return (
                <button
                  key={g.num}
                  type="button"
                  onClick={() => setArcadeOpen(true)}
                  className={`group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 text-left shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-slate-700/70 dark:bg-[#111c33] ${tiltClass}`}
                >
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <PushPin color={pal.pinColor} />
                  </span>
                  <div className={`relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                    >
                      ♞
                    </span>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xl font-extrabold italic ${pal.num}`}>
                          {g.num}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {g.tag}
                        </span>
                      </div>
                      <h2 className="mt-3 text-lg font-extrabold text-[#0B132B] dark:text-white">
                        {g.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {g.desc}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] group-hover:text-[#0F7F8E] dark:text-slate-200">
                        Play Game <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${pal.iconBase}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F7F8E] hover:underline dark:text-teal-400"
            >
              Back to Curriculum Roadmap <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <CompletionArcade
        open={arcadeOpen}
        onClose={() => setArcadeOpen(false)}
        unlockReason="Reward Arcade — Keep building and shipping!"
      />
    </div>
  );
}

