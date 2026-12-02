"use client";

import { useMemo, useState } from "react";
import Cover from "./Cover";
import { ALBUMS, ARTISTS, ARTIST_MAP, PLAYLISTS, fmtCount, TRACKS } from "./data";
import { usePlayer } from "./PlayerProvider";
import type { View } from "./nav";
import { isTab } from "./nav";
import {
  IconHome,
  IconLibrary,
  IconPlus,
  IconSearch,
  IconHeartFill,
  IconMusic,
  IconDownload,
  IconSettings,
} from "./Icons";
import { Equalizer } from "./Bits";

type Filter = "playlists" | "albums" | "artists";

export default function Sidebar({
  view,
  onNavigate,
  onCreate,
}: {
  view: View;
  onNavigate: (v: View) => void;
  onCreate: () => void;
}) {
  const p = usePlayer();
  const [filter, setFilter] = useState<Filter>("playlists");

  const activePlaylist = view.type === "playlist" ? view.id : view.type === "liked" ? "liked" : null;

  const list = useMemo(() => {
    if (filter === "albums") {
      return ALBUMS.map((a) => ({
        key: `album:${a.id}`,
        title: a.title,
        sub: `${a.year} • ${ARTIST_MAP[a.artistId].name}`,
        theme: a.theme,
        seed: 3,
        round: false,
        ids: a.trackIds,
        onClick: () => onNavigate({ type: "album", id: a.id }),
        active: view.type === "album" && view.id === a.id,
      }));
    }
    if (filter === "artists") {
      return ARTISTS.map((a) => ({
        key: `artist:${a.id}`,
        title: a.name,
        sub: `Artist • ${fmtCount(a.monthly)} monthly listeners`,
        theme: a.theme,
        seed: 5,
        round: true,
        ids: TRACKS.filter((t) => t.artistId === a.id).map((t) => t.id),
        onClick: () => onNavigate({ type: "artist", id: a.id }),
        active: view.type === "artist" && view.id === a.id,
      }));
    }
    return [
      {
        key: "liked",
        title: "Liked Songs",
        sub: `Playlist • ${p.liked.length} songs`,
        theme: { a: "#4f46e5", b: "#c084fc", c: "#0b0b1a", pattern: 2 as const },
        seed: 2,
        round: false,
        ids: p.liked,
        onClick: () => onNavigate({ type: "liked" }),
        active: activePlaylist === "liked",
      },
      ...PLAYLISTS.map((pl) => ({
        key: `pl:${pl.id}`,
        title: pl.title,
        sub: `Playlist • ${pl.owner}`,
        theme: pl.theme,
        seed: 4,
        round: false,
        ids: pl.trackIds,
        onClick: () => onNavigate({ type: "playlist", id: pl.id }),
        active: activePlaylist === pl.id,
      })),
    ];
  }, [filter, view, onNavigate, activePlaylist, p.liked.length]);

  return (
    <aside className="nyx-sidebar flex h-full w-full flex-col gap-2">
      {/* brand + nav */}
      <div className="rounded-xl bg-[var(--surface)] p-2">
        <button
          type="button"
          onClick={() => onNavigate({ type: "home" })}
          className="mb-1 flex w-full items-center gap-2.5 px-3 py-3 text-left"
        >
          <span className="nyx-mark">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="nyx-wordmark text-[19px] font-black tracking-[-0.04em]">Nyxify</span>
        </button>

        <nav className="flex flex-col gap-0.5">
          {(
            [
              { type: "home" as const, label: "Home", Icon: IconHome },
              { type: "search" as const, label: "Search", Icon: IconSearch },
            ]
          ).map(({ type, label, Icon }) => {
            const active = view.type === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onNavigate({ type })}
                className={`flex items-center gap-4 rounded-md px-3 py-2.5 text-[15px] font-bold transition-colors ${
                  active ? "text-white" : "text-[var(--muted)] hover:text-white"
                }`}
              >
                <Icon size={24} />
                {label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* library */}
      <div className="flex min-h-0 flex-1 flex-col rounded-xl bg-[var(--surface)]">
        <div className="flex items-center justify-between px-4 pt-3">
          <button
            type="button"
            onClick={() => onNavigate({ type: "library" })}
            className={`flex items-center gap-2.5 py-1.5 text-[15px] font-bold transition-colors ${
              isTab(view) && view.type === "library" ? "text-white" : "text-[var(--muted)] hover:text-white"
            }`}
          >
            <IconLibrary size={22} />
            Your Library
          </button>
          <button
            type="button"
            onClick={onCreate}
            aria-label="Create playlist"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-white/10 hover:text-white"
          >
            <IconPlus size={18} />
          </button>
        </div>

        <div className="flex gap-2 px-3 pb-2 pt-1">
          {(["playlists", "albums", "artists"] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-[12px] font-semibold capitalize transition-colors ${
                filter === f
                  ? "bg-white text-black"
                  : "bg-white/[0.09] text-white hover:bg-white/15"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="nyx-scroll flex-1 overflow-y-auto px-2 pb-2">
          {list.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`group flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors ${
                item.active ? "bg-white/[0.08]" : "hover:bg-white/[0.06]"
              }`}
            >
              <div
                className={`relative h-12 w-12 shrink-0 overflow-hidden ${item.round ? "rounded-full" : "rounded"}`}
              >
                <Cover theme={item.theme} seed={item.seed} round={item.round} />
                {item.key === "liked" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-fuchsia-400 text-white">
                    <IconHeartFill size={20} />
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-[14px] font-semibold ${
                    item.active ? "text-[var(--accent)]" : "text-white"
                  }`}
                >
                  {item.title}
                </p>
                <p className="truncate text-[12px] text-[var(--muted)]">{item.sub}</p>
              </div>
              {p.current && item.ids.includes(p.current.id) && (
                <Equalizer active={p.playing} />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-white/[0.06] px-3 py-2 text-[var(--muted)]">
          <button className="flex h-8 w-8 items-center justify-center rounded-full hover:text-white" aria-label="Download">
            <IconDownload size={18} />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-full hover:text-white" aria-label="Settings">
            <IconSettings size={18} />
          </button>
          <span className="ml-auto flex items-center gap-1.5 text-[11px]">
            <IconMusic size={12} />
            {p.queue.length} in queue
          </span>
        </div>
      </div>
    </aside>
  );
}
