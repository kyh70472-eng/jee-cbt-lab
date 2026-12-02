"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ALBUM_MAP, ALL_TRACK_IDS, ARTIST_MAP, TRACK_MAP, type Track } from "./data";

export type RepeatMode = "off" | "all" | "one";

type QueueState = { ids: string[]; index: number; key: number };

type PlayerCtx = {
  current: Track | null;
  queue: Track[];
  queueIndex: number;
  playing: boolean;
  time: number;
  duration: number;
  volume: number;
  muted: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  liked: string[];
  recent: string[];
  durations: Record<string, number>;
  error: string | null;
  playContext: (ids: string[], index: number) => void;
  toggleTrack: (id: string, ids?: string[]) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (t: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
  addToQueue: (id: string) => void;
  clearError: () => void;
};

const Ctx = createContext<PlayerCtx | null>(null);

const LS = {
  liked: "nyxify.liked",
  recent: "nyxify.recent",
  volume: "nyxify.volume",
  shuffle: "nyxify.shuffle",
  repeat: "nyxify.repeat",
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const keyRef = useRef(1);

  const [queue, setQueue] = useState<QueueState>(() => ({
    ids: ALL_TRACK_IDS.slice(0, 8),
    index: 0,
    key: 0,
  }));
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [liked, setLiked] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [durations, setDurations] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);

  const current = queue.index >= 0 ? TRACK_MAP[queue.ids[queue.index]] ?? null : null;

  const queueRef = useRef(queue);
  const playingRef = useRef(playing);
  const shuffleRef = useRef(shuffle);
  const repeatRef = useRef(repeat);
  queueRef.current = queue;
  playingRef.current = playing;
  shuffleRef.current = shuffle;
  repeatRef.current = repeat;

  /* ------------------------------------------------------------------ */
  /* audio engine                                                        */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const a = new Audio();
    a.preload = "metadata";
    a.volume = 0.75;
    audioRef.current = a;

    const onTime = () => setTime(a.currentTime || 0);
    const onMeta = () => setDuration(Number.isFinite(a.duration) ? a.duration : 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => {
      setPlaying(false);
      setError("Couldn't stream that track — check your connection.");
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("durationchange", onMeta);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("error", onError);

    return () => {
      a.pause();
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("durationchange", onMeta);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  const advance = useCallback((dir: 1 | -1, auto = false) => {
    const { ids, index } = queueRef.current;
    if (!ids.length) return;
    if (auto && repeatRef.current === "one") {
      const a = audioRef.current;
      if (a) {
        a.currentTime = 0;
        void a.play();
      }
      return;
    }
    let target: number;
    if (shuffleRef.current && ids.length > 1) {
      do {
        target = Math.floor(Math.random() * ids.length);
      } while (target === index);
    } else {
      target = index + dir;
      if (target >= ids.length) {
        if (auto && repeatRef.current === "off") {
          setPlaying(false);
          return;
        }
        target = 0;
      }
      if (target < 0) target = ids.length - 1;
    }
    keyRef.current += 1;
    setQueue((q) => ({ ...q, index: target, key: q.key + 1 }));
    if (!playingRef.current) setPlaying(true);
  }, []);

  const endedRef = useRef<() => void>(() => {});
  endedRef.current = () => advance(1, true);
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onEnded = () => endedRef.current();
    a.addEventListener("ended", onEnded);
    return () => a.removeEventListener("ended", onEnded);
  }, []);

  // queue / track changes → load source and start if we should be playing
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const track = TRACK_MAP[queue.ids[queue.index]];
    if (!track) return;
    if (!a.src.endsWith(track.src.split("/").pop() ?? "")) {
      a.src = track.src;
    }
    a.currentTime = 0;
    setTime(0);
    setDuration(0);
    if (playingRef.current) {
      void a.play().catch(() => setPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue.key, queue.index]);

  // play / pause
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      void a.play().catch(() => setPlaying(false));
    } else {
      a.pause();
    }
  }, [playing, current?.id]);

  // volume
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = muted ? 0 : volume;
  }, [volume, muted]);

  // persist volume
  useEffect(() => {
    try {
      localStorage.setItem(LS.volume, JSON.stringify(volume));
      localStorage.setItem(LS.shuffle, JSON.stringify(shuffle));
      localStorage.setItem(LS.repeat, JSON.stringify(repeat));
    } catch {
      /* storage may be unavailable */
    }
  }, [volume, shuffle, repeat]);

  // hydrate preferences
  useEffect(() => {
    setLiked(read<string[]>(LS.liked, ["t1", "t6", "t19", "t31"]));
    setRecent(read<string[]>(LS.recent, ["t1", "t27", "t11", "t6"]));
    setVolumeState(read<number>(LS.volume, 0.75));
    setShuffle(read<boolean>(LS.shuffle, false));
    setRepeat(read<RepeatMode>(LS.repeat, "off"));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS.liked, JSON.stringify(liked));
    } catch {
      /* ignore */
    }
  }, [liked]);

  // recently played
  useEffect(() => {
    if (!current) return;
    setRecent((r) => {
      if (r[0] === current.id) return r;
      const nextRecent = [current.id, ...r.filter((id) => id !== current.id)].slice(0, 16);
      try {
        localStorage.setItem(LS.recent, JSON.stringify(nextRecent));
      } catch {
        /* ignore */
      }
      return nextRecent;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  // real durations, recorded as tracks are loaded
  useEffect(() => {
    if (!current || !duration) return;
    setDurations((d) => (d[current.id] === duration ? d : { ...d, [current.id]: duration }));
  }, [current, duration]);

  // media session
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || !current) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: current.title,
        artist: ARTIST_MAP[current.artistId]?.name ?? "",
        album: ALBUM_MAP[current.albumId]?.title ?? "",
      });
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    } catch {
      /* unsupported */
    }
  }, [current, playing]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler("play", () => setPlaying(true));
      navigator.mediaSession.setActionHandler("pause", () => setPlaying(false));
      navigator.mediaSession.setActionHandler("nexttrack", () => advance(1));
      navigator.mediaSession.setActionHandler("previoustrack", () => advance(-1));
    } catch {
      /* unsupported */
    }
  }, [advance]);

  /* ------------------------------------------------------------------ */
  /* actions                                                             */
  /* ------------------------------------------------------------------ */
  const playContext = useCallback((ids: string[], index: number) => {
    if (!ids.length) return;
    keyRef.current += 1;
    setQueue({ ids, index: Math.max(0, Math.min(index, ids.length - 1)), key: keyRef.current });
    setPlaying(true);
  }, []);

  const toggleTrack = useCallback(
    (id: string, ids?: string[]) => {
      const isCurrent = queueRef.current.ids[queueRef.current.index] === id;
      if (isCurrent) {
        setPlaying((p) => !p);
        return;
      }
      const list = ids && ids.length ? ids : [id];
      playContext(list, Math.max(0, list.indexOf(id)));
    },
    [playContext],
  );

  const togglePlay = useCallback(() => {
    if (!queueRef.current.ids.length) {
      playContext(ALL_TRACK_IDS.slice(0, 8), 0);
      return;
    }
    setPlaying((p) => !p);
  }, [playContext]);

  const seek = useCallback((t: number) => {
    const a = audioRef.current;
    if (!a) return;
    const max = Number.isFinite(a.duration) ? a.duration : 0;
    a.currentTime = Math.max(0, Math.min(t, max));
    setTime(a.currentTime);
  }, []);

  const setVolume = useCallback((v: number) => {
    const next = Math.max(0, Math.min(1, v));
    setVolumeState(next);
    if (next > 0) setMuted(false);
  }, []);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  const cycleRepeat = useCallback(() => {
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [id, ...l]));
  }, []);

  const isLiked = useCallback((id: string) => liked.includes(id), [liked]);

  const addToQueue = useCallback((id: string) => {
    setQueue((q) => {
      if (q.index < 0) return { ids: [id], index: 0, key: q.key + 1 };
      return { ...q, ids: [...q.ids, id], key: q.key + 1 };
    });
  }, []);

  const queueTracks = useMemo(() => queue.ids.map((id) => TRACK_MAP[id]).filter(Boolean), [queue.ids]);

  const value = useMemo<PlayerCtx>(
    () => ({
      current,
      queue: queueTracks,
      queueIndex: queue.index,
      playing,
      time,
      duration: duration || (current ? durations[current.id] ?? current.duration : 0),
      volume,
      muted,
      shuffle,
      repeat,
      liked,
      recent,
      durations,
      error,
      playContext,
      toggleTrack,
      togglePlay,
      next: () => advance(1),
      prev: () => {
        const a = audioRef.current;
        if (a && a.currentTime > 3) {
          a.currentTime = 0;
          setTime(0);
          return;
        }
        advance(-1);
      },
      seek,
      setVolume,
      toggleMute,
      toggleShuffle: () => setShuffle((s) => !s),
      cycleRepeat,
      toggleLike,
      isLiked,
      addToQueue,
      clearError: () => setError(null),
    }),
    [
      current,
      queueTracks,
      queue.index,
      playing,
      time,
      duration,
      durations,
      volume,
      muted,
      shuffle,
      repeat,
      liked,
      recent,
      error,
      playContext,
      toggleTrack,
      togglePlay,
      advance,
      seek,
      setVolume,
      toggleMute,
      cycleRepeat,
      toggleLike,
      isLiked,
      addToQueue,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePlayer() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}
