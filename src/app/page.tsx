import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  GraduationCap,
  Phone,
  Target,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { JSS_CLASSES, SSS_CLASSES } from "@/data/classes";
import { assetPath } from "@/lib/assets";
import {
  getAllExamGuides,
  getAllStudyNotes,
  getAllSubjects,
  getStudyNoteHref,
  getSubjectBySlug,
} from "@/lib/curriculum";

export default function HomePage() {
  const subjects = getAllSubjects();
  const notes = getAllStudyNotes();
  const exams = getAllExamGuides();

  const featuredSubjects = subjects.filter((s) =>
    [
      "mathematics",
      "english-studies",
      "physics",
      "chemistry",
      "biology",
      "basic-science",
      "computer-studies",
      "economics",
    ].includes(s.slug)
  );

  const featuredNotes = [
    "number-bases-and-place-value",
    "pythagoras-theorem-and-applications",
    "motion-scalars-and-vectors",
    "gas-laws-and-kinetic-theory",
    "organic-chemistry-hydrocarbons",
    "mendelian-genetics-and-heredity",
  ]
    .map((slug) => notes.find((n) => n.slug === slug))
    .filter((n): n is NonNullable<typeof n> => Boolean(n));

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border bg-canvas">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
              Nigerian Secondary School Learning Platform
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-[3.5rem]">
              {SITE_CONFIG.slogan}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Welcome to <strong className="font-semibold text-ink">{SITE_CONFIG.name}</strong>.
              Clear, well-structured study notes, subject guides, and focused WAEC,
              NECO &amp; JAMB preparation built for Nigerian students from{" "}
              <span className="font-medium text-ink">JSS1 to SS3</span>.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/notes"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-primary-hover"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Explore Study Notes
              </Link>
              <Link
                href="/classes"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Browse JSS &amp; SSS Classes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-ink-muted">
              <span>
                Founded by{" "}
                <strong className="font-medium text-ink">{SITE_CONFIG.founder}</strong>
              </span>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono font-medium text-primary hover:underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_14px_40px_rgba(11,77,62,0.09)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={assetPath("/images/hero-students.jpg")}
                  alt="Nigerian secondary school students studying science with a microscope and notebooks"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-border bg-surface px-5 py-3.5 text-xs text-ink-secondary">
                <span className="font-medium text-ink">
                  Structured Science &amp; Core Curriculum
                </span>
                <span className="font-mono text-ink-muted">JSS1 — SS3</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Snapshot Strip */}
      <section className="border-b border-border bg-surface-subtle/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: "6 Classes", label: "JSS1–JSS3 & SS1–SS3" },
            { value: `${subjects.length} Subjects`, label: "Nigerian secondary curriculum" },
            { value: `${notes.length} Study Notes`, label: "Worked examples & takeaways" },
            { value: "3 Exam Tracks", label: "WAEC · NECO · JAMB UTME" },
          ].map((stat) => (
            <div key={stat.label} className="px-5 py-6 text-center sm:py-7">
              <p className="font-serif text-2xl font-semibold text-primary sm:text-[1.75rem]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-ink-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JSS & SSS Class Sections */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
              Academic Pathways
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Organised for every stage from JSS1 to SS3
            </h2>
          </div>
          <Link
            href="/classes"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View all classes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* JSS Panel */}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative h-52 w-full sm:h-60">
              <Image
                src={assetPath("/images/library-study.jpg")}
                alt="Sunlit school library reading desk prepared for junior secondary studies"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Junior Secondary School
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                JSS1 — JSS3 Foundations
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Master core numeracy, English grammar, Basic Science, Basic
                Technology, and ICT on a clear path toward BECE success.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {JSS_CLASSES.map((cls) => (
                  <Link
                    key={cls.slug}
                    href={`/classes/${cls.slug}`}
                    className="group rounded-xl border border-border bg-canvas px-4 py-3 text-center transition-colors hover:border-primary hover:bg-sage"
                  >
                    <span className="block font-serif text-lg font-semibold text-ink group-hover:text-primary">
                      {cls.name}
                    </span>
                    <span className="mt-0.5 block text-[0.7rem] text-ink-muted">
                      {cls.stageLabel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* SSS Panel */}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative h-52 w-full sm:h-60">
              <Image
                src={assetPath("/images/science-lab.jpg")}
                alt="Clean secondary school science laboratory bench with flasks and glass prism"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <Target className="h-4 w-4" aria-hidden="true" />
                Senior Secondary School
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                SS1 — SS3 Exam Mastery
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Deep, step-by-step lessons in Physics, Chemistry, Biology,
                Mathematics, Economics, and more aligned with WAEC, NECO &amp; JAMB.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {SSS_CLASSES.map((cls) => (
                  <Link
                    key={cls.slug}
                    href={`/classes/${cls.slug}`}
                    className="group rounded-xl border border-border bg-canvas px-4 py-3 text-center transition-colors hover:border-primary hover:bg-sage"
                  >
                    <span className="block font-serif text-lg font-semibold text-ink group-hover:text-primary">
                      {cls.name}
                    </span>
                    <span className="mt-0.5 block text-[0.7rem] text-ink-muted">
                      {cls.stageLabel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Library Preview */}
      <section className="border-y border-border bg-surface-subtle/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                Subject Library
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Core, science &amp; national curriculum subjects
              </h2>
            </div>
            <Link
              href="/subjects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Browse all {subjects.length} subjects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredSubjects.map((subject) => (
              <Link
                key={subject.slug}
                href={`/subjects/${subject.slug}`}
                className="academic-card group flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.09em]">
                    <span className="text-gold-dark">{subject.category}</span>
                    <span className="text-ink-muted">
                      {subject.levels.join(" / ")}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-ink transition-colors group-hover:text-primary">
                    {subject.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                    {subject.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  View syllabus &amp; notes
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Study Notes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
              Study Notes
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Clear explanations with worked examples
            </h2>
          </div>
          <Link
            href="/notes"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Open full notes library
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredNotes.map((note) => {
            const subject = getSubjectBySlug(note.subjectSlug);
            return (
              <Link
                key={`${note.classSlug}-${note.slug}`}
                href={getStudyNoteHref(note)}
                className="academic-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-primary px-2 py-0.5 font-mono font-semibold uppercase text-canvas">
                      {note.classSlug}
                    </span>
                    <span className="font-semibold text-gold-dark">
                      {subject?.shortName ?? note.subjectSlug}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {note.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {note.readTimeMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-primary">
                    Read note
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* WAEC, NECO & JAMB Preparation Spotlight */}
      <section className="bg-[#0E241E] text-[#EDF2EF]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D8B46C]">
                National Examination Readiness
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Focused preparation for WAEC, NECO &amp; JAMB
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C2CFC9] sm:text-base">
                Understand grading scales, verified subject combinations, paper
                formats, and revision priorities so you walk into every national
                exam hall calm and well-prepared.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/15">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={assetPath("/images/exam-revision.jpg")}
                    alt="Organized exam revision desk with textbooks, graph notes, and scientific calculator"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {exams.map((exam) => (
                <Link
                  key={exam.slug}
                  href={`/exams/${exam.slug}`}
                  className="group rounded-2xl border border-white/14 bg-white/6 p-6 transition-colors hover:border-[#D8B46C]/60 hover:bg-white/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {exam.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D8B46C]">
                      View guide
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#A9BCB4]">
                    {exam.fullName}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D0DBD6]">
                    {exam.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Contact Callout */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-border bg-surface p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary font-serif text-xl font-semibold tracking-wide text-canvas"
              >
                DE
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
                  {SITE_CONFIG.founderRole}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                  {SITE_CONFIG.founder}
                </h2>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Built with a clear commitment to Nigerian secondary students: every
              learner deserves structured explanations, realistic worked examples,
              and a calm path toward academic confidence — without distraction.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                About IFECO Science Hub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-primary hover:bg-sage"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-sage/65 p-6 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              Speak Directly With Us
            </p>
            <p className="mt-2 text-sm text-ink-secondary">
              For enquiries about study resources, classes, or exam guidance:
            </p>
            <a
              href={SITE_CONFIG.phoneHref}
              className="mt-4 flex items-center justify-center gap-2.5 rounded-xl bg-primary px-5 py-3.5 font-mono text-base font-semibold text-canvas transition-colors hover:bg-primary-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <p className="mt-2.5 text-center text-xs text-ink-muted">
              Tap to call directly on mobile
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
