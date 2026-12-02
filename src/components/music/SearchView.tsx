"use client";

import Cover from "./Cover";
import { MediaCard, PlayButton, SectionHeader, TrackRow } from "./Bits";
import { usePlayer } from "./PlayerProvider";
import {
  ALBUMS,
  ALBUM_MAP,
  ARTISTS,
  ARTIST_MAP,
  GENRES,
  PLAYLISTS,
  TRACKS,
  fmtCount,
} from "./data";
import type { View } from "./nav";
import { IconSearch, IconMusic, IconSparkle } from "./Icons";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "");

export default function SearchView({
  query,
  setQuery,
  onNavigate,
}: {
  query: string;
  setQuery: (v: string) => void;
  onNavigate: (v: View) => void;
}) {
  const p = usePlayer();

  if (!query.trim()) {
    return (
      <div className="nyx-view px-4 pb-12 md:px-6">
        <div className="mb-4 flex items-center gap-2 pt-2">
          <IconSearch size={22} className="text-white" />
          <h1 className="nyx-display text-[26px] font-black tracking-[-0.03em] text-white md:text-[32px]">
            Search
          </h1>
        </div>
        <SectionHeader title="Browse all" subtitle="Every corner of the catalog, one click away." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {GENRES.map((g, i) => (
            <button
              key={g.name}
              type="button"
              onClick={() => setQuery(g.name)}
              className="group relative aspect-[1.7/1] overflow-hidden rounded-lg p-3 text-left text-white shadow-lg transition-transform hover:scale-[1.02]"
              style={{
                background: `linear-gradient(135deg, ${g.theme.a}, ${g.theme.b})`,
              }}
            >
              <span className="relative z-10 text-[15px] font-bold drop-shadow">{g.name}</span>
              <span
                className="absolute -bottom-5 -right-4 h-20 w-20 rotate-[22deg] overflow-hidden rounded shadow-xl transition-transform duration-300 group-hover:rotate-[28deg] group-hover:scale-105"
              >
                <Cover theme={{ ...g.theme, a: g.theme.c, b: g.theme.a }} seed={i + 11} />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <SectionHeader title="Trending searches" />
          <div className="flex flex-wrap gap-2">
            {["Afterglow", "Sora Kimura", "Late night", "Synthwave", "KAIRO", "Ambient focus"].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] text-white transition-colors hover:bg-white/[0.15]"
              >
                <IconSparkle size={13} className="text-[var(--accent)]" />
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const q = norm(query);
  const tracks = TRACKS.filter(
    (t) =>
      norm(t.title).includes(q) ||
      norm(ARTIST_MAP[t.artistId].name).includes(q) ||
      norm(ALBUM_MAP[t.albumId].title).includes(q),
  ).slice(0, 8);
  const artists = ARTISTS.filter(
    (a) => norm(a.name).includes(q) || a.genres.some((g) => norm(g).includes(q)),
  ).slice(0, 4);
  const albums = ALBUMS.filter(
    (a) => norm(a.title).includes(q) || norm(ARTIST_MAP[a.artistId].name).includes(q),
  ).slice(0, 5);
  const playlists = PLAYLISTS.filter(
    (pl) => norm(pl.title).includes(q) || norm(pl.description).includes(q),
  ).slice(0, 5);

  const top = artists[0] ?? (albums[0] ? null : tracks[0] ? null : playlists[0] ?? null);
  const topAlbum = albums[0];
  const nothing = !tracks.length && !artists.length && !albums.length && !playlists.length;

  if (nothing) {
    return (
      <div className="nyx-view flex min-h-[50vh] flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.07] text-[var(--muted)]">
          <IconMusic size={28} />
        </div>
        <h2 className="text-xl font-bold text-white">No results found for “{query}”</h2>
        <p className="mt-2 max-w-sm text-[13px] text-[var(--muted)]">
          Try a different spelling, a broader term, or browse the genres instead.
        </p>
        <button
          type="button"
          onClick={() => setQuery("")}
          className="mt-5 rounded-full bg-white px-5 py-2 text-[13px] font-bold text-black hover:scale-105"
        >
          Browse all
        </button>
      </div>
    );
  }

  return (
    <div className="nyx-view px-4 pb-12 md:px-6">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 pt-2">
        <h1 className="nyx-display text-[24px] font-black tracking-[-0.03em] text-white md:text-[30px]">
          Results for “{query}”
        </h1>
        <span className="text-[12px] text-[var(--muted)]">
          {tracks.length + artists.length + albums.length + playlists.length} matches
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <section>
          <SectionHeader title="Top result" />
          {top && "genres" in top ? (
            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigate({ type: "artist", id: top.id })}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onNavigate({ type: "artist", id: top.id });
                }
              }}
              className="group relative flex w-full cursor-pointer flex-col items-start gap-3 overflow-hidden rounded-xl bg-white/[0.05] p-4 text-left transition-colors hover:bg-white/[0.09]"
            >
              <div className="h-24 w-24 overflow-hidden rounded-full shadow-xl">
                <Cover theme={top.theme} seed={5} round />
              </div>
              <div>
                <p className="nyx-display text-[22px] font-black text-white">{top.name}</p>
                <p className="mt-1 text-[12px] text-[var(--muted)]">
                  Artist • {fmtCount(top.monthly)} monthly listeners
                </p>
              </div>
              <div className="absolute bottom-4 right-4 opacity-0 transition-opacity group-hover:opacity-100">
                <PlayButton
                  ids={TRACKS.filter((t) => t.artistId === top.id).map((t) => t.id)}
                  size="md"
                />
              </div>
            </div>
          ) : topAlbum ? (
            <button
              type="button"
              onClick={() => onNavigate({ type: "album", id: topAlbum.id })}
              className="group flex w-full flex-col items-start gap-3 rounded-xl bg-white/[0.05] p-4 text-left transition-colors hover:bg-white/[0.09]"
            >
              <div className="h-24 w-24 overflow-hidden rounded-md shadow-xl">
                <Cover theme={topAlbum.theme} seed={3} />
              </div>
              <div>
                <p className="nyx-display text-[22px] font-black text-white">{topAlbum.title}</p>
                <p className="mt-1 text-[12px] text-[var(--muted)]">
                  {topAlbum.kind} • {ARTIST_MAP[topAlbum.artistId].name} • {topAlbum.year}
                </p>
              </div>
            </button>
          ) : tracks[0] ? (
            <div className="rounded-xl bg-white/[0.05] p-3">
              <TrackRow track={tracks[0]} index={0} ids={tracks.map((t) => t.id)} showAlbum={false} showCover />
            </div>
          ) : null}
        </section>

        <section>
          <SectionHeader title="Songs" />
          <div className="flex flex-col">
            {tracks.length === 0 && (
              <p className="py-3 text-[13px] text-[var(--muted)]">No matching songs.</p>
            )}
            {tracks.map((t, i) => (
              <TrackRow
                key={t.id}
                track={t}
                index={i}
                ids={tracks.map((x) => x.id)}
                showAlbum={false}
                showCover
              />
            ))}
          </div>
        </section>
      </div>

      {artists.length > 0 && (
        <section className="mt-8">
          <SectionHeader title="Artists" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {artists.map((a, i) => (
              <div key={a.id} className="min-w-0">
                <MediaCard
                  title={a.name}
                  subtitle="Artist"
                  theme={a.theme}
                  seed={i + 2}
                  round
                  ids={TRACKS.filter((t) => t.artistId === a.id).map((t) => t.id)}
                  onClick={() => onNavigate({ type: "artist", id: a.id })}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {albums.length > 0 && (
        <section className="mt-8">
          <SectionHeader title="Albums" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {albums.map((a, i) => (
              <div key={a.id} className="min-w-0">
                <MediaCard
                  title={a.title}
                  subtitle={`${a.kind} • ${ARTIST_MAP[a.artistId].name}`}
                  theme={a.theme}
                  seed={i + 4}
                  ids={a.trackIds}
                  onClick={() => onNavigate({ type: "album", id: a.id })}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {playlists.length > 0 && (
        <section className="mt-8">
          <SectionHeader title="Playlists" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {playlists.map((pl, i) => (
              <div key={pl.id} className="min-w-0">
                <MediaCard
                  title={pl.title}
                  subtitle={pl.description}
                  theme={pl.theme}
                  seed={i + 6}
                  ids={pl.trackIds}
                  onClick={() => onNavigate({ type: "playlist", id: pl.id })}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
