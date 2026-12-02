"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { navLinks, site } from "@/config/site";
import { scrollToHash } from "./SmoothScroll";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const y = useMotionValue(0);
  const { scrollY } = useScroll();
  const ySpring = useSpring(y, { stiffness: 280, damping: 28 });
  const headerY = useTransform(ySpring, (v) => (open ? 0 : v));
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  useEffect(() => {
    const onScroll = () => {
      const curr = window.scrollY;
      setScrolled(curr > 24);
      const diff = curr - lastY.current;
      if (!open) {
        if (curr > 140 && diff > 6) y.set(-72);
        else if (diff < -6 || curr < 80) y.set(0);
      }
      lastY.current = curr;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, y]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToHash(href), open ? 220 : 0);
  };

  return (
    <>
      <motion.header
        style={{ y: headerY }}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/10"
      >
        <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0 bg-ink/80 backdrop-blur-md" aria-hidden />
        <div className={`absolute inset-0 transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"} border-b border-white/10`} aria-hidden />
        <div className="relative mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 md:px-10">
          <a href="#top" onClick={go("#top")} className="group flex items-center gap-3" aria-label={`${site.shortName} home`}>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 320, damping: 20 }}>
              <Image src="/photos/profile.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full border border-gold/40 object-cover" />
            </motion.div>
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-wide text-paper">{site.shortName}</span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-mist">Haridwar · Edition Three</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={go(link.href)}
                className="relative text-[13px] font-medium uppercase tracking-[0.18em] text-mist transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
            <motion.a
              href={site.registerUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold underline decoration-gold/30 underline-offset-4 hover:decoration-gold"
            >
              Register →
            </motion.a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 lg:hidden"
          >
            <span className={`h-px w-5 bg-paper transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-paper transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.header>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-ink/97 backdrop-blur-xl lg:hidden"
        >
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={go(link.href)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
              className="py-3 font-display text-4xl text-paper"
            >
              {link.label}
            </motion.a>
          ))}
          <motion.a
            href={site.registerUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.45 }}
            className="mt-6 rounded-full bg-gold px-8 py-4 font-bold uppercase tracking-[0.14em] text-ink"
          >
            Register now
          </motion.a>
        </motion.div>
      )}
    </>
  );
}
