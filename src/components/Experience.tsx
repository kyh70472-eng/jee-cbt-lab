"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedHeading from "./AnimatedHeading";

const cards = [
  {
    number: "01",
    title: "Committee sessions",
    body: "Fierce, fast paced debate where diplomacy meets action. Speak, negotiate and push your resolution through rooms that never sit still.",
  },
  {
    number: "02",
    title: "International press",
    body: "Not everyone holds the gavel. The reporters, photographers and cartoonists of the IP chase every story as it breaks, and their spots go first.",
  },
  {
    number: "03",
    title: "Socials night",
    body: "One evening the blazers come off. A headline artist, a themed floor, and an entry list reserved for registered delegates only.",
  },
  {
    number: "04",
    title: "Connections that last",
    body: "Delegates from across Uttarakhand and beyond, some of the brightest minds you will meet at this age, and memories that stay long after the last session.",
  },
];

export default function Experience() {
  const reduce = useReducedMotion();
  return (
    <section id="experience" className="border-y border-white/[0.06] bg-[#090f1f]">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">The experience</p>
              <AnimatedHeading className="max-w-[14ch] font-display text-[clamp(2.5rem,4.5vw,3.8rem)] leading-[0.95] tracking-[-0.02em]">Four things you will talk about on the ride home.</AnimatedHeading>
              <p className="mt-6 max-w-[32ch] text-sm leading-relaxed text-mist/70">Not a checklist, a sequence. Each part earns the next.</p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {cards.map((card, i) => (
                <motion.div
                  key={card.number}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={reduce ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: reduce ? 0 : i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
                  whileHover={reduce ? undefined : { x: 4 }}
                  className="grid gap-4 py-8 md:grid-cols-[48px_1fr] md:gap-8 md:py-10"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-gold/60">{card.number}</span>
                  <div>
                    <h3 className="font-display text-xl tracking-tight md:text-2xl">{card.title}</h3>
                    <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.75] text-mist">{card.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
