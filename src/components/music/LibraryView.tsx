"use client";

import { useState } from "react";
import Cover from "./Cover";
import { MediaCard, SectionHeader, TrackRow } from "./Bits";
import { usePlayer } from "./PlayerProvider";
import {
  ALBUMS,
  ARTIST_MAP,
  ARTISTS,
  PLAYLISTS,
  THEMES,
  TRACKS,
  fmtCount,
} from "./data";
import type { View } from "./nav";
import { IconHeartFill } from "./Icons";

type Tab = "playlists" | "albums" | "artists";

export default function LibraryView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const p = usePlayer();
  const [tab, setTab] = useState<Tab>("playlists");

  const topTracks = TRACKS.filter((t) => p.recent.includes(t.id)).slice(0, 6);
  const fallback = TRACKS.slice(0, 6);
  const shown = topTracks.length ? topTracks : fallback;

  return (
    <div className="nyx-view px-4 pb-12 md:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 pt-2">
        <h1 className="nyx-display text-[26px] font-black tracking-[-0.03em] text-white md:text-[32px]">
          Your Library
        </h1>
        <div className="flex items-center gap-1 rounded-full bg-white/[0.06] p-1">
          {(["playlists", "albums", "artists"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold capitalize transition-colors ${
                tab === t ? "bg-white text-black" : "text-white hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "playlists" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <button
            type="button"
            onClick={() => onNavigate({ type: "liked" })}
            className="nyx-card group relative w-full rounded-lg p-3 text-left transition-colors hover:bg-white/[0.07]"
          >
            <div className="mb-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-md bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-400 text-white shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
              <IconHeartFill size={54} />
            </div>
            <p className="truncate text-[15px] font-semibold text-white">Liked Songs</p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">Playlist • {p.liked.length} songs</p>
          </button>

          {PLAYLISTS.map((pl, i) => (
            <div key={pl.id} className="min-w-0">
              <MediaCard
                title={pl.title}
                subtitle={`Playlist • ${pl.trackIds.length} songs`}
                theme={pl.theme}
                seed={i + 2}
                ids={pl.trackIds}
                onClick={() => onNavigate({ type: "playlist", id: pl.id })}
              />
            </div>
          ))}
        </div>
      )}

      {tab === "albums" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {ALBUMS.map((a, i) => (
            <div key={a.id} className="min-w-0">
              <MediaCard
                title={a.title}
                subtitle={`${a.kind} • ${ARTIST_MAP[a.artistId].name} • ${a.year}`}
                theme={a.theme}
                seed={i + 3}
                ids={a.trackIds}
                onClick={() => onNavigate({ type: "album", id: a.id })}
              />
            </div>
          ))}
        </div>
      )}

      {tab === "artists" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {ARTISTS.map((a, i) => (
            <div key={a.id} className="min-w-0">
              <MediaCard
                title={a.name}
                subtitle={`${fmtCount(a.monthly)} monthly listeners`}
                theme={a.theme}
                seed={i + 4}
                round
                ids={TRACKS.filter((t) => t.artistId === a.id).map((t) => t.id)}
                onClick={() => onNavigate({ type: "artist", id: a.id })}
              />
            </div>
          ))}
        </div>
      )}

      <section className="mt-10">
        <SectionHeader
          title={topTracks.length ? "Recently played" : "Start here"}
          subtitle="A quick way back into rotation."
        />
        <div className="grid grid-cols-1 gap-1 lg:grid-cols-2">
          {shown.map((t, i) => (
            <TrackRow
              key={t.id}
              track={t}
              index={i}
              ids={shown.map((x) => x.id)}
              showAlbum={false}
              showCover
            />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeader title="Your playlists, at a glance" />
        <div className="flex gap-3 overflow-x-auto pb-2">
          {PLAYLISTS.slice(0, 4).map((pl, i) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => onNavigate({ type: "playlist", id: pl.id })}
              className="flex min-w-[230px] items-center gap-3 rounded-md bg-white/[0.05] p-2 text-left transition-colors hover:bg-white/[0.1]"
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded">
                <Cover theme={pl.theme} seed={i + 1} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-white">{pl.title}</p>
                <p className="truncate text-[11px] text-[var(--muted)]">{pl.trackIds.length} songs</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
