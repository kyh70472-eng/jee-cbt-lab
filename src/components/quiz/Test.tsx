"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Btn, Panel } from "@/components/quiz/ui";
import { evaluate, formatTime, statusOf } from "@/lib/quiz";
import type { Question, Response, TestConfig } from "@/lib/quiz-types";

const emptyResponse: Response = {
  answer: null,
  marked: false,
  visited: false,
  timeSpent: 0,
};

const legend: Array<[string, string]> = [
  ["Answered", "bg-[#22c55e]"],
  ["Not answered", "bg-[#ef4444]"],
  ["Marked for review", "bg-[#a78bfa]"],
  ["Answered & marked", "bg-[#22c55e] ring-2 ring-[#a78bfa]"],
  ["Not visited", "bg-white/10"],
];

export function Test({
  questions,
  config,
  onFinish,
  onExit,
}: {
  questions: Question[];
  config: TestConfig;
  onFinish: (responses: Record<string, Response>, timeTakenSec: number) => void;
  onExit: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, Response>>({});
  const [remaining, setRemaining] = useState(config.durationMin * 60);
  const [elapsed, setElapsed] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const indexRef = useRef(index);
  indexRef.current = index;

  const question = questions[index];
  const response = responses[question?.id] ?? emptyResponse;
  const status = statusOf(response);

  const update = useCallback(
    (id: string, patch: Partial<Response>) => {
      setResponses((prev) => ({
        ...prev,
        [id]: {
          ...(prev[id] ?? emptyResponse),
          ...patch,
          visited: true,
        },
      }));
    },
    [],
  );

  const markVisited = useCallback(
    (id: string) => {
      setResponses((prev) => {
        const current = prev[id];
        if (current?.visited) return prev;
        return {
          ...prev,
          [id]: { ...(current ?? emptyResponse), visited: true },
        };
      });
    },
    [],
  );

  useEffect(() => {
    if (question) markVisited(question.id);
  }, [question?.id, markVisited]);

  const submit = useCallback(() => {
    const timeTaken = Math.min(elapsed, config.durationMin * 60);
    onFinish(responses, timeTaken);
  }, [elapsed, config.durationMin, onFinish, responses]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
      setElapsed((e) => e + 1);
      setResponses((prev) => {
        const id = questions[indexRef.current]?.id;
        if (!id) return prev;
        const current = prev[id] ?? emptyResponse;
        return { ...prev, [id]: { ...current, timeSpent: current.timeSpent + 1 } };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [questions]);

  useEffect(() => {
    if (remaining === 0) submit();
  }, [remaining, submit]);

  const goTo = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(questions.length - 1, next))),
    [questions.length],
  );

  const saveAndNext = useCallback(() => {
    markVisited(questions[indexRef.current]?.id ?? "");
    if (indexRef.current < questions.length - 1) goTo(indexRef.current + 1);
    else setConfirmOpen(true);
  }, [goTo, markVisited, questions.length]);

  const markAndNext = useCallback(() => {
    const id = questions[indexRef.current]?.id;
    if (id) update(id, { marked: true });
    if (indexRef.current < questions.length - 1) goTo(indexRef.current + 1);
    else setConfirmOpen(true);
  }, [goTo, questions, update]);

  const clearResponse = useCallback(() => {
    const id = questions[indexRef.current]?.id;
    if (id) update(id, { answer: null });
  }, [questions, update]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
      const q = questions[indexRef.current];
      if (!q) return;
      if (/^[1-4]$/.test(event.key) && q.options) {
        const optionIndex = Number(event.key) - 1;
        if (optionIndex < q.options.length)
          update(q.id, { answer: String(optionIndex) });
      } else if (event.key === "ArrowRight") {
        saveAndNext();
      } else if (event.key === "ArrowLeft") {
        goTo(indexRef.current - 1);
      } else if (event.key.toLowerCase() === "m") {
        update(q.id, { marked: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [questions, update, saveAndNext, goTo]);

  const counts = useMemo(() => {
    const values = questions.map((q) => statusOf(responses[q.id]));
    return {
      answered: values.filter((v) => v === "answered" || v === "answered-marked").length,
      marked: values.filter((v) => v === "marked" || v === "answered-marked").length,
      notAnswered: values.filter((v) => v === "not-answered").length,
      notVisited: values.filter((v) => v === "not-visited").length,
    };
  }, [questions, responses]);

  const preview = evaluate(questions, responses, config);

  if (!question) return null;

  return (
    <div className="min-h-screen bg-[#070b16]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0d1426]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#d4a93c] text-sm font-black text-[#0b101c]">
              JC
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-white">
                JEE Main · Chemistry Mock
              </p>
              <p className="text-[10px] uppercase tracking-widest text-white/35">
                Computer based test
              </p>
            </div>
          </div>
          <div
            className={`rounded-lg border px-4 py-1.5 font-mono text-lg font-semibold tabular-nums ${
              remaining < 300
                ? "border-[#ef4444]/50 bg-[#ef4444]/10 text-[#f87171]"
                : "border-white/15 bg-white/5 text-white"
            }`}
          >
            {formatTime(remaining)}
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-white/40 sm:inline">
              {counts.answered}/{questions.length} answered
            </span>
            <Btn variant="primary" onClick={() => setConfirmOpen(true)}>
              Submit
            </Btn>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div>
          <Panel className="min-h-[560px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-[#f0d48a]">
                  Question {index + 1} of {questions.length}
                </span>
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/45">
                  {question.chapter}
                </span>
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/45">
                  {question.difficulty}
                </span>
              </div>
              <span className="text-xs text-white/40">
                +{config.marksPerCorrect} correct
                {config.negativeMarking && ` · −${config.marksPerWrong} wrong`}
              </span>
            </div>

            <div className="py-7">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-white/30">
                {question.topic}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-lg leading-relaxed text-white sm:text-xl">
                {question.question}
              </p>

              {question.options ? (
                <div className="mt-7 space-y-3">
                  {question.options.map((option, oi) => {
                    const selected = response.answer === String(oi);
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => update(question.id, { answer: String(oi) })}
                        className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${
                          selected
                            ? "border-[#d4a93c] bg-[#d4a93c]/10 text-white"
                            : "border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[11px] font-bold ${
                            selected
                              ? "border-[#d4a93c] bg-[#d4a93c] text-[#0b101c]"
                              : "border-white/25 text-white/50"
                          }`}
                        >
                          {String.fromCharCode(65 + oi)}
                        </span>
                        <span className="leading-relaxed">{option}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-7 max-w-xs">
                  <label className="mb-2 block text-xs text-white/45">
                    Enter your numeric answer
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={response.answer ?? ""}
                    onChange={(e) =>
                      update(question.id, { answer: e.target.value })
                    }
                    placeholder="e.g. 2"
                    className="w-full rounded-xl border border-white/15 bg-[#070b16] px-4 py-3 font-mono text-lg text-white outline-none focus:border-[#d4a93c]"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
              <Btn variant="ghost" onClick={() => goTo(index - 1)} disabled={index === 0}>
                ← Previous
              </Btn>
              <div className="flex-1" />
              <Btn variant="ghost" onClick={clearResponse}>
                Clear response
              </Btn>
              <Btn onClick={markAndNext}>Mark for review &amp; next</Btn>
              <Btn variant="primary" onClick={saveAndNext}>
                Save &amp; next →
              </Btn>
            </div>
          </Panel>
          <p className="mt-3 text-center text-[11px] text-white/25">
            Shortcuts: 1–4 choose option · ← / → navigate · M mark for review
          </p>
        </div>

        <Panel className="h-fit lg:sticky lg:top-20">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Question palette</h2>
            <span className="text-[11px] text-white/35">
              {formatTime(config.durationMin * 60 - remaining)} used
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1.5">
            {legend.map(([label, color]) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                <span className="text-[10px] leading-tight text-white/45">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-6 gap-1.5">
            {questions.map((q, i) => {
              const s = statusOf(responses[q.id]);
              const colors: Record<string, string> = {
                answered: "bg-[#22c55e] text-[#052e16]",
                "not-answered": "bg-[#ef4444] text-white",
                marked: "bg-[#a78bfa] text-[#2e1065]",
                "answered-marked":
                  "bg-[#22c55e] text-[#052e16] ring-2 ring-[#a78bfa]",
                "not-visited": "bg-white/10 text-white/45",
              };
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goTo(i)}
                  title={`Question ${i + 1} · ${s}`}
                  className={`h-9 rounded-md text-xs font-bold transition-transform hover:scale-105 ${colors[s]} ${
                    i === index ? "outline outline-2 outline-[#d4a93c] outline-offset-1" : ""
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs">
            <div className="flex justify-between text-white/50">
              <span>Answered</span>
              <span className="font-semibold text-[#4ade80]">{counts.answered}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>Not answered</span>
              <span className="font-semibold text-[#f87171]">{counts.notAnswered}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>Marked for review</span>
              <span className="font-semibold text-[#c4b5fd]">{counts.marked}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>Not visited</span>
              <span className="font-semibold text-white/70">{counts.notVisited}</span>
            </div>
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white/45">
            Current score if submitted:{" "}
            <span className="font-bold text-[#f0d48a]">
              {preview.score}/{preview.maxScore}
            </span>
          </div>
          <Btn variant="danger" className="mt-4 w-full" onClick={() => setConfirmOpen(true)}>
            Submit test
          </Btn>
        </Panel>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/75 px-4 backdrop-blur-sm">
          <Panel className="w-full max-w-md">
            <h2 className="text-lg font-semibold text-white">Submit this test?</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              Once submitted, you cannot change your answers. You will get a full
              solution review with linked lectures.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-white/5 py-3">
                <div className="text-lg font-bold text-[#4ade80]">{counts.answered}</div>
                <div className="text-[10px] text-white/40">Answered</div>
              </div>
              <div className="rounded-lg bg-white/5 py-3">
                <div className="text-lg font-bold text-[#f87171]">{counts.notAnswered}</div>
                <div className="text-[10px] text-white/40">Not answered</div>
              </div>
              <div className="rounded-lg bg-white/5 py-3">
                <div className="text-lg font-bold text-[#c4b5fd]">{counts.notVisited}</div>
                <div className="text-[10px] text-white/40">Not visited</div>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Btn variant="ghost" onClick={() => setConfirmOpen(false)}>
                Keep testing
              </Btn>
              <Btn variant="danger" onClick={submit}>
                Yes, submit
              </Btn>
            </div>
            <button
              type="button"
              onClick={() => {
                onExit();
              }}
              className="mt-4 block w-full text-center text-[11px] text-white/30 hover:text-white/60"
            >
              Exit without submitting
            </button>
          </Panel>
        </div>
      )}
    </div>
  );
}
