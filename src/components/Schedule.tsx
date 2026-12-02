"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";
import Reveal from "./Reveal";
import AnimatedHeading from "./AnimatedHeading";

const days = [
  {
    date: "15",
    month: "October",
    title: "Junior MUN",
    body: "A full day built for classes 6 to 8, with their own committees and their own gavels. The next generation takes the floor first.",
    chip: "Classes 6 to 8",
  },
  {
    date: "16",
    month: "October",
    title: "Main MUN opens",
    body: "Committees come to order at Ranipur. Two days of debate, drafting and diplomacy begin for the senior conference.",
    chip: "Classes 9 to 12",
  },
  {
    date: "17",
    month: "October",
    title: "Main MUN closes",
    body: "Final sessions and the closing ceremony. Resolutions pass, gavels fall one last time, and edition three enters history.",
    chip: "Classes 9 to 12",
  },
];

export default function Schedule() {
  const reduce = useReducedMotion();
  return (
    <section id="dates" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Reveal>
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Dates and venue</p>
        <AnimatedHeading className="max-w-[10ch] font-display text-[clamp(2.6rem,5vw,4rem)] leading-[0.95] tracking-[-0.02em]">Mark October.</AnimatedHeading>
      </Reveal>

      <div className="mt-16 grid gap-0 border-y border-white/[0.06] md:grid-cols-3">
        {days.map((day, i) => (
          <motion.article
            key={day.date}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: reduce ? 0 : i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
            whileHover={reduce ? undefined : { y: -2 }}
            className="border-white/[0.06] px-0 py-10 even:border-y md:border-l md:border-y-0 md:px-8 md:first:border-l-0 md:even:border-y-0"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-display text-6xl leading-none tracking-[-0.03em] text-gold md:text-[4.6rem]">{day.date}</span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-mist/60">{day.month}</span>
            </div>
            <h3 className="mt-6 font-display text-xl tracking-tight md:text-2xl">{day.title}</h3>
            <p className="mt-3 max-w-[32ch] text-sm leading-[1.7] text-mist">{day.body}</p>
            <span className="mt-6 inline-block rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-mist/70">{day.chip}</span>
          </motion.article>
        ))}
      </div>

      <Reveal delay={0.06}>
        <motion.div whileHover={reduce ? undefined : { y: -2 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="mt-10 flex flex-col items-start justify-between gap-6 border border-white/[0.06] px-6 py-6 md:flex-row md:items-center md:px-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold/70">Venue</p>
            <p className="mt-2 font-display text-lg md:text-xl">{site.venue}, Uttarakhand</p>
            <p className="mt-1 text-sm text-mist/70">Committee matrices and full schedules drop on Instagram first.</p>
          </div>
          <a href={site.registerUrl} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-medium uppercase tracking-[0.14em] text-gold underline decoration-gold/30 underline-offset-4 hover:decoration-gold">
            Register through Linktree →
          </a>
        </motion.div>
      </Reveal>
    </section>
  );
}
