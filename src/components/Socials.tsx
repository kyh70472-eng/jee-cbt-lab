"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import AnimatedHeading from "./AnimatedHeading";

const artists = [
  {
    name: "Boyka",
    edition: "Edition 01",
    note: "First artist announced for the biggest night of Haridwar.",
    img: "/photos/DAi8iPcoEMx_cover.jpg",
  },
  {
    name: "Exbow",
    edition: "Edition 01",
    note: "As unique as his name is his sound.",
    img: "/photos/DAnUGijoKBp_cover.jpg",
  },
  {
    name: "Kabir Arora",
    edition: "Edition 01",
    note: "From pulsating electronic beats to smooth R&B.",
    img: "/photos/DAn9j5fzjTT_cover.jpg",
  },
  {
    name: "Khyber13",
    edition: "Edition 02",
    note: "The renowned headliner of our second socials night.",
    img: "/photos/DPeLQzpkrP7_cover.jpg",
  },
];

export default function Socials() {
  const reduce = useReducedMotion();
  return (
    <section id="socials" className="border-y border-white/[0.06] bg-ink-2 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">After hours</p>
          <AnimatedHeading className="max-w-3xl font-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.05] tracking-tight">The night the blazers come off.</AnimatedHeading>
          <p className="mt-5 max-w-xl leading-relaxed text-mist">
            Every edition closes with a stage of its own. Here is who has owned it so far. The third lineup drops on Instagram first.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
          {artists.map((artist, i) => (
            <Reveal key={artist.name} delay={reduce ? 0 : i * 0.06} y={14}>
              <TiltCard className="h-full">
                <motion.figure
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group h-full overflow-hidden rounded-xl border border-white/[0.08] bg-ink"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <motion.div whileHover={reduce ? undefined : { scale: 1.06 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }} className="h-full w-full">
                      <Image src={artist.img} alt={`${artist.name}, DPSMUN socials artist`} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                    </motion.div>
                  </div>
                  <figcaption className="border-t border-white/[0.06] p-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold/70">{artist.edition}</p>
                    <p className="mt-2 font-display text-lg tracking-tight md:text-xl">{artist.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-mist">{artist.note}</p>
                  </figcaption>
                </motion.figure>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-xs uppercase tracking-[0.25em] text-mist">Entry reserved for registered delegates only</p>
        </Reveal>
      </div>
    </section>
  );
}
