import rawDocs from "@/data/drive-docs.json";
import { detectChapter } from "@/lib/videos";

export interface PyqDoc {
  id: string;
  name: string;
  sizeMB: number;
  chapter: string;
  year: number | null;
  exam: string;
  kind: string;
  url: string;
}

function detectExam(name: string): string {
  const upper = name.toUpperCase();
  if (upper.includes("ADVANCED") || upper.includes("JEE ADV")) return "JEE Advanced";
  if (upper.includes("BITSAT") || upper.includes("BIT SAT")) return "BITSAT";
  if (upper.includes("NEET") || upper.includes("AIPMT")) return "NEET";
  if (upper.includes("JEE")) return "JEE Main";
  return "Other";
}

function detectKind(name: string): string {
  const upper = name.toUpperCase();
  if (upper.includes("QUESTIONS ONLY") || upper.includes("CS_1 QUESTIONS")) return "Questions only";
  if (upper.includes("ANSWERS")) return "Answers";
  if (upper.includes("SOLUTION")) return "Solutions";
  if (upper.includes("PYQ")) return "PYQ";
  if (upper.includes("FULL") || upper.includes("MERGED")) return "Full set";
  return "Chapter set";
}

export const pyqDocs: PyqDoc[] = (rawDocs as Array<{
  id: string;
  name: string;
  size: number;
}>).map((doc) => ({
  id: doc.id,
  name: doc.name,
  sizeMB: Math.round((doc.size / 1024 / 1024) * 10) / 10,
  chapter: detectChapter(doc.name),
  year: Number(doc.name.match(/\b(20\d{2})\b/)?.[1] ?? null) || null,
  exam: detectExam(doc.name),
  kind: detectKind(doc.name),
  url: `https://drive.google.com/file/d/${doc.id}/view?usp=sharing`,
}));

export const pyqChapters: string[] = Array.from(
  new Set(pyqDocs.map((d) => d.chapter)),
).sort((a, b) => a.localeCompare(b));

export const pyqYears: number[] = Array.from(
  new Set(pyqDocs.map((d) => d.year).filter((y): y is number => y !== null)),
).sort((a, b) => b - a);

export const pyqExams: string[] = Array.from(
  new Set(pyqDocs.map((d) => d.exam)),
).sort();

export const pyqKinds: string[] = Array.from(
  new Set(pyqDocs.map((d) => d.kind)),
).sort();

export function filterDocs(options: {
  chapter?: string;
  year?: string;
  exam?: string;
  kind?: string;
  search?: string;
}): PyqDoc[] {
  const search = (options.search ?? "").trim().toLowerCase();
  return pyqDocs.filter((d) => {
    if (options.chapter && options.chapter !== "All" && d.chapter !== options.chapter)
      return false;
    if (options.year && options.year !== "All" && String(d.year) !== options.year)
      return false;
    if (options.exam && options.exam !== "All" && d.exam !== options.exam) return false;
    if (options.kind && options.kind !== "All" && d.kind !== options.kind) return false;
    if (search && !d.name.toLowerCase().includes(search)) return false;
    return true;
  });
}
