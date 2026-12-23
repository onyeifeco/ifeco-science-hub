import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  getAllSubjects,
  getStudyNoteHref,
  getStudyNotesForSubject,
  getSubjectBySlug,
} from "@/lib/curriculum";

interface SubjectDetailPageProps {
  params: Promise<{ subjectSlug: string }>;
}

export function generateStaticParams() {
  return getAllSubjects().map((subject) => ({ subjectSlug: subject.slug }));
}

export async function generateMetadata({
  params,
}: SubjectDetailPageProps): Promise<Metadata> {
  const { subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);
  if (!subject) return { title: "Subject Not Found" };
  return {
    title: subject.name,
    description: subject.description,
  };
}

export default async function SubjectDetailPage({
  params,
}: SubjectDetailPageProps) {
  const { subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);
  if (!subject) notFound();

  const notes = getStudyNotesForSubject(subject.slug);

  return (
    <>
      <PageHeader
        eyebrow={`${subject.category} · ${subject.levels.join(" & ")}`}
        title={subject.name}
        description={subject.description}
        breadcrumbs={[
          { label: "Subjects", href: "/subjects" },
          { label: subject.name },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {subject.classes.map((cls) => (
            <Link
              key={cls}
              href={`/classes/${cls}`}
              className="rounded-md border border-border-strong bg-surface px-3 py-1 font-mono text-xs font-semibold uppercase text-ink transition-colors hover:border-primary hover:text-primary"
            >
              {cls}
            </Link>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* Core Syllabus Topics */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Core Topics Covered
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {subject.keyTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-4 text-sm text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Available Study Notes */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Study Notes in {subject.shortName}
              </h2>
              {notes.length > 0 ? (
                <div className="mt-5 grid gap-4">
                  {notes.map((note) => (
                    <Link
                      key={`${note.classSlug}-${note.slug}`}
                      href={getStudyNoteHref(note)}
                      className="academic-card group flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="rounded bg-primary px-2 py-0.5 font-mono font-semibold uppercase text-canvas">
                            {note.classSlug}
                          </span>
                          <span className="text-ink-muted">
                            {note.term} · {note.difficulty}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-xl font-semibold text-ink group-hover:text-primary">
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
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-border-strong bg-surface p-6 text-sm text-ink-secondary">
                  <p className="font-medium text-ink">
                    Detailed lesson notes for {subject.name} are scheduled for the next content release.
                  </p>
                  <p className="mt-1.5">
                    Use the core topics list above alongside your school syllabus, or browse{" "}
                    <Link href="/notes" className="font-semibold text-primary hover:underline">
                      available study notes across Mathematics and Sciences
                    </Link>
                    .
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Exam Relevance
              </h2>
              {subject.examRelevance.length > 0 ? (
                <div className="mt-4 flex flex-col gap-2">
                  {subject.examRelevance.map((exam) => (
                    <Link
                      key={exam}
                      href={`/exams/${exam}`}
                      className="flex items-center justify-between rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm font-semibold uppercase text-primary transition-colors hover:border-primary hover:bg-sage"
                    >
                      <span>{exam} Preparation</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-ink-secondary">
                  Core junior secondary foundation subject tested in internal
                  school assessments and BECE (JSS3).
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-sage/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Quick Action
              </p>
              <p className="mt-2 text-sm text-ink-secondary">
                Looking for notes in another subject or class level?
              </p>
              <Link
                href="/subjects"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Back to Subject Library
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
