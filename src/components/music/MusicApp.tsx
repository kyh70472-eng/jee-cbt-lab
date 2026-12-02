"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import PlayerBar from "./PlayerBar";
import NowPlaying from "./NowPlaying";
import HomeView from "./HomeView";
import SearchView from "./SearchView";
import LibraryView from "./LibraryView";
import { AlbumView, ArtistView, LikedView, PlaylistView } from "./CollectionView";
import { usePlayer } from "./PlayerProvider";
import { ALBUM_MAP, ARTIST_MAP } from "./data";
import type { View } from "./nav";
import { viewKey } from "./nav";
import { IconHome, IconLibrary, IconSearch, IconQueue, IconClose } from "./Icons";

type Nav = { stack: View[]; i: number };
type Toast = { id: number; text: string };

export default function MusicApp() {
  const p = usePlayer();
  const [nav, setNav] = useState<Nav>({ stack: [{ type: "home" }], i: 0 });
  const [query, setQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const toastId = useRef(1);

  const view = nav.stack[nav.i];

  const toast = useCallback((text: string) => {
    const id = toastId.current++;
    setToasts((t) => [...t.slice(-2), { id, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const navigate = useCallback((v: View) => {
    setNav((s) => ({ stack: [...s.stack.slice(0, s.i + 1), v], i: s.i + 1 }));
    setPanelOpen(false);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [viewKey(view)]);

  // default panel open on wide screens
  useEffect(() => {
    if (window.matchMedia("(min-width: 1280px)").matches) setPanelOpen(true);
  }, []);

  // global shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          p.togglePlay();
          break;
        case "ArrowRight":
          e.preventDefault();
          p.seek(p.time + 5);
          break;
        case "ArrowLeft":
          e.preventDefault();
          p.seek(Math.max(0, p.time - 5));
          break;
        case "ArrowUp":
          e.preventDefault();
          p.setVolume(p.volume + 0.05);
          break;
        case "ArrowDown":
          e.preventDefault();
          p.setVolume(p.volume - 0.05);
          break;
        case "m":
          p.toggleMute();
          break;
        case "s":
          p.toggleShuffle();
          toast(p.shuffle ? "Shuffle off" : "Shuffle on");
          break;
        case "r":
          p.cycleRepeat();
          break;
        case "l":
          if (p.current) {
            p.toggleLike(p.current.id);
            toast(p.isLiked(p.current.id) ? "Removed from Liked Songs" : "Saved to Liked Songs");
          }
          break;
        case "Escape":
          setPanelOpen(false);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [p, toast]);

  // surface stream errors as toasts
  useEffect(() => {
    if (!p.error) return;
    toast(p.error);
    p.clearError();
  }, [p.error, p.clearError, toast]);

  const glow = (() => {
    if (view.type === "album") return ALBUM_MAP[view.id]?.theme.a ?? "#1ed760";
    if (view.type === "artist") return ARTIST_MAP[view.id]?.theme.a ?? "#1ed760";
    if (view.type === "playlist") return "#1ed760";
    return "#1ed760";
  })();

  const onSearchFocus = useCallback(() => {
    if (view.type !== "search") navigate({ type: "search" });
  }, [view.type, navigate]);

  const onOpenArtist = useCallback(
    (id: string) => navigate({ type: "artist", id }),
    [navigate],
  );

  const onLikeCurrent = () => {
    if (!p.current) return;
    const wasLiked = p.isLiked(p.current.id);
    p.toggleLike(p.current.id);
    toast(wasLiked ? "Removed from Liked Songs" : "Saved to Liked Songs");
  };

  const onCreate = () => {
    if (p.current) {
      p.addToQueue(p.current.id);
      toast(`Added “${p.current.title}” to queue`);
    } else {
      toast("Start a track first — then add it to your queue");
    }
  };

  const tabs = [
    { type: "home" as const, label: "Home", Icon: IconHome },
    { type: "search" as const, label: "Search", Icon: IconSearch },
    { type: "library" as const, label: "Library", Icon: IconLibrary },
  ];

  return (
    <div className="nyx-app">
      <div className={`nyx-shell ${panelOpen ? "is-panel" : ""}`}>
        <Sidebar view={view} onNavigate={navigate} onCreate={onCreate} />

        <main className="nyx-main">
          <TopBar
            canBack={nav.i > 0}
            canForward={nav.i < nav.stack.length - 1}
            onBack={() => setNav((s) => ({ ...s, i: Math.max(0, s.i - 1) }))}
            onForward={() => setNav((s) => ({ ...s, i: Math.min(s.stack.length - 1, s.i + 1) }))}
            query={query}
            setQuery={setQuery}
            onSearchFocus={onSearchFocus}
            onProfile={() => toast("Signed in as nyx · demo profile")}
          />

          <div ref={scrollRef} className="nyx-scroll nyx-content relative">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[320px]"
              style={{ background: `linear-gradient(180deg, ${glow}1f, transparent 280px)` }}
              aria-hidden
            />
            <div className="relative">
              {view.type === "home" && <HomeView onNavigate={navigate} />}
              {view.type === "search" && (
                <SearchView query={query} setQuery={setQuery} onNavigate={navigate} />
              )}
              {view.type === "library" && <LibraryView onNavigate={navigate} />}
              {view.type === "album" && <AlbumView id={view.id} onNavigate={navigate} />}
              {view.type === "playlist" && <PlaylistView id={view.id} onNavigate={navigate} />}
              {view.type === "artist" && <ArtistView id={view.id} onNavigate={navigate} />}
              {view.type === "liked" && <LikedView onNavigate={navigate} />}
            </div>
          </div>
        </main>

        {panelOpen && (
          <div className="nyx-panel-slot">
            <NowPlaying onClose={() => setPanelOpen(false)} onOpenArtist={onOpenArtist} />
          </div>
        )}
      </div>

      <PlayerBar
        onTogglePanel={() => setPanelOpen((v) => !v)}
        panelOpen={panelOpen}
        onOpenArtist={onOpenArtist}
      />

      {/* mobile nav */}
      <nav className="nyx-mobile-nav">
        {tabs.map(({ type, label, Icon }) => (
          <button
            key={type}
            type="button"
            onClick={() => navigate({ type })}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${
              view.type === type ? "text-white" : "text-[var(--muted)]"
            }`}
          >
            <Icon size={20} />
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${
            panelOpen ? "text-white" : "text-[var(--muted)]"
          }`}
        >
          <IconQueue size={20} />
          Playing
        </button>
      </nav>

      {/* toasts */}
      <div className="nyx-toasts">
        {toasts.map((t) => (
          <div key={t.id} className="nyx-toast">
            <span>{t.text}</span>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setToasts((list) => list.filter((x) => x.id !== t.id))}
              className="ml-2 text-white/50 hover:text-white"
            >
              <IconClose size={12} />
            </button>
          </div>
        ))}
      </div>

      {/* quick like for current (visual shortcut, hidden on mobile) */}
      <button type="button" onClick={onLikeCurrent} className="sr-only">
        Like current track
      </button>
    </div>
  );
}
