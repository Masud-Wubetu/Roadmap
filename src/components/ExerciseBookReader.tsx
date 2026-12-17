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
  const pages = useMemo(() => splitIntoExercisePages(content), [content]);
  const tutorialLinks = useMemo(() => getTutorialLinks(topicTitle), [topicTitle]);
  const [pageIdx, setPageIdx] = useState(0);
  const [leavingIdx, setLeavingIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animKey, setAnimKey] = useState(0);

  const bookRef = useRef<HTMLDivElement | null>(null);
  const pageScrollRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const lastWheelFlipAt = useRef<number>(0);

  const safeIdx = Math.min(pageIdx, Math.max(pages.length - 1, 0));

  useEffect(() => {
    setPageIdx(0);
    setLeavingIdx(null);
  }, [content, themeColor]);

  const goTo = useCallback(
    (nextIdx: number, dir: "next" | "prev") => {
      if (nextIdx < 0 || nextIdx >= pages.length || nextIdx === safeIdx) return;
      setDirection(dir);
      setLeavingIdx(safeIdx);
      setPageIdx(nextIdx);
      setAnimKey((k) => k + 1);
      if (pageScrollRef.current) {
        pageScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
      setTimeout(() => setLeavingIdx(null), 730);
    },
    [pages.length, safeIdx]
  );

  // Two-finger horizontal trackpad swipe (wheel deltaX)
  useEffect(() => {
    const el = bookRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaX) < 10) return;

      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelFlipAt.current < 650) return;

      if (e.deltaX > 0 && safeIdx < pages.length - 1) {
        lastWheelFlipAt.current = now;
        goTo(safeIdx + 1, "next");
      } else if (e.deltaX < 0 && safeIdx > 0) {
        lastWheelFlipAt.current = now;
        goTo(safeIdx - 1, "prev");
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [goTo, pages.length, safeIdx]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta < -45) {
      goTo(safeIdx + 1, "next");
    } else if (delta > 45) {
      goTo(safeIdx - 1, "prev");
    }
  };

  return (
    <div className="space-y-5">
      {/* Equal-Height Physical Exercise Book */}
      <div
        ref={bookRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(safeIdx + 1, "next");
          if (e.key === "ArrowLeft") goTo(safeIdx - 1, "prev");
        }}
        className={`${theme.surface} ${theme.frame} relative h-[640px] w-full select-text overflow-hidden overscroll-x-contain rounded-r-2xl rounded-l-sm border focus:outline-none sm:h-[680px]`}
      >
        {/* Spiral Binding Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-7 bottom-7 left-2.5 z-30 flex flex-col justify-between"
        >
          {Array.from({ length: 11 }).map((_, i) => (
            <span
              key={i}
              className="h-3.5 w-3.5 rounded-full border border-slate-300 bg-slate-100 shadow-inner dark:border-slate-600 dark:bg-slate-800"
            />
          ))}
        </div>

        {/* Underlying Page (Revealed when turning Next, or base when turning Prev) */}
        <div
          ref={pageScrollRef}
          key={`under-${safeIdx}-${animKey}`}
          className={`h-full overflow-y-auto scroll-smooth py-10 pr-8 pl-16 sm:pr-14 sm:pl-24 ${
            leavingIdx !== null && direction === "next" ? "animate-page-next" : ""
          }`}
        >
          <div className={`mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-slate-400 ${theme.divider}`}>
            <span>Exercise Book • Two-finger horizontal slide or swipe to turn page</span>
            <span className={theme.accentText}>
              Page {safeIdx + 1} of {pages.length}
            </span>
          </div>

          <MarkdownView content={pages[safeIdx] ?? content} />
        </div>

        {/* Real Physical Turning Page Leaf (carries actual outgoing or unfolding page content) */}
        {leavingIdx !== null && (
          <div
            key={`leaf-${animKey}`}
            aria-hidden="true"
            className={`${theme.surface} ${theme.leafBorder} pointer-events-none absolute inset-0 z-20 h-full overflow-hidden border-l py-10 pr-8 pl-16 sm:pr-14 sm:pl-24 ${
              direction === "next" ? "animate-book-leaf-next" : "animate-book-leaf-prev"
            }`}
          >
            <div className={`mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-slate-400 ${theme.divider}`}>
              <span>Exercise Book • Two-finger horizontal slide or swipe to turn page</span>
              <span className={theme.accentText}>
                Page {(direction === "next" ? leavingIdx : safeIdx) + 1} of {pages.length}
              </span>
            </div>

            <MarkdownView
              content={pages[direction === "next" ? leavingIdx : safeIdx] ?? content}
            />
          </div>
        )}
      </div>

      {/* Page Indicator Dots */}
      {pages.length > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          {pages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Page ${idx + 1}`}
              onClick={() => goTo(idx, idx > safeIdx ? "next" : "prev")}
              className={`h-2.5 rounded-full transition-all ${
                idx === safeIdx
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
