export default function Marquee() {
  const items = ["DPSMUN 2026", "The biggest MUN of Uttarakhand", "Diplomacy meets action", "15 to 17 October"];
  const all = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/[0.07] bg-ink py-3">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap will-change-transform hover:[animation-play-state:paused]">
        {all.map((t, i) => (
          <span key={`a-${i}`} className="flex items-center gap-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-mist/70">{t}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />
          </span>
        ))}
      </div>
      <div className="mt-2 flex w-max animate-marquee items-center gap-10 whitespace-nowrap will-change-transform [animation-direction:reverse] [animation-duration:22s] hover:[animation-play-state:paused]">
        {all.map((t, i) => (
          <span key={`b-${i}`} className="flex items-center gap-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-paper/40">{t}</span>
            <span className="h-px w-6 bg-white/10" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
