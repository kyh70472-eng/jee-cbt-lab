"use client";

import { useMemo, useState } from "react";
import { Btn, Chip, Panel, SectionTitle, Stat } from "@/components/quiz/ui";
import { evaluate, formatTime, isCorrect } from "@/lib/quiz";
import type { Question, Response, Result } from "@/lib/quiz-types";
import { relatedVideos } from "@/lib/videos";

type ReviewFilter = "all" | "correct" | "wrong" | "skipped";

export function ResultView({
  result,
  onReattempt,
  onNewTest,
  onHome,
}: {
  result: Result;
  onReattempt: () => void;
  onNewTest: () => void;
  onHome: () => void;
}) {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [open, setOpen] = useState<string | null>(null);

  const stats = evaluate(result.questions, result.responses, result.config);

  const chapterStats = useMemo(() => {
    const map = new Map<string, { total: number; correct: number; wrong: number }>();
    for (const q of result.questions) {
      const entry = map.get(q.chapter) ?? { total: 0, correct: 0, wrong: 0 };
      entry.total++;
      if (q.unkeyed) {
        map.set(q.chapter, entry);
        continue;
      }
      if (isCorrect(q, result.responses[q.id])) entry.correct++;
      else if (result.responses[q.id]?.answer) entry.wrong++;
      map.set(q.chapter, entry);
    }
    return Array.from(map.entries()).sort((a, b) => b[1].total - a[1].total);
  }, [result]);

  const review = result.questions.filter((q) => {
    const r = result.responses[q.id];
    if (filter !== "all" && q.unkeyed) return false;
    if (filter === "correct") return isCorrect(q, r);
    if (filter === "wrong") return !!r?.answer && !isCorrect(q, r);
    if (filter === "skipped") return !r?.answer;
    return true;
  });

  const percentage = Math.round((stats.score / Math.max(1, stats.maxScore)) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionTitle
        kicker="Test analysis"
        title="Result"
        subtitle={`Attempted on ${new Date(result.date).toLocaleString()}`}
      />

      <Panel className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              Your score
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-5xl font-semibold text-[#f0d48a]">
                {stats.score}
              </span>
              <span className="text-xl text-white/30">/ {stats.maxScore}</span>
            </div>
            <p className="mt-1 text-sm text-white/45">
              {percentage}% · {result.questions.length} questions ·{" "}
              {formatTime(result.timeTakenSec)} used
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn variant="primary" onClick={onReattempt}>
              Reattempt this set
            </Btn>
            <Btn onClick={onNewTest}>New test</Btn>
            <Btn variant="ghost" onClick={onHome}>
              Back to home
            </Btn>
          </div>
        </div>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#d4a93c] to-[#f0d48a]"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </Panel>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Correct" value={stats.correct} tone="green" />
        <Stat label="Wrong" value={stats.wrong} tone="red" />
        <Stat label="Skipped" value={stats.skipped} />
        <Stat label="Attempted" value={stats.attempted} />
        <Stat label="Accuracy" value={`${stats.accuracy}%`} />
        <Stat label="Time / question" value={`${Math.round(result.timeTakenSec / Math.max(1, result.questions.length))}s`} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[340px_1fr]">
        <Panel className="h-fit">
          <h2 className="text-sm font-semibold text-white">Chapter breakdown</h2>
          <div className="mt-4 space-y-3">
            {chapterStats.map(([chapter, s]) => (
              <div key={chapter}>
                <div className="flex justify-between text-xs">
                  <span className="text-white/65">{chapter}</span>
                  <span className="text-white/40">
                    {s.correct}/{s.total}
                  </span>
                </div>
                <div className="mt-1 flex h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="bg-[#4ade80]"
                    style={{ width: `${(s.correct / s.total) * 100}%` }}
                  />
                  <div
                    className="bg-[#f87171]"
                    style={{ width: `${(s.wrong / s.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-white">
              Question review
            </h2>
            <div className="flex flex-wrap gap-2">
              {(["all", "correct", "wrong", "skipped"] as ReviewFilter[]).map(
                (f) => (
                  <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>
                    {f} (
                    {f === "all"
                      ? result.questions.length
                      : f === "correct"
                        ? stats.correct
                        : f === "wrong"
                          ? stats.wrong
                          : stats.skipped}
                    )
                  </Chip>
                ),
              )}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {review.length === 0 && (
              <p className="py-8 text-center text-sm text-white/35">
                Nothing in this category.
              </p>
            )}
            {review.map((q, i) => {
              const r: Response | undefined = result.responses[q.id];
              const correct = isCorrect(q, r);
              const skipped = !r?.answer;
              const unkeyed = !!q.unkeyed;
              const isOpen = open === q.id;
              const lectures = relatedVideos(q, 2);
              const yourAnswer =
                r?.answer === null || r?.answer === undefined || r.answer === ""
                  ? "Not answered"
                  : q.options
                    ? `${String.fromCharCode(65 + Number(r.answer))}. ${q.options[Number(r.answer)] ?? ""}`
                    : String(r.answer);
              const correctAnswer = q.options
                ? `${String.fromCharCode(65 + Number(q.answer))}. ${q.options[Number(q.answer)] ?? ""}`
                : String(q.answer);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-white/10 bg-white/[0.02]"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : q.id)}
                    className="flex w-full items-start gap-3 px-4 py-3 text-left"
                  >
                    <span
                      className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                        unkeyed
                          ? "bg-[#d4a93c]/15 text-[#f0d48a]"
                          : correct
                            ? "bg-[#4ade80]/15 text-[#4ade80]"
                            : skipped
                              ? "bg-white/10 text-white/40"
                              : "bg-[#f87171]/15 text-[#f87171]"
                      }`}
                    >
                      {unkeyed ? "•" : correct ? "✓" : skipped ? "–" : "✕"}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[10px] text-white/35">
                        Q{i + 1} · {q.chapter}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-white/80">
                        {q.question}
                      </span>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-4 py-4">
                      <div className="grid gap-2 text-xs sm:grid-cols-2">
                        <div className="rounded-lg border border-white/10 px-3 py-2">
                          <span className="text-white/35">Your answer</span>
                          <p className="mt-1 font-semibold text-white/85">
                            {yourAnswer}
                          </p>
                        </div>
                        <div className="rounded-lg border border-[#4ade80]/25 bg-[#4ade80]/5 px-3 py-2">
                          <span className="text-white/35">
                            {unkeyed ? "Answer key" : "Correct answer"}
                          </span>
                          <p className="mt-1 font-semibold text-[#86efac]">
                            {unkeyed ? "Not indexed in the PDF" : correctAnswer}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-white/60">
                        <span className="font-semibold text-[#f0d48a]">
                          Solution:{" "}
                        </span>
                        {unkeyed
                          ? "Open the source PDF to see the worked solution."
                          : q.solution}
                      </p>
                      {q.sourceUrl && (
                        <a
                          href={q.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-block rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white/60 hover:text-white"
                        >
                          ↗ Open source PYQ PDF
                        </a>
                      )}
                      <p className="mt-2 text-[11px] text-white/30">
                        {q.topic} · {q.difficulty} · spent{" "}
                        {formatTime(r?.timeSpent ?? 0)} · status{" "}
                        {r?.marked ? "marked for review" : "not marked"}
                      </p>
                      {lectures.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {lectures.map((v) => (
                            <a
                              key={v.id}
                              href={`https://www.youtube.com/watch?v=${v.id}`}
                              target="_blank"
                              rel="noreferrer"
                              className="max-w-full truncate rounded-full border border-[#d4a93c]/25 bg-[#d4a93c]/10 px-3 py-1.5 text-[11px] font-semibold text-[#f0d48a] hover:bg-[#d4a93c]/20"
                            >
                              ▶ {v.title.slice(0, 80)}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}
