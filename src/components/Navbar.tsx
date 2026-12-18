"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Brain,
  ChevronDown,
  Flame,
  Gamepad2,
  GitBranch,
  Layers,
  LogOut,
  Moon,
  Rocket,
  Sun,
  Trophy,
  Users,
} from "lucide-react";

export interface NavUser {
  id: string;
  email: string;
  username: string;
  name: string;
  githubUsername?: string | null;
  avatarUrl?: string | null;
}

interface NavbarProps {
  user: NavUser | null;
  streak?: { currentStreak: number; freezesRemaining: number } | null;
  onAuthChange?: () => void;
}

export function Navbar({ user, streak, onAuthChange }: NavbarProps) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [githubUsername, setGithubUsername] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [openMenu, setOpenMenu] = useState<"learn" | "compete" | null>(null);
  const navMenuRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const handleMenuEnter = (menu: "learn" | "compete") => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  };

  const handleMenuLeave = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (navMenuRef.current && !navMenuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    const saved = localStorage.getItem("shiploop_theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);

    const params = new URLSearchParams(window.location.search);
    const authErr = params.get("authError");
    if (authErr) {
      setAuthOpen(true);
      if (authErr === "github_not_configured") {
        setError(
          "GitHub OAuth is not configured yet. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to .env (callback: /api/auth/github/callback)."
        );
      } else {
        setError("GitHub sign-in could not be completed. Please try again.");
      }
      params.delete("authError");
      const cleanUrl = `${window.location.pathname}${
        params.toString() ? `?${params.toString()}` : ""
      }`;
      window.history.replaceState({}, "", cleanUrl);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("shiploop_theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const payload =
        mode === "login"
          ? { email, password }
          : { email, password, name, username, githubUsername };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed");
      } else {
        setAuthOpen(false);
        onAuthChange?.();
        window.location.reload();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    onAuthChange?.();
    window.location.reload();
  };

  const learnItems = [
    {
      href: "/",
      title: "Learning Path",
      desc: "Guided route through CS Core, Frontend, Backend, DevOps & AI",
      icon: GitBranch,
      hoverBg: "hover:bg-[#FFF1EA] dark:hover:bg-orange-950/45",
      hoverIcon: "group-hover:bg-[#EA580C] group-hover:text-white",
      hoverTitle: "group-hover:text-[#EA580C] dark:group-hover:text-orange-400",
    },
    {
      href: "/sections/phase-1-foundations",
      title: "Exercise Book Notes",
      desc: "GeeksforGeeks study notes with 3D page-turn reader",
      icon: BookOpen,
      hoverBg: "hover:bg-[#EAF1FF] dark:hover:bg-blue-950/50",
      hoverIcon: "group-hover:bg-[#2563EB] group-hover:text-white",
      hoverTitle: "group-hover:text-[#2563EB] dark:group-hover:text-blue-400",
    },
    {
      href: "/sections/phase-2-html-css",
      title: "Labs & Micro-Tasks",
      desc: "Hands-on coding drills and gated conceptual quizzes",
      icon: Layers,
      hoverBg: "hover:bg-[#F3EAFF] dark:hover:bg-violet-950/45",
      hoverIcon: "group-hover:bg-[#7C3AED] group-hover:text-white",
      hoverTitle: "group-hover:text-[#7C3AED] dark:group-hover:text-violet-400",
    },
    {
      href: user ? `/portfolio/${user.username}` : "/leaderboard",
      title: "Shipped Projects",
      desc: "End-to-end capstones, live apps, and architecture notes",
      icon: Rocket,
      hoverBg: "hover:bg-[#FFF1EA] dark:hover:bg-orange-950/45",
      hoverIcon: "group-hover:bg-[#EA580C] group-hover:text-white",
      hoverTitle: "group-hover:text-[#EA580C] dark:group-hover:text-orange-400",
    },
    {
      href: "/",
      title: "Spaced Repetition",
      desc: "Recall queue for missed quiz topics and weak spots",
      icon: Brain,
      hoverBg: "hover:bg-[#EAF1FF] dark:hover:bg-blue-950/50",
      hoverIcon: "group-hover:bg-[#2563EB] group-hover:text-white",
      hoverTitle: "group-hover:text-[#2563EB] dark:group-hover:text-blue-400",
    },
    {
      href: "/interview-prep",
      title: "Interview Prep",
      desc: "Company loops, round tutorials, and trade-off Q&A",
      icon: Flame,
      badge: "NEW",
      hoverBg: "hover:bg-[#F3EAFF] dark:hover:bg-violet-950/45",
      hoverIcon: "group-hover:bg-[#7C3AED] group-hover:text-white",
      hoverTitle: "group-hover:text-[#7C3AED] dark:group-hover:text-violet-400",
    },
  ];

  const competeItems = [
    {
      href: "/leaderboard",
      title: "Leaderboard",
      desc: "Where you stand globally by XP, shipped apps & streaks",
      icon: Trophy,
      hoverBg: "hover:bg-[#FFF1EA] dark:hover:bg-orange-950/45",
      hoverIcon: "group-hover:bg-[#EA580C] group-hover:text-white",
      hoverTitle: "group-hover:text-[#EA580C] dark:group-hover:text-orange-400",
    },
    {
      href: "/reviews",
      title: "Peer PR Reviews",
      desc: "Review fellow builders' code on readability & security",
      icon: Users,
      hoverBg: "hover:bg-[#EAF1FF] dark:hover:bg-blue-950/50",
      hoverIcon: "group-hover:bg-[#2563EB] group-hover:text-white",
      hoverTitle: "group-hover:text-[#2563EB] dark:group-hover:text-blue-400",
    },
    {
      href: "/leaderboard",
      title: "Streak Board",
      desc: "Track your 14-day coding consistency & freezes",
      icon: Flame,
      hoverBg: "hover:bg-[#F3EAFF] dark:hover:bg-violet-950/45",
      hoverIcon: "group-hover:bg-[#7C3AED] group-hover:text-white",
      hoverTitle: "group-hover:text-[#7C3AED] dark:group-hover:text-violet-400",
    },
    {
      href: "/arcade",
      title: "Reward Arcade",
      desc: "Unlock mini-games after completing gated module stages",
      icon: Gamepad2,
      hoverBg: "hover:bg-[#FFF1EA] dark:hover:bg-orange-950/45",
      hoverIcon: "group-hover:bg-[#EA580C] group-hover:text-white",
      hoverTitle: "group-hover:text-[#EA580C] dark:group-hover:text-orange-400",
    },
  ];

  const learnActive =
    pathname === "/" ||
    pathname.startsWith("/sections") ||
    pathname.startsWith("/modules");
  const competeActive =
    pathname.startsWith("/leaderboard") || pathname.startsWith("/reviews");

  const directLinks = [
    {
      href: "/interview-prep",
      label: "Interview Prep",
      active: pathname.startsWith("/interview-prep"),
    },
    {
      href: "/discuss",
      label: "Discuss",
      active: pathname.startsWith("/discuss"),
    },
    {
      href: user ? `/portfolio/${user.username}` : "/leaderboard",
      label: "Portfolio",
      active: pathname.startsWith("/portfolio"),
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1120]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0B132B] dark:text-white"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#faf9f5] p-1 shadow-xs ring-1 ring-teal-600/20 dark:bg-slate-900 dark:ring-teal-500/30">
              <svg
                viewBox="0 0 100 120"
                fill="none"
                aria-hidden="true"
                className="h-9 w-9"
              >
                <path d="M50 4C43 13 43 24 50 31C57 24 57 13 50 4Z" fill="#0F7F8E" />
                <path d="M29 17C32 27 40 32 47 31C46 23 39 17 29 17Z" fill="#0F7F8E" />
                <path d="M71 17C61 17 54 23 53 31C60 32 68 27 71 17Z" fill="#0F7F8E" />
                <rect x="24" y="34" width="52" height="80" rx="8" fill="#0F7F8E" />
                <rect x="44" y="39" width="12" height="2.6" rx="1.3" fill="#FFFFFF" />
                <rect x="30" y="45" width="40" height="54" rx="2.5" fill="#FFFFFF" />
                <circle cx="50" cy="106.5" r="3.8" fill="#FFFFFF" />
                <path
                  d="M41.5 64L34.5 72L41.5 80"
                  stroke="#0F7F8E"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M58.5 64L65.5 72L58.5 80"
                  stroke="#0F7F8E"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M53.5 61L46.5 83"
                  stroke="#0F7F8E"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-extrabold tracking-tight text-[#0F7F8E] dark:text-teal-400 sm:text-base">
                5K MUSLIM BOOTCAMP
              </span>
              <span className="mt-1 hidden font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 sm:inline">
                Full Stack for Beginners
              </span>
            </div>
          </Link>

          {/* Centered Navigation with Learn & Compete Hover Dropdowns */}
          <nav
            ref={navMenuRef}
            className="relative hidden items-center gap-2 lg:flex"
          >
            {/* Learn Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMenuEnter("learn")}
              onMouseLeave={handleMenuLeave}
            >
              <button
                type="button"
                aria-expanded={openMenu === "learn"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  learnActive || openMenu === "learn"
                    ? "bg-[#0F7F8E] text-white shadow-xs"
                    : "border border-slate-200/80 bg-white text-slate-600 hover:border-[#0F7F8E] hover:text-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-300"
                }`}
              >
                <span>Learn</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === "learn" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "learn" && (
                <div className="absolute top-full left-0 z-50 w-[520px] max-w-[92vw] pt-2">
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,0.14)] dark:border-slate-800 dark:bg-[#0b1733] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                    <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
                      {learnItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className={`group flex items-start gap-3 rounded-xl p-2.5 transition ${item.hoverBg}`}
                          >
                            <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition dark:bg-slate-800 dark:text-slate-300 ${item.hoverIcon}`}>
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className={`flex items-center gap-2 text-sm font-bold text-[#0B132B] transition-colors dark:text-white ${item.hoverTitle}`}>
                                <span>{item.title}</span>
                                {"badge" in item && item.badge && (
                                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Pill: Interview Prep */}
            <Link
              href={directLinks[0].href}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                directLinks[0].active
                  ? "bg-[#0F7F8E] text-white shadow-xs"
                  : "border border-slate-200/80 bg-white text-slate-600 hover:border-[#0F7F8E] hover:text-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-300"
              }`}
            >
              {directLinks[0].label}
            </Link>

            {/* Compete Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMenuEnter("compete")}
              onMouseLeave={handleMenuLeave}
            >
              <button
                type="button"
                aria-expanded={openMenu === "compete"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  competeActive || openMenu === "compete"
                    ? "bg-[#0F7F8E] text-white shadow-xs"
                    : "border border-slate-200/80 bg-white text-slate-600 hover:border-[#0F7F8E] hover:text-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-300"
                }`}
              >
                <span>Compete</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === "compete" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "compete" && (
                <div className="absolute top-full left-0 z-50 w-[480px] max-w-[92vw] pt-2">
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,0.14)] dark:border-slate-800 dark:bg-[#0b1733] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                    <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
                      {competeItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className={`group flex items-start gap-3 rounded-xl p-2.5 transition ${item.hoverBg}`}
                          >
                            <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition dark:bg-slate-800 dark:text-slate-300 ${item.hoverIcon}`}>
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className={`text-sm font-bold text-[#0B132B] transition-colors dark:text-white ${item.hoverTitle}`}>
                                {item.title}
                              </div>
                              <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Pills: Discuss & Portfolio */}
            {directLinks.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  item.active
                    ? "bg-[#0F7F8E] text-white shadow-xs"
                    : "border border-slate-200/80 bg-white text-slate-600 hover:border-[#0F7F8E] hover:text-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {streak && (
              <Link
                href="/leaderboard"
                title={`Active streak: ${streak.currentStreak} days (${streak.freezesRemaining} freezes remaining)`}
                className="inline-flex items-center gap-1 rounded-full border border-orange-200/80 bg-orange-50/80 px-3 py-1 text-xs font-extrabold text-orange-600 transition hover:bg-orange-100 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-400"
              >
                <Flame className="h-3.5 w-3.5" />
                {streak.currentStreak}d
              </Link>
            )}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href={`/portfolio/${user.username}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F7F8E] px-4 py-1 text-xs font-semibold text-[#0F7F8E] transition hover:bg-[#0F7F8E] hover:text-white dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-500 dark:hover:text-white"
                >
                  {user.avatarUrl && (
                    <img
                      src={user.avatarUrl}
                      alt={user.username}
                      className="h-5 w-5 rounded-full object-cover"
                    />
                  )}
                  @{user.username}
                </Link>
                <button
                  onClick={handleLogout}
                  title="Sign out"
                  className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setMode("login");
                    setError("");
                    setAuthOpen(true);
                  }}
                  className="rounded-full border border-[#0F7F8E] px-4 py-1.5 text-xs font-semibold text-[#0F7F8E] transition hover:bg-[#0F7F8E] hover:text-white dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-500 dark:hover:text-white"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setMode("signup");
                    setError("");
                    setAuthOpen(true);
                  }}
                  className="rounded-full bg-[#0F7F8E] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0C6A77]"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {authOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0b1733]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">
                {mode === "login" ? "Sign in to 5K Muslim Bootcamp" : "Create Account"}
              </h2>
              <button
                onClick={() => setAuthOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>

            <a
              href="/api/auth/github"
              className="mb-4 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B132B] py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800 dark:bg-white dark:text-[#0B132B] dark:hover:bg-slate-200"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              Continue with GitHub
            </a>

            <div className="mb-3 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                or email
              </span>
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === "signup" && (
                <>
                  <input
                    required
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-transparent px-3.5 py-2 text-sm dark:border-slate-700"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-transparent px-3.5 py-2 text-sm dark:border-slate-700"
                    />
                    <input
                      placeholder="GitHub handle"
                      value={githubUsername}
                      onChange={(e) => setGithubUsername(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-transparent px-3.5 py-2 text-sm dark:border-slate-700"
                    />
                  </div>
                </>
              )}
              <input
                required
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-transparent px-3.5 py-2 text-sm dark:border-slate-700"
              />
              <input
                required
                type="password"
                placeholder="Password (6+ chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-transparent px-3.5 py-2 text-sm dark:border-slate-700"
              />

              {error && <p className="text-xs text-rose-500">{error}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-full bg-[#0F7F8E] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0C6A77] disabled:opacity-50"
              >
                {busy ? "Working..." : mode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-slate-500">
              {mode === "login" ? "New here?" : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setError("");
                }}
                className="font-semibold text-[#0F7F8E] hover:underline dark:text-teal-400"
              >
                {mode === "login" ? "Create account" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
