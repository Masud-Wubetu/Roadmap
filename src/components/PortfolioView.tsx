"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Rocket,
  Share2,
} from "lucide-react";
import { Navbar, type NavUser } from "@/components/Navbar";
import { NOTE_CARD_PALETTES, PushPin } from "@/components/PushPin";

interface ProfileData {
  username: string;
  name: string;
  githubUsername: string | null;
  bio: string | null;
  activeTrack: { name: string; stackBadge: string } | null;
  streak: { currentStreak: number; longestStreak: number } | null;
  projectSubmissions: Array<{
    id: string;
    repoUrl: string;
    liveUrl: string;
    architectureNotes: string;
    status: string;
    module: {
      code: string;
      title: string;
      slug: string;
      isCapstone: boolean;
      tier: { name: string };
    };
  }>;
  progress: Array<{
    moduleId: string;
    commitmentProofUrl: string | null;
    passedViaTestOut: boolean;
  }>;
}

export function PortfolioView({ username }: { username: string }) {
  const [user, setUser] = useState<NavUser | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch(`/api/portfolio/${username}`).then((r) => r.json()),
    ])
      .then(([me, prof]) => {
        setUser(me.user ?? null);
        setProfile(prof.profile ?? null);
      })
      .finally(() => setLoading(false));
  }, [username]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} />

      {loading ? (
        <div className="mx-auto max-w-6xl p-12">
          <div className="h-64 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
        </div>
      ) : !profile ? (
        <div className="mx-auto max-w-3xl p-16 text-center">
          <h1 className="text-lg font-bold">Developer profile not found</h1>
          <Link href="/" className="mt-3 inline-block text-xs text-blue-600 underline">
            Back to Roadmap
          </Link>
        </div>
      ) : (
        <>
          {/* Clean Unified Header */}
          <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
                    Verified Proof-of-Work Portfolio
                  </p>
                  <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {profile.name}{" "}
                    <span className="font-mono text-lg font-semibold text-[#0F7F8E] dark:text-teal-400">
                      @{profile.username}
                    </span>
                  </h1>
                  {profile.bio && (
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {profile.bio}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {profile.activeTrack && (
                    <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-200">
                      Track: {profile.activeTrack.stackBadge}
                    </span>
                  )}
                  {profile.githubUsername && (
                    <a
                      href={`https://github.com/${profile.githubUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-[#0b1733] dark:text-slate-200"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      {profile.githubUsername}
                    </a>
                  )}
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0F7F8E] px-3.5 py-1.5 text-xs font-semibold text-[#0F7F8E] transition hover:bg-[#0F7F8E] hover:text-white dark:border-teal-400 dark:text-teal-400"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    {copied ? "Copied!" : "Share"}
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/70 pt-4 text-xs font-semibold text-slate-500 dark:border-slate-800/70 dark:text-slate-400">
                <span>
                  <strong className="text-base font-extrabold text-[#0B132B] dark:text-white">
                    {profile.projectSubmissions.length}
                  </strong>{" "}
                  Deployed Projects
                </span>
                <span>•</span>
                <span>
                  <strong className="text-base font-extrabold text-[#0B132B] dark:text-white">
                    {profile.progress.filter((p) => Boolean(p.commitmentProofUrl)).length}
                  </strong>{" "}
                  Commit Proofs
                </span>
                <span>•</span>
                <span>
                  <strong className="text-base font-extrabold text-[#0F7F8E] dark:text-teal-400">
                    {profile.streak?.longestStreak ?? 0}d
                  </strong>{" "}
                  Longest Streak
                </span>
              </div>
            </div>
          </section>

          {/* Exercise-Book Canvas with PushPin Project Cards */}
          <section className="bg-exercise-book w-full px-4 py-12 sm:px-6">
            <div className="mx-auto max-w-6xl space-y-8">
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Shipped <span className="font-hand text-[#0F7F8E] dark:text-teal-400">Projects</span>
              </h2>

              {profile.projectSubmissions.length === 0 ? (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center text-sm text-slate-500 shadow-xs dark:border-slate-800 dark:bg-[#0b1733]">
                  No projects deployed yet. Complete Stage 4 of any module to publish it here.
                </div>
              ) : (
                <div className="grid gap-8 pt-2 md:grid-cols-2">
                  {profile.projectSubmissions.map((sub, idx) => {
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

                        <div className={`relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                          >
                            ♞
                          </span>

                        <div>
                          <div className="flex items-center justify-between">
                            <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${pal.num}`}>
                              {sub.module.code} &nbsp;•&nbsp; {sub.status}
                            </span>
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          </div>

                          <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0B132B] dark:text-white">
                            {sub.module.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{sub.module.tier.name}</p>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {sub.architectureNotes}
                          </p>
                        </div>

                        <div className="mt-8 flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs font-semibold">
                            <a
                              href={sub.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-[#0F7F8E] hover:underline dark:text-teal-400"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live App
                            </a>
                            <a
                              href={sub.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0F7F8E] dark:text-slate-300"
                            >
                              <GitBranch className="h-3.5 w-3.5" />
                              Source Code
                            </a>
                          </div>

                          <span className={`flex h-12 w-12 items-center justify-center rounded-full shadow-xs transition-all duration-500 ease-in-out group-hover:rotate-[360deg] dark:bg-slate-900 ${pal.iconBase}`}>
                            <Rocket className="h-6 w-6" />
                          </span>
                        </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
