"use client";

import Cover from "./Cover";
import { usePlayer } from "./PlayerProvider";
import { ALBUM_MAP, ARTIST_MAP, fmtCount, TRACK_MAP } from "./data";
import {
  IconClose,
  IconDevice,
  IconExpand,
  IconHeart,
  IconHeartFill,
  IconMore,
  IconPlus,
  IconQueue,
} from "./Icons";

export default function NowPlaying({
  onClose,
  onOpenArtist,
}: {
  onClose: () => void;
  onOpenArtist: (id: string) => void;
}) {
  const p = usePlayer();
  const track = p.current;
  const album = track ? ALBUM_MAP[track.albumId] : null;
  const artist = track ? ARTIST_MAP[track.artistId] : null;
  const liked = track ? p.isLiked(track.id) : false;

  const upcoming = p.queue
    .slice(p.queueIndex + 1)
    .concat(p.queue.slice(0, Math.max(0, p.queueIndex)))
    .slice(0, 4);

  return (
    <aside className="nyx-panel flex h-full w-full flex-col overflow-hidden rounded-xl bg-[var(--surface)]">
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="text-[15px] font-bold text-white">
          {track ? "Now playing" : "Nothing playing"}
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="More"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-white/10 hover:text-white"
          >
            <IconMore size={18} />
          </button>
          <button
            type="button"
            aria-label="Close now playing"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-white/10 hover:text-white xl:hidden"
          >
            <IconClose size={16} />
          </button>
        </div>
      </div>

      <div className="nyx-scroll flex-1 overflow-y-auto px-4 pb-6">
        {!track || !album || !artist ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.06] text-white/30">
              <IconQueue size={26} />
            </div>
            <p className="mt-4 text-[14px] font-semibold text-white">Nothing playing yet</p>
            <p className="mt-1 max-w-[220px] text-[12px] text-[var(--muted)]">
              Start a track and its details, artist and queue show up here.
            </p>
          </div>
        ) : (
          <>
            <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
              <Cover theme={album.theme} seed={3} />
            </div>

            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-[20px] font-bold leading-tight text-white">{track.title}</p>
                <button
                  type="button"
                  onClick={() => onOpenArtist(artist.id)}
                  className="mt-1 block truncate text-[14px] text-[var(--muted)] hover:text-white hover:underline"
                >
                  {artist.name}
                </button>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label="Save"
                  onClick={() => p.toggleLike(track.id)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/10 ${
                    liked ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"
                  }`}
                >
                  {liked ? <IconHeartFill size={20} /> : <IconHeart size={20} />}
                </button>
                <button
                  type="button"
                  aria-label="Add to queue"
                  onClick={() => p.addToQueue(track.id)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--muted)] hover:bg-white/10 hover:text-white"
                >
                  <IconPlus size={18} />
                </button>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-white/[0.045] p-4">
              <p className="text-[13px] font-bold text-white">About the artist</p>
              <button
                type="button"
                onClick={() => onOpenArtist(artist.id)}
                className="group mt-3 flex w-full items-center gap-3 text-left"
              >
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full">
                  <Cover theme={artist.theme} seed={5} round />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold text-white group-hover:underline">
                    {artist.name}
                  </span>
                  <span className="block text-[11px] text-[var(--muted)]">
                    {fmtCount(artist.monthly)} monthly listeners
                  </span>
                </span>
              </button>
              <p className="mt-3 line-clamp-3 text-[12px] leading-relaxed text-[var(--muted)]">
                {artist.bio}
              </p>
              <button
                type="button"
                className="mt-3 rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] font-semibold text-white/80 transition hover:border-white/60 hover:text-white"
              >
                Follow
              </button>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[13px] font-bold text-white">Next in queue</p>
                <span className="text-[11px] text-[var(--muted)]">Queue</span>
              </div>
              <div className="flex flex-col">
                {upcoming.map((t, i) => {
                  const al = ALBUM_MAP[t.albumId];
                  const idx = p.queue.findIndex((q, qi) => q.id === t.id && qi > p.queueIndex);
                  return (
                    <button
                      key={`${t.id}-${i}`}
                      type="button"
                      onClick={() => p.playContext(p.queue.map((q) => q.id), idx >= 0 ? idx : p.queueIndex + 1 + i)}
                      className="group flex items-center gap-2.5 rounded-md p-1.5 text-left hover:bg-white/[0.07]"
                    >
                      <span className="h-9 w-9 shrink-0 overflow-hidden rounded">
                        <Cover theme={al.theme} seed={i + 4} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-medium text-white">{t.title}</span>
                        <span className="block truncate text-[11px] text-[var(--muted)]">
                          {ARTIST_MAP[t.artistId].name}
                        </span>
                      </span>
                      <IconPlus size={14} className="text-[var(--muted)] opacity-0 group-hover:opacity-100" />
                    </button>
                  );
                })}
                {upcoming.length === 0 && (
                  <p className="py-2 text-[12px] text-[var(--muted)]">Queue is empty after this track.</p>
                )}
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-4">
              <p className="text-[13px] font-bold text-white">Credits</p>
              <div className="mt-2 space-y-1.5 text-[11px]">
                <p className="text-white">
                  {artist.name} <span className="text-[var(--muted)]">— vocals, production</span>
                </p>
                <p className="text-white">
                  Nyxify Studios <span className="text-[var(--muted)]">— mixing, mastering</span>
                </p>
                <p className="text-[var(--muted)]">Label: Nyxify Records</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 text-[var(--muted)]">
              <button type="button" aria-label="Device" className="hover:text-white">
                <IconDevice size={16} />
              </button>
              <button type="button" aria-label="Full screen" className="hover:text-white">
                <IconExpand size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
