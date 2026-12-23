"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Clock, Search } from "lucide-react";
import type { ClassInfo, ClassSlug, StudyNote, SubjectInfo } from "@/types/curriculum";

interface StudyNotesBrowserProps {
  notes: StudyNote[];
  classes: ClassInfo[];
  subjects: SubjectInfo[];
}

export function StudyNotesBrowser({
  notes,
  classes,
  subjects,
}: StudyNotesBrowserProps) {
  const [selectedClass, setSelectedClass] = useState<"ALL" | ClassSlug>("ALL");
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const subjectMap = useMemo(() => {
    const map = new Map<string, SubjectInfo>();
    subjects.forEach((s) => map.set(s.slug, s));
    return map;
  }, [subjects]);

  const subjectsWithNotes = useMemo(() => {
    const slugs = new Set(notes.map((n) => n.subjectSlug));
    return subjects.filter((s) => slugs.has(s.slug));
  }, [notes, subjects]);

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      if (selectedClass !== "ALL" && note.classSlug !== selectedClass) {
        return false;
      }
      if (selectedSubject !== "ALL" && note.subjectSlug !== selectedSubject) {
        return false;
      }
      if (!q) return true;
      const subjectName = subjectMap.get(note.subjectSlug)?.name ?? "";
      return (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        subjectName.toLowerCase().includes(q) ||
        note.classSlug.toLowerCase().includes(q)
      );
    });
  }, [notes, selectedClass, selectedSubject, query, subjectMap]);

  return (
    <div>
      {/* Filters */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        {/* Class selector tabs */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
            Filter by class
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedClass("ALL")}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedClass === "ALL"
                  ? "bg-primary text-canvas"
                  : "bg-surface-subtle text-ink-secondary hover:bg-sage hover:text-primary"
              }`}
            >
              All Classes
            </button>
            {classes.map((cls) => {
              const active = selectedClass === cls.slug;
              return (
                <button
                  key={cls.slug}
                  type="button"
                  onClick={() => setSelectedClass(cls.slug)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-canvas"
                      : "bg-surface-subtle text-ink-secondary hover:bg-sage hover:text-primary"
                  }`}
                >
                  {cls.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search + Subject row */}
        <div className="mt-5 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <label
              htmlFor="notes-search"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
            >
              Search topic
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="notes-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Pythagoras, gas laws, genetics, motion..."
                className="w-full rounded-lg border border-border-strong bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="notes-subject-filter"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
            >
              Filter by subject
            </label>
            <select
              id="notes-subject-filter"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="mt-2 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="ALL">All subjects with notes</option>
              {subjectsWithNotes.map((subject) => (
                <option key={subject.slug} value={subject.slug}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-ink-muted">
          <p>
            Showing <strong className="text-ink">{filteredNotes.length}</strong> of{" "}
            {notes.length} study notes
          </p>
          {(selectedClass !== "ALL" || selectedSubject !== "ALL" || query) && (
            <button
              type="button"
              onClick={() => {
                setSelectedClass("ALL");
                setSelectedSubject("ALL");
                setQuery("");
              }}
              className="font-semibold text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Study Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
          <p className="font-serif text-xl text-ink">No study notes match those filters</p>
          <p className="mt-2 text-sm text-ink-secondary">
            Choose &ldquo;All Classes&rdquo; or reset filters to browse all available lessons.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => {
            const subject = subjectMap.get(note.subjectSlug);
            return (
              <Link
                key={`${note.classSlug}-${note.subjectSlug}-${note.slug}`}
                href={`/notes/${note.classSlug}/${note.subjectSlug}/${note.slug}`}
                className="academic-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-primary px-2.5 py-0.5 font-mono font-semibold uppercase text-canvas">
                      {note.classSlug}
                    </span>
                    <span className="font-semibold text-gold-dark">
                      {subject?.shortName ?? note.subjectSlug}
                    </span>
                    <span className="text-ink-muted">· {note.term}</span>
                  </div>

                  <h2 className="mt-3.5 font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
                    {note.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {note.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-ink-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {note.readTimeMinutes} min read · {note.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-primary">
                    Read
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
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
