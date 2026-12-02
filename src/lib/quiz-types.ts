export type Difficulty = "Easy" | "Medium" | "Hard";
export type QuestionType = "MCQ" | "Numeric";
export type Exam = "JEE Main" | "JEE Advanced" | "NEET";

export interface Question {
  id: string;
  chapter: string;
  topic: string;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  options?: string[];
  answer: number | string;
  solution: string;
  /** Google Drive link for the source PYQ PDF */
  sourceUrl?: string;
  /** True when no verified answer key could be extracted from the PDF */
  unkeyed?: boolean;
  /** Short label shown in filters, e.g. "JEE Main 2026" */
  source?: string;
  /** Year of the paper, when known */
  year?: number;
}

export interface Video {
  id: string;
  title: string;
  author: string;
}

export interface TaggedVideo extends Video {
  chapter: string;
  exam: Exam | "Other";
  year: number | null;
  kind: "PYQ" | "One-shot" | "Revision" | "Question";
}

export interface Filters {
  chapters: string[];
  difficulties: Difficulty[];
  types: QuestionType[];
  sources: string[];
  years: number[];
  search: string;
}

export type QuestionStatus =
  | "not-visited"
  | "not-answered"
  | "answered"
  | "marked"
  | "answered-marked";

export interface Response {
  answer: string | null;
  marked: boolean;
  visited: boolean;
  timeSpent: number;
}

export interface TestConfig {
  count: number;
  durationMin: number;
  negativeMarking: boolean;
  shuffle: boolean;
  marksPerCorrect: number;
  marksPerWrong: number;
}

export interface Result {
  id: string;
  date: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  attempted: number;
  accuracy: number;
  timeTakenSec: number;
  durationSec: number;
  config: TestConfig;
  chapters: string[];
  questions: Question[];
  responses: Record<string, Response>;
}
