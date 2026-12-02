"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AnimatedHeading({
  children,
  className,
  as = "h2",
}: {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const reduce = useReducedMotion();
  const words = children.split(" ");
  const Tag: any = as;
  if (reduce) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag className={`${className} group`} aria-label={children}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1">
          <motion.span
            initial={{ y: "130%", rotate: 4, opacity: 0, filter: "blur(10px)", scale: 0.9 }}
            whileInView={{ y: "0%", rotate: 0, opacity: 1, filter: "blur(0px)", scale: 1 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.78, delay: i * 0.065, ease: EASE }}
            whileHover={{ y: -4, scale: 1.04, color: "#d4a93c" }}
            whileTap={{ scale: 0.96 }}
            className="inline-block will-change-transform cursor-default"
            style={{ display: "inline-block" }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
