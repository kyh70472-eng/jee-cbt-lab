export default function XM6Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left">
        <p className="text-xs text-white/35">
          © 2026 WH-1000XM6 — Concept Experience
        </p>
        <nav className="flex items-center gap-6 text-xs text-white/40">
          <a href="#overview" className="transition-colors hover:text-white/80">
            Overview
          </a>
          <a href="#technology" className="transition-colors hover:text-white/80">
            Technology
          </a>
          <a href="#buy" className="transition-colors hover:text-white/80">
            Buy
          </a>
        </nav>
        <p className="max-w-xs text-[11px] leading-relaxed text-white/25">
          Unofficial concept experience. Sony and WH-1000XM6 are trademarks of
          Sony Group Corporation.
        </p>
      </div>
    </footer>
  );
}
