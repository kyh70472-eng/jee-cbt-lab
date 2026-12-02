"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function FloatingOrbs() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        animate={{ y: [0, -32, 0], x: [0, 16, 0], scale: [1, 1.04, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-12 top-[10%] h-[560px] w-[560px] rounded-full bg-gold/[0.07] blur-[78px]"
      />
      <motion.div
        animate={{ y: [0, 26, 0], x: [0, -14, 0], scale: [1, 1.06, 1], opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute -left-20 bottom-[16%] h-[640px] w-[640px] rounded-full bg-gold/[0.06] blur-[88px]"
      />
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0], opacity: [0.14, 0.26, 0.14] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute left-[32%] top-[36%] h-[420px] w-[420px] rounded-full bg-paper/[0.05] blur-[64px]"
      />
      <motion.div
        animate={{ y: [0, 18, 0], opacity: [0.12, 0.22, 0.12], rotate: [0, 8, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
        className="absolute right-[28%] bottom-[8%] h-[320px] w-[320px] rounded-full bg-gold/[0.04] blur-[60px]"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0, 0.15, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", repeatDelay: 1 }}
        className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold blur-[2px]"
      />
    </div>
  );
}
