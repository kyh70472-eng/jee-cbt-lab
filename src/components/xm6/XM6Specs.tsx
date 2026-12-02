"use client";

import { motion } from "framer-motion";

const SPECS = [
  { value: "30mm", label: "Carbon Fiber Composite Driver", sub: "Studio-grade clarity" },
  { value: "QN3", label: "Processing Engine", sub: "Real-time adaptive NC" },
  { value: "30h", label: "Battery Life", sub: "3-min charge = 3h playback" },
  { value: "×12", label: "Microphone Array", sub: "Auto NC Optimizer" },
  { value: "LDAC", label: "Hi-Res Wireless", sub: "Bluetooth 5.4 · Multipoint" },
];

export default function XM6Specs() {
  return (
    <section
      id="technology"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 md:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#00d6ff]/75">
          Technical Specifications
        </p>
        <h2 className="text-glow-xm6 mt-4 max-w-xl text-3xl font-semibold tracking-tight text-white/90 md:text-5xl">
          Every detail, obsessed over.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SPECS.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-[#00d6ff]/25 hover:bg-white/[0.035]"
            >
              <p className="text-gradient-xm6 text-3xl font-semibold tracking-tight">
                {spec.value}
              </p>
              <p className="mt-3 text-[13px] font-medium leading-snug text-white/75">
                {spec.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/40">{spec.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
