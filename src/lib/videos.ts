import rawVideos from "@/data/videos.json";
import type { Exam, Question, TaggedVideo, Video } from "@/lib/quiz-types";

const videos: Video[] = rawVideos as Video[];

const chapterRules: Array<[string, string[]]> = [
  ["Alkyl & Aryl Halides", ["ALKYL HALIDE", "ARYL HALIDE", "HALOALKANE", "HALO ARENE", "HALOALKENE"]],
  ["Hydrocarbons", ["HYDROCARBON", "ALKENE", "ALKYNE", "BENZENE", "AROMATIC"]],
  ["General Organic Chemistry", ["GENERAL ORGANIC", "GOC", "POC", "ISOMER", "ELECTRONIC EFFECT", "RESONANCE"]],
  ["Alcohols, Phenols & Ethers", ["ALCOHOL", "PHENOL", "ETHER"]],
  ["Aldehydes & Ketones", ["ALDEHYDE", "KETONE", "BENZALDEHYDE", "ACETALDEHYDE"]],
  ["Carboxylic Acids", ["CARBOXYLIC", "ACID DERIVATIVE", "ESTER"]],
  ["Amines", ["AMINE", "ANILINE", "DIAZONIUM"]],
  ["Biomolecules", ["BIOMOLECULE", "GLUCOSE", "CARBOHYDRATE", "AMINO ACID", "PROTEIN", "DNA", "RNA", "VITAMIN"]],
  ["Polymers", ["POLYMER", "PVC", "NYLON", "RAYON"]],
  ["Practical Organic Chemistry", ["PRACTICAL ORGANIC", "QUALITATIVE", "QUANTITATIVE ANALYSIS", "LASSAIGNE", "CHROMATOGRAPHY"]],
  ["Mole Concept", ["MOLE CONCEPT", "MOLE"]],
  ["Atomic Structure", ["ATOMIC STRUCTURE", "BOHR", "QUANTUM NUMBER", "PHOTOELECTRIC"]],
  ["Chemical Bonding", ["CHEMICAL BONDING", "HYBRIDISATION", "VSEPR", "MOLECULAR ORBITAL", "BOND ORDER"]],
  ["Periodic Properties", ["PERIODIC PROPERT", "PERIODIC TABLE", "ELECTRONEGATIVITY", "IONISATION"]],
  ["Thermodynamics", ["THERMODYNAM", "THERMOCHEMISTRY", "GIBBS", "ENTHALPY", "ENTROPY"]],
  ["Equilibrium", ["EQUILIBRIUM", "PH CALCULATION", "BUFFER", "KSP", "ACID BASE"]],
  ["Redox & Titration", ["REDOX", "TITRATION", "VOLUMETRIC", "OXIDATION NUMBER"]],
  ["Electrochemistry", ["ELECTROCHEM", "GALVANIC", "NERNST", "CELL POTENTIAL", "ELECTRODE"]],
  ["Liquid Solutions", ["LIQUID SOLUTION", "SOLUTION", "RAOULT", "COLLIGATIVE", "VAPOUR PRESSURE"]],
  ["Chemical Kinetics", ["KINETIC", "RATE OF REACTION", "HALF LIFE"]],
  ["Surface & Colloids", ["SURFACE CHEMISTRY", "COLLOID", "MICELLE", "ADSORPTION"]],
  ["p-Block", ["P BLOCK", "HALOGEN", "NOBLE GAS", "OXOACID", "OXYACID", "OXIDE", "SULPHUR", "NITROGEN", "PHOSPHORUS"]],
  ["d & f Block", ["D BLOCK", "F BLOCK", "TRANSITION ELEMENT", "LANTHANIDE", "ACTINIDE"]],
  ["Coordination Compounds", ["COORDINATION", "COMPLEX", "LIGAND"]],
  ["Nuclear Chemistry", ["NUCLEAR", "RADIOACTIV", "ALPHA PARTICLE", "BETA PARTICLE", "FISSION", "FUSION"]],
];

