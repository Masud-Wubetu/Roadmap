"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import { getTutorialLinks } from "@/lib/tutorial-links";
import { MarkdownView } from "./MarkdownView";

function splitIntoExercisePages(markdown: string): string[] {
  const sections = markdown
    .split(/\n(?=###\s)/g)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sections.length <= 1) {
    return [markdown];
  }

  const pages: string[] = [];
  if (sections[0].startsWith("## ") && !sections[0].includes("### ")) {
    pages.push(`${sections[0]}\n\n${sections[1]}`);
    for (let i = 2; i < sections.length; i++) {
      pages.push(sections[i]);
    }
  } else {
    pages.push(...sections);
  }

  return pages.length > 0 ? pages : [markdown];
}

export type BookThemeColor = "orange" | "blue" | "purple";

export function getCategoryBookColor(tierOrder?: number): BookThemeColor {
  const idx = Math.max((tierOrder ?? 1) - 1, 0) % 3;
  if (idx === 0) return "orange";
  if (idx === 1) return "blue";
  return "purple";
}

export const BOOK_THEMES: Record<
  BookThemeColor,
  {
    surface: string;
    frame: string;
    leafBorder: string;
    divider: string;
    accentText: string;
    dotActive: string;
    nextBtn: string;
    prevBtnHover: string;
    pill: string;
    tabActive: string;
  }
> = {
  orange: {
    surface: "bg-exercise-book bg-exercise-book--orange",
    frame:
      "border-orange-200/90 shadow-[6px_6px_0_#ffedd5,12px_12px_0_#fed7aa,16px_20px_38px_rgba(234,88,12,0.14)] dark:border-orange-900/60 dark:shadow-[6px_6px_0_#2c1810,12px_12px_0_#1c100b,16px_20px_38px_rgba(0,0,0,0.5)]",
    leafBorder: "border-orange-200/90 dark:border-orange-900/60",
    divider: "border-orange-200/60 dark:border-orange-900/40",
    accentText: "text-[#EA580C] dark:text-orange-400",
    dotActive: "bg-[#EA580C] dark:bg-orange-500",
    nextBtn: "bg-[#EA580C] hover:bg-orange-700",
    prevBtnHover: "hover:border-[#EA580C] hover:text-[#EA580C]",
    pill: "border-orange-200 bg-orange-50/80 text-[#EA580C] hover:bg-orange-100 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-300",
    tabActive:
      "border-[#EA580C] bg-[#FFF1EA] ring-1 ring-[#EA580C]/40 dark:border-orange-500 dark:bg-orange-950/45",
  },
  blue: {
    surface: "bg-exercise-book bg-exercise-book--blue",
    frame:
      "border-blue-200/90 shadow-[6px_6px_0_#dbeafe,12px_12px_0_#bfdbfe,16px_20px_38px_rgba(37,99,235,0.14)] dark:border-blue-900/60 dark:shadow-[6px_6px_0_#172554,12px_12px_0_#0f172a,16px_20px_38px_rgba(0,0,0,0.5)]",
    leafBorder: "border-blue-200/90 dark:border-blue-900/60",
    divider: "border-blue-200/60 dark:border-blue-900/40",
    accentText: "text-[#2563EB] dark:text-blue-400",
    dotActive: "bg-[#2563EB] dark:bg-blue-500",
    nextBtn: "bg-[#2563EB] hover:bg-blue-700",
    prevBtnHover: "hover:border-[#2563EB] hover:text-[#2563EB]",
    pill: "border-blue-200 bg-blue-50/80 text-[#2563EB] hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300",
    tabActive:
      "border-[#2563EB] bg-[#EAF1FF] ring-1 ring-[#2563EB]/40 dark:border-blue-500 dark:bg-blue-950/45",
  },
  purple: {
    surface: "bg-exercise-book bg-exercise-book--purple",
    frame:
      "border-violet-200/90 shadow-[6px_6px_0_#ede9fe,12px_12px_0_#ddd6fe,16px_20px_38px_rgba(124,58,237,0.14)] dark:border-violet-900/60 dark:shadow-[6px_6px_0_#2e1065,12px_12px_0_#1e1b4b,16px_20px_38px_rgba(0,0,0,0.5)]",
    leafBorder: "border-violet-200/90 dark:border-violet-900/60",
    divider: "border-violet-200/60 dark:border-violet-900/40",
    accentText: "text-[#7C3AED] dark:text-violet-400",
    dotActive: "bg-[#7C3AED] dark:bg-violet-500",
    nextBtn: "bg-[#7C3AED] hover:bg-violet-700",
    prevBtnHover: "hover:border-[#7C3AED] hover:text-[#7C3AED]",
    pill: "border-violet-200 bg-violet-50/80 text-[#7C3AED] hover:bg-violet-100 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300",
    tabActive:
      "border-[#7C3AED] bg-[#F3EAFF] ring-1 ring-[#7C3AED]/40 dark:border-violet-500 dark:bg-violet-950/45",
  },
};

function BookPageSheet({
  pageMd,
  pageNum,
  totalPages,
  side,
  theme,
  topicTitle,
}: {
  pageMd: string | null;
  pageNum: number;
  totalPages: number;
  side: "left" | "right";
  theme: (typeof BOOK_THEMES)[BookThemeColor];
  topicTitle?: string;
}) {
  return (
    <div
      style={{
        transformOrigin: side === "left" ? "right center" : "left center",
        transform: side === "left" ? "rotateY(2.2deg)" : "rotateY(-2.2deg)",
      }}
      className={`${theme.surface} relative flex h-full min-h-[760px] w-full flex-col`}
    >
      {/* Center-bending spine gutter shadow + curvature highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-16"
        style={
          side === "left"
            ? {
                right: 0,
                background:
                  "linear-gradient(to left, rgba(15,23,42,0.22) 0%, rgba(15,23,42,0.08) 28%, rgba(255,255,255,0.12) 62%, transparent 100%)",
              }
            : {
                left: 0,
                background:
                  "linear-gradient(to right, rgba(15,23,42,0.24) 0%, rgba(15,23,42,0.09) 28%, rgba(255,255,255,0.12) 62%, transparent 100%)",
              }
        }
      />

      {/* Outer stacked page-edge thickness */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 z-10 w-2.5 ${
          side === "left"
            ? "left-0 border-r border-slate-300/60 bg-gradient-to-r from-slate-200/80 via-white/60 to-transparent dark:border-slate-700/60 dark:from-slate-800/80 dark:via-slate-900/40"
            : "right-0 border-l border-slate-300/60 bg-gradient-to-l from-slate-200/80 via-white/60 to-transparent dark:border-slate-700/60 dark:from-slate-800/80 dark:via-slate-900/40"
        }`}
      />

      <div className="flex-1 py-10 pr-8 pl-16 sm:pr-12 sm:pl-20">
        {pageMd ? (
          <>
            <div
              className={`mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-slate-400 ${theme.divider}`}
            >
              <span className="truncate">{topicTitle || "Exercise Book"}</span>
              <span className={theme.accentText}>
                Page {pageNum} of {totalPages}
              </span>
            </div>
            <MarkdownView content={pageMd} />
          </>
        ) : (
          <div className="flex h-full min-h-[600px] flex-col items-center justify-center text-center opacity-50">
            <span className={`font-hand text-3xl ${theme.accentText}`}>
              End of Notes
            </span>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              Complete the gate below to unlock next module
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ExerciseBookReader({
  content,
  themeColor = "blue",
  topicTitle,
}: {
  content: string;
  themeColor?: BookThemeColor;
  topicTitle?: string;
}) {
  const theme = BOOK_THEMES[themeColor];
  const rawPages = useMemo(() => splitIntoExercisePages(content), [content]);
  // Ensure even number of pages for clean 2-page spreads
  const pages = useMemo<Array<string | null>>(
    () => (rawPages.length % 2 === 0 ? rawPages : [...rawPages, null]),
    [rawPages]
  );
  const spreadCount = Math.max(Math.ceil(pages.length / 2), 1);

  const [spreadIdx, setSpreadIdx] = useState(0);
  const [flipDir, setFlipDir] = useState<"next" | "prev" | null>(null);
  const [flipDuration, setFlipDuration] = useState(750);
  const [flipKey, setFlipKey] = useState(0);

  const bookRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const spreadRef = useRef(0);
  const activeDeltaRef = useRef(0);
  const queuedRef = useRef(0);
  const maxSpreadRef = useRef(spreadCount - 1);
  const timerRef = useRef<number | null>(null);
  const lastWheelAt = useRef<number>(0);

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    spreadRef.current = 0;
    activeDeltaRef.current = 0;
    queuedRef.current = 0;
    maxSpreadRef.current = spreadCount - 1;
    setSpreadIdx(0);
    setFlipDir(null);
  }, [content, themeColor, spreadCount]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const startFlipRef = useRef<(delta: 1 | -1, fast: boolean) => void>(() => {});
  useEffect(() => {
    startFlipRef.current = (delta: 1 | -1, fast: boolean) => {
      const duration = fast ? 380 : 750;
      activeDeltaRef.current = delta;
      setFlipDuration(duration);
      setFlipKey((k) => k + 1);
      setFlipDir(delta > 0 ? "next" : "prev");

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        activeDeltaRef.current = 0;
        spreadRef.current = Math.max(
          0,
          Math.min(maxSpreadRef.current, spreadRef.current + delta)
        );
        setSpreadIdx(spreadRef.current);

        const nextQueued = Math.sign(queuedRef.current) as 0 | 1 | -1;
        if (nextQueued === 0) {
          setFlipDir(null);
        } else {
          queuedRef.current -= nextQueued;
          startFlipRef.current(nextQueued, true);
        }
      }, duration);
    };
  }, []);

  const triggerTurn = useCallback((dir: "next" | "prev") => {
    const delta: 1 | -1 = dir === "next" ? 1 : -1;
    const projected = spreadRef.current + activeDeltaRef.current + queuedRef.current + delta;
    if (projected < 0 || projected > maxSpreadRef.current) return;

    if (activeDeltaRef.current !== 0) {
      queuedRef.current += delta;
      return;
    }
    startFlipRef.current(delta, false);
  }, []);

  // Horizontal two-finger trackpad slide (wheel deltaX) triggers deep-ml 3D spread turn
  useEffect(() => {
    const el = bookRef.current;
    if (!el || spreadCount <= 1) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaX) < 10) return;

      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelAt.current < 550) return;

      lastWheelAt.current = now;
      if (e.deltaX > 0) {
        triggerTurn("next");
      } else {
        triggerTurn("prev");
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [spreadCount, triggerTurn]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta < -45) triggerTurn("next");
    else if (delta > 45) triggerTurn("prev");
  };

  const tutorialLinks = useMemo(() => getTutorialLinks(topicTitle), [topicTitle]);

  const leftIdx = 2 * spreadIdx;
  const rightIdx = leftIdx + 1;

  // Base pages underneath the turning leaf (matching deep-ml.com/paths spread logic)
  const baseLeftIdx = flipDir === "prev" ? leftIdx - 2 : leftIdx;
  const baseRightIdx = flipDir === "next" ? rightIdx + 2 : rightIdx;

  // Double-sided turning leaf front & back faces
  const leafFrontIdx = flipDir === "next" ? rightIdx : leftIdx;
  const leafBackIdx = flipDir === "next" ? rightIdx + 1 : leftIdx - 1;

  return (
    <div className="space-y-5">
      {/* 2-Page Open Book Spread with deep-ml.com/paths 3D Leaf Turn */}
      <div
        ref={bookRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") triggerTurn("next");
          if (e.key === "ArrowLeft") triggerTurn("prev");
        }}
        style={{ perspective: "2600px" }}
        className="w-full select-text overscroll-x-contain focus:outline-none"
      >
        <div
          style={{ transformStyle: "preserve-3d" }}
          className={`${theme.frame} relative grid min-h-[760px] w-full grid-cols-1 overflow-hidden rounded-2xl border md:grid-cols-2`}
        >
          {/* Left Page Slot */}
          <div className="h-full w-full">
            <BookPageSheet
              pageMd={pages[baseLeftIdx] ?? null}
              pageNum={baseLeftIdx + 1}
              totalPages={rawPages.length}
              side="left"
              theme={theme}
              topicTitle={topicTitle}
            />
          </div>

          {/* Right Page Slot (desktop 2-page spread) */}
          <div className="hidden h-full w-full md:block">
            <BookPageSheet
              pageMd={pages[baseRightIdx] ?? null}
              pageNum={baseRightIdx + 1}
              totalPages={rawPages.length}
              side="right"
              theme={theme}
              topicTitle={topicTitle}
            />
          </div>

          {/* Single Seamless Uncut Turning Leaf with Smooth Curved Shading */}
          {flipDir && (
            <div
              key={flipKey}
              aria-hidden="true"
              style={{
                left: flipDir === "next" ? "50%" : "0%",
                transformStyle: "preserve-3d",
                transformOrigin: flipDir === "next" ? "left center" : "right center",
                animation: `${
                  flipDir === "next" ? "dmlTurnNext" : "dmlTurnPrev"
                } ${flipDuration}ms cubic-bezier(0.28, 0.82, 0.32, 1) forwards`,
              }}
              className="pointer-events-none absolute top-0 z-20 hidden h-full w-1/2 md:block"
            >
              {/* Front of turning leaf */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 overflow-hidden rounded-[inherit] shadow-[-14px_12px_32px_rgba(15,23,42,0.22)]"
              >
                <BookPageSheet
                  pageMd={pages[leafFrontIdx] ?? null}
                  pageNum={leafFrontIdx + 1}
                  totalPages={rawPages.length}
                  side={flipDir === "next" ? "right" : "left"}
                  theme={theme}
                  topicTitle={topicTitle}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      flipDir === "next"
                        ? "linear-gradient(to right, rgba(15,23,42,0.12) 0%, transparent 22%, rgba(255,255,255,0.34) 55%, rgba(255,255,255,0.52) 68%, rgba(15,23,42,0.14) 90%, rgba(15,23,42,0.24) 100%)"
                        : "linear-gradient(to left, rgba(15,23,42,0.12) 0%, transparent 22%, rgba(255,255,255,0.34) 55%, rgba(255,255,255,0.52) 68%, rgba(15,23,42,0.14) 90%, rgba(15,23,42,0.24) 100%)",
                    animation: `paperCurlShadow ${flipDuration}ms ease-in-out forwards`,
                  }}
                />
              </div>

              {/* Back of turning leaf */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 overflow-hidden rounded-[inherit] shadow-[14px_12px_32px_rgba(15,23,42,0.22)]"
              >
                <BookPageSheet
                  pageMd={pages[leafBackIdx] ?? null}
                  pageNum={leafBackIdx + 1}
                  totalPages={rawPages.length}
                  side={flipDir === "next" ? "left" : "right"}
                  theme={theme}
                  topicTitle={topicTitle}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      flipDir === "next"
                        ? "linear-gradient(to left, rgba(15,23,42,0.12) 0%, transparent 22%, rgba(255,255,255,0.34) 55%, rgba(255,255,255,0.52) 68%, rgba(15,23,42,0.14) 90%, rgba(15,23,42,0.24) 100%)"
                        : "linear-gradient(to right, rgba(15,23,42,0.12) 0%, transparent 22%, rgba(255,255,255,0.34) 55%, rgba(255,255,255,0.52) 68%, rgba(15,23,42,0.14) 90%, rgba(15,23,42,0.24) 100%)",
                    animation: `paperCurlShadow ${flipDuration}ms ease-in-out forwards`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Center Book Spine V-Crease */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-5 -translate-x-1/2 md:block"
            style={{
              background:
                "linear-gradient(to right, transparent 0%, rgba(15,23,42,0.16) 44%, rgba(15,23,42,0.34) 50%, rgba(15,23,42,0.16) 56%, transparent 100%)",
            }}
          />

          {/* Edge Click Zones (like deep-ml.com/paths) */}
          {spreadIdx > 0 && (
            <button
              type="button"
              aria-label="Previous spread"
              onClick={() => triggerTurn("prev")}
              className="absolute top-0 bottom-0 left-0 z-30 hidden w-12 cursor-w-resize bg-transparent focus:outline-none md:block"
            />
          )}
          {spreadIdx < spreadCount - 1 && (
            <button
              type="button"
              aria-label="Next spread"
              onClick={() => triggerTurn("next")}
              className="absolute top-0 right-0 bottom-0 z-30 hidden w-12 cursor-e-resize bg-transparent focus:outline-none md:block"
            />
          )}
        </div>
      </div>

      {/* Spread Indicator Dots */}
      {spreadCount > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          {Array.from({ length: spreadCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Spread ${idx + 1}`}
              onClick={() => {
                if (idx > spreadIdx) triggerTurn("next");
                else if (idx < spreadIdx) triggerTurn("prev");
              }}
              className={`h-2.5 rounded-full transition-all ${
                idx === spreadIdx
                  ? `w-7 ${theme.dotActive}`
                  : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
              }`}
            />
          ))}
        </div>
      )}

      {/* GeeksforGeeks & External Tutorial Links */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/95 px-5 py-4 shadow-2xs dark:border-slate-800 dark:bg-[#0b1733]">
        <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
          <BookOpen className={`h-3.5 w-3.5 ${theme.accentText}`} />
          <span>GeeksforGeeks &amp; Further Reading</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {tutorialLinks.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${theme.pill}`}
            >
              <span>{item.label}</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
