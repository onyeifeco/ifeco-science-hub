import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  getAllClasses,
  getClassBySlug,
  getStudyNoteHref,
  getStudyNotesForClass,
  getSubjectBySlug,
  getSubjectsForClass,
} from "@/lib/curriculum";

interface ClassDetailPageProps {
  params: Promise<{ classSlug: string }>;
}

export function generateStaticParams() {
  return getAllClasses().map((cls) => ({ classSlug: cls.slug }));
}

export async function generateMetadata({
  params,
}: ClassDetailPageProps): Promise<Metadata> {
  const { classSlug } = await params;
  const cls = getClassBySlug(classSlug);
  if (!cls) return { title: "Class Not Found" };
  return {
    title: `${cls.name} — ${cls.fullName}`,
    description: cls.summary,
  };
}

export default async function ClassDetailPage({ params }: ClassDetailPageProps) {
  const { classSlug } = await params;
  const cls = getClassBySlug(classSlug);
  if (!cls) notFound();

  const subjects = getSubjectsForClass(cls.slug);
  const notes = getStudyNotesForClass(cls.slug);
  const allClasses = getAllClasses();

  return (
    <>
      <PageHeader
        eyebrow={`${cls.level === "JSS" ? "Junior Secondary" : "Senior Secondary"} · ${cls.stageLabel}`}
        title={`${cls.name}: ${cls.fullName}`}
        description={cls.summary}
        breadcrumbs={[
          { label: "Classes", href: "/classes" },
          { label: cls.name },
        ]}
      >
        {cls.examMilestone && (
          <div className="inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold-soft px-3.5 py-2 text-xs font-semibold text-gold-dark">
            Milestone: {cls.examMilestone}
          </div>
        )}
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Main Column */}
          <div className="space-y-12 lg:col-span-8">
            {/* Key Focus Areas */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Key Academic Focus in {cls.name}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {cls.keyFocus.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-4 text-sm text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Study Notes for this class */}
            <section>
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                  {cls.name} Study Notes
                </h2>
                <Link
                  href="/notes"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  All classes →
                </Link>
              </div>

              <div className="mt-6 grid gap-4">
                {notes.map((note) => {
                  const subject = getSubjectBySlug(note.subjectSlug);
                  return (
                    <Link
                      key={note.slug}
                      href={getStudyNoteHref(note)}
                      className="academic-card group flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6"
                    >
                      <div className="max-w-xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-gold-dark">
                            {subject?.name ?? note.subjectSlug}
                          </span>
                          <span className="text-ink-muted">
                            · {note.term} ({note.weekRange})
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink group-hover:text-primary">
                          {note.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-ink-secondary">
                          {note.summary}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 text-xs">
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {note.readTimeMinutes}m
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary">
                          Read
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Subjects Offered */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Subjects Offered in {cls.name}
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {subjects.map((subject) => (
                  <Link
                    key={subject.slug}
                    href={`/subjects/${subject.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3.5 transition-colors hover:border-primary hover:bg-sage/40"
                  >
                    <div>
                      <p className="font-medium text-ink group-hover:text-primary">
                        {subject.name}
                      </p>
                      <p className="text-xs text-ink-muted">{subject.category}</p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-ink-muted group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar: Switch Class */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Switch Class
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {allClasses.map((other) => {
                  const isCurrent = other.slug === cls.slug;
                  return (
                    <Link
                      key={other.slug}
                      href={`/classes/${other.slug}`}
                      className={`rounded-lg px-3 py-2.5 text-center text-sm font-semibold transition-colors ${
                        isCurrent
                          ? "bg-primary text-canvas"
                          : "border border-border bg-canvas text-ink-secondary hover:border-primary hover:text-primary"
                      }`}
                    >
                      {other.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {cls.level === "SSS" && (
              <div className="rounded-2xl border border-border bg-sage/65 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  Exam Preparation
                </p>
                <h2 className="mt-2 font-serif text-xl font-semibold text-ink">
                  Preparing for WAEC, NECO or JAMB?
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">
                  Review grading scales, verified subject combinations, and
                  focused revision advice.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/exams/waec"
                    className="rounded-lg bg-surface px-3.5 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-canvas"
                  >
                    WAEC Guide →
                  </Link>
                  <Link
                    href="/exams/neco"
                    className="rounded-lg bg-surface px-3.5 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-canvas"
                  >
                    NECO Guide →
                  </Link>
                  <Link
                    href="/exams/jamb"
                    className="rounded-lg bg-surface px-3.5 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-canvas"
                  >
                    JAMB (UTME) Guide →
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
