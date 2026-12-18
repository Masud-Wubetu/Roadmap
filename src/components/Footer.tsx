"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    title: "Learn",
    links: [
      { label: "Learning Path", href: "/" },
      { label: "Exercise Book Notes", href: "/sections/phase-1-foundations" },
      { label: "Labs & Micro-Tasks", href: "/sections/phase-2-html-css" },
      { label: "Interview Prep", href: "/interview-prep" },
    ],
  },
  {
    title: "Compete",
    links: [
      { label: "Leaderboard", href: "/leaderboard" },
      { label: "Peer PR Reviews", href: "/reviews" },
      { label: "Streak Board", href: "/leaderboard" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Discuss", href: "/discuss" },
      { label: "Amazon Prep Loop", href: "/interview-prep/amazon" },
      { label: "Backend & Systems", href: "/sections/phase-5-backend" },
    ],
  },
];

export function Footer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Offscreen mask canvas for crisp horizontal-lined wordmark
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    let maskData: Uint8ClampedArray | null = null;

    // Pointer state in CSS pixels
    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      strength: 0,
    };
    let lastMouseX = -9999;
    let lastMouseY = -9999;
    let time = 0;

    // Per-line spring displacement field for smooth "shererit" (string) wave physics
    const LINE_COUNT = 68;
    let cols = 140;
    let disp = new Float32Array(LINE_COUNT * cols);
    let vel = new Float32Array(LINE_COUNT * cols);

    const buildWordmarkMask = () => {
      if (!maskCtx || width <= 0 || height <= 0) return;
      maskCanvas.width = Math.max(1, Math.floor(width));
      maskCanvas.height = Math.max(1, Math.floor(height));
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);

      const label = "5K MDC BOOTCAMP";
      let fontSize = Math.min(Math.max(width * 0.095, 36), 124);
      maskCtx.font = `900 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      const measured = maskCtx.measureText(label).width;
      const maxWidth = maskCanvas.width * 0.9;
      if (measured > maxWidth && measured > 0) {
        fontSize = fontSize * (maxWidth / measured);
        maskCtx.font = `900 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      }
      maskCtx.textAlign = "center";
      maskCtx.textBaseline = "middle";
      maskCtx.fillStyle = "#ffffff";
      maskCtx.fillText(label, maskCanvas.width / 2, maskCanvas.height * 0.47);

      maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(180, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cols = Math.max(80, Math.floor(width / 8));
      disp = new Float32Array(LINE_COUNT * cols);
      vel = new Float32Array(LINE_COUNT * cols);

      buildWordmarkMask();
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (lastMouseX > -9000) {
        pointer.vx = Math.max(-35, Math.min(35, nx - lastMouseX));
        pointer.vy = Math.max(-35, Math.min(35, ny - lastMouseY));
      }
      lastMouseX = nx;
      lastMouseY = ny;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
      lastMouseX = -9999;
      lastMouseY = -9999;
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const isInsideWordmark = (x: number, y: number): boolean => {
      if (!maskData) return false;
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      if (ix < 0 || ix >= maskCanvas.width || iy < 0 || iy >= maskCanvas.height) {
        return false;
      }
      const alpha = maskData[(iy * maskCanvas.width + ix) * 4 + 3];
      return alpha > 110;
    };

    const render = () => {
      time += 0.035;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.12;
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Deep dark background matching brand dark theme
      ctx.fillStyle = "#060b14";
      ctx.fillRect(0, 0, width, height);

      // Subtle teal ambient glow near cursor
      if (pointer.strength > 0.02) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          4,
          pointer.x,
          pointer.y,
          190
        );
        grad.addColorStop(0, `rgba(20, 184, 166, ${0.14 * pointer.strength})`);
        grad.addColorStop(1, "rgba(20, 184, 166, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const topPad = 14;
      const bottomPad = 24;
      const usableH = height - topPad - bottomPad;
      const lineGap = usableH / (LINE_COUNT - 1);
      const dx = width / (cols - 1);
      const influenceRadius = 125;

      // Update string/wave physics ("shererit" disturbance)
      for (let l = 0; l < LINE_COUNT; l++) {
        const baseY = topPad + l * lineGap;
        const rowOffset = l * cols;

        for (let c = 0; c < cols; c++) {
          const x = c * dx;
          let target = 0;

          if (pointer.strength > 0.01) {
            const distX = x - pointer.x;
            const distY = baseY - pointer.y;
            const dist = Math.hypot(distX, distY);

            if (dist < influenceRadius) {
              const falloff = Math.pow(1 - dist / influenceRadius, 2);
              const pushDir = distY >= 0 ? 1 : -1;
              const speedBoost = 1 + Math.min(1.4, Math.hypot(pointer.vx, pointer.vy) * 0.05);
              const ripple = Math.sin(dist * 0.09 - time * 2.4) * 5.5;
              target =
                (pushDir * 18 * falloff * speedBoost + ripple * falloff) *
                pointer.strength;
            }
          }

          const idx = rowOffset + c;
          // Spring + neighbor tension along the string
          const left = c > 0 ? disp[idx - 1] : 0;
          const right = c < cols - 1 ? disp[idx + 1] : 0;
          const tension = (left + right - 2 * disp[idx]) * 0.22;
          const spring = (target - disp[idx]) * 0.14;

          vel[idx] = (vel[idx] + spring + tension) * 0.8;
          disp[idx] += vel[idx];
        }
      }

      // Draw background scanlines & bright wordmark scanlines
      for (let l = 0; l < LINE_COUNT; l++) {
        const baseY = topPad + l * lineGap;
        const rowOffset = l * cols;

        // 1. Base subtle line across full width
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const x = c * dx;
          const y = baseY + disp[rowOffset + c];
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // 2. Highlighted disturbed segments near cursor (teal accent)
        if (pointer.strength > 0.02) {
          const minC = Math.max(0, Math.floor((pointer.x - influenceRadius) / dx));
          const maxC = Math.min(cols - 1, Math.ceil((pointer.x + influenceRadius) / dx));
          if (Math.abs(baseY - pointer.y) < influenceRadius && maxC > minC) {
            ctx.beginPath();
            for (let c = minC; c <= maxC; c++) {
              const x = c * dx;
              const y = baseY + disp[rowOffset + c];
              if (c === minC) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            const yAlpha = 1 - Math.abs(baseY - pointer.y) / influenceRadius;
            ctx.strokeStyle = `rgba(45, 212, 191, ${0.42 * yAlpha * pointer.strength})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }

        // 3. Wordmark segments (horizontal-line cutout typography)
        let drawingWord = false;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const x = c * dx;
          const inside = isInsideWordmark(x, baseY);
          const y = baseY + disp[rowOffset + c];
          if (inside) {
            if (!drawingWord) {
              ctx.moveTo(x, y);
              drawingWord = true;
            } else {
              ctx.lineTo(x, y);
            }
          } else if (drawingWord) {
            drawingWord = false;
          }
        }
        ctx.strokeStyle = "rgba(226, 232, 240, 0.78)";
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white text-[#0B132B] dark:border-slate-800/80 dark:bg-[#090d16] dark:text-slate-100">
      {/* Upper Clean Links & Info */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-[#0B132B] dark:text-white"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#faf9f5] p-1 shadow-xs ring-1 ring-teal-600/20 dark:bg-slate-900 dark:ring-teal-500/30">
                <svg
                  viewBox="0 0 100 120"
                  fill="none"
                  aria-hidden="true"
                  className="h-8 w-8"
                >
                  <rect
                    x="10"
                    y="10"
                    width="80"
                    height="100"
                    rx="12"
                    fill="#0d9488"
                  />
                  <rect
                    x="22"
                    y="24"
                    width="56"
                    height="6"
                    rx="3"
                    fill="#ffffff"
                    fillOpacity="0.9"
                  />
                  <rect
                    x="22"
                    y="40"
                    width="42"
                    height="6"
                    rx="3"
                    fill="#99f6e4"
                  />
                  <path
                    d="M34 62 L24 72 L34 82 M66 62 L76 72 L66 82 M54 58 L46 86"
                    stroke="#ffffff"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-base font-extrabold tracking-tight">
                5K MDC BOOTCAMP
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Anti-tutorial-hell full-stack mastery with 3D exercise-book notes,
              gated quizzes, GitHub proof-of-work, and peer code reviews.
            </p>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-base font-medium text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200/80 pt-7 text-center dark:border-slate-800/80">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} 5K MDC BOOTCAMP. All rights reserved.
          </p>
        </div>
      </div>

      {/* Interactive Scanline / Shererit Wave Banner */}
      <div
        ref={containerRef}
        className="relative h-64 w-full overflow-hidden bg-[#060b14] select-none sm:h-72"
      >
        <canvas
          ref={canvasRef}
          aria-label="5K MDC BOOTCAMP interactive wave banner"
          className="block h-full w-full cursor-crosshair"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-mono text-xs tracking-[0.28em] text-slate-400/75 uppercase">
          Run your hand through it
        </span>
      </div>
    </footer>
  );
}

