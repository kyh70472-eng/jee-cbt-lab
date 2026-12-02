"use client";

import { useEffect, useRef, useState } from "react";
import Cover from "./Cover";
import { MediaCard, PlayButton, SectionHeader, Equalizer } from "./Bits";
import { usePlayer } from "./PlayerProvider";
import {
  ALBUMS,
  ALBUM_MAP,
  ARTISTS,
  ARTIST_MAP,
  PLAYLISTS,
  PLAYLIST_MAP,
  THEMES,
  TRACK_MAP,
  TRACKS,
  fmt,
} from "./data";
import type { View } from "./nav";
import { IconArrowLeft, IconArrowRight, IconHeartFill, IconPlay, IconTrend } from "./Icons";

function Shelf({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ left: false, right: true });

  const sync = () => {
    const el = ref.current;
    if (!el) return;
    setState({
      left: el.scrollLeft > 8,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 8,
    });
  };

  useEffect(() => {
    sync();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * 600, behavior: "smooth" });
  };

  return (
    <div className="group/shelf relative">
      <div
        ref={ref}
        className="nyx-hscroll -mx-1 flex gap-3 overflow-x-auto px-1 pb-2"
      >
        {children}
      </div>
      {state.left && (
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => nudge(-1)}
          className="absolute -left-3 top-[38%] z-10 hidden h-9 w-9 items-center justify-center rounded-full bg-[#1a1a1a] text-white shadow-lg transition hover:bg-[#2a2a2a] md:flex"
        >
          <IconArrowLeft size={18} />
        </button>
      )}
      {state.right && (
        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => nudge(1)}
          className="absolute -right-3 top-[38%] z-10 hidden h-9 w-9 items-center justify-center rounded-full bg-[#1a1a1a] text-white shadow-lg transition hover:bg-[#2a2a2a] md:flex"
        >
          <IconArrowRight size={18} />
        </button>
      )}
    </div>
  );
}

