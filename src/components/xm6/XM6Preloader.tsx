"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SeqStatus } from "./engine";

export default function XM6Preloader({ status }: { status: SeqStatus }) {
  const [minElapsed, setMinElapsed] = useState(false);
  const [gone, setGone] = useState(false);

  const ready = status.phase === "ready" && status.pct >= 99.5;

  useEffect(() => {
    const t = setTimeout(() => setMinElapsed(true), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (minElapsed && ready) {
      document.documentElement.style.overflow = "";
      const t = setTimeout(() => setGone(true), 900);
      return () => clearTimeout(t);
    }
    document.documentElement.style.overflow = "hidden";
    return undefined;
  }, [minElapsed, ready]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
        >
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[50vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,80,255,0.12),transparent)] blur-2xl"
          />
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/35">
            Sony
          </p>
          <p className="text-glow-xm6 text-gradient-xm6 mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            WH-1000XM6
          </p>
          <div className="mt-8 h-px w-52 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] transition-[width] duration-300 ease-out"
              style={{
                width: `${Math.max(6, Math.min(100, status.pct))}%`,
              }}
            />
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
            {status.mode === "procedural"
              ? "Calibrating optics"
              : `Rendering sequence — ${Math.round(status.pct)}%`}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
