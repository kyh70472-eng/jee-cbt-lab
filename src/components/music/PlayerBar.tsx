"use client";

import Cover from "./Cover";
import { Range } from "./Bits";
import { usePlayer } from "./PlayerProvider";
import { ALBUM_MAP, ARTIST_MAP, fmt } from "./data";
import {
  IconHeart,
  IconHeartFill,
  IconMute,
  IconNext,
  IconPlay,
  IconPause,
  IconPrev,
  IconQueue,
  IconRepeat,
  IconRepeatOne,
  IconShuffle,
  IconVolume,
  IconVolumeLow,
  IconDevice,
  IconExpand,
  IconMic,
} from "./Icons";

export default function PlayerBar({
  onTogglePanel,
  panelOpen,
  onOpenArtist,
}: {
  onTogglePanel: () => void;
  panelOpen: boolean;
  onOpenArtist: (id: string) => void;
}) {
  const p = usePlayer();
  const track = p.current;
  const album = track ? ALBUM_MAP[track.albumId] : null;
  const artist = track ? ARTIST_MAP[track.artistId] : null;
  const liked = track ? p.isLiked(track.id) : false;

  return (
    <footer className="nyx-player relative z-30 flex h-[76px] items-center gap-3 border-t border-white/[0.06] bg-[#0a0a0a] px-3 md:h-[88px] md:px-4">
      {/* mobile progress line */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-white/10 md:hidden">
        <div
          className="h-full bg-white"
          style={{ width: p.duration ? `${(p.time / p.duration) * 100}%` : "0%" }}
        />
      </div>

      {/* now playing */}
      <div className="flex min-w-0 flex-1 items-center gap-3 md:w-[30%] md:flex-none">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded md:h-14 md:w-14">
          {album ? (
            <Cover theme={album.theme} seed={3} />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/[0.06] text-white/30">
              <IconPlay size={18} />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-white">
            {track ? track.title : "Nothing playing"}
          </p>
          <button
            type="button"
            disabled={!artist}
            onClick={() => artist && onOpenArtist(artist.id)}
            className="block max-w-full truncate text-left text-[11px] text-[var(--muted)] transition-colors hover:text-white hover:underline disabled:no-underline"
          >
            {artist ? artist.name : "Pick a track"}
          </button>
        </div>
        {track && (
          <button
            type="button"
            aria-label={liked ? "Remove from Liked Songs" : "Save to Liked Songs"}
            onClick={() => p.toggleLike(track.id)}
            className={`hidden shrink-0 transition-colors sm:block ${
              liked ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"
            }`}
          >
            {liked ? <IconHeartFill size={17} /> : <IconHeart size={17} />}
          </button>
        )}
      </div>

      {/* controls */}
      <div className="flex flex-1 flex-col items-center justify-center gap-1.5 md:max-w-[46%]">
        <div className="flex items-center gap-2 md:gap-4">
          <button
            type="button"
            aria-label="Shuffle"
            aria-pressed={p.shuffle}
            onClick={p.toggleShuffle}
            className={`nyx-ctl relative hidden sm:inline-flex ${p.shuffle ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"}`}
          >
            <IconShuffle size={17} />
            {p.shuffle && <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]" />}
          </button>
          <button
            type="button"
            aria-label="Previous"
            onClick={p.prev}
            className="nyx-ctl text-[var(--muted)] hover:text-white"
          >
            <IconPrev size={19} />
          </button>
          <button
            type="button"
            aria-label={p.playing ? "Pause" : "Play"}
            onClick={p.togglePlay}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 active:scale-95 md:h-10 md:w-10"
          >
            {p.playing ? <IconPause size={17} /> : <IconPlay size={17} className="translate-x-[1px]" />}
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={p.next}
            className="nyx-ctl text-[var(--muted)] hover:text-white"
          >
            <IconNext size={19} />
          </button>
          <button
            type="button"
            aria-label="Repeat"
            aria-pressed={p.repeat !== "off"}
            onClick={p.cycleRepeat}
            className={`nyx-ctl relative hidden sm:inline-flex ${p.repeat !== "off" ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"}`}
          >
            {p.repeat === "one" ? <IconRepeatOne size={17} /> : <IconRepeat size={17} />}
            {p.repeat !== "off" && <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]" />}
          </button>
        </div>

        <div className="hidden w-full items-center gap-2 md:flex">
          <span className="w-10 text-right text-[11px] tabular-nums text-[var(--muted)]">
            {track ? fmt(p.time) : "0:00"}
          </span>
          <Range
            value={p.time}
            max={p.duration}
            onChange={p.seek}
            ariaLabel="Seek"
            disabled={!track}
            className="flex-1"
          />
          <span className="w-10 text-[11px] tabular-nums text-[var(--muted)]">
            {track ? fmt(p.duration) : "0:00"}
          </span>
        </div>
      </div>

      {/* right controls */}
      <div className="hidden min-w-0 items-center justify-end gap-2 md:flex md:w-[30%]">
        <button
          type="button"
          aria-label="Now playing view"
          onClick={onTogglePanel}
          className={`nyx-ctl ${panelOpen ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"}`}
          title="Now playing"
        >
          <IconQueue size={17} />
        </button>
        <button type="button" aria-label="Lyrics" className="nyx-ctl hidden text-[var(--muted)] hover:text-white xl:block">
          <IconMic size={17} />
        </button>
        <button type="button" aria-label="Connect to a device" className="nyx-ctl hidden text-[var(--muted)] hover:text-white lg:block">
          <IconDevice size={17} />
        </button>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={p.muted ? "Unmute" : "Mute"}
            onClick={p.toggleMute}
            className="nyx-ctl text-[var(--muted)] hover:text-white"
          >
            {p.muted || p.volume === 0 ? (
              <IconMute size={17} />
            ) : p.volume < 0.45 ? (
              <IconVolumeLow size={17} />
            ) : (
              <IconVolume size={17} />
            )}
          </button>
          <Range
            value={p.muted ? 0 : p.volume}
            max={1}
            onChange={p.setVolume}
            ariaLabel="Volume"
            className="w-[92px]"
          />
        </div>
        <button type="button" aria-label="Full screen" className="nyx-ctl text-[var(--muted)] hover:text-white">
          <IconExpand size={16} />
        </button>
      </div>
    </footer>
  );
}
