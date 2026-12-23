import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  getAllExamGuides,
  getExamGuideBySlug,
  getStudyNoteHref,
  getStudyNotesBySlugs,
  getSubjectBySlug,
} from "@/lib/curriculum";

interface ExamDetailPageProps {
  params: Promise<{ examSlug: string }>;
}

export function generateStaticParams() {
  return getAllExamGuides().map((exam) => ({ examSlug: exam.slug }));
}

export async function generateMetadata({
  params,
}: ExamDetailPageProps): Promise<Metadata> {
  const { examSlug } = await params;
  const exam = getExamGuideBySlug(examSlug);
  if (!exam) return { title: "Exam Guide Not Found" };
  return {
    title: `${exam.name} Preparation Guide`,
    description: exam.summary,
  };
}

export default async function ExamDetailPage({ params }: ExamDetailPageProps) {
  const { examSlug } = await params;
  const exam = getExamGuideBySlug(examSlug);
  if (!exam) notFound();

  const linkedNotes = getStudyNotesBySlugs(exam.featuredNoteSlugs);
  const allExams = getAllExamGuides();

  return (
    <>
      <PageHeader
        eyebrow={exam.conductingBody}
        title={`${exam.name}: ${exam.fullName}`}
        description={exam.summary}
        breadcrumbs={[
          { label: "Exam Prep", href: "/exams" },
          { label: exam.name },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Format Highlights */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exam.formatHighlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-gold-dark">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{item.value}</p>
            </div>
          ))}
        </section>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* Preparation Strategy */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Smart Revision Strategy
              </h2>
              <div className="mt-5 space-y-4">
                {exam.preparationSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-border bg-surface p-6"
                  >
                    <p className="font-mono text-xs font-semibold text-gold-dark">
                      Step 0{index + 1}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Subject Combinations */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Recommended Subject Combinations
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {exam.recommendedCombinations.map((combo) => (
                  <div
                    key={combo.track}
                    className="rounded-2xl border border-border bg-surface p-5"
                  >
                    <h3 className="font-serif text-lg font-semibold text-ink">
                      {combo.track}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {combo.subjects.map((sub) => (
                        <span
                          key={sub}
                          className="rounded-md bg-sage px-2.5 py-1 text-xs font-medium text-primary"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended Study Notes */}
            <section>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                High-Priority Study Notes for {exam.slug.toUpperCase()}
              </h2>
              <div className="mt-5 grid gap-4">
                {linkedNotes.map((note) => {
                  const subject = getSubjectBySlug(note.subjectSlug);
                  return (
                    <Link
                      key={note.slug}
                      href={getStudyNoteHref(note)}
                      className="academic-card group flex flex-col justify-between gap-3 rounded-2xl p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="rounded bg-primary px-2 py-0.5 font-mono font-semibold uppercase text-canvas">
                            {note.classSlug}
                          </span>
                          <span className="font-semibold text-gold-dark">
                            {subject?.name ?? note.subjectSlug}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-xl font-semibold text-ink group-hover:text-primary">
                          {note.title}
                        </h3>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-3 text-xs">
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {note.readTimeMinutes}m
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary">
                          Read
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Grading Scale */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-serif text-xl font-semibold text-ink">
                {exam.gradingSystem.title}
              </h2>
              <dl className="mt-4 divide-y divide-border text-sm">
                {exam.gradingSystem.details.map((row) => (
                  <div
                    key={row.grade}
                    className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <dt className="font-mono font-semibold text-primary">
                      {row.grade}
                    </dt>
                    <dd className="text-xs text-ink-secondary sm:text-right">
                      {row.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Common Pitfalls */}
            <div className="rounded-2xl border border-gold/30 bg-gold-soft/55 p-6">
              <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-ink">
                <AlertCircle className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                Common Mistakes to Avoid
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {exam.commonPitfalls.map((pitfall) => (
                  <li key={pitfall} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Exam Guides */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Other Exam Guides
              </h2>
              <div className="mt-4 flex flex-col gap-2">
                {allExams
                  .filter((other) => other.slug !== exam.slug)
                  .map((other) => (
                    <Link
                      key={other.slug}
                      href={`/exams/${other.slug}`}
                      className="flex items-center justify-between rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>{other.name}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
