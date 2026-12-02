"use client";

import { useEffect, useRef } from "react";
import { IconArrowLeft, IconArrowRight, IconSearch, IconClose, IconSparkle } from "./Icons";

export default function TopBar({
  canBack,
  canForward,
  onBack,
  onForward,
  query,
  setQuery,
  onSearchFocus,
  onProfile,
}: {
  canBack: boolean;
  canForward: boolean;
  onBack: () => void;
  onForward: () => void;
  query: string;
  setQuery: (v: string) => void;
  onSearchFocus: () => void;
  onProfile: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nyx-topbar sticky top-0 z-20 flex items-center gap-3 px-4 py-3 md:px-6">
      <div className="hidden items-center gap-2 md:flex">
        <button
          type="button"
          onClick={onBack}
          disabled={!canBack}
          aria-label="Go back"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white disabled:text-white/30"
        >
          <IconArrowLeft size={18} />
        </button>
        <button
          type="button"
          onClick={onForward}
          disabled={!canForward}
          aria-label="Go forward"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white disabled:text-white/30"
        >
          <IconArrowRight size={18} />
        </button>
      </div>

      <div className="relative flex-1 md:max-w-[380px]">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
          <IconSearch size={18} />
        </span>
        <input
          ref={inputRef}
          value={query}
          onFocus={onSearchFocus}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs, artists, albums"
          aria-label="Search"
          className="h-10 w-full rounded-full border border-white/10 bg-white/[0.09] pl-10 pr-9 text-[14px] text-white outline-none transition-colors placeholder:text-[var(--muted)] focus:border-white/30 focus:bg-white/[0.13]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--muted)] hover:text-white"
          >
            <IconClose size={14} />
          </button>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          className="hidden items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[12px] font-bold text-white transition hover:scale-[1.03] hover:border-white/50 sm:flex"
        >
          <IconSparkle size={13} />
          Explore Premium
        </button>
        <button
          type="button"
          onClick={onProfile}
          aria-label="Profile"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-[12px] font-black text-black ring-2 ring-black/40 transition hover:scale-105"
        >
          N
        </button>
      </div>
    </header>
  );
}
