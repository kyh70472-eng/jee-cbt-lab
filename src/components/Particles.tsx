"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type Dot = { id: number; x: number; y: number; size: number; dur: number; delay: number };

export default function Particles() {
  const reduce = useReducedMotion();
  const [dots, setDots] = useState<Dot[]>([]);
  useEffect(() => {
    if (reduce) return;
    setDots(
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 1.2 + Math.random() * 3,
        dur: 10 + Math.random() * 9,
        delay: Math.random() * 5,
      }))
    );
  }, [reduce]);
  if (reduce || dots.length === 0) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d) => (
        <motion.span
          key={d.id}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [-12, -22, -12], opacity: [0, 0.5, 0], x: [0, (d.id % 2 === 0 ? 6 : -6), 0] }}
          transition={{ duration: d.dur, repeat: Infinity, delay: d.delay, ease: "easeInOut" }}
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size }}
          className="absolute rounded-full bg-gold blur-[0.5px]"
        />
      ))}
    </div>
  );
}
