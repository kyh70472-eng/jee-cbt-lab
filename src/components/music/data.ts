// nyxify — library data. fictional catalog, real streaming audio.

export type CoverTheme = {
  a: string;
  b: string;
  c: string;
  pattern: 0 | 1 | 2 | 3;
};

export type Artist = {
  id: string;
  name: string;
  monthly: number;
  bio: string;
  theme: CoverTheme;
  genres: string[];
};

export type Album = {
  id: string;
  title: string;
  artistId: string;
  year: number;
  kind: "Album" | "EP" | "Single";
  theme: CoverTheme;
  trackIds: string[];
};

export type Track = {
  id: string;
  title: string;
  albumId: string;
  artistId: string;
  duration: number; // seconds, display value
  src: string;
  explicit?: boolean;
};

export type Playlist = {
  id: string;
  title: string;
  description: string;
  trackIds: string[];
  theme: CoverTheme;
  owner: string;
};

export const THEMES: Record<string, CoverTheme> = {
  violet: { a: "#7f5af0", b: "#2cb67d", c: "#16161a", pattern: 0 },
  neon: { a: "#00c6ff", b: "#7a00ff", c: "#040b1a", pattern: 1 },
  gold: { a: "#f7971e", b: "#ffd200", c: "#2a1a08", pattern: 2 },
  midnight: { a: "#0f2027", b: "#4a7c9b", c: "#05080f", pattern: 3 },
  ember: { a: "#ff5f6d", b: "#ffc371", c: "#2a0c12", pattern: 1 },
  forest: { a: "#134e5e", b: "#71b280", c: "#05130f", pattern: 0 },
  peach: { a: "#ff9966", b: "#ff5e62", c: "#2b0f12", pattern: 2 },
  rose: { a: "#ee9ca7", b: "#ffdde1", c: "#2a0f1a", pattern: 3 },
  ocean: { a: "#2b5876", b: "#4e4376", c: "#060b18", pattern: 1 },
  mono: { a: "#9aa1a9", b: "#3a3f45", c: "#0a0a0a", pattern: 0 },
};

export const ARTISTS: Artist[] = [
  {
    id: "a1",
    name: "Sora Kimura",
    monthly: 18_402_119,
    bio: "Tokyo-born producer stitching dream-pop haze onto club-ready low end. Afterglow is her third full-length and her most naked record yet.",
    theme: THEMES.violet,
    genres: ["Dream Pop", "Electronic"],
  },
  {
    id: "a2",
    name: "NIGHT//DRIVE",
    monthly: 12_774_508,
    bio: "Two friends, one Juno-106, zero sunlight. Synthwave built for empty highways and wet asphalt.",
    theme: THEMES.neon,
    genres: ["Synthwave", "Electronic"],
  },
  {
    id: "a3",
    name: "Marlow",
    monthly: 9_120_344,
    bio: "Fingerpicked folk with a slow-burning voice. Recorded Paper Light in a converted grain silo in the Hudson Valley.",
    theme: THEMES.gold,
    genres: ["Indie Folk", "Singer-Songwriter"],
  },
  {
    id: "a4",
    name: "Lumen",
    monthly: 7_551_902,
    bio: "Ambient architect. Low Orbit is a forty-minute meditation on distance, built from modular drones and field recordings.",
    theme: THEMES.midnight,
    genres: ["Ambient", "Electronic"],
  },
  {
    id: "a5",
    name: "VELVET ECHO",
    monthly: 14_032_871,
    bio: "Alt-R&B with teeth. Velvet Static trades confession for atmosphere — sex, static, and the space between.",
    theme: THEMES.ember,
    genres: ["Alt R&B", "Pop"],
  },
  {
    id: "a6",
    name: "Ivy & Ash",
    monthly: 5_918_220,
    bio: "Four-piece indie rock out of Portland. Guitars that sound like weather.",
    theme: THEMES.forest,
    genres: ["Indie Rock", "Alternative"],
  },
  {
    id: "a7",
    name: "KAIRO",
    monthly: 22_663_450,
    bio: "Berlin-based house selector. Heatwave is a club record that refuses to come down.",
    theme: THEMES.peach,
    genres: ["House", "Dance"],
  },
  {
    id: "a8",
    name: "Glasshouse",
    monthly: 3_407_112,
    bio: "Art-pop trio obsessed with fragility. Glasshouse's debut is all cracked vocals and crystalline synths.",
    theme: THEMES.rose,
    genres: ["Art Pop", "Alternative"],
  },
];

