import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { assetPath } from "@/lib/assets";
import { getAllExamGuides } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "WAEC, NECO & JAMB Preparation",
  description:
    "Focused national examination preparation guides covering WAEC (WASSCE), NECO (SSCE), and JAMB (UTME) grading scales, subject combinations, and study strategies.",
};

export default function ExamsPage() {
  const exams = getAllExamGuides();

  return (
    <>
      <PageHeader
        eyebrow="National Examinations"
        title="WAEC, NECO & JAMB Preparation"
        description="Practical, syllabus-focused guides explaining grading benchmarks, verified subject combinations, paper formats, and revision strategies for Nigeria's three major secondary-to-university exams."
        breadcrumbs={[{ label: "Exam Prep" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {exams.map((exam) => (
            <Link
              key={exam.slug}
              href={`/exams/${exam.slug}`}
              className="academic-card group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
                  {exam.conductingBody}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-ink group-hover:text-primary">
                  {exam.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  {exam.fullName}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {exam.summary}
                </p>

                <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-ink-secondary">
                  {exam.formatHighlights.slice(0, 3).map((item) => (
                    <div key={item.label} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-ink">{item.label}:</strong>{" "}
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-primary">
                <span>Open full guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Study Habit Banner */}
        <section className="mt-14 overflow-hidden rounded-3xl border border-border bg-surface lg:grid lg:grid-cols-12">
          <div className="relative min-h-[240px] lg:col-span-5">
            <Image
              src={assetPath("/images/exam-revision.jpg")}
              alt="Prepared study table with neatly stacked textbooks and parabolic graph notes"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
              Honest Preparation Standard
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Build mastery steadily before past-question drills
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              In this first version of IFECO SCIENCE HUB, you have structured
              exam guides and full study notes ready for offline printing.
              Interactive timed CBT practice will be added in a future phase —
              for now, start by mastering core concepts in our SS1–SS3 notes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/notes"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-primary-hover"
              >
                Browse Study Notes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/classes/ss3"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Go to SS3 Class
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
