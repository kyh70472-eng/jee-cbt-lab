"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 320, damping: 28 });
  const springY = useSpring(y, { stiffness: 320, damping: 28 });
  const springX2 = useSpring(x, { stiffness: 140, damping: 26 });
  const springY2 = useSpring(y, { stiffness: 140, damping: 26 });
  const springX3 = useSpring(x, { stiffness: 90, damping: 22 });
  const springY3 = useSpring(y, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    setIsTouch(touch);
    if (touch) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [data-cursor='hover']")) setHovering(true);
      else setHovering(false);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (isTouch) return null;

  return (
    <>
      <motion.div
        style={{ x: springX3, y: springY3 }}
        className="pointer-events-none fixed left-0 top-0 z-[68] hidden -translate-x-1/2 -translate-y-1/2 md:block"
        aria-hidden
      >
        <div className="h-14 w-14 -translate-x-[26px] -translate-y-[26px] rounded-full border border-gold/15" />
      </motion.div>
      <motion.div
        style={{ x: springX2, y: springY2 }}
        className="pointer-events-none fixed left-0 top-0 z-[69] hidden -translate-x-1/2 -translate-y-1/2 md:block"
        aria-hidden
      >
        <div className="h-8 w-8 -translate-x-[15px] -translate-y-[15px] rounded-full border border-white/20" />
      </motion.div>
      <motion.div
        style={{ x: springX, y: springY }}
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden -translate-x-1/2 -translate-y-1/2 mix-blend-difference md:block"
        aria-hidden
      >
        <motion.div
          animate={{ scale: hovering ? 1.7 : 1, opacity: hovering ? 1 : 0.9 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className="h-3 w-3 rounded-full bg-paper"
        />
      </motion.div>
      <motion.div
        style={{ x: springX, y: springY }}
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden -translate-x-1/2 -translate-y-1/2 md:block"
        aria-hidden
      >
        <motion.div
          animate={{ scale: hovering ? 2 : 1, rotate: hovering ? 90 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="h-8 w-8 -translate-x-[13px] -translate-y-[13px] rounded-full border border-gold/40"
        />
      </motion.div>
    </>
  );
}
