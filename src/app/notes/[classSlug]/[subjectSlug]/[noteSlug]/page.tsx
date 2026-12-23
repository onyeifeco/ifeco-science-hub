import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Lightbulb,
} from "lucide-react";
import { PrintNoteButton } from "@/components/notes/PrintNoteButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  getAdjacentNotes,
  getAllStudyNotes,
  getClassBySlug,
  getStudyNote,
  getStudyNoteHref,
  getSubjectBySlug,
} from "@/lib/curriculum";

interface StudyNotePageProps {
  params: Promise<{
    classSlug: string;
    subjectSlug: string;
    noteSlug: string;
  }>;
}

export function generateStaticParams() {
  return getAllStudyNotes().map((note) => ({
    classSlug: note.classSlug,
    subjectSlug: note.subjectSlug,
    noteSlug: note.slug,
  }));
}

export async function generateMetadata({
  params,
}: StudyNotePageProps): Promise<Metadata> {
  const { classSlug, subjectSlug, noteSlug } = await params;
  const note = getStudyNote(classSlug, subjectSlug, noteSlug);
  if (!note) return { title: "Study Note Not Found" };
  const cls = getClassBySlug(classSlug);
  const subject = getSubjectBySlug(subjectSlug);
  return {
    title: `${note.title} (${cls?.name ?? classSlug.toUpperCase()} ${subject?.shortName ?? ""})`,
    description: note.summary,
  };
}

export default async function StudyNoteDetailPage({
  params,
}: StudyNotePageProps) {
  const { classSlug, subjectSlug, noteSlug } = await params;
  const note = getStudyNote(classSlug, subjectSlug, noteSlug);
  if (!note) notFound();

  const cls = getClassBySlug(classSlug);
  const subject = getSubjectBySlug(subjectSlug);
  const { previous, next } = getAdjacentNotes(note);

  return (
    <article className="bg-canvas">
      {/* Header Band */}
      <header className="border-b border-border bg-surface-subtle/70">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
          <Breadcrumbs
            items={[
              { label: "Study Notes", href: "/notes" },
              {
                label: cls?.name ?? classSlug.toUpperCase(),
                href: `/classes/${classSlug}`,
              },
              {
                label: subject?.shortName ?? subjectSlug,
                href: `/subjects/${subjectSlug}`,
              },
              { label: note.title },
            ]}
          />

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-primary px-2.5 py-1 font-mono font-semibold uppercase text-canvas">
              {cls?.name ?? classSlug}
            </span>
            <span className="rounded-md bg-sage px-2.5 py-1 font-semibold text-primary">
              {subject?.name ?? subjectSlug}
            </span>
            <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-ink-secondary">
              {note.term} · {note.weekRange}
            </span>
            <span className="inline-flex items-center gap-1 px-2 text-ink-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {note.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            {note.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {note.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {note.examTags.map((exam) => (
                <Link
                  key={exam}
                  href={`/exams/${exam}`}
                  className="no-print rounded border border-gold/40 bg-gold-soft px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-gold-dark transition-colors hover:bg-gold hover:text-white"
                >
                  {exam} Relevant
                </Link>
              ))}
            </div>
            <PrintNoteButton />
          </div>
        </div>
      </header>

      {/* Reading Body */}
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Learning Objectives */}
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-ink">
            <BookmarkCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            Learning Objectives
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            By the end of this study note, you should be able to:
          </p>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
            {note.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Lesson Sections */}
        <div className="mt-10 space-y-10">
          {note.sections.map((section, idx) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-[1.75rem]">
                <span className="mr-2 font-mono text-base font-medium text-gold-dark">
                  0{idx + 1}.
                </span>
                {section.heading}
              </h2>

              <div className="mt-4 space-y-4 text-[1.01rem] leading-[1.78] text-ink-secondary">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-5 space-y-2.5 rounded-xl border border-border bg-surface p-5 text-[0.95rem] leading-relaxed text-ink-secondary sm:p-6">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.formula && (
                <div className="formula-box mt-6 rounded-xl p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {section.formula.label}
                  </p>
                  <p className="mt-2 overflow-x-auto font-mono text-base font-semibold text-ink sm:text-lg">
                    {section.formula.expression}
                  </p>
                  {section.formula.note && (
                    <p className="mt-2 text-xs text-ink-muted">
                      {section.formula.note}
                    </p>
                  )}
                </div>
              )}

              {section.workedExample && (
                <div className="mt-6 rounded-2xl border border-gold/30 bg-gold-soft/55 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
                    Worked Example
                  </p>
                  <p className="mt-2 font-medium text-ink">
                    {section.workedExample.prompt}
                  </p>
                  <ol className="mt-4 space-y-2 text-sm leading-relaxed text-ink-secondary">
                    {section.workedExample.steps.map((step, sIdx) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 font-mono text-xs font-semibold text-gold-dark">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 rounded-lg border border-gold/25 bg-surface px-4 py-3 text-sm font-semibold text-ink">
                    Answer: {section.workedExample.answer}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Key Takeaways */}
        <section className="mt-12 rounded-2xl bg-[#0E241E] p-6 text-[#ECF1EE] sm:p-8">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-white">
            <Lightbulb className="h-5 w-5 text-[#D8B46C]" aria-hidden="true" />
            Key Revision Takeaways
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D0DBD6]">
            {note.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B46C]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Adjacent study notes"
          className="no-print mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={getStudyNoteHref(previous)}
              className="group rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous note ({previous.classSlug.toUpperCase()})
              </span>
              <p className="mt-1 font-serif text-lg font-semibold text-ink group-hover:text-primary">
                {previous.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={getStudyNoteHref(next)}
              className="group rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-primary"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                Next note ({next.classSlug.toUpperCase()})
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-1 font-serif text-lg font-semibold text-ink group-hover:text-primary">
                {next.title}
              </p>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
