import type { BeatDef } from "./engine";

export const BEATS: BeatDef[] = [
  { a: 0, b: 0, c: 0.1, d: 0.16, dx: 0, dy: -24 },
  { a: 0.17, b: 0.23, c: 0.35, d: 0.41, dx: -36, dy: 0 },
  { a: 0.43, b: 0.49, c: 0.59, d: 0.65, dx: 36, dy: 0 },
  { a: 0.67, b: 0.725, c: 0.8, d: 0.855, dx: 0, dy: 30 },
  { a: 0.875, b: 0.935, c: 2, d: 3, dx: 0, dy: 32 },
  { a: 0, b: 0, c: 0.03, d: 0.06, dx: 0, dy: 12 },
];

export const CHAPTERS = [
  "Overview",
  "Technology",
  "Noise Cancelling",
  "Sound",
  "Buy",
];

export function seekFraction(chapterIdx: number) {
  return [0, 0.29, 0.52, 0.75, 1][chapterIdx] ?? 0;
}
