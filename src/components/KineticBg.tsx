"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function KineticBg() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute top-[18%] flex whitespace-nowrap font-display text-[13rem] leading-none tracking-[-0.05em] text-paper/[0.025] will-change-transform"
      >
        <span>DPSMUN — MUN — HARIDWAR — DIPLOMACY — DEBATE — SOCIALS —&nbsp;</span>
        <span>DPSMUN — MUN — HARIDWAR — DIPLOMACY — DEBATE — SOCIALS —&nbsp;</span>
      </motion.div>
      <motion.div
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        className="absolute top-[52%] flex whitespace-nowrap font-display text-[11rem] leading-none tracking-[-0.05em] text-gold/[0.04] will-change-transform"
      >
        <span>EDITION THREE — THE BEST IS BACK — REGISTER NOW —&nbsp;</span>
        <span>EDITION THREE — THE BEST IS BACK — REGISTER NOW —&nbsp;</span>
      </motion.div>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[12%] flex whitespace-nowrap font-display text-[9rem] leading-none tracking-[-0.05em] text-paper/[0.02] will-change-transform"
      >
        <span>VINTAGE VOGUE — LUMINOUS FOREST — BOYKA — EXBOW — KABIR —&nbsp;</span>
        <span>VINTAGE VOGUE — LUMINOUS FOREST — BOYKA — EXBOW — KABIR —&nbsp;</span>
      </motion.div>
    </div>
  );
}
