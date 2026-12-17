"use client";

import React, { useEffect, useState } from "react";
import {
  Bug,
  Gamepad2,
  Grid2x2,
  Keyboard,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

interface CompletionArcadeProps {
  open: boolean;
  onClose: () => void;
  unlockReason?: string;
}

type GameTab = "bugs" | "memory" | "typing";

const BUG_TYPES = ["🐛", "⚠️", "💥", "🔥"];

function BugSquasherGame() {
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [bugIcon, setBugIcon] = useState("🐛");
  const [best, setBest] = useState(0);

  useEffect(() => {
    const saved = Number(localStorage.getItem("shiploop_best_bugs") || "0");
    if (!Number.isNaN(saved)) setBest(saved);
  }, []);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setActiveCell(null);
      if (score > best) {
        setBest(score);
        localStorage.setItem("shiploop_best_bugs", String(score));
      }
      return;
    }

    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [running, timeLeft, score, best]);

  useEffect(() => {
    if (!running) return;
    const spawn = setInterval(() => {
      setActiveCell(Math.floor(Math.random() * 9));
      setBugIcon(BUG_TYPES[Math.floor(Math.random() * BUG_TYPES.length)]);
    }, 650);
    return () => clearInterval(spawn);
  }, [running]);

  const start = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(20);
    setRunning(true);
    setActiveCell(Math.floor(Math.random() * 9));
  };

  const handleCellClick = (idx: number) => {
    if (!running) return;
    if (idx === activeCell) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((s) => s + 10 + Math.min(nextCombo, 5) * 2);
      setActiveCell(null);
    } else {
      setCombo(0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#E9EFF6] p-3.5 text-xs font-semibold dark:bg-[#050d1f]">
        <span>Score: <strong className="text-blue-600">{score}</strong></span>
        <span>Combo: <strong className="text-emerald-600">x{Math.max(1, combo)}</strong></span>
        <span>Time: <strong className={timeLeft <= 5 && running ? "text-rose-500" : ""}>{timeLeft}s</strong></span>
        <span>Best: <strong>{best}</strong></span>
      </div>

      <div className="mx-auto grid max-w-[300px] grid-cols-3 gap-3">
        {Array.from({ length: 9 }, (_, idx) => {
          const isBug = activeCell === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              className={`flex h-20 items-center justify-center rounded-xl border text-2xl transition active:scale-95 ${
                isBug
                  ? "border-blue-600 bg-blue-50 shadow-sm dark:border-blue-500 dark:bg-blue-950/60"
                  : "border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/50"
              }`}
            >
              {isBug ? bugIcon : <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />}
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={start}
          className="rounded-full bg-blue-600 px-6 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
          {running ? "Restart Round" : score > 0 ? "Play Again" : "Start 20s Bug Squash"}
        </button>
      </div>
    </div>
  );
}

const CARD_SYMBOLS = ["CPU", "SQL", "API", "GIT", "TLS", "AI"];

function MemoryMatchGame() {
  const [cards, setCards] = useState<Array<{ id: number; label: string; matched: boolean }>>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const reset = () => {
    const deck = [...CARD_SYMBOLS, ...CARD_SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((label, id) => ({ id, label, matched: false }));
    setCards(deck);
    setFlipped([]);
    setMoves(0);
    setLocked(false);
  };

  useEffect(() => {
    reset();
  }, []);

  const handleFlip = (idx: number) => {
    if (locked || flipped.includes(idx) || cards[idx]?.matched) return;
    const next = [...flipped, idx];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [a, b] = next;
      if (cards[a].label === cards[b].label) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
          );
          setFlipped([]);
          setLocked(false);
        }, 250);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  const allMatched = cards.length > 0 && cards.every((c) => c.matched);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl bg-[#E9EFF6] p-3.5 text-xs font-semibold dark:bg-[#050d1f]">
        <span>Moves: <strong className="text-blue-600">{moves}</strong></span>
        <span>
          Matched:{" "}
          <strong>
            {cards.filter((c) => c.matched).length / 2}/{CARD_SYMBOLS.length}
          </strong>
        </span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Shuffle
        </button>
      </div>

      {allMatched && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
          <Trophy className="h-4 w-4" />
          All pairs matched in {moves} moves!
        </div>
      )}

      <div className="grid grid-cols-4 gap-3">
        {cards.map((card, idx) => {
          const isUp = flipped.includes(idx) || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(idx)}
              className={`flex h-16 items-center justify-center rounded-sm border font-mono text-xs font-bold transition ${
                card.matched
                  ? "border-emerald-400 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : isUp
                  ? "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200"
                  : "border-slate-200 bg-white text-slate-300 shadow-xs hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900"
              }`}
            >
              {isUp ? card.label : "?"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const SNIPPETS = [
  "SELECT id, email FROM users WHERE active = true ORDER BY created_at DESC;",
  "docker compose up --build -d && npx prisma migrate deploy",
  "const res = await fetch('/api/roadmap', { signal: controller.signal });",
  "git checkout -b feat/idempotency-key && git push -u origin HEAD",
];

function TerminalSprintGame() {
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);

  const target = SNIPPETS[snippetIdx];

  const handleChange = (val: string) => {
    if (!startedAt && val.length > 0) {
      setStartedAt(Date.now());
    }
    setTyped(val);

    if (val === target && startedAt) {
      const minutes = Math.max((Date.now() - startedAt) / 60000, 0.02);
      const words = target.length / 5;
      setWpm(Math.round(words / minutes));
    }
  };

  const nextSnippet = () => {
    setSnippetIdx((i) => (i + 1) % SNIPPETS.length);
    setTyped("");
    setStartedAt(null);
    setWpm(null);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-[#061128] p-4 font-mono text-xs leading-relaxed text-slate-300">
        {target.split("").map((ch, idx) => {
          const typedChar = typed[idx];
          const color =
            typedChar === undefined
              ? "text-slate-400"
              : typedChar === ch
              ? "text-emerald-400"
              : "bg-rose-500/30 text-rose-300";
          return (
            <span key={idx} className={color}>
              {ch}
            </span>
          );
        })}
      </div>

      <input
        value={typed}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Start typing the command above..."
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
      />

      <div className="flex items-center justify-between">
        {wpm !== null ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
            <Trophy className="h-4 w-4" />
            Completed at {wpm} WPM!
          </span>
        ) : (
          <span className="text-xs text-slate-500">
            Accuracy:{" "}
            {typed.length === 0
              ? "100%"
              : `${Math.round(
                  (typed.split("").filter((c, i) => c === target[i]).length / typed.length) *
                    100
                )}%`}
          </span>
        )}
        <button
          type="button"
          onClick={nextSnippet}
          className="rounded-full border border-blue-600 px-4 py-1.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
        >
          Next Snippet
        </button>
      </div>
    </div>
  );
}

export function CompletionArcade({ open, onClose, unlockReason }: CompletionArcadeProps) {
  const [tab, setTab] = useState<GameTab>("bugs");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-xl rounded-sm border border-slate-200 bg-white p-7 shadow-2xl dark:border-slate-800 dark:bg-[#0b1733]">
        <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-1 bg-blue-600/25" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Sparkles className="h-3.5 w-3.5" />
              Reward Break Unlocked
            </div>
            <h2 className="mt-1 flex items-center gap-2 text-xl font-extrabold">
              <Gamepad2 className="h-5 w-5 text-blue-600" />
              Builder Arcade
            </h2>
            {unlockReason && (
              <p className="mt-0.5 text-xs text-slate-500">{unlockReason}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close arcade"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Game Switcher */}
        <div className="my-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("bugs")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === "bugs"
                ? "bg-blue-600 text-white"
                : "border border-slate-200 text-slate-600 hover:border-blue-400 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            <Bug className="h-3.5 w-3.5" />
            Bug Squasher
          </button>
          <button
            type="button"
            onClick={() => setTab("memory")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === "memory"
                ? "bg-blue-600 text-white"
                : "border border-slate-200 text-slate-600 hover:border-blue-400 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            <Grid2x2 className="h-3.5 w-3.5" />
            CS Memory Match
          </button>
          <button
            type="button"
            onClick={() => setTab("typing")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === "typing"
                ? "bg-blue-600 text-white"
                : "border border-slate-200 text-slate-600 hover:border-blue-400 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" />
            Terminal Sprint
          </button>
        </div>

        {tab === "bugs" ? (
          <BugSquasherGame />
        ) : tab === "memory" ? (
          <MemoryMatchGame />
        ) : (
          <TerminalSprintGame />
        )}
      </div>
    </div>
  );
}

