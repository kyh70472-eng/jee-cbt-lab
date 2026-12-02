"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import AnimatedHeading from "./AnimatedHeading";

const featured = {
  src: "/videos/DcTEzbtJHCV.mp4",
  poster: "/photos/DcTEzbtJHCV_cover.jpg",
  title: "Edition three announcement",
  meta: "August 2026 · The third time is the charm",
};

const cards = [
  {
    src: "/videos/DPT6_XBiGI1.mp4",
    poster: "/photos/DPT6_XBiGI1_cover.jpg",
    title: "The countdown",
    meta: "15,000+ views · Edition three hype",
  },
  {
    src: "/videos/C-kwMrntkWC.mp4",
    poster: "/photos/C-kwMrntkWC_cover.jpg",
    title: "Where it all began",
    meta: "November 2024",
  },
  {
    src: "/videos/DRXc-qTkmHq.mp4",
    poster: "/photos/DRXc-qTkmHq_cover.jpg",
    title: "Thank you, Haridwar",
    meta: "After edition two",
  },
  {
    src: "/videos/DAgX5hKvn_p.mp4",
    poster: "/photos/DAgX5hKvn_p_cover.jpg",
    title: "Vintage Vogue nights",
    meta: "Edition one socials",
  },
];

function PlayIcon() {
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-ink/55 backdrop-blur">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#d4a93c" aria-hidden style={{ marginLeft: 2 }}>
        <path d="M8 5.5v13l11-6.5z" />
      </svg>
    </span>
  );
}

function FilmCard({ film }: { film: (typeof cards)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const reduce = useReducedMotion();

  const safePlay = () => {
    const v = ref.current;
    if (!v) return;
    const p = v.play();
    if (p !== undefined) {
      playPromiseRef.current = p;
      p.then(() => setPlaying(true)).catch(() => {});
    } else {
      setPlaying(true);
    }
  };

  const safePause = () => {
    const v = ref.current;
    if (!v) return;
    const p = playPromiseRef.current;
    if (p) {
      p.then(() => {
        v.pause();
        setPlaying(false);
      }).catch(() => {
        v.pause();
        setPlaying(false);
      });
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) safePlay();
    else safePause();
  };

  return (
    <motion.figure
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="relative aspect-video cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-black"
    >
      <video
        ref={ref}
        src={film.src}
        poster={film.poster}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover"
        onClick={toggle}
        onMouseEnter={safePlay}
        onMouseLeave={safePause}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/30">
          <PlayIcon />
        </span>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-4">
        <p className="font-display text-base tracking-tight">{film.title}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{film.meta}</p>
      </figcaption>
    </motion.figure>
  );
}

export default function Films() {
  return (
    <section id="films" className="border-y border-white/[0.07] bg-[#090f1f] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">Films</p>
          <AnimatedHeading className="max-w-3xl font-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.05] tracking-tight">Press play on DPSMUN.</AnimatedHeading>
        </Reveal>

        <Reveal delay={0.08}>
          <figure className="mx-auto mt-12 max-w-[420px] overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-2">
            <div className="aspect-[9/16] bg-black">
              <video
                controls
                preload="metadata"
                poster={featured.poster}
                playsInline
                className="h-full w-full object-contain"
              >
                <source src={featured.src} type="video/mp4" />
              </video>
            </div>
            <figcaption className="flex items-baseline justify-between gap-4 border-t border-white/[0.06] bg-ink p-5">
              <span className="font-display text-lg tracking-tight md:text-xl">{featured.title}</span>
              <span className="text-right text-[10px] uppercase tracking-[0.2em] text-mist">{featured.meta}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((film) => (
            <FilmCard key={film.src} film={film} />
          ))}
        </div>
      </div>
    </section>
  );
}
