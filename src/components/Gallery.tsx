"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Reveal from "./Reveal";
import AnimatedHeading from "./AnimatedHeading";

const tiles = [
  { src: "/photos/DPQjuslEp_U_slide2.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DPQjuslEp_U_slide4.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DcRBgzVSL3s_cover.jpg", aspect: "aspect-[3/4]", url: "https://www.instagram.com/p/DcRBgzVSL3s/" },
  { src: "/photos/DPQjuslEp_U_slide5.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DPQjuslEp_U_slide7.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DPQjuslEp_U_slide9.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DPT6_XBiGI1_cover.jpg", aspect: "aspect-[3/4]", url: "https://www.instagram.com/p/DPT6_XBiGI1/" },
  { src: "/photos/DPQjuslEp_U_slide10.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DPQjuslEp_U_slide11.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DPQjuslEp_U_slide12.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
  { src: "/photos/DcTEzbtJHCV_cover.jpg", aspect: "aspect-[3/4]", url: "https://www.instagram.com/p/DcTEzbtJHCV/" },
  { src: "/photos/DPQjuslEp_U_slide6.jpg", aspect: "aspect-[3/2]", url: "https://www.instagram.com/p/DPQjuslEp_U/" },
];

export default function Gallery() {
  const reduce = useReducedMotion();
  return (
    <section id="gallery" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Reveal>
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">From our camera rolls</p>
        <AnimatedHeading className="font-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.05] tracking-tight">Proof it happened.</AnimatedHeading>
      </Reveal>

      <div className="mt-14 columns-2 gap-5 md:columns-3 md:gap-6 lg:columns-4 [&>*]:mb-5 md:[&>*]:mb-6">
        {tiles.map((tile, i) => (
          <motion.a
            key={tile.src}
            href={tile.url}
            target="_blank"
            rel="noreferrer"
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96, filter: "blur(6px)" }}
            whileInView={reduce ? {} : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: reduce ? 0 : (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] as const }}
            whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
            className={`relative block break-inside-avoid ${tile.aspect} overflow-hidden rounded-xl border border-white/[0.08] bg-ink-2`}
            aria-label="View the original post on Instagram"
          >
            <Image src={tile.src} alt="DPSMUN moment" fill sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw" className="object-cover" />
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
              transition={{ duration: 0.3 }}
            />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] as const }}
              className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-gold/60"
            />
          </motion.a>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-10 text-center text-xs uppercase tracking-[0.25em] text-mist">Tap any photo to see it on our Instagram</p>
      </Reveal>
    </section>
  );
}
