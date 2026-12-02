"use client";

import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import AnimatedHeading from "./AnimatedHeading";

const stats = [
  { value: "03", numeric: 3, suffix: "", label: "Editions" },
  { value: "50K+", numeric: 50, suffix: "K+", label: "Film views" },
  { value: "6,300+", numeric: 6300, suffix: "+", label: "Community likes" },
  { value: "04", numeric: 4, suffix: "", label: "Headline artists" },
];

function AnimatedNumber({ numeric, suffix }: { numeric: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 50, damping: 20 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (inView && !reduce) mv.set(numeric);
    else if (reduce) mv.set(numeric);
  }, [inView, mv, numeric, reduce]);

  useEffect(() => {
    if (reduce) return;
    const unsub = spring.on("change", (v) => {
      if (ref.current) {
        if (numeric >= 1000) ref.current.textContent = Math.round(v).toLocaleString() + suffix;
        else if (suffix === "K+") ref.current.textContent = Math.round(v) + suffix;
        else ref.current.textContent = String(Math.round(v)).padStart(2, "0") + suffix;
      }
    });
    return () => unsub();
  }, [spring, numeric, suffix, reduce]);

  if (reduce) return <span>{numeric >= 1000 ? numeric.toLocaleString() + suffix : String(numeric).padStart(suffix ? 1 : 2, "0") + suffix}</span>;
  return <span ref={ref}>0{suffix}</span>;
}

export default function Story() {
  const imgRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  return (
    <section id="story" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Our story</p>
            <AnimatedHeading className="max-w-[12ch] font-display text-[clamp(2.6rem,5.5vw,4.2rem)] leading-[0.95] tracking-[-0.02em] text-ink">Three editions young.</AnimatedHeading>
            <AnimatedHeading className="max-w-[12ch] font-display text-[clamp(2.6rem,5.5vw,4.2rem)] leading-[0.95] tracking-[-0.02em] text-charcoal">Already a tradition.</AnimatedHeading>
          </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 max-w-[58ch] space-y-6 text-[15px] leading-[1.85] text-charcoal">
                <p>
                  DPSMUN began in November 2024 with one promise: give this city a Model United Nations it had never seen. Delegates arrived, committees clashed, and the night ended under the lights of The Vintage Vogue, our first socials, with Boyka, Exbow and DJ Kabir Arora on the decks.
                </p>
                <p>
                  In October 2025 we came back bigger. Two louder days at Ranipur, Khyber13 headlining a socials night that filled the floor, and one message from every delegate on the way out: see you next year.
                </p>
                <motion.p initial={reduce ? false : { opacity: 0, x: -12 }} whileInView={reduce ? {} : { opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }} className="border-l border-gold/30 pl-6 text-[16px] leading-[1.8] text-ink">
                  The third edition arrives this October with something new. A full junior MUN for classes 6 to 8 joins the main conference for classes 9 to 12, registrations are already open, and your chair is waiting.
                </motion.p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-10">
            <motion.figure
              ref={imgRef}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="overflow-hidden rounded-xl border border-ink/10 bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.div
                  initial={reduce ? false : { scale: 1.06 }}
                  whileInView={reduce ? {} : { scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
                  className="h-full w-full"
                >
                  <Image src="/photos/DPQjuslEp_U_slide3.jpg" alt="Delegates at DPSMUN, second edition" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                </motion.div>
              </div>
              <figcaption className="border-t border-ink/10 bg-paper px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-slate">
                Second edition, Ranipur · October 2025 · 420 delegates
              </figcaption>
            </motion.figure>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-20 border-y border-ink/10">
            <dl className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="border-ink/10 px-6 py-8 even:border-l md:border-l md:first:border-l-0 md:even:border-l">
                  <dd className="font-display text-[2rem] leading-none tracking-tight text-ink md:text-[2.4rem]">
                    <AnimatedNumber numeric={s.numeric} suffix={s.suffix} />
                  </dd>
                  <dd className="mt-3 text-[10px] uppercase tracking-[0.22em] text-slate">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
