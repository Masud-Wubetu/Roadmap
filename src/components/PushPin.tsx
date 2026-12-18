import React from "react";

export type PinColor = "orange" | "blue" | "purple";

export const NOTE_CARD_PALETTES: Array<{
  inner: string;
  num: string;
  pinColor: PinColor;
  iconBase: string;
}> = [
  {
    inner: "bg-[#FFF1EA] dark:bg-orange-950/45 dark:border dark:border-orange-900/40",
    num: "text-[#EA580C] dark:text-orange-400",
    pinColor: "orange",
    iconBase: "bg-white/80 text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white",
  },
  {
    inner: "bg-[#EAF1FF] dark:bg-blue-950/50 dark:border dark:border-blue-900/40",
    num: "text-[#2563EB] dark:text-blue-400",
    pinColor: "blue",
    iconBase: "bg-white/80 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white",
  },
  {
    inner: "bg-[#F3EAFF] dark:bg-violet-950/45 dark:border dark:border-violet-900/40",
    num: "text-[#7C3AED] dark:text-violet-400",
    pinColor: "purple",
    iconBase: "bg-white/80 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white",
  },
];

const PIN_PALETTES: Record<
  PinColor,
  { top: string; mid: string; dark: string; highlight: string }
> = {
  orange: {
    top: "#fb923c",
    mid: "#ea580c",
    dark: "#9a3412",
    highlight: "#fed7aa",
  },
  blue: {
    top: "#60a5fa",
    mid: "#2563eb",
    dark: "#1e3a8a",
    highlight: "#bfdbfe",
  },
  purple: {
    top: "#a78bfa",
    mid: "#6d28d9",
    dark: "#3b0764",
    highlight: "#ddd6fe",
  },
};

export function PushPin({
  color = "purple",
  className = "",
}: {
  color?: PinColor;
  className?: string;
}) {
  const c = PIN_PALETTES[color];
  const gradId = `pin-grad-${color}`;

  return (
    <svg
      viewBox="0 0 48 56"
      aria-hidden="true"
      className={`h-16 w-14 drop-shadow-[0_8px_8px_rgba(15,23,42,0.3)] ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.top} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.dark} />
        </linearGradient>
      </defs>

      {/* Soft shadow on paper */}
      <ellipse cx="26" cy="50" rx="10" ry="3.2" fill="rgba(15, 23, 42, 0.22)" />

      {/* Metallic needle */}
      <path
        d="M24 36 L22.5 49 L25.5 36 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="0.6"
      />

      {/* Slanted 3D pawn-like push-pin body */}
      <g transform="rotate(-14 24 26)">
        {/* Flared base */}
        <ellipse cx="24" cy="34" rx="12" ry="4.5" fill={c.dark} />
        <ellipse cx="24" cy="33" rx="11.5" ry="4" fill={`url(#${gradId})`} />

        {/* Tapered neck */}
        <path
          d="M17.5 18 C19.5 23, 18.5 29, 15.5 32.5 L32.5 32.5 C29.5 29, 28.5 23, 30.5 18 Z"
          fill={`url(#${gradId})`}
        />

        {/* Round top knob */}
        <ellipse cx="24" cy="14" rx="9.5" ry="8" fill={`url(#${gradId})`} />
        {/* Specular highlight */}
        <ellipse
          cx="20.5"
          cy="11.5"
          rx="3.2"
          ry="2.1"
          fill={c.highlight}
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
