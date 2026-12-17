"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Moon, Sun, Terminal } from "lucide-react";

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

export function Navbar({ user, onAuthChange }: NavbarProps) {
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

  const handleDemoLogin = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "demo@roadmap.dev",
          password: "password123",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Demo login failed");
      } else {
        setAuthOpen(false);
        onAuthChange?.();
        window.location.reload();
      }
    } finally {
      setBusy(false);
    }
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

  const navLinks = [
    {
      href: "/",
      label: "Roadmap",
      active: pathname === "/" || pathname.startsWith("/sections") || pathname.startsWith("/modules"),
    },
    {
      href: "/reviews",
      label: "Peer Reviews",
      active: pathname.startsWith("/reviews"),
    },
    {
      href: `/portfolio/${user?.username ?? "demobuilder"}`,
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

          {/* Centered Minimal Navigation */}
          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition ${
                  item.active
                    ? "text-[#0F7F8E] dark:text-teal-400"
                    : "text-slate-500 hover:text-[#0B132B] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {item.label}
                {item.active && (
                  <span className="absolute right-0 -bottom-1 left-0 h-0.5 rounded-full bg-[#0F7F8E] dark:bg-teal-400" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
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
              <div className="flex items-center gap-3">
                <button
                  onClick={handleDemoLogin}
                  disabled={busy}
                  className="hidden text-xs font-medium text-slate-500 transition hover:text-[#0F7F8E] dark:text-slate-400 sm:inline-block"
                >
                  Demo
                </button>
                <button
                  onClick={() => setAuthOpen(true)}
                  className="rounded-full border border-[#0F7F8E] px-5 py-1.5 text-xs font-semibold text-[#0F7F8E] transition hover:bg-[#0F7F8E] hover:text-white dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-500 dark:hover:text-white"
                >
                  Sign In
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
              className="mb-2.5 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B132B] py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800 dark:bg-white dark:text-[#0B132B] dark:hover:bg-slate-200"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              Continue with GitHub
            </a>

            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={busy}
              className="mb-4 w-full rounded-full border border-[#0F7F8E]/30 bg-teal-50 py-2 text-xs font-semibold text-[#0F7F8E] transition hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-300"
            >
              One-Click Demo Builder (demo@roadmap.dev)
            </button>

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
