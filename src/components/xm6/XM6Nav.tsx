"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { seekBus } from "./seekBus";

const LINKS: { label: string; kind: "anchor" | "seek"; target: string }[] = [
  { label: "Overview", kind: "anchor", target: "#overview" },
  { label: "Technology", kind: "seek", target: "0.29" },
  { label: "Noise Cancelling", kind: "seek", target: "0.52" },
  { label: "Specs", kind: "anchor", target: "#technology" },
  { label: "Buy", kind: "anchor", target: "#buy" },
];

export default function XM6Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[#050505]/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex h-12 max-w-7xl items-center justify-between px-5 md:px-8">
        <a
          href="#overview"
          className="text-[13px] font-semibold uppercase tracking-[0.22em] text-white/90"
        >
          Sony
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
          {LINKS.map((l) =>
            l.kind === "anchor" ? (
              <a
                key={l.label}
                href={l.target}
                className="text-[12px] font-medium text-white/55 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ) : (
              <button
                key={l.label}
                onClick={() => seekBus.seek?.(Number(l.target))}
                className="cursor-pointer text-[12px] font-medium text-white/55 transition-colors hover:text-white"
              >
                {l.label}
              </button>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#buy"
            className="group relative hidden rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] p-px transition-shadow hover:shadow-[0_0_24px_rgba(0,214,255,0.35)] sm:inline-flex"
          >
            <span className="inline-flex items-center rounded-full bg-[#050505]/85 px-4 py-1.5 text-[12px] font-semibold text-white backdrop-blur transition-colors group-hover:bg-[#0050ff]/25">
              Experience WH-1000XM6
            </span>
          </a>
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={`h-px w-4 bg-white/70 transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-4 bg-white/70 transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-white/[0.06] bg-[#050505]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.kind === "anchor" ? l.target : "#overview"}
                  onClick={(e) => {
                    setOpen(false);
                    if (l.kind === "seek") {
                      e.preventDefault();
                      seekBus.seek?.(Number(l.target));
                    }
                  }}
                  className="py-2.5 text-sm font-medium text-white/65 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#buy"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-fit rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] px-5 py-2 text-[13px] font-semibold text-white"
              >
                Experience WH-1000XM6
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
