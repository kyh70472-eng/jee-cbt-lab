"use client";

import Cover from "./Cover";
import { CollectionHero, MediaCard, SectionHeader, TrackRow, TrackTable } from "./Bits";
import { usePlayer } from "./PlayerProvider";
import {
  ALBUMS,
  ALBUM_MAP,
  ARTIST_MAP,
  PLAYLISTS,
  PLAYLIST_MAP,
  TRACKS,
  TRACK_MAP,
  fmtCount,
  fmtLong,
  totalDuration,
} from "./data";
import type { View } from "./nav";
import { IconHeartFill, IconSparkle } from "./Icons";

const ADDED = [
  "2 days ago",
  "5 days ago",
  "1 week ago",
  "2 weeks ago",
  "3 weeks ago",
  "1 month ago",
  "2 months ago",
];

function Recommend({ title, excludeArtist, onNavigate }: { title: string; excludeArtist?: string; onNavigate: (v: View) => void }) {
  const items = ALBUMS.filter((a) => a.artistId !== excludeArtist).slice(0, 6);
  return (
    <section className="mt-10">
      <SectionHeader title={title} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((a, i) => (
          <div key={a.id} className="min-w-0">
            <MediaCard
              title={a.title}
              subtitle={ARTIST_MAP[a.artistId].name}
              theme={a.theme}
              seed={i + 3}
              ids={a.trackIds}
              onClick={() => onNavigate({ type: "album", id: a.id })}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export function AlbumView({ id, onNavigate }: { id: string; onNavigate: (v: View) => void }) {
  const album = ALBUM_MAP[id];
  if (!album) return <Missing />;
  const artist = ARTIST_MAP[album.artistId];
  const tracks = album.trackIds.map((t) => TRACK_MAP[t]).filter(Boolean);
  const ids = tracks.map((t) => t.id);
  const p = usePlayer();

  return (
    <div className="nyx-view pb-12">
      <CollectionHero
        kind={album.kind}
        title={album.title}
        theme={album.theme}
        seed={3}
        subtitle={artist.name}
        meta={`${album.year} • ${tracks.length} songs • ${fmtLong(totalDuration(ids))}`}
        ids={ids}
      />
      <div className="px-4 pt-4 md:px-6">
        <TrackTable tracks={tracks} ids={ids} showAlbum={false} />
        <p className="mt-6 text-[11px] text-[var(--muted)]">
          © {album.year} Nyxify Records · All rights reserved
        </p>

        <section className="mt-8">
          <SectionHeader title={`More by ${artist.name}`} action="Show artist" onAction={() => onNavigate({ type: "artist", id: artist.id })} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ALBUMS.filter((a) => a.artistId === artist.id && a.id !== album.id).map((a, i) => (
              <div key={a.id} className="min-w-0">
                <MediaCard
                  title={a.title}
                  subtitle={`${a.kind} • ${a.year}`}
                  theme={a.theme}
                  seed={i + 6}
                  ids={a.trackIds}
                  onClick={() => onNavigate({ type: "album", id: a.id })}
                />
              </div>
            ))}
          </div>
        </section>

        <Recommend title="You might also like" excludeArtist={album.artistId} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function PlaylistView({ id, onNavigate }: { id: string; onNavigate: (v: View) => void }) {
  const pl = PLAYLIST_MAP[id];
  const p = usePlayer();
  if (!pl) return <Missing />;

  const valid = pl.trackIds.filter((t) => TRACK_MAP[t]);
  const tracks = valid.map((t) => TRACK_MAP[t]);
  const ids = valid;
  const likedAll = ids.length > 0 && ids.every((t) => p.isLiked(t));

  return (
    <div className="nyx-view pb-12">
      <CollectionHero
        kind="Playlist"
        title={pl.title}
        description={pl.description}
        theme={pl.theme}
        seed={4}
        subtitle={pl.owner}
        meta={`${tracks.length} songs, ${fmtLong(totalDuration(ids))}`}
        ids={ids}
        liked={likedAll}
        onLike={() => {
          const anyLiked = ids.some((t) => p.isLiked(t));
          ids.forEach((t) => {
            const isLiked = p.isLiked(t);
            if (anyLiked ? isLiked : !isLiked) p.toggleLike(t);
          });
        }}
      />
      <div className="px-4 pt-4 md:px-6">
        <TrackTable
          tracks={tracks}
          ids={ids}
          showAlbum
          showAdded
          addedDates={Object.fromEntries(ids.map((t, i) => [t, ADDED[i % ADDED.length]]))}
        />
        <Recommend title="Recommended" onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function LikedView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const p = usePlayer();
  const tracks = p.liked.map((id) => TRACK_MAP[id]).filter(Boolean);
  const ids = tracks.map((t) => t.id);

  return (
    <div className="nyx-view pb-12">
      <div
        className="nyx-hero relative flex flex-col gap-6 px-6 pb-8 pt-4 md:flex-row md:items-end md:gap-8 md:px-8"
        style={{ background: "linear-gradient(180deg, rgba(99,102,241,0.35), transparent 92%)" }}
      >
        <div className="relative flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-400 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)] md:h-[232px] md:w-[232px]">
          <IconHeartFill size={72} />
          <div className="nyx-grain absolute inset-0" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">Playlist</p>
          <h1 className="nyx-display mt-2 text-[40px] font-black leading-[0.98] tracking-[-0.035em] text-white md:text-[72px]">
            Liked Songs
          </h1>
          <p className="mt-3 max-w-xl text-[13px] text-white/70">
            Everything you've saved, newest first. {tracks.length} songs, {fmtLong(totalDuration(ids))}.
          </p>
          <div className="mt-6 flex items-center gap-4">
            {tracks.length > 0 && (
              <a
                href="#liked-play"
                onClick={(e) => {
                  e.preventDefault();
                  p.playContext(ids, 0);
                }}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-black shadow-lg transition hover:scale-105"
                aria-label="Play liked songs"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7.5 4.6c0-.9 1-1.4 1.7-.9l9 6.5c.7.5.7 1.6 0 2.1l-9 6.5c-.7.5-1.7 0-1.7-.9V4.6z" />
                </svg>
              </a>
            )}
            <button
              type="button"
              onClick={() => onNavigate({ type: "search" })}
              className="rounded-full border border-white/25 px-4 py-2 text-[12px] font-semibold text-white/80 hover:border-white/60 hover:text-white"
            >
              Find more
            </button>
          </div>
        </div>
      </div>
      <div className="px-4 pt-4 md:px-6">
        {tracks.length === 0 ? (
          <div className="flex min-h-[30vh] flex-col items-center justify-center text-center">
            <IconHeartFill size={40} className="text-white/20" />
            <p className="mt-3 text-[15px] font-semibold text-white">Songs you like will appear here</p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">Tap the heart on any track to save it.</p>
            <button
              type="button"
              onClick={() => onNavigate({ type: "search" })}
              className="mt-5 rounded-full bg-white px-5 py-2 text-[13px] font-bold text-black hover:scale-105"
            >
              Find something to like
            </button>
          </div>
        ) : (
          <TrackTable
            tracks={tracks}
            ids={ids}
            showAlbum
            showAdded
            addedDates={Object.fromEntries(ids.map((t, i) => [t, ADDED[i % ADDED.length]]))}
          />
        )}
      </div>
    </div>
  );
}

export function ArtistView({ id, onNavigate }: { id: string; onNavigate: (v: View) => void }) {
  const artist = ARTIST_MAP[id];
  if (!artist) return <Missing />;
  const albums = ALBUMS.filter((a) => a.artistId === artist.id);
  const tracks = TRACKS.filter((t) => t.artistId === artist.id);
  const popular = [...tracks].sort((a, b) => b.duration - a.duration).slice(0, 6);
  const ids = popular.map((t) => t.id);
  const p = usePlayer();
  const following = false;

  return (
    <div className="nyx-view pb-12">
      <div className="nyx-hero relative overflow-hidden px-6 pb-8 pt-6 md:px-8">
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(60% 120% at 30% 0%, ${artist.theme.a}, transparent 70%)` }}
        />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end">
          <div className="h-40 w-40 shrink-0 overflow-hidden rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.6)] md:h-[190px] md:w-[190px]">
            <Cover theme={artist.theme} seed={5} round />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
              <IconSparkle size={13} /> Verified Artist
            </div>
            <h1 className="nyx-display mt-2 text-[42px] font-black leading-[0.95] tracking-[-0.04em] text-white md:text-[76px]">
              {artist.name}
            </h1>
            <p className="mt-3 text-[13px] text-white/70">
              {fmtCount(artist.monthly)} monthly listeners · {artist.genres.join(" / ")}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-6">
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => (ids.length ? p.playContext(ids, 0) : undefined)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-black shadow-lg transition hover:scale-105"
            aria-label={`Play ${artist.name}`}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M7.5 4.6c0-.9 1-1.4 1.7-.9l9 6.5c.7.5.7 1.6 0 2.1l-9 6.5c-.7.5-1.7 0-1.7-.9V4.6z" />
            </svg>
          </button>
          <button
            type="button"
            className="rounded-full border border-white/25 px-4 py-2 text-[12px] font-semibold text-white/80 hover:border-white/60 hover:text-white"
          >
            {following ? "Following" : "Follow"}
          </button>
          <button
            type="button"
            className="rounded-full border border-white/25 px-4 py-2 text-[12px] font-semibold text-white/80 hover:border-white/60 hover:text-white"
          >
            More
          </button>
        </div>

        <section className="mt-8">
          <SectionHeader title="Popular" />
          <div className="grid grid-cols-1 gap-1 lg:grid-cols-2">
            {popular.map((t, i) => (
              <TrackRow key={t.id} track={t} index={i} ids={ids} showAlbum showCover />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <SectionHeader title="Discography" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {albums.map((a, i) => (
              <div key={a.id} className="min-w-0">
                <MediaCard
                  title={a.title}
                  subtitle={`${a.kind} • ${a.year}`}
                  theme={a.theme}
                  seed={i + 2}
                  ids={a.trackIds}
                  onClick={() => onNavigate({ type: "album", id: a.id })}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-white/[0.05] p-5">
            <h3 className="text-[16px] font-bold text-white">About</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">{artist.bio}</p>
            <p className="mt-4 text-[12px] text-white/40">
              {fmtCount(artist.monthly)} monthly listeners
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.05] p-5">
            <h3 className="text-[16px] font-bold text-white">Appears on</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {PLAYLISTS.filter((pl) => pl.trackIds.some((t) => TRACK_MAP[t]?.artistId === artist.id))
                .slice(0, 4)
                .map((pl) => (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => onNavigate({ type: "playlist", id: pl.id })}
                    className="flex items-center gap-2 rounded-full bg-white/[0.07] py-1 pl-1 pr-3 text-[12px] text-white hover:bg-white/[0.13]"
                  >
                    <span className="h-7 w-7 overflow-hidden rounded-full">
                      <Cover theme={pl.theme} seed={7} round />
                    </span>
                    {pl.title}
                  </button>
                ))}
            </div>
          </div>
        </section>

        <Recommend title={`Fans of ${artist.name} also like`} excludeArtist={artist.id} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function Missing() {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-[15px] font-semibold text-white">That page went missing</p>
      <p className="mt-1 text-[13px] text-[var(--muted)]">It may have been removed from the catalog.</p>
    </div>
  );
}
