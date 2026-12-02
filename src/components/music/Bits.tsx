"use client";

import { useId } from "react";
import Cover from "./Cover";
import {
  fmt,
  fmtLong,
  totalDuration,
  ALBUM_MAP,
  ARTIST_MAP,
  type CoverTheme,
  type Track,
} from "./data";
import { usePlayer } from "./PlayerProvider";
import {
  IconHeart,
  IconHeartFill,
  IconMore,
  IconPause,
  IconPlay,
  IconPlus,
} from "./Icons";

/* ------------------------------------------------------------------ */
/* equalizer                                                            */
/* ------------------------------------------------------------------ */
export function Equalizer({ active }: { active: boolean }) {
  return (
    <span className={`nyx-eq ${active ? "is-on" : ""}`} aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* play button                                                          */
/* ------------------------------------------------------------------ */
export function PlayButton({
  ids,
  index = 0,
  size = "md",
  className = "",
  label,
}: {
  ids: string[];
  index?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}) {
  const p = usePlayer();
  const active = !!p.current && ids[index] === p.current.id;
  const isPlaying = active && p.playing;
  const dims =
    size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-12 w-12";
  const icon = size === "lg" ? 26 : size === "sm" ? 15 : 20;

  return (
    <button
      type="button"
      aria-label={label ?? (isPlaying ? "Pause" : "Play")}
      onClick={(e) => {
        e.stopPropagation();
        if (active) p.togglePlay();
        else p.playContext(ids, index);
      }}
      className={`nyx-play ${dims} group/play inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-black shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 ${className}`}
    >
      {isPlaying ? (
        <IconPause size={icon} />
      ) : (
        <IconPlay size={icon} className="translate-x-[1px]" />
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* section header                                                       */
/* ------------------------------------------------------------------ */
export function SectionHeader({
  title,
  subtitle,
  action,
  onAction,
}: {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-4">
      <div>
        <h2 className="nyx-h2 text-[22px] font-bold tracking-[-0.02em] text-white">
          {title}
        </h2>
        {subtitle && <p className="mt-0.5 text-[13px] text-[var(--muted)]">{subtitle}</p>}
      </div>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className="text-[13px] font-semibold text-[var(--muted)] transition-colors hover:text-white"
        >
          {action}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* media card                                                           */
/* ------------------------------------------------------------------ */
export function MediaCard({
  title,
  subtitle,
  theme,
  seed,
  round,
  onClick,
  ids,
  badge,
}: {
  title: string;
  subtitle?: string;
  theme: CoverTheme;
  seed: number;
  round?: boolean;
  onClick?: () => void;
  ids?: string[];
  badge?: string;
}) {
  const p = usePlayer();
  const isActive = !!p.current && !!ids && ids.includes(p.current.id);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      className="nyx-card group relative w-full cursor-pointer rounded-lg p-3 text-left transition-colors duration-200 hover:bg-white/[0.07]"
    >
      <div className="relative mb-3 aspect-square w-full">
        <div
          className={`h-full w-full overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.4)] ${
            round ? "rounded-full" : "rounded-md"
          }`}
        >
          <Cover theme={theme} seed={seed} round={round} label={round ? undefined : title} />
        </div>
        {badge && (
          <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white/80 backdrop-blur">
            {badge}
          </span>
        )}
        {ids && (
          <div className="pointer-events-none absolute bottom-2 right-2 translate-y-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            <PlayButton ids={ids} index={Math.max(0, p.current && ids.includes(p.current.id) ? ids.indexOf(p.current.id) : 0)} size="md" />
          </div>
        )}
      </div>
      <p className={`truncate text-[15px] font-semibold ${isActive ? "text-[var(--accent)]" : "text-white"}`}>
        {title}
      </p>
      {subtitle && (
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[var(--muted)]">{subtitle}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* track row                                                            */
/* ------------------------------------------------------------------ */
export function TrackRow({
  track,
  index,
  ids,
  showAlbum = true,
  showCover = false,
  showAdded = false,
  addedAt,
  compact = false,
}: {
  track: Track;
  index: number;
  ids: string[];
  showAlbum?: boolean;
  showCover?: boolean;
  showAdded?: boolean;
  addedAt?: string;
  compact?: boolean;
}) {
  const p = usePlayer();
  const album = ALBUM_MAP[track.albumId];
  const artist = ARTIST_MAP[track.artistId];
  const isCurrent = p.current?.id === track.id;
  const liked = p.isLiked(track.id);
  const dur = p.durations[track.id] ?? track.duration;
  const grid = showAdded
    ? "grid-cols-[28px_minmax(0,1.6fr)_minmax(0,1fr)_90px_44px]"
    : "grid-cols-[28px_minmax(0,1.6fr)_minmax(0,1fr)_44px]";

  return (
    <div
      className={`nyx-row group grid items-center gap-3 rounded-md px-2 py-2 text-[14px] ${grid} ${
        isCurrent ? "bg-white/[0.06]" : ""
      }`}
    >
      <div className="relative flex h-8 w-8 items-center justify-center">
        <span
          className={`nyx-row-index text-[13px] tabular-nums ${
            isCurrent ? "hidden" : "group-hover:hidden"
          } ${isCurrent ? "text-[var(--accent)]" : "text-[var(--muted)]"}`}
        >
          {isCurrent && p.playing ? <Equalizer active /> : index + 1}
        </span>
        <button
          type="button"
          aria-label={isCurrent && p.playing ? `Pause ${track.title}` : `Play ${track.title}`}
          onClick={() => p.toggleTrack(track.id, ids)}
          className="absolute inset-0 hidden items-center justify-center text-white group-hover:flex"
        >
          {isCurrent && p.playing ? <IconPause size={15} /> : <IconPlay size={15} />}
        </button>
      </div>

      <div className="flex min-w-0 items-center gap-3">
        {showCover && (
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded">
            <Cover theme={album.theme} seed={index + 1} />
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className={`truncate font-medium ${isCurrent ? "text-[var(--accent)]" : "text-white"}`}>
              {track.title}
            </p>
            {track.explicit && (
              <span className="shrink-0 rounded-sm bg-white/20 px-1 text-[9px] font-bold leading-4 text-white/70">
                E
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="block max-w-full truncate text-left text-[13px] text-[var(--muted)] hover:text-white hover:underline"
          >
            {artist.name}
          </button>
        </div>
      </div>

      {showAlbum && (
        <p className="hidden truncate text-[13px] text-[var(--muted)] hover:underline md:block">
          {album.title}
        </p>
      )}
      {showAdded && (
        <p className="hidden text-[13px] tabular-nums text-[var(--muted)] lg:block">{addedAt}</p>
      )}

      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          aria-label={liked ? "Remove from Liked Songs" : "Save to Liked Songs"}
          onClick={() => p.toggleLike(track.id)}
          className={`transition-all ${
            liked
              ? "text-[var(--accent)] opacity-100"
              : "text-[var(--muted)] opacity-0 hover:text-white group-hover:opacity-100 focus-visible:opacity-100"
          }`}
        >
          {liked ? <IconHeartFill size={16} /> : <IconHeart size={16} />}
        </button>
        <span className="text-[13px] tabular-nums text-[var(--muted)]">{fmt(dur)}</span>
        <button
          type="button"
          aria-label="More options"
          className="hidden text-[var(--muted)] opacity-0 transition-opacity hover:text-white group-hover:opacity-100 sm:block"
        >
          <IconMore size={16} />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* track table header + shell                                           */
/* ------------------------------------------------------------------ */
export function TrackTable({
  tracks,
  ids,
  showAlbum = true,
  showCover = false,
  showAdded = false,
  addedDates,
}: {
  tracks: Track[];
  ids: string[];
  showAlbum?: boolean;
  showCover?: boolean;
  showAdded?: boolean;
  addedDates?: Record<string, string>;
}) {
  return (
    <div>
      <div
        className={`mb-2 grid items-center gap-3 border-b border-white/[0.08] px-2 pb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] ${
          showAdded
            ? "grid-cols-[28px_minmax(0,1.6fr)_minmax(0,1fr)_90px_44px]"
            : "grid-cols-[28px_minmax(0,1.6fr)_minmax(0,1fr)_44px]"
        }`}
      >
        <span>#</span>
        <span>Title</span>
        {showAlbum && <span className="hidden md:block">Album</span>}
        {showAdded && <span className="hidden lg:block">Date added</span>}
        <span className="flex justify-end pr-[68px]">
          <ClockIcon />
        </span>
      </div>
      <div className="flex flex-col">
        {tracks.map((t, i) => (
          <TrackRow
            key={`${t.id}-${i}`}
            track={t}
            index={i}
            ids={ids}
            showAlbum={showAlbum}
            showCover={showCover}
            showAdded={showAdded}
            addedAt={addedDates?.[t.id]}
          />
        ))}
      </div>
    </div>
  );
}

function ClockIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* collection hero                                                      */
/* ------------------------------------------------------------------ */
export function CollectionHero({
  kind,
  title,
  description,
  theme,
  seed,
  meta,
  ids,
  round,
  subtitle,
  liked,
  onLike,
}: {
  kind: string;
  title: string;
  description?: string;
  theme: CoverTheme;
  seed: number;
  meta: string;
  ids: string[];
  round?: boolean;
  subtitle?: string;
  liked?: boolean;
  onLike?: () => void;
}) {
  return (
    <div className="nyx-hero relative flex flex-col gap-6 px-6 pb-6 pt-4 md:flex-row md:items-end md:gap-8 md:px-8 md:pb-8">
      <div
        className={`relative h-40 w-40 shrink-0 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] md:h-[232px] md:w-[232px] ${
          round ? "rounded-full" : "rounded-md"
        }`}
      >
        <Cover theme={theme} seed={seed} round={round} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">{kind}</p>
        <h1 className="nyx-display mt-2 break-words text-[40px] font-black leading-[0.98] tracking-[-0.035em] text-white md:text-[72px]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-white/70 md:text-sm">
            {description}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-white/70">
          {subtitle && <span className="font-semibold text-white">{subtitle}</span>}
          {subtitle && <span className="text-white/40">•</span>}
          <span>{meta}</span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <PlayButton ids={ids} size="lg" />
          {onLike && (
            <button
              type="button"
              aria-label="Save"
              onClick={onLike}
              className={`transition-colors ${liked ? "text-[var(--accent)]" : "text-white/60 hover:text-white"}`}
            >
              {liked ? <IconHeartFill size={30} /> : <IconHeart size={30} />}
            </button>
          )}
          <button
            type="button"
            aria-label="Add to queue"
            className="text-white/60 transition-colors hover:text-white"
          >
            <IconPlus size={26} />
          </button>
          <button
            type="button"
            aria-label="More"
            className="text-white/60 transition-colors hover:text-white"
          >
            <IconMore size={26} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* progress / volume range                                              */
/* ------------------------------------------------------------------ */
export function Range({
  value,
  max,
  onChange,
  className = "",
  ariaLabel,
  disabled,
  style,
}: {
  value: number;
  max: number;
  onChange: (v: number) => void;
  className?: string;
  ariaLabel: string;
  disabled?: boolean;
  style?: React.CSSProperties;
}) {
  const uid = useId();
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <input
      id={`r-${uid}`}
      type="range"
      min={0}
      max={max || 1}
      step={0.1}
      value={Math.min(value, max || 1)}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(e) => onChange(Number(e.target.value))}
      className={`nyx-range ${className}`}
      style={{ ["--p" as string]: `${pct}%`, ...style }}
    />
  );
}

export function DurationLabel({ ids }: { ids: string[] }) {
  return <span>{fmtLong(totalDuration(ids))}</span>;
}
