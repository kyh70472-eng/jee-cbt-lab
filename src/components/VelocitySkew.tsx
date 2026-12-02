"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export default function VelocitySkew({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const skew = useTransform(smoothVelocity, [-1200, 0, 1200], [-1.2, 0, 1.2]);
  if (reduce) return <>{children}</>;
  return (
    <motion.div ref={ref} style={{ skewY: skew, transformOrigin: "center" }}>
      {children}
    </motion.div>
  );
}