export default function HomeView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const p = usePlayer();
  const [greeting, setGreeting] = useState("Good evening");

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
  }, []);

  const quick = [
    { key: "liked", title: "Liked Songs", theme: THEMES.violet, view: { type: "liked" } as View, ids: p.liked },
    ...PLAYLISTS.slice(0, 5).map((pl) => ({
      key: pl.id,
      title: pl.title,
      theme: pl.theme,
      view: { type: "playlist", id: pl.id } as View,
      ids: pl.trackIds,
    })),
  ];

  const recentTracks = p.recent.map((id) => TRACK_MAP[id]).filter(Boolean).slice(0, 8);
  const recentAlbums = Array.from(new Set(recentTracks.map((t) => t.albumId)))
    .map((id) => ALBUM_MAP[id])
    .slice(0, 8);

  const newReleases = [...ALBUMS].sort((a, b) => b.year - a.year).slice(0, 8);
  const mixes = PLAYLISTS.filter((pl) => pl.id !== "p6");
  const topTracks = TRACKS.slice(0, 6);

  const featured = PLAYLIST_MAP["p6"];

  return (
    <div className="nyx-view px-4 pb-10 md:px-6">
      {/* greeting */}
      <section className="pt-2">
        <h1 className="nyx-display mb-5 text-[26px] font-black tracking-[-0.03em] text-white md:text-[32px]">
          {greeting}
        </h1>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {quick.map((q, i) => {
            const active = p.current && q.ids.includes(p.current.id);
            return (
              <button
                key={q.key}
                type="button"
                onClick={() => (q.key === "liked" ? onNavigate(q.view) : onNavigate(q.view))}
                className="group flex items-center gap-0 overflow-hidden rounded-md bg-white/[0.07] pr-3 text-left transition-colors hover:bg-white/[0.13]"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden">
                  {q.key === "liked" ? (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-400 text-white">
                      <IconHeartFill size={26} />
                    </div>
                  ) : (
                    <Cover theme={q.theme} seed={i + 2} />
                  )}
                </div>
                <span className="ml-3 min-w-0 flex-1 truncate text-[15px] font-bold text-white">
                  {q.title}
                </span>
                <span
                  className="relative flex h-12 w-12 shrink-0 items-center justify-center opacity-0 transition-opacity group-hover:opacity-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (active) p.togglePlay();
                    else if (q.ids.length) p.playContext(q.ids, 0);
                  }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-black shadow-lg">
                    {active && p.playing ? (
                      <Equalizer active />
                    ) : (
                      <IconPlay size={18} className="translate-x-[1px]" />
                    )}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* wrapped feature */}
      <section className="mt-8">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onNavigate({ type: "playlist", id: featured.id })}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onNavigate({ type: "playlist", id: featured.id });
            }
          }}
          className="nyx-feature group relative flex w-full cursor-pointer items-center gap-5 overflow-hidden rounded-xl p-5 text-left md:gap-8 md:p-7"
          style={{
            background:
              "linear-gradient(110deg, #1b1035 0%, #3b1355 40%, #7a1e3d 100%)",
          }}
        >
          <div className="relative h-24 w-24 shrink-0 rotate-[-4deg] overflow-hidden rounded-md shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105 md:h-32 md:w-32">
            <Cover theme={featured.theme} seed={9} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">
              Your 2026 in sound
            </p>
            <h2 className="nyx-display mt-1 text-[22px] font-black leading-tight tracking-[-0.03em] text-white md:text-[34px]">
              Nyxify Wrapped
            </h2>
            <p className="mt-1 max-w-md text-[12px] text-white/60 md:text-[13px]">
              {p.recent.length} tracks on repeat, {p.liked.length} saved. Relive the year.
            </p>
          </div>
          <div className="hidden shrink-0 md:block">
            <PlayButton ids={featured.trackIds} size="lg" />
          </div>
        </div>
      </section>

      {/* made for you */}
      <section className="mt-8">
        <SectionHeader
          title="Made for you"
          subtitle="Mixes built from what you keep hitting replay on."
          action="Show all"
          onAction={() => onNavigate({ type: "library" })}
        />
        <Shelf>
          {mixes.map((pl, i) => (
            <div key={pl.id} className="w-[168px] shrink-0 md:w-[180px]">
              <MediaCard
                title={pl.title}
                subtitle={pl.description}
                theme={pl.theme}
                seed={i + 3}
                ids={pl.trackIds}
                onClick={() => onNavigate({ type: "playlist", id: pl.id })}
              />
            </div>
          ))}
        </Shelf>
      </section>

      {/* recently played */}
      <section className="mt-8">
        <SectionHeader title="Jump back in" action="Show all" onAction={() => onNavigate({ type: "library" })} />
        <Shelf>
          {recentAlbums.map((al, i) => (
            <div key={al.id} className="w-[168px] shrink-0 md:w-[180px]">
              <MediaCard
                title={al.title}
                subtitle={`${al.year} • ${ARTIST_MAP[al.artistId].name}`}
                theme={al.theme}
                seed={i + 4}
                ids={al.trackIds}
                onClick={() => onNavigate({ type: "album", id: al.id })}
              />
            </div>
          ))}
          {recentAlbums.length === 0 && (
            <p className="py-6 text-[13px] text-[var(--muted)]">Play something and it shows up here.</p>
          )}
        </Shelf>
      </section>

      {/* top tracks */}
      <section className="mt-8">
        <SectionHeader title="Charts: Global Top 50" subtitle="What the world is playing right now." action="See chart" onAction={() => onNavigate({ type: "playlist", id: "p6" })} />
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {topTracks.map((t, i) => {
            const artist = ARTIST_MAP[t.artistId];
            const isCurrent = p.current?.id === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => p.toggleTrack(t.id, topTracks.map((x) => x.id))}
                className={`group flex items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-white/[0.07] ${
                  isCurrent ? "bg-white/[0.05]" : ""
                }`}
              >
                <span className="w-5 text-center text-[13px] font-semibold tabular-nums text-[var(--muted)]">
                  {i + 1}
                </span>
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded">
                  <Cover theme={ALBUM_MAP[t.albumId].theme} seed={i + 6} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-[14px] font-medium ${isCurrent ? "text-[var(--accent)]" : "text-white"}`}>
                    {t.title}
                  </p>
                  <p className="truncate text-[12px] text-[var(--muted)]">{artist.name}</p>
                </div>
                <span className="hidden text-[12px] tabular-nums text-[var(--muted)] sm:block">
                  {fmt(p.durations[t.id] ?? t.duration)}
                </span>
                <span className="flex h-8 w-8 items-center justify-center text-[var(--muted)] opacity-0 transition-opacity group-hover:opacity-100">
                  {isCurrent && p.playing ? <Equalizer active /> : <IconPlay size={15} />}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* new releases */}
      <section className="mt-8">
        <SectionHeader title="New releases for you" action="Show all" onAction={() => onNavigate({ type: "library" })} />
        <Shelf>
          {newReleases.map((al, i) => (
            <div key={al.id} className="w-[168px] shrink-0 md:w-[180px]">
              <MediaCard
                title={al.title}
                subtitle={`${al.kind} • ${ARTIST_MAP[al.artistId].name}`}
                theme={al.theme}
                seed={i + 5}
                badge={al.year === 2026 ? "NEW" : undefined}
                ids={al.trackIds}
                onClick={() => onNavigate({ type: "album", id: al.id })}
              />
            </div>
          ))}
        </Shelf>
      </section>

      {/* artists */}
      <section className="mt-8">
        <SectionHeader title="Artists you follow" action="Show all" onAction={() => onNavigate({ type: "library" })} />
        <Shelf>
          {ARTISTS.map((ar, i) => (
            <div key={ar.id} className="w-[150px] shrink-0 md:w-[164px]">
              <MediaCard
                title={ar.name}
                subtitle="Artist"
                theme={ar.theme}
                seed={i + 7}
                round
                ids={TRACKS.filter((t) => t.artistId === ar.id).map((t) => t.id)}
                onClick={() => onNavigate({ type: "artist", id: ar.id })}
              />
            </div>
          ))}
        </Shelf>
      </section>

      <footer className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-6 text-[11px] text-[var(--muted)]">
        <span className="flex items-center gap-1.5 font-semibold text-white/70">
          <IconTrend size={13} /> Nyxify demo
        </span>
        <span>Streaming catalog is CC-licensed sample audio.</span>
        <span>Built with Next.js · React · TypeScript</span>
      </footer>
    </div>
  );
}
