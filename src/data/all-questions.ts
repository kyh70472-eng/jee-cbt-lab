import { questions } from "@/data/questions";
import { extraQuestions } from "@/data/questions-extra";
import pyqRaw from "@/data/pyq-questions.json";
import type { Question } from "@/lib/quiz-types";

const pyqQuestions = pyqRaw as unknown as Question[];

export const allQuestions: Question[] = [
  ...questions,
  ...extraQuestions,
  ...pyqQuestions,
];

export const chapters: string[] = Array.from(
  new Set(allQuestions.map((q) => q.chapter)),
).sort((a, b) => a.localeCompare(b));
