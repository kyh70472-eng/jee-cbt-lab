import type {
  Filters,
  Question,
  Response,
  TestConfig,
} from "@/lib/quiz-types";

export function filterQuestions(all: Question[], filters: Filters): Question[] {
  const search = filters.search.trim().toLowerCase();
  return all.filter((q) => {
    if (filters.chapters.length && !filters.chapters.includes(q.chapter)) return false;
    if (filters.difficulties.length && !filters.difficulties.includes(q.difficulty))
      return false;
    if (filters.types.length && !filters.types.includes(q.type)) return false;
    if (
      filters.sources.length &&
      !filters.sources.includes(q.source ?? "Curated")
    )
      return false;
    if (filters.years.length && !filters.years.includes(q.year ?? 0)) return false;
    if (
      search &&
      !`${q.question} ${q.chapter} ${q.topic} ${q.solution}`
        .toLowerCase()
        .includes(search)
    )
      return false;
    return true;
  });
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildTest(
  pool: Question[],
  config: TestConfig,
): Question[] {
  let picked = config.shuffle ? shuffle(pool) : [...pool];
  if (picked.length > config.count) picked = picked.slice(0, config.count);
  return picked;
}

export function isCorrect(q: Question, response?: Response): boolean {
  if (!response || response.answer === null) return false;
  if (q.type === "Numeric") {
    const expected = Number(q.answer);
    const given = Number(response.answer);
    return Number.isFinite(expected) && Number.isFinite(given) && Math.abs(expected - given) < 1e-6;
  }
  return response.answer === String(q.answer);
}

export function evaluate(
  questions: Question[],
  responses: Record<string, Response>,
  config: TestConfig,
) {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  let unkeyed = 0;
  for (const q of questions) {
    if (q.unkeyed) {
      unkeyed++;
      continue;
    }
    const r = responses[q.id];
    if (!r || r.answer === null || r.answer === "") {
      skipped++;
    } else if (isCorrect(q, r)) {
      correct++;
    } else {
      wrong++;
    }
  }
  const attempted = correct + wrong;
  const score =
    correct * config.marksPerCorrect -
    (config.negativeMarking ? wrong * config.marksPerWrong : 0);
  const maxScore = (questions.length - unkeyed) * config.marksPerCorrect;
  return {
    correct,
    wrong,
    skipped,
    unkeyed,
    attempted,
    score,
    maxScore,
    accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
  };
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

export function statusOf(response: Response | undefined) {
  if (!response || !response.visited) return "not-visited" as const;
  if (response.marked && response.answer !== null && response.answer !== "")
    return "answered-marked" as const;
  if (response.marked) return "marked" as const;
  if (response.answer !== null && response.answer !== "") return "answered" as const;
  return "not-answered" as const;
}