export function detectChapter(title: string): string {
  const upper = title.toUpperCase();
  let best = "Other";
  let bestScore = 0;
  for (const [chapter, keywords] of chapterRules) {
    const score = keywords.reduce(
      (acc, k) => acc + (upper.includes(k) ? k.length : 0),
      0,
    );
    if (score > bestScore) {
      best = chapter;
      bestScore = score;
    }
  }
  return best;
}

function detectExam(title: string): Exam | "Other" {
  const upper = title.toUpperCase();
  if (upper.includes("ADVANCED")) return "JEE Advanced";
  if (upper.includes("MAINS") || upper.includes("JEE MAIN")) return "JEE Main";
  if (upper.includes("NEET") || upper.includes("AIPMT")) return "NEET";
  return "Other";
}

function detectYear(title: string): number | null {
  const match = title.match(/\b(20\d{2})\b/);
  return match ? Number(match[1]) : null;
}

function detectKind(title: string): TaggedVideo["kind"] {
  const upper = title.toUpperCase();
  if (upper.includes("PYQ") || upper.includes("PREVIOUS YEAR")) return "PYQ";
  if (upper.includes("ONE SHOT") || upper.includes("ONESHOT")) return "One-shot";
  if (upper.includes("REVISION") || upper.includes("RECAP")) return "Revision";
  return "Question";
}

export const videoLibrary: TaggedVideo[] = videos.map((v) => ({
  ...v,
  chapter: detectChapter(v.title),
  exam: detectExam(v.title),
  year: detectYear(v.title),
  kind: detectKind(v.title),
}));

export const videoChapters: string[] = Array.from(
  new Set(videoLibrary.map((v) => v.chapter)),
).sort((a, b) => a.localeCompare(b));

export const videoYears: number[] = Array.from(
  new Set(videoLibrary.map((v) => v.year).filter((y): y is number => y !== null)),
).sort((a, b) => b - a);

const stopWords = new Set([
  "THE", "AND", "FOR", "WITH", "FROM", "THIS", "THAT", "WHICH", "WHAT",
  "GIVEN", "FOLLOWING", "QUESTION", "CORRECT", "OPTION", "NUMBER", "TOTAL",
  "VOLUME", "PAPER", "YEAR", "JEE", "MAINS", "ADVANCED", "NEET", "AIPMT",
  "PDF", "DESCRIPTION", "BOX", "VIDEO", "SOLUTION", "SHIFT", "SET",
]);

/** Recommend relevant lectures from the imported playlist for a question. */
export function relatedVideos(question: Question, limit = 3): TaggedVideo[] {
  const chapterKeywords =
    chapterRules.find(([chapter]) => chapter === question.chapter)?.[1] ?? [];
  const topicWords = question.topic
    .toUpperCase()
    .split(/[^A-Z0-9]+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  const scored = videoLibrary
    .map((v) => {
      const upper = v.title.toUpperCase();
      let score = 0;
      for (const kw of chapterKeywords) if (upper.includes(kw)) score += 5;
      for (const w of topicWords) if (upper.includes(w)) score += 2;
      if (v.exam === "JEE Main") score += 1;
      if (v.kind === "PYQ") score += 1;
      return { video: v, score };
    })
    .filter((entry) => entry.score >= 5)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.video);
}

export function filterVideos(options: {
  chapter?: string;
  exam?: string;
  year?: string;
  kind?: string;
  search?: string;
}): TaggedVideo[] {
  const search = (options.search ?? "").trim().toLowerCase();
  return videoLibrary.filter((v) => {
    if (options.chapter && options.chapter !== "All" && v.chapter !== options.chapter)
      return false;
    if (options.exam && options.exam !== "All" && v.exam !== options.exam) return false;
    if (options.year && options.year !== "All" && String(v.year) !== options.year)
      return false;
    if (options.kind && options.kind !== "All" && v.kind !== options.kind) return false;
    if (search && !v.title.toLowerCase().includes(search)) return false;
    return true;
  });
}
