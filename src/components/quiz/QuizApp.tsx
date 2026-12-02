"use client";

import { useEffect, useMemo, useState } from "react";
import { Home } from "@/components/quiz/Home";
import { ResultView } from "@/components/quiz/Result";
import { Test } from "@/components/quiz/Test";
import { Btn, Panel, SectionTitle } from "@/components/quiz/ui";
import { allQuestions as seedQuestions } from "@/data/all-questions";
import { buildTest, evaluate, filterQuestions } from "@/lib/quiz";
import type {
  Filters,
  Question,
  Response,
  Result,
  TestConfig,
} from "@/lib/quiz-types";

type Stage = "home" | "instructions" | "test" | "result";

const RESULTS_KEY = "jee-cbt-results";
const CUSTOM_KEY = "jee-cbt-custom-questions";

const emptyFilters: Filters = {
  chapters: [],
  difficulties: [],
  types: [],
  sources: [],
  years: [],
  search: "",
};

export function QuizApp() {
  const [allQuestions, setAllQuestions] = useState<Question[]>(seedQuestions);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [stage, setStage] = useState<Stage>("home");
  const [config, setConfig] = useState<TestConfig | null>(null);
  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [testResponses, setTestResponses] = useState<Record<string, Response>>({});
  const [testTime, setTestTime] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [acknowledged, setAcknowledged] = useState(false);

  const filtered = useMemo(
    () => filterQuestions(allQuestions, filters),
    [allQuestions, filters],
  );

  useEffect(() => {
    try {
      const savedResults = localStorage.getItem(RESULTS_KEY);
      if (savedResults) setResults(JSON.parse(savedResults) as Result[]);
      const savedQuestions = localStorage.getItem(CUSTOM_KEY);
      if (savedQuestions) {
        const custom = JSON.parse(savedQuestions) as Question[];
        if (Array.isArray(custom) && custom.length)
          setAllQuestions([...seedQuestions, ...custom]);
      }
    } catch {
      // corrupt local data is ignored
    }
  }, []);

  const start = (nextConfig: TestConfig) => {
    const pool = filterQuestions(allQuestions, filters);
    if (!pool.length) return;
    const picked = buildTest(pool, nextConfig);
    setConfig(nextConfig);
    setTestQuestions(picked);
    setTestResponses({});
    setTestTime(0);
    setAcknowledged(false);
    setStage("instructions");
  };

  const finish = (responses: Record<string, Response>, timeTakenSec: number) => {
    if (!config) return;
    const stats = evaluate(testQuestions, responses, config);
    const nextResult: Result = {
      id: `R-${Date.now()}`,
      date: new Date().toISOString(),
      score: stats.score,
      maxScore: stats.maxScore,
      correct: stats.correct,
      wrong: stats.wrong,
      skipped: stats.skipped,
      attempted: stats.attempted,
      accuracy: stats.accuracy,
      timeTakenSec,
      durationSec: config.durationMin * 60,
      config,
      chapters: Array.from(new Set(testQuestions.map((q) => q.chapter))),
      questions: testQuestions,
      responses,
    };
    setResult(nextResult);
    const nextHistory = [nextResult, ...results].slice(0, 10);
    setResults(nextHistory);
    try {
      localStorage.setItem(RESULTS_KEY, JSON.stringify(nextHistory));
    } catch {
      // storage full or unavailable
    }
    setStage("result");
  };

  const importQuestions = (incoming: Question[]) => {
    const existing = new Set(allQuestions.map((q) => q.id));
    const fresh = incoming.filter((q) => !existing.has(q.id));
    if (!fresh.length) return;
    const next = [...allQuestions, ...fresh];
    setAllQuestions(next);
    try {
      localStorage.setItem(
        CUSTOM_KEY,
        JSON.stringify(next.filter((q) => !seedQuestions.some((s) => s.id === q.id))),
      );
    } catch {
      // storage unavailable
    }
  };

  const clearResults = () => {
    setResults([]);
    try {
      localStorage.removeItem(RESULTS_KEY);
    } catch {
      // ignore
    }
  };

  const reattempt = () => {
    setTestResponses({});
    setTestTime(0);
    setStage("test");
  };

  if (stage === "test" && config) {
    return (
      <Test
        questions={testQuestions}
        config={config}
        onFinish={finish}
        onExit={() => setStage("home")}
      />
    );
  }

  if (stage === "result" && result) {
    return (
      <ResultView
        result={result}
        onReattempt={reattempt}
        onNewTest={() => setStage("home")}
        onHome={() => setStage("home")}
      />
    );
  }

  if (stage === "instructions" && config) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <SectionTitle
          kicker="Read carefully"
          title="Instructions"
          subtitle="This mock follows the NTA / JEE Main computer-based test format."
        />
        <Panel>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Questions", String(testQuestions.length)],
              ["Duration", `${config.durationMin} min`],
              ["Marks", `+${config.marksPerCorrect} / −${config.marksPerWrong}`],
              ["Mode", "Online CBT"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
              >
                <div className="text-base font-semibold text-[#f0d48a]">
                  {value}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-white/40">
                  {label}
                </div>
              </div>
            ))}
          </div>
          <ol className="mt-6 space-y-3 text-sm leading-relaxed text-white/60">
            <li>
              <span className="font-semibold text-white">1.</span> Each correct
              answer earns +{config.marksPerCorrect} marks.
              {config.negativeMarking &&
                ` Each incorrect answer deducts ${config.marksPerWrong} mark.`}
            </li>
            <li>
              <span className="font-semibold text-white">2.</span> Questions can
              be flagged using “Mark for review &amp; next”. flagged answers are
              still evaluated.
            </li>
            <li>
              <span className="font-semibold text-white">3.</span> Use the
              question palette on the right to jump between questions, or the
              arrow keys.
            </li>
            <li>
              <span className="font-semibold text-white">4.</span> Numeric
              questions accept a number only. A small tolerance is allowed for
              decimal answers.
            </li>
            <li>
              <span className="font-semibold text-white">5.</span> The test
              submits automatically when the timer reaches zero.
            </li>
          </ol>
          <label className="mt-7 flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-4 text-sm text-white/65">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(e) => setAcknowledged(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#d4a93c]"
            />
            I have read and understood the instructions. I am ready to begin.
          </label>
          <div className="mt-6 flex justify-end gap-3">
            <Btn variant="ghost" onClick={() => setStage("home")}>
              Back
            </Btn>
            <Btn
              variant="primary"
              disabled={!acknowledged}
              onClick={() => {
                setTestResponses({});
                setTestTime(0);
                setStage("test");
              }}
            >
              Start test →
            </Btn>
          </div>
        </Panel>
      </div>
    );
  }

  return (
    <Home
      allQuestions={allQuestions}
      filtered={filtered}
      filters={filters}
      setFilters={setFilters}
      onStart={start}
      onImport={importQuestions}
      results={results}
      onClearResults={clearResults}
    />
  );
}