export const ALBUMS: Album[] = [
  {
    id: "b1",
    title: "Afterglow",
    artistId: "a1",
    year: 2026,
    kind: "Album",
    theme: THEMES.violet,
    trackIds: ["t1", "t2", "t3", "t4", "t5"],
  },
  {
    id: "b2",
    title: "Neon Cathedral",
    artistId: "a2",
    year: 2025,
    kind: "Album",
    theme: THEMES.neon,
    trackIds: ["t6", "t7", "t8", "t9", "t10"],
  },
  {
    id: "b3",
    title: "Paper Light",
    artistId: "a3",
    year: 2024,
    kind: "Album",
    theme: THEMES.gold,
    trackIds: ["t11", "t12", "t13", "t14"],
  },
  {
    id: "b4",
    title: "Low Orbit",
    artistId: "a4",
    year: 2026,
    kind: "Album",
    theme: THEMES.midnight,
    trackIds: ["t15", "t16", "t17", "t18"],
  },
  {
    id: "b5",
    title: "Velvet Static",
    artistId: "a5",
    year: 2025,
    kind: "Album",
    theme: THEMES.ember,
    trackIds: ["t19", "t20", "t21", "t22"],
  },
  {
    id: "b6",
    title: "Concrete Garden",
    artistId: "a6",
    year: 2024,
    kind: "Album",
    theme: THEMES.forest,
    trackIds: ["t23", "t24", "t25", "t26"],
  },
  {
    id: "b7",
    title: "Heatwave",
    artistId: "a7",
    year: 2026,
    kind: "Album",
    theme: THEMES.peach,
    trackIds: ["t27", "t28", "t29", "t30"],
  },
  {
    id: "b8",
    title: "Glasshouse",
    artistId: "a8",
    year: 2025,
    kind: "Album",
    theme: THEMES.rose,
    trackIds: ["t31", "t32", "t33", "t34"],
  },
  {
    id: "b9",
    title: "Signals",
    artistId: "a1",
    year: 2024,
    kind: "EP",
    theme: THEMES.ocean,
    trackIds: ["t35", "t36", "t37"],
  },
  {
    id: "b10",
    title: "Midnight Service",
    artistId: "a2",
    year: 2026,
    kind: "EP",
    theme: THEMES.mono,
    trackIds: ["t38", "t39", "t40"],
  },
];

const AUDIO = (n: number) =>
  `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${((n - 1) % 17) + 1}.mp3`;

type Raw = [id: string, title: string, albumId: string, duration: number, explicit?: boolean];

const RAW: Raw[] = [
  ["t1", "Afterglow", "b1", 213],
  ["t2", "Halogen", "b1", 187],
  ["t3", "Paper Cranes", "b1", 241],
  ["t4", "Slow Bloom", "b1", 199, true],
  ["t5", "Sundown Protocol", "b1", 226],
  ["t6", "Neon Cathedral", "b2", 254],
  ["t7", "Chrome Rain", "b2", 208],
  ["t8", "Vector", "b2", 181, true],
  ["t9", "Ghost Signal", "b2", 233],
  ["t10", "Last Exit", "b2", 267],
  ["t11", "Paper Light", "b3", 224],
  ["t12", "Grain & Gold", "b3", 196],
  ["t13", "Hudson Line", "b3", 238],
  ["t14", "Winter Orchard", "b3", 251],
  ["t15", "Low Orbit", "b4", 312],
  ["t16", "Aperture", "b4", 274],
  ["t17", "Drift", "b4", 289],
  ["t18", "Return Window", "b4", 305],
  ["t19", "Velvet Static", "b5", 202, true],
  ["t20", "Sour Honey", "b5", 188],
  ["t21", "Nightswim", "b5", 231],
  ["t22", "Tell Me Twice", "b5", 214],
  ["t23", "Concrete Garden", "b6", 219],
  ["t24", "Weather Damage", "b6", 203],
  ["t25", "Static Bloom", "b6", 246],
  ["t26", "Overpass", "b6", 192],
  ["t27", "Heatwave", "b7", 204],
  ["t28", "Basement Level", "b7", 236],
  ["t29", "Pressure", "b7", 193, true],
  ["t30", "Sunrise Service", "b7", 248],
  ["t31", "Glasshouse", "b8", 210],
  ["t32", "Porcelain", "b8", 194],
  ["t33", "Cracked Light", "b8", 227],
  ["t34", "Anyone Home", "b8", 201],
  ["t35", "Signals", "b9", 183],
  ["t36", "Antenna", "b9", 176],
  ["t37", "Quiet Frequency", "b9", 212],
  ["t38", "Midnight Service", "b10", 244],
  ["t39", "Toll", "b10", 198],
  ["t40", "Empty Pews", "b10", 229],
];

