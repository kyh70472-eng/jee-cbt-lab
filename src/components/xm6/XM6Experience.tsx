"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { createEngine, type SeqStatus } from "./engine";
import { BEATS, CHAPTERS, seekFraction } from "./beats";
import { seekBus } from "./seekBus";
import XM6Nav from "./XM6Nav";
import XM6Preloader from "./XM6Preloader";
import XM6Specs from "./XM6Specs";
import XM6Footer from "./XM6Footer";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#00d6ff]/80">
      <span className="hairline-gradient inline-block h-px w-8" />
      {children}
    </p>
  );
}

export default function XM6Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hudRef = useRef<HTMLSpanElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [status, setStatus] = useState<SeqStatus>({
    phase: "loading",
    pct: 0,
    mode: "procedural",
  });
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    if (!section || !sticky || !canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = createEngine({
      section,
      sticky,
      canvas,
      hudFrame: hudRef.current,
      beats: BEATS,
      beatEls: beatRefs.current,
      reduced,
      onStatus: setStatus,
      onChapter: setChapter,
    });
    return stop;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    seekBus.seek = (fraction: number) => {
      const span = section.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: section.offsetTop + Math.min(1, Math.max(0, fraction)) * span,
        behavior:
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
      });
    };
    return () => {
      seekBus.seek = null;
    };
  }, []);

  const beatProps = (i: number) => ({
    key: i,
    ref: (el: HTMLDivElement | null) => {
      beatRefs.current[i] = el;
    },
    className: "pointer-events-none absolute inset-0 will-change-transform",
    style: { opacity: 0, visibility: "hidden" as const },
  });

  return (
    <main className="relative bg-[#050505] text-white">
      <XM6Preloader status={status} />
      <XM6Nav />

      <section ref={sectionRef} id="overview" className="relative h-[520vh]">
        <div ref={stickyRef} className="sticky top-0 h-dvh overflow-hidden">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-0 h-[80vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(5,8,21,0.9),transparent)]"
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            aria-label="Interactive exploded view of Sony WH-1000XM6 headphones"
          />

          <div className="pointer-events-none absolute left-5 top-20 font-mono text-[10px] uppercase tracking-[0.24em] text-white/30 md:left-8">
            Sony WH-1000XM6 — Interactive Teardown
          </div>
          <span
            ref={hudRef}
            className="pointer-events-none absolute right-5 top-20 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-white/30 sm:block md:right-8"
          />
          <div className="pointer-events-none absolute bottom-6 right-5 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-white/20 md:right-8 lg:block">
            Concept Experience © 2026
          </div>

          <div {...beatProps(0)} className="flex flex-col items-center px-6 pt-[13vh] text-center">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/55 backdrop-blur-sm">
              <span className="h-1 w-1 rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff]" />
              Flagship Wireless Noise Cancelling
            </p>
            <h1 className="text-glow-xm6 text-gradient-xm6 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-8xl">
              Sony WH-1000XM6
            </h1>
            <p className="mt-5 text-xl font-medium tracking-tight text-white/70 md:text-2xl">
              Silence, perfected.
            </p>
            <p className="mt-4 max-w-md text-balance text-sm leading-relaxed text-white/40 md:text-base">
              Re-engineered for a world that never stops.
            </p>
          </div>

          <div {...beatProps(1)}>
            <div className="flex h-full items-center pl-[7vw]">
              <div className="max-w-md">
                <Eyebrow>01 — Engineering</Eyebrow>
                <h2 className="text-glow-xm6 text-3xl font-semibold tracking-tight text-white/90 md:text-5xl">
                  Precision-engineered for silence.
                </h2>
                <div className="hairline-gradient mt-6 h-px w-14" />
                <p className="mt-6 text-[15px] leading-relaxed text-white/60">
                  Custom drivers, sealed acoustic chambers, and optimized airflow
                  deliver studio-grade clarity.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-white/60">
                  Every component is tuned for balance, power, and comfort — hour
                  after hour.
                </p>
              </div>
            </div>
          </div>

          <div {...beatProps(2)}>
            <div className="flex h-full items-center justify-end pr-[7vw]">
              <div className="max-w-md">
                <Eyebrow>02 — Quietness</Eyebrow>
                <h2 className="text-glow-xm6 text-3xl font-semibold tracking-tight text-white/90 md:text-5xl">
                  Adaptive noise cancelling, redefined.
                </h2>
                <div className="hairline-gradient mt-6 ml-auto h-px w-14" />
                <ul className="mt-7 space-y-4 text-[15px] leading-relaxed text-white/60">
                  {[
                    "Multi-microphone array listens in every direction.",
                    "Real-time noise analysis adjusts to your environment.",
                    "Your music stays pure — planes, trains, and crowds fade away.",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#00d6ff] shadow-[0_0_8px_rgba(0,214,255,0.9)]" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div {...beatProps(3)}>
            <div className="flex h-full items-end justify-center pb-[11vh]">
              <div className="max-w-2xl px-6 text-center">
                <Eyebrow>
                  <span className="mx-auto">03 — Sound</span>
                </Eyebrow>
                <h2 className="text-glow-xm6 text-3xl font-semibold tracking-tight text-white/90 md:text-5xl">
                  Immersive, lifelike sound.
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-balance text-[15px] leading-relaxed text-white/60">
                  High-performance drivers unlock detail, depth, and texture in
                  every track. AI-enhanced upscaling restores clarity to
                  compressed audio, so every note feels alive.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                  {["30mm CF Driver", "AI Upscaling", "LDAC Hi-Res"].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div {...beatProps(4)}>
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.32em] text-[#00d6ff]/75">
                WH-1000XM6
              </p>
              <h2 className="text-glow-xm6 text-gradient-xm6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                Hear everything.
                <br />
                Feel nothing else.
              </h2>
              <p className="mt-5 max-w-lg text-balance text-base text-white/60 md:text-lg">
                WH-1000XM6. Designed for focus, crafted for comfort.
              </p>
              <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-4">
                <motion.a
                  href="#buy"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative inline-flex rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] p-px shadow-[0_0_32px_rgba(0,80,255,0.35)] transition-shadow hover:shadow-[0_0_48px_rgba(0,214,255,0.45)]"
                >
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] px-7 py-3 text-sm font-semibold text-white drop-shadow">
                    Experience WH-1000XM6
                  </span>
                </motion.a>
                <a
                  href="#technology"
                  className="text-sm font-medium text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  See full specs
                </a>
              </div>
              <p className="mt-7 text-xs text-white/35">
                Engineered for airports, offices, and everything in between.
              </p>
            </div>
          </div>

          <div
            {...beatProps(5)}
            className="absolute inset-x-0 bottom-8 flex justify-center"
          >
            <div className="xm6-hint flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
                Scroll to explore
              </span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M7 1v11M2.5 8 7 12.5 11.5 8" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <nav
            aria-label="Story chapters"
            className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex lg:right-7"
          >
            {CHAPTERS.map((labelText, i) => (
              <button
                key={labelText}
                onClick={() => seekBus.seek?.(seekFraction(i))}
                className="group flex items-center gap-3"
                aria-label={`Go to ${labelText}`}
              >
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.22em] transition-all duration-300 ${
                    chapter === i
                      ? "text-white/70 opacity-100"
                      : "text-white/35 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {labelText}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    chapter === i
                      ? "h-2 w-2 bg-gradient-to-r from-[#0050ff] to-[#00d6ff] shadow-[0_0_10px_rgba(0,214,255,0.8)]"
                      : "h-1.5 w-1.5 bg-white/25 group-hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </nav>
        </div>
      </section>

      <XM6Specs />

      <section id="buy" className="relative overflow-hidden py-36 md:py-44">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 -z-10 h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,80,255,0.16),transparent)] blur-2xl"
        />
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#00d6ff]/75">
            $449.99 — Pre-order today
          </p>
          <h2 className="text-glow-xm6 text-gradient-xm6 mt-5 text-4xl font-semibold leading-[1.06] tracking-tight md:text-6xl">
            Hear everything.
            <br />
            Feel nothing else.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-balance text-white/60">
            WH-1000XM6. Designed for focus, crafted for comfort.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#overview"
              className="rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_36px_rgba(0,80,255,0.4)] transition-shadow hover:shadow-[0_0_56px_rgba(0,214,255,0.5)]"
            >
              Pre-order now
            </a>
            <a
              href="#technology"
              className="text-sm font-medium text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Compare models
            </a>
          </div>
          <p className="mt-8 text-xs text-white/35">
            Engineered for airports, offices, and everything in between.
          </p>
        </div>
      </section>

      <XM6Footer />
    </main>
  );
}
