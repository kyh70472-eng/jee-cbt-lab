"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

export default function ClosingCTA() {
  const reduce = useReducedMotion();
  return (
    <section id="register" className="relative overflow-hidden border-t border-white/[0.07] py-28 md:py-40">
      {!reduce && (
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[80px]"
          aria-hidden
        />
      )}
      <div className="relative mx-auto max-w-[1400px] px-5 text-center md:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">Registrations open</p>
            <h2 className="font-display text-[clamp(3rem,9vw,6.5rem)] leading-none tracking-tight">
              Take the <em className="italic gold-shimmer">podium</em>.
            </h2>
            <p className="mx-auto mt-7 max-w-xl leading-relaxed text-mist md:text-lg">
              Delegate registrations for the third edition are live right now, and they will close without much warning. They always do.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <MagneticButton
                href={site.registerUrl}
                target="_blank"
                rel="noreferrer"
                className="relative overflow-hidden rounded-full bg-gold px-10 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink"
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-0 bg-white/15"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2, ease: [0.22, 1, 0.36, 1] as const }}
                  style={{ skewX: -12 } as any}
                />
                <span className="relative">Register now</span>
              </MagneticButton>
              <motion.a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={reduce ? undefined : { x: 4 }}
                className="group inline-flex items-center gap-2 py-4 text-sm font-medium uppercase tracking-[0.14em] text-paper/70 transition-colors hover:text-gold"
              >
                Message us on Instagram <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </motion.a>
            </div>
            <p className="mt-10 text-[11px] uppercase tracking-[0.18em] text-mist/60">
              Registration runs through our official Linktree · Powered by {site.partnerName}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
