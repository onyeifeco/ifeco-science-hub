import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Target } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { JSS_CLASSES, SSS_CLASSES } from "@/data/classes";
import { getStudyNotesForClass, getSubjectsForClass } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "JSS & SSS Classes",
  description:
    "Explore Nigerian secondary school class sections from JSS1 to JSS3 and SS1 to SS3 with subjects, focus areas, and structured study notes.",
};

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Class Directory"
        title="JSS1–JSS3 & SS1–SS3 Sections"
        description="Select your current class to view relevant subjects, core term priorities, and structured study notes tailored to your stage of secondary education in Nigeria."
        breadcrumbs={[{ label: "Classes" }]}
      >
        <div className="flex flex-wrap gap-2.5">
          <a
            href="#jss"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-primary-hover"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Junior Secondary (JSS1–JSS3)
          </a>
          <a
            href="#sss"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <Target className="h-4 w-4" aria-hidden="true" />
            Senior Secondary (SS1–SS3)
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* JSS Section */}
        <section id="jss" className="scroll-mt-24">
          <div className="border-b border-border pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
              Junior Secondary School
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              JSS1 — JSS3
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              Strong academic foundations across numeracy, literacy, Basic
              Science, Basic Technology, and ICT leading smoothly into BECE.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {JSS_CLASSES.map((cls) => {
              const subjectCount = getSubjectsForClass(cls.slug).length;
              const noteCount = getStudyNotesForClass(cls.slug).length;
              return (
                <Link
                  key={cls.slug}
                  href={`/classes/${cls.slug}`}
                  className="academic-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-sage px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                        {cls.name}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {cls.stageLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink group-hover:text-primary">
                      {cls.fullName}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {cls.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-secondary">
                      {cls.keyFocus.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {subjectCount} subjects · {noteCount} notes
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      Open
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* SSS Section */}
        <section id="sss" className="scroll-mt-24">
          <div className="border-b border-border pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
              Senior Secondary School
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              SS1 — SS3
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              Focused subject mastery in Sciences, Mathematics, English,
              Commercial, and Humanities tracks preparing learners for WAEC,
              NECO, and JAMB UTME.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SSS_CLASSES.map((cls) => {
              const subjectCount = getSubjectsForClass(cls.slug).length;
              const noteCount = getStudyNotesForClass(cls.slug).length;
              return (
                <Link
                  key={cls.slug}
                  href={`/classes/${cls.slug}`}
                  className="academic-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-primary px-2.5 py-1 font-mono text-xs font-semibold text-canvas">
                        {cls.name}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {cls.stageLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink group-hover:text-primary">
                      {cls.fullName}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {cls.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-secondary">
                      {cls.keyFocus.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {subjectCount} subjects · {noteCount} notes
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      Open
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