export const TRACKS: Track[] = RAW.map(([id, title, albumId, duration, explicit], i) => {
  const album = ALBUMS.find((a) => a.id === albumId)!;
  return {
    id,
    title,
    albumId,
    artistId: album.artistId,
    duration,
    src: AUDIO(i + 1),
    explicit,
  };
});

export const TRACK_MAP: Record<string, Track> = Object.fromEntries(
  TRACKS.map((t) => [t.id, t]),
);
export const ALBUM_MAP: Record<string, Album> = Object.fromEntries(
  ALBUMS.map((a) => [a.id, a]),
);
export const ARTIST_MAP: Record<string, Artist> = Object.fromEntries(
  ARTISTS.map((a) => [a.id, a]),
);

export const PLAYLISTS: Playlist[] = [
  {
    id: "p1",
    title: "Daily Mix 1",
    description: "Sora Kimura, Lumen, Glasshouse and more",
    trackIds: ["t1", "t15", "t31", "t3", "t17", "t33", "t5", "t35"],
    theme: THEMES.violet,
    owner: "Nyxify",
  },
  {
    id: "p2",
    title: "Late Night Drive",
    description: "Windows down, city empty, volume up.",
    trackIds: ["t6", "t27", "t19", "t8", "t28", "t21", "t10", "t38", "t29", "t39"],
    theme: THEMES.neon,
    owner: "Nyxify",
  },
  {
    id: "p3",
    title: "Chill Vibes",
    description: "Soft edges for long afternoons.",
    trackIds: ["t11", "t16", "t32", "t12", "t36", "t20", "t14", "t37"],
    theme: THEMES.ocean,
    owner: "Nyxify",
  },
  {
    id: "p4",
    title: "Focus Flow",
    description: "No lyrics, no interruptions. Just forward motion.",
    trackIds: ["t15", "t16", "t17", "t18", "t36", "t37", "t35"],
    theme: THEMES.midnight,
    owner: "Nyxify",
  },
  {
    id: "p5",
    title: "Indie Gold",
    description: "Guitars, grain, and good weather.",
    trackIds: ["t23", "t11", "t24", "t13", "t25", "t12", "t26"],
    theme: THEMES.gold,
    owner: "Nyxify",
  },
  {
    id: "p6",
    title: "Nyxify Wrapped 2026",
    description: "Your year in sound. The tracks you kept coming back to.",
    trackIds: ["t1", "t27", "t19", "t6", "t31", "t3", "t30", "t40", "t22", "t9"],
    theme: THEMES.ember,
    owner: "Nyxify",
  },
];

export const PLAYLIST_MAP: Record<string, Playlist> = Object.fromEntries(
  PLAYLISTS.map((p) => [p.id, p]),
);

export const GENRES: { name: string; theme: CoverTheme }[] = [
  { name: "Electronic", theme: THEMES.neon },
  { name: "Indie", theme: THEMES.forest },
  { name: "R&B", theme: THEMES.ember },
  { name: "House", theme: THEMES.peach },
  { name: "Ambient", theme: THEMES.midnight },
  { name: "Folk", theme: THEMES.gold },
  { name: "Synthwave", theme: THEMES.ocean },
  { name: "Art Pop", theme: THEMES.rose },
  { name: "Rock", theme: THEMES.mono },
  { name: "Dream Pop", theme: THEMES.violet },
];

export const LIKED_PLAYLIST: Playlist = {
  id: "liked",
  title: "Liked Songs",
  description: "Every track you've hit the heart on.",
  trackIds: [],
  theme: { a: "#4f46e5", b: "#c084fc", c: "#0b0b1a", pattern: 2 },
  owner: "You",
};

export const ALL_TRACK_IDS = TRACKS.map((t) => t.id);

export const fmt = (secs: number) => {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export const fmtLong = (secs: number) => {
  const h = Math.floor(secs / 3600);
  const m = Math.round((secs % 3600) / 60);
  return h > 0 ? `${h} hr ${m} min` : `${m} min`;
};

export const fmtCount = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}K`;

export const totalDuration = (ids: string[]) =>
  ids.reduce((acc, id) => acc + (TRACK_MAP[id]?.duration ?? 0), 0);
