import type { Metadata } from "next";
import { QuizApp } from "@/components/quiz/QuizApp";

export const metadata: Metadata = {
  title: "JEE CBT Lab · Chemistry Question Bank",
  description:
    "A JEE Mains style computer based test with a filterable chemistry question bank and a searchable library of 750 lectures.",
};

export default function QuizPage() {
  return <QuizApp />;
}
