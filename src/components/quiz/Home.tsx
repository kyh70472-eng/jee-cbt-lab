"use client";

import { useEffect, useMemo, useState } from "react";
import { FilterPanel } from "@/components/quiz/FilterPanel";
import { Btn, Chip, Panel, SectionTitle, Stat } from "@/components/quiz/ui";
import { chapters as questionChapters } from "@/data/all-questions";
import type {
  Filters,
  Question,
  Result,
  TestConfig,
} from "@/lib/quiz-types";
import {
  filterDocs,
  pyqChapters,
  pyqDocs,
  pyqExams,
  pyqKinds,
  pyqYears,
} from "@/lib/pyq-docs";
import {
  filterVideos,
  relatedVideos,
  videoChapters,
  videoLibrary,
  videoYears,
} from "@/lib/videos";

type Tab = "start" | "bank" | "library" | "pdfs";

const defaultConfig: TestConfig = {
  count: 25,
  durationMin: 30,
  negativeMarking: true,
  shuffle: true,
  marksPerCorrect: 4,
  marksPerWrong: 1,
};

export function Home({
  allQuestions,
  filtered,
  filters,
  setFilters,
  onStart,
  onImport,
  results,
  onClearResults,
}: {
  allQuestions: Question[];
  filtered: Question[];
  filters: Filters;
  setFilters: (filters: Filters) => void;
  onStart: (config: TestConfig) => void;
  onImport: (questions: Question[]) => void;
  results: Result[];
  onClearResults: () => void;
}) {
  const [tab, setTab] = useState<Tab>("start");
  const [config, setConfig] = useState<TestConfig>(defaultConfig);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [importText, setImportText] = useState("");
  const [importMessage, setImportMessage] = useState("");
  const [showVideos, setShowVideos] = useState(false);
  const [videoSearch, setVideoSearch] = useState("");
  const [videoChapter, setVideoChapter] = useState("All");
  const [videoExam, setVideoExam] = useState("All");
  const [videoYear, setVideoYear] = useState("All");
  const [videoKind, setVideoKind] = useState("All");
  const [visibleVideos, setVisibleVideos] = useState(24);
  const [docSearch, setDocSearch] = useState("");
  const [docChapter, setDocChapter] = useState("All");
  const [docYear, setDocYear] = useState("All");
  const [docExam, setDocExam] = useState("All");
  const [docKind, setDocKind] = useState("All");
  const [visibleDocs, setVisibleDocs] = useState(24);
  const [visibleBank, setVisibleBank] = useState(100);

  const chapterStats = useMemo(
    () =>
      questionChapters.map((name) => ({
        name,
        count: allQuestions.filter((q) => q.chapter === name).length,
      })),
    [allQuestions],
  );

  const sourceStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of allQuestions) {
      const source = q.source ?? "Curated";
      counts.set(source, (counts.get(source) ?? 0) + 1);
    }
    return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
  }, [allQuestions]);

  const yearStats = useMemo(() => {
    const counts = new Map<number, number>();
    for (const q of allQuestions) {
      if (!q.year) continue;
      counts.set(q.year, (counts.get(q.year) ?? 0) + 1);
    }
    return Array.from(counts, ([year, count]) => ({ year, count })).sort(
      (a, b) => b.year - a.year,
    );
  }, [allQuestions]);

  const matchedVideos = useMemo(
    () =>
      filterVideos({
        chapter: videoChapter,
        exam: videoExam,
        year: videoYear,
        kind: videoKind,
        search: videoSearch,
      }),
    [videoChapter, videoExam, videoYear, videoKind, videoSearch],
  );

  useEffect(() => setVisibleVideos(24), [matchedVideos.length, videoSearch]);

  const matchedDocs = useMemo(
    () =>
      filterDocs({
        chapter: docChapter,
        year: docYear,
        exam: docExam,
        kind: docKind,
        search: docSearch,
      }),
    [docChapter, docYear, docExam, docKind, docSearch],
  );

  useEffect(() => setVisibleDocs(24), [matchedDocs.length, docSearch]);
  useEffect(() => setVisibleBank(100), [filtered.length, filters]);

  const patchConfig = (next: Partial<TestConfig>) =>
    setConfig((prev) => ({ ...prev, ...next }));

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importText);
      const list: unknown = Array.isArray(parsed) ? parsed : [parsed];
      const clean = (list as Record<string, unknown>[])
        .filter((item) => item && typeof item.question === "string")
        .map((item, index) => ({
          id: String(item.id ?? `IMP-${Date.now()}-${index}`),
          chapter: String(item.chapter ?? "Imported"),
          topic: String(item.topic ?? "General"),
          difficulty: (["Easy", "Medium", "Hard"].includes(String(item.difficulty))
            ? item.difficulty
            : "Medium") as Question["difficulty"],
          type: item.type === "Numeric" ? "Numeric" : "MCQ",
          question: String(item.question),
          options: Array.isArray(item.options)
            ? item.options.map(String)
            : undefined,
          answer:
            item.type === "Numeric" || typeof item.answer === "number"
              ? Number(item.answer)
              : Number(item.answer),
          solution: String(item.solution ?? "—"),
        })) as Question[];
      if (!clean.length) throw new Error("No valid questions found");
      onImport(clean);
      setImportText("");
      setImportMessage(`Imported ${clean.length} question(s).`);
    } catch (error) {
      setImportMessage(
        `Could not import: ${error instanceof Error ? error.message : "invalid JSON"}`,
      );
    }
  };

  const lastResult = results[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <SectionTitle
          kicker="Computer Based Test · Chemistry"
          title="JEE CBT Lab"
          subtitle="PYQ-style practice built from a 750-lecture ChemShiksha library. Filter, configure, and attempt in exam mode."
        />
        <div className="flex gap-2">
          <div className="rounded-full border border-[#d4a93c]/30 bg-[#d4a93c]/10 px-3 py-1.5 text-[11px] font-semibold text-[#f0d48a]">
            {allQuestions.length} questions
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-white/55">
            {videoLibrary.length} lectures
          </div>
        </div>
      </div>

      <div className="mb-6 flex gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
        {(
          [
            ["start", "Start a test"],
            ["bank", "Question bank"],
            ["library", "Video library"],
            ["pdfs", "PYQ PDFs"],
          ] as Array<[Tab, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              tab === key
                ? "bg-[#d4a93c] text-[#0b101c]"
                : "text-white/50 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "start" && (
        <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            chapters={chapterStats}
            sources={sourceStats}
            years={yearStats}
            count={filtered.length}
            total={allQuestions.length}
          >
            <Btn
              variant="primary"
              disabled={filtered.length === 0}
              onClick={() => onStart(config)}
            >
              Start test →
            </Btn>
          </FilterPanel>

          <div className="space-y-5">
            <Panel>
              <h2 className="text-sm font-semibold text-white">Test settings</h2>
              <div className="mt-4 space-y-5">
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
                    Number of questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[10, 25, 50, filtered.length || 1].map((n, i) => (
                      <Chip
                        key={i}
                        active={config.count === n}
                        onClick={() => patchConfig({ count: n })}
                      >
                        {i === 3 ? `All (${filtered.length})` : n}
                      </Chip>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
                    Duration
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[10, 20, 30, 60, 180].map((n) => (
                      <Chip
                        key={n}
                        active={config.durationMin === n}
                        onClick={() => patchConfig({ durationMin: n })}
                      >
                        {n} min
                      </Chip>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Chip
                    active={config.shuffle}
                    onClick={() => patchConfig({ shuffle: !config.shuffle })}
                  >
                    Shuffle questions
                  </Chip>
                  <Chip
                    active={config.negativeMarking}
                    onClick={() =>
                      patchConfig({ negativeMarking: !config.negativeMarking })
                    }
                  >
                    Negative marking
                  </Chip>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white/50">
                <span>Marking scheme</span>
                <span className="font-semibold text-white/85">
                  +{config.marksPerCorrect} correct
                  {config.negativeMarking ? ` · −${config.marksPerWrong} wrong` : " · no penalty"}
                </span>
              </div>
            </Panel>

            {lastResult && (
              <Panel>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">Last attempt</h2>
                  <button
                    type="button"
                    onClick={onClearResults}
                    className="text-[11px] text-white/35 hover:text-white"
                  >
                    Clear history
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Stat label="Score" value={`${lastResult.score}/${lastResult.maxScore}`} />
                  <Stat
                    label="Accuracy"
                    value={`${lastResult.accuracy}%`}
                    tone="green"
                  />
                  <Stat label="Attempted" value={lastResult.attempted} />
                </div>
                <p className="mt-3 text-[11px] text-white/35">
                  {new Date(lastResult.date).toLocaleString()}
                </p>
              </Panel>
            )}
          </div>
        </div>
      )}

      {tab === "bank" && (
        <div className="space-y-5">
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            chapters={chapterStats}
            sources={sourceStats}
            years={yearStats}
            count={filtered.length}
            total={allQuestions.length}
          />
          <Panel>
            <h2 className="text-sm font-semibold text-white">
              Browse questions
            </h2>
            <p className="mt-1 text-xs text-white/40">
              Open a question to see its answer, solution and matching lectures.
            </p>
            <div className="mt-4 max-h-[560px] space-y-2 overflow-y-auto pr-1">
              {filtered.length === 0 && (
                <p className="py-10 text-center text-sm text-white/40">
                  No questions match these filters.
                </p>
              )}
              {filtered.slice(0, visibleBank).map((q, i) => {
                const open = openQuestion === q.id;
                const lectures = relatedVideos(q, 2);
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuestion(open ? null : q.id)}
                      className="flex w-full items-start gap-3 px-4 py-3 text-left"
                    >
                      <span className="mt-0.5 text-xs font-bold text-[#d4a93c]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-sm leading-relaxed text-white/80">
                        {q.question}
                      </span>
                      <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/40">
                        {q.difficulty}
                      </span>
                    </button>
                    {open && (
                      <div className="border-t border-white/10 px-4 py-4">
                        {q.options && (
                          <div className="grid gap-1.5 sm:grid-cols-2">
                            {q.options.map((option, oi) => (
                              <div
                                key={oi}
                                className={`rounded-lg border px-3 py-2 text-xs ${
                                  !q.unkeyed && oi === q.answer
                                    ? "border-[#4ade80]/40 bg-[#4ade80]/10 text-[#86efac]"
                                    : "border-white/10 text-white/55"
                                }`}
                              >
                                <span className="mr-2 font-bold">
                                  {String.fromCharCode(65 + oi)}.
                                </span>
                                {option}
                              </div>
                            ))}
                          </div>
                        )}
                        {!q.options && (
                          <p className="text-sm font-semibold text-[#86efac]">
                            {q.unkeyed
                              ? "Answer not indexed — open the source PDF"
                              : `Answer: ${String(q.answer)}`}
                          </p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-white/60">
                          <span className="font-semibold text-[#f0d48a]">Solution: </span>
                          {q.unkeyed
                            ? "Open the source PDF to see the worked solution."
                            : q.solution}
                        </p>
                        <p className="mt-2 text-[11px] text-white/35">
                          {q.chapter} · {q.topic} · {q.type}
                          {q.source ? ` · ${q.source}` : ""}
                          {q.unkeyed ? " · unkeyed PYQ" : ""}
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
                                ▶ {v.title.slice(0, 70)}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              {visibleBank < filtered.length && (
                <div className="flex justify-center py-2">
                  <Btn onClick={() => setVisibleBank((n) => n + 100)}>
                    Show more questions ({filtered.length - visibleBank} left)
                  </Btn>
                </div>
              )}
            </div>
          </Panel>

          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Add your own questions
                </h2>
                <p className="mt-1 text-xs text-white/40">
                  Paste a JSON array of question objects to grow the bank.
                </p>
              </div>
              <div className="flex gap-2">
                <Btn variant="ghost" onClick={() => setShowVideos((v) => !v)}>
                  {showVideos ? "Hide format" : "Show format"}
                </Btn>
                <Btn variant="primary" onClick={handleImport}>
                  Import
                </Btn>
              </div>
            </div>
            {showVideos && (
              <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#070b16] p-3 text-[11px] leading-relaxed text-white/45">
{`[{
  "id": "MY-01",
  "chapter": "Equilibrium",
  "topic": "pH",
  "difficulty": "Medium",
  "type": "MCQ",
  "question": "pH of 0.01 M HCl?",
  "options": ["1", "2", "3", "4"],
  "answer": 1,
  "solution": "[H+] = 10^-2, so pH = 2"
}]`}
              </pre>
            )}
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              rows={3}
              placeholder="Paste JSON here…"
              className="mt-3 w-full rounded-lg border border-white/10 bg-[#070b16] px-3 py-2.5 font-mono text-xs text-white placeholder:text-white/25 outline-none focus:border-[#d4a93c]/60"
            />
            {importMessage && (
              <p className="mt-2 text-xs text-[#f0d48a]">{importMessage}</p>
            )}
          </Panel>
        </div>
      )}

      {tab === "library" && (
        <div className="space-y-5">
          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-white">Lecture library</h2>
                <p className="mt-1 text-xs text-white/40">
                  {matchedVideos.length} of {videoLibrary.length} lectures from the pasted playlist.
                </p>
              </div>
              <input
                value={videoSearch}
                onChange={(e) => setVideoSearch(e.target.value)}
                placeholder="Search titles…"
                className="w-56 rounded-lg border border-white/10 bg-[#070b16] px-3 py-2 text-xs text-white placeholder:text-white/25 outline-none focus:border-[#d4a93c]/60"
              />
            </div>
            <div className="mt-4 space-y-3">
              {[
                {
                  label: "Chapter",
                  value: videoChapter,
                  options: ["All", ...videoChapters],
                  set: setVideoChapter,
                },
                {
                  label: "Exam",
                  value: videoExam,
                  options: ["All", "JEE Main", "JEE Advanced", "NEET", "Other"],
                  set: setVideoExam,
                },
                {
                  label: "Year",
                  value: videoYear,
                  options: ["All", ...videoYears.map(String)],
                  set: setVideoYear,
                },
                {
                  label: "Type",
                  value: videoKind,
                  options: ["All", "PYQ", "One-shot", "Revision", "Question"],
                  set: setVideoKind,
                },
              ].map((row) => (
                <div key={row.label} className="flex flex-wrap items-center gap-2">
                  <span className="w-16 shrink-0 text-[11px] font-bold uppercase tracking-wider text-white/35">
                    {row.label}
                  </span>
                  {row.options.map((option) => (
                    <Chip
                      key={option}
                      active={row.value === option}
                      onClick={() => row.set(option)}
                    >
                      {option}
                    </Chip>
                  ))}
                </div>
              ))}
            </div>
          </Panel>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedVideos.slice(0, visibleVideos).map((v) => (
              <a
                key={v.id}
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#0d1426] transition-colors hover:border-[#d4a93c]/50"
              >
                <div className="relative aspect-video overflow-hidden bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-transform group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    ▶
                  </span>
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 text-xs font-medium leading-relaxed text-white/85">
                    {v.title}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#d4a93c]/10 px-2 py-0.5 text-[10px] text-[#f0d48a]">
                      {v.chapter}
                    </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                      {v.exam}
                    </span>
                    {v.year && (
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                        {v.year}
                      </span>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
          {visibleVideos < matchedVideos.length && (
            <div className="flex justify-center">
              <Btn onClick={() => setVisibleVideos((n) => n + 48)}>
                Load more lectures
              </Btn>
            </div>
          )}
        </div>
      )}

      {tab === "pdfs" && (
        <div className="space-y-5">
          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-white">PYQ PDF library</h2>
                <p className="mt-1 text-xs text-white/40">
                  {matchedDocs.length} of {pyqDocs.length} Google Drive PDFs. Open any
                  paper directly; chapter, year and exam filters are derived from the
                  file names.
                </p>
              </div>
              <input
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Search file names…"
                className="w-56 rounded-lg border border-white/10 bg-[#070b16] px-3 py-2 text-xs text-white placeholder:text-white/25 outline-none focus:border-[#d4a93c]/60"
              />
            </div>
            <div className="mt-4 space-y-3">
              {[
                {
                  label: "Chapter",
                  value: docChapter,
                  options: ["All", ...pyqChapters],
                  set: setDocChapter,
                },
                {
                  label: "Year",
                  value: docYear,
                  options: ["All", ...pyqYears.map(String)],
                  set: setDocYear,
                },
                {
                  label: "Exam",
                  value: docExam,
                  options: ["All", ...pyqExams],
                  set: setDocExam,
                },
                {
                  label: "Type",
                  value: docKind,
                  options: ["All", ...pyqKinds],
                  set: setDocKind,
                },
              ].map((row) => (
                <div key={row.label} className="flex flex-wrap items-center gap-2">
                  <span className="w-16 shrink-0 text-[11px] font-bold uppercase tracking-wider text-white/35">
                    {row.label}
                  </span>
                  {row.options.map((option) => (
                    <Chip
                      key={option}
                      active={row.value === option}
                      onClick={() => row.set(option)}
                    >
                      {option}
                    </Chip>
                  ))}
                </div>
              ))}
            </div>
          </Panel>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matchedDocs.slice(0, visibleDocs).map((doc) => (
              <a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-[#0d1426] p-4 transition-colors hover:border-[#d4a93c]/50"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#c2413f]/15 text-sm font-bold text-[#f87171]">
                  PDF
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-xs font-medium leading-relaxed text-white/85">
                    {doc.name}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#d4a93c]/10 px-2 py-0.5 text-[10px] text-[#f0d48a]">
                      {doc.chapter}
                    </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                      {doc.exam}
                    </span>
                    {doc.year && (
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                        {doc.year}
                      </span>
                    )}
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                      {doc.kind}
                    </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                      {doc.sizeMB} MB
                    </span>
                  </span>
                </span>
              </a>
            ))}
          </div>
          {visibleDocs < matchedDocs.length && (
            <div className="flex justify-center">
              <Btn onClick={() => setVisibleDocs((n) => n + 48)}>
                Load more PDFs
              </Btn>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export { defaultConfig };
