"use client";

import { useId } from "react";
import type { CoverTheme } from "./data";

/**
 * Generative album art — no external images, no network. Each cover is
 * deterministic, so a given album always looks the same.
 */
export default function Cover({
  theme,
  seed = 1,
  className = "",
  label,
  round = false,
}: {
  theme: CoverTheme;
  seed?: number;
  className?: string;
  label?: string;
  round?: boolean;
}) {
  const uid = useId().replace(/[:]/g, "");
  const g = `g-${uid}`;
  const blur = `b-${uid}`;
  const ang = (seed * 37) % 360;

  return (
    <div
      className={`nyx-cover relative isolate h-full w-full overflow-hidden ${
        round ? "rounded-full" : ""
      } ${className}`}
      style={{ background: theme.c }}
      aria-label={label}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id={g} x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform={`rotate(${ang} 0.5 0.5)`}>
            <stop offset="0%" stopColor={theme.a} />
            <stop offset="100%" stopColor={theme.b} />
          </linearGradient>
          <filter id={blur} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <rect width="100" height="100" fill={`url(#${g})`} opacity="0.92" />

        {theme.pattern === 0 && (
          <g filter={`url(#${blur})`} opacity="0.55">
            <circle cx={20 + (seed % 4) * 12} cy="30" r="26" fill={theme.c} />
            <circle cx="78" cy={58 + (seed % 3) * 8} r="22" fill={theme.a} />
          </g>
        )}
        {theme.pattern === 1 && (
          <g opacity="0.5" stroke={theme.c} fill="none">
            {Array.from({ length: 9 }).map((_, i) => (
              <circle
                key={i}
                cx="50"
                cy="50"
                r={7 + i * 6}
                strokeWidth={i % 3 === 0 ? 0.7 : 0.25}
              />
            ))}
          </g>
        )}
        {theme.pattern === 2 && (
          <g filter={`url(#${blur})`} opacity="0.6">
            <path
              d={`M-10 ${70 + (seed % 5) * 4} Q 30 ${28 + (seed % 7) * 5} 60 56 T 110 40 L 110 110 L -10 110 Z`}
              fill={theme.c}
            />
            <circle cx={30 + (seed % 5) * 6} cy="24" r="11" fill="#fff" opacity="0.5" />
          </g>
        )}
        {theme.pattern === 3 && (
          <g opacity="0.4">
            {Array.from({ length: 7 }).map((_, i) => (
              <rect
                key={i}
                x={10 + i * 12}
                y={20 + ((seed + i) % 5) * 9}
                width="9"
                height="60"
                rx="2"
                fill={i % 2 ? theme.c : "#fff"}
                opacity={0.16 + (i % 4) * 0.08}
              />
            ))}
          </g>
        )}

        {/* light sweep */}
        <path
          d="M-20 100 L100 -20 L100 0 L0 100 Z"
          fill="#fff"
          opacity="0.06"
        />
      </svg>

      <div className="nyx-grain pointer-events-none absolute inset-0" aria-hidden />
      {label && (
        <div className="absolute inset-0 flex items-end p-2">
          <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70 mix-blend-overlay">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
