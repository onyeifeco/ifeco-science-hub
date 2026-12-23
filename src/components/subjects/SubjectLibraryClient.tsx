"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import type { SchoolLevel, SubjectCategory, SubjectInfo } from "@/types/curriculum";

interface SubjectLibraryClientProps {
  subjects: SubjectInfo[];
  noteCountBySubject: Record<string, number>;
}

const LEVELS: Array<"ALL" | SchoolLevel> = ["ALL", "JSS", "SSS"];
const CATEGORIES: Array<"ALL" | SubjectCategory> = [
  "ALL",
  "Core",
  "Science",
  "Technology",
  "Commercial & Social",
  "Humanities",
];

export function SubjectLibraryClient({
  subjects,
  noteCountBySubject,
}: SubjectLibraryClientProps) {
  const [selectedLevel, setSelectedLevel] = useState<"ALL" | SchoolLevel>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | SubjectCategory>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subjects.filter((subject) => {
      if (selectedLevel !== "ALL" && !subject.levels.includes(selectedLevel)) {
        return false;
      }
      if (selectedCategory !== "ALL" && subject.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        subject.name.toLowerCase().includes(q) ||
        subject.description.toLowerCase().includes(q) ||
        subject.keyTopics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [subjects, selectedLevel, selectedCategory, query]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label
              htmlFor="subject-search"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
            >
              Search subjects or topics
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="subject-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Organic chemistry, algebra, WAEC..."
                className="w-full rounded-lg border border-border-strong bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
              School level
            </p>
            <div className="mt-2 flex gap-1.5">
              {LEVELS.map((level) => {
                const active = selectedLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelectedLevel(level)}
                    className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-primary text-canvas"
                        : "bg-surface-subtle text-ink-secondary hover:bg-sage hover:text-primary"
                    }`}
                  >
                    {level === "ALL" ? "All" : level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <label
              htmlFor="category-filter"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
            >
              Subject group
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as "ALL" | SubjectCategory)
              }
              className="mt-2 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category === "ALL" ? "All subject groups" : category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-ink-muted">
          <p>
            Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
            {subjects.length} Nigerian secondary school subjects
          </p>
          {(selectedLevel !== "ALL" || selectedCategory !== "ALL" || query) && (
            <button
              type="button"
              onClick={() => {
                setSelectedLevel("ALL");
                setSelectedCategory("ALL");
                setQuery("");
              }}
              className="font-semibold text-primary hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
          <p className="font-serif text-xl text-ink">No matching subjects found</p>
          <p className="mt-2 text-sm text-ink-secondary">
            Try clearing one of the filters or searching with a broader keyword.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((subject) => {
            const noteCount = noteCountBySubject[subject.slug] ?? 0;
            return (
              <Link
                key={subject.slug}
                href={`/subjects/${subject.slug}`}
                className="academic-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.09em] text-gold-dark">
                      {subject.category}
                    </span>
                    <span className="rounded-md bg-sage px-2.5 py-1 text-[0.7rem] font-semibold text-primary">
                      {subject.levels.join(" · ")}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-semibold text-ink transition-colors group-hover:text-primary">
                    {subject.name}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {subject.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {subject.classes.map((cls) => (
                      <span
                        key={cls}
                        className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[0.7rem] font-medium uppercase text-ink-secondary"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                    <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {noteCount > 0
                      ? `${noteCount} study ${noteCount === 1 ? "note" : "notes"}`
                      : "Syllabus overview"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-primary">
                    Open
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
