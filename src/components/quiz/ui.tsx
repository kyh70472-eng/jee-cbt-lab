"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
        active
          ? "border-[#d4a93c] bg-[#d4a93c]/15 text-[#f0d48a]"
          : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white/85"
      }`}
    >
      {children}
    </button>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "danger" | "outline";
};

export function Btn({
  variant = "outline",
  className = "",
  children,
  ...props
}: BtnProps) {
  const styles: Record<string, string> = {
    primary:
      "bg-[#d4a93c] text-[#0b101c] hover:bg-[#e7be55] border border-[#d4a93c]",
    ghost:
      "bg-transparent text-white/60 hover:text-white border border-transparent hover:border-white/15",
    danger:
      "bg-[#c2413f]/90 text-white hover:bg-[#c2413f] border border-[#c2413f]",
    outline:
      "bg-white/[0.04] text-white/85 hover:bg-white/[0.09] border border-white/15",
  };
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#0d1426]/90 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.25)] ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-5">
      {kicker && (
        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#d4a93c]">
          {kicker}
        </p>
      )}
      <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h1>
      {subtitle && <p className="mt-1.5 text-sm text-white/45">{subtitle}</p>}
    </div>
  );
}

export function Stat({
  label,
  value,
  tone = "gold",
}: {
  label: string;
  value: string | number;
  tone?: "gold" | "green" | "red" | "plain";
}) {
  const colors: Record<string, string> = {
    gold: "text-[#f0d48a]",
    green: "text-[#4ade80]",
    red: "text-[#f87171]",
    plain: "text-white",
  };
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <div className={`text-xl font-semibold ${colors[tone]}`}>{value}</div>
      <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white/40">
        {label}
      </div>
    </div>
  );
}
