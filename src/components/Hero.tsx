"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import FloatingOrbs from "./FloatingOrbs";
import Particles from "./Particles";
import MagneticButton from "./MagneticButton";
import { site } from "@/config/site";
import { scrollToHash } from "./SmoothScroll";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function SplitWord({ text, isGold }: { text: string; isGold?: boolean }) {
  return (
    <span className="inline-block overflow-hidden">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", rotateX: -32, opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", rotateX: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.75, delay: 0.35 + i * 0.04, ease: EASE }}
          className={`inline-block will-change-transform ${isGold ? "font-display italic font-light gold-shimmer" : ""}`}
          style={{ transformPerspective: 700 } as any}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 30, damping: 18 });
  const springY = useSpring(my, { stiffness: 30, damping: 18 });
  const mouseX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const mouseY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1, 0]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section ref={ref} onMouseMove={handleMouseMove} id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <motion.div
        style={reduce ? undefined : ({ scale: videoScale, y: videoY, x: mouseX } as any)}
        className="absolute inset-0 will-change-transform"
      >
        <motion.video
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
          transition={reduce ? undefined : { duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full object-cover"
          autoPlay={!reduce}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/photos/DcTEzbtJHCV_cover.jpg"
        >
          <source src="/videos/DcTEzbtJHCV.mp4" type="video/mp4" />
        </motion.video>
      </motion.div>
      <div className="absolute inset-0 bg-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent" />
      <FloatingOrbs />
      <Particles />
      {!reduce && (
        <>
          <motion.div
            animate={{ y: [0, -18, 0], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-[8%] top-[18%] hidden h-[420px] w-[420px] rounded-full bg-gold/[0.07] blur-[70px] lg:block"
            aria-hidden
          />
          <motion.div
            animate={{ x: ["0%", "100%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute bottom-[22%] left-0 hidden whitespace-nowrap font-display text-[11rem] leading-none tracking-[-0.04em] text-paper/[0.03] lg:block"
            aria-hidden
          >
            DPSMUN — DPSMUN — DPSMUN — DPSMUN — DPSMUN — DPSMUN — DPSMUN — DPSMUN —
          </motion.div>
        </>
      )}

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 md:px-10 md:pb-14 md:pt-32"
      >
        <motion.p variants={item} className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
          <motion.span
            initial={reduce ? false : { scaleX: 0 }}
            animate={reduce ? {} : { scaleX: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            className="h-px w-8 origin-left bg-gold"
            aria-hidden
          />
          {site.edition} · October 2026 · Haridwar
        </motion.p>

        <h1 className="max-w-[9ch] font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.92] tracking-[-0.02em]">
          <span className="inline-block overflow-hidden">
            <SplitWord text="The" />
          </span>{" "}
          <span className="inline-block overflow-hidden">
            <SplitWord text="best" isGold />
          </span>{" "}
          <span className="inline-block overflow-hidden">
            <SplitWord text="is" />
          </span>{" "}
          <span className="inline-block overflow-hidden">
            <SplitWord text="back." />
          </span>
        </h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-[42ch] text-[15px] leading-[1.75] text-mist md:text-[17px]"
        >
          DPSMUN returns to Delhi Public School, Ranipur on{" "}
          <span className="text-paper">{site.datesLabel.replace("&", "and")}</span>. Three days of fierce debate, new friendships and a socials night this city will talk about all year.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-6">
          <MagneticButton
            href={site.registerUrl}
            target="_blank"
            rel="noreferrer"
            className="relative overflow-hidden rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink"
          >
            <motion.span
              aria-hidden
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.2, ease: [0.22, 1, 0.36, 1] as const }}
              style={{ skewX: -14 } as any}
            />
            <span className="relative">{site.registerLabel}</span>
          </MagneticButton>
          <motion.button
            type="button"
            onClick={() => scrollToHash("#films")}
            whileHover={reduce ? undefined : { x: 6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-paper/75 transition-colors hover:text-gold"
          >
            Watch our films{" "}
            <motion.span aria-hidden animate={reduce ? undefined : { x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
              →
            </motion.span>
          </motion.button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-[11px] uppercase tracking-[0.2em] text-mist/70"
        >
          <motion.span whileHover={reduce ? undefined : { y: -2 }} className="inline-block">
            15th · 16th · 17th October
          </motion.span>
          <span className="hidden h-3 w-px self-center bg-white/20 md:block" aria-hidden />
          <motion.span whileHover={reduce ? undefined : { y: -2 }} className="inline-block">
            DPS Ranipur, Haridwar
          </motion.span>
          <span className="hidden h-3 w-px self-center bg-white/20 md:block" aria-hidden />
          <motion.span whileHover={reduce ? undefined : { y: -2 }} className="inline-block">
            Classes 6 to 12
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
