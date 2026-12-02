"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  const [allowSkip, setAllowSkip] = useState(false);

  useEffect(() => {
    if (reduce) {
      setShow(false);
      return;
    }
    // prevent scroll while intro plays
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";

    // fake progress 0 -> 100 over ~2.2s
    let raf = 0;
    let start = performance.now();
    const duration = 2100;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / duration) * 100);
      // eased progress
      const eased = 100 * (1 - Math.pow(1 - p / 100, 3));
      setProgress(eased);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const skipTimer = setTimeout(() => setAllowSkip(true), 800);
    const exitTimer = setTimeout(() => setShow(false), 2600);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(skipTimer);
      clearTimeout(exitTimer);
      html.style.overflow = prev;
    };
  }, [reduce]);

  // restore scroll after exit animation
  useEffect(() => {
    if (!show) {
      const t = setTimeout(() => {
        document.documentElement.style.overflow = "";
      }, 900);
      return () => clearTimeout(t);
    }
  }, [show]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="dpsmun-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-ink"
          aria-hidden={progress >= 100}
          role="status"
          aria-label="Loading DPSMUN"
        >
          {/* subtle gold glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE_OUT }}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,169,60,0.09),transparent_70%)] blur-[1px]"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(212,169,60,0.06)_50%,transparent)] opacity-40"
          />

          {/* curtain panels - slide out on exit */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
          />
          {/* gold seam line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
            className="absolute left-0 right-0 top-1/2 h-px origin-center bg-gold/60"
            aria-hidden
          />

          {/* top / bottom frame lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
            className="absolute left-6 right-6 top-6 h-px origin-left bg-gradient-to-r from-transparent via-gold/40 to-transparent md:left-10 md:right-10"
            aria-hidden
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
            className="absolute bottom-6 left-6 right-6 h-px origin-right bg-gradient-to-r from-transparent via-gold/40 to-transparent md:bottom-10 md:left-10 md:right-10"
            aria-hidden
          />

          {/* center content */}
          <div className="relative z-10 flex w-full max-w-[720px] flex-col items-center px-6 text-center">
            {/* eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.25 }}
              className="text-[9px] font-semibold uppercase text-mist/60 md:text-[10px]"
            >
              Delhi Public School · Ranipur · Haridwar
            </motion.p>

            {/* logo */}
            <div className="relative mt-6 flex flex-col items-center">
              <div className="flex items-baseline gap-[0.12em] overflow-hidden">
                {"DPSMUN".split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "110%", rotateX: 35, opacity: 0 }}
                    animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.45 + i * 0.06, ease: EASE_OUT }}
                    className="inline-block font-display text-[42px] font-medium tracking-[0.16em] text-paper md:text-[56px]"
                    style={{ transformPerspective: 800 } as any}
                  >
                    {ch}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.95, ease: EASE_OUT }}
                  className="ml-3 font-display text-[22px] font-light italic tracking-[0.02em] text-gold md:text-[28px]"
                >
                  ’26
                </motion.span>
              </div>

              {/* divider */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
                className="mt-5 h-px w-[200px] origin-center bg-gradient-to-r from-transparent via-gold to-transparent md:w-[280px]"
              />

              {/* tagline */}
              <motion.p
                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 1.05, ease: EASE_OUT }}
                className="mt-5 font-display text-[13px] uppercase tracking-[0.38em] text-paper md:text-[13px]"
              >
                The <span className="italic font-light normal-case tracking-[0.01em] text-gold-soft">best</span> is back
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.25 }}
                className="mt-2 text-[10px] uppercase tracking-[0.28em] text-mist/55"
              >
                Edition Three · 15 — 17 October 2026 · Classes 6 to 12
              </motion.p>
            </div>

            {/* progress */}
            <div className="mt-10 flex w-full max-w-[320px] flex-col items-center gap-3">
              <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gold"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <div className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.22em]">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-mist/50"
                >
                  Opening
                </motion.span>
                <motion.span
                  className="font-mono text-gold tabular-nums"
                  aria-live="polite"
                >
                  {Math.round(progress).toString().padStart(2, "0")}%
                </motion.span>
              </div>
            </div>

            {/* dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="mt-6 flex items-center gap-2"
              aria-hidden
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
                  className="h-1 w-1 rounded-full bg-gold"
                />
              ))}
              <span className="ml-3 h-px w-8 bg-white/10" aria-hidden />
              <span className="text-[9px] uppercase tracking-[0.2em] text-mist/40">Haridwar</span>
            </motion.div>
          </div>

          {/* skip */}
          <AnimatePresence>
            {allowSkip && (
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                onClick={() => setShow(false)}
                className="absolute bottom-6 right-6 z-20 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/70 backdrop-blur transition-colors hover:bg-white/10 hover:text-paper md:bottom-10 md:right-10"
              >
                Skip →
              </motion.button>
            )}
          </AnimatePresence>

          {/* bottom edition badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.6, delay: 1.4, ease: EASE_OUT }}
            className="absolute bottom-6 left-6 hidden items-center gap-3 md:flex md:bottom-10 md:left-10"
            aria-hidden
          >
            <span className="h-6 w-px bg-gold/30" />
            <span className="text-[10px] uppercase leading-none tracking-[0.22em] text-mist/55">
              DPSMUN
              <br />
              <span className="text-gold/80">Third Edition</span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
