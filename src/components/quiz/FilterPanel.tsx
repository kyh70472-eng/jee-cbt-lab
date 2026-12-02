"use client";

import type { Difficulty, Filters, QuestionType } from "@/lib/quiz-types";
import { Chip, Panel } from "@/components/quiz/ui";

const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];
const types: QuestionType[] = ["MCQ", "Numeric"];

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function FilterPanel({
  filters,
  onChange,
  chapters,
  sources,
  years,
  count,
  total,
  children,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
  chapters: Array<{ name: string; count: number }>;
  sources: Array<{ name: string; count: number }>;
  years: Array<{ year: number; count: number }>;
  count: number;
  total: number;
  children?: React.ReactNode;
}) {
  const patch = (next: Partial<Filters>) => onChange({ ...filters, ...next });
  const anyFilter =
    filters.chapters.length > 0 ||
    filters.difficulties.length > 0 ||
    filters.types.length > 0 ||
    filters.sources.length > 0 ||
    filters.years.length > 0 ||
    filters.search.trim().length > 0;

  return (
    <Panel>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-wide text-white">
          Filter the question bank
        </h2>
        {anyFilter && (
          <button
            type="button"
            onClick={() =>
              onChange({
                chapters: [],
                difficulties: [],
                types: [],
                sources: [],
                years: [],
                search: "",
              })
            }
            className="text-xs font-semibold text-[#d4a93c] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-white/40">
          Search questions
        </label>
        <input
          value={filters.search}
          onChange={(e) => patch({ search: e.target.value })}
          placeholder="Type a topic, keyword or concept…"
          className="w-full rounded-lg border border-white/10 bg-[#070b16] px-3 py-2.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4a93c]/60"
        />
      </div>

      <div className="mt-5">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
          Chapter
        </p>
        <div className="flex flex-wrap gap-2">
          <Chip
            active={filters.chapters.length === 0}
            onClick={() => patch({ chapters: [] })}
          >
            All chapters
          </Chip>
          {chapters.map(({ name, count: n }) => (
            <Chip
              key={name}
              active={filters.chapters.includes(name)}
              onClick={() => patch({ chapters: toggle(filters.chapters, name) })}
            >
              {name} <span className="ml-1 opacity-50">{n}</span>
            </Chip>
          ))}
        </div>
      </div>

      {sources.length > 1 && (
        <div className="mt-5">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
            Source
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip
              active={filters.sources.length === 0}
              onClick={() => patch({ sources: [] })}
            >
              All sources
            </Chip>
            {sources.map(({ name, count: n }) => (
              <Chip
                key={name}
                active={filters.sources.includes(name)}
                onClick={() => patch({ sources: toggle(filters.sources, name) })}
              >
                {name} <span className="ml-1 opacity-50">{n}</span>
              </Chip>
            ))}
          </div>
        </div>
      )}

      {years.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
            Year
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip
              active={filters.years.length === 0}
              onClick={() => patch({ years: [] })}
            >
              All years
            </Chip>
            {years.map(({ year, count: n }) => (
              <Chip
                key={year}
                active={filters.years.includes(year)}
                onClick={() => patch({ years: toggle(filters.years, year) })}
              >
                {year} <span className="ml-1 opacity-50">{n}</span>
              </Chip>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
            Difficulty
          </p>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((d) => (
              <Chip
                key={d}
                active={filters.difficulties.includes(d)}
                onClick={() =>
                  patch({ difficulties: toggle(filters.difficulties, d) })
                }
              >
                {d}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/40">
            Question type
          </p>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <Chip
                key={t}
                active={filters.types.includes(t)}
                onClick={() => patch({ types: toggle(filters.types, t) })}
              >
                {t}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="text-xs text-white/45">
          <span className="font-semibold text-[#f0d48a]">{count}</span> of {total}{" "}
          questions match
        </p>
        {children}
      </div>
    </Panel>
  );
}
