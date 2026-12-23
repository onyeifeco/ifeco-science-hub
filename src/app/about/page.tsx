import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Phone, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FUTURE_ROADMAP, SITE_CONFIG } from "@/config/site";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name}, founded by ${SITE_CONFIG.founder}, dedicated to ${SITE_CONFIG.slogan} for Nigerian secondary school students.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About IFECO Science Hub"
        title={SITE_CONFIG.slogan}
        description="A calm, structured educational hub built specifically for Nigerian secondary school learners from JSS1 through SS3 — combining clarity, curriculum alignment, and honest academic mentorship."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Founder Section */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={assetPath("/images/science-lab.jpg")}
                  alt="Modern science bench representing IFECO Science Hub academic focus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-4 border-t border-border p-5">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary font-serif text-lg font-semibold text-canvas"
                >
                  DE
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-ink">
                    {SITE_CONFIG.founder}
                  </p>
                  <p className="text-xs font-medium text-gold-dark">
                    {SITE_CONFIG.founderRole}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
              Message from the Founder
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Founded by {SITE_CONFIG.founder}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-secondary">
              <p>
                <strong className="text-ink">{SITE_CONFIG.name}</strong> was
                created by <strong className="text-ink">{SITE_CONFIG.founder}</strong>{" "}
                with one clear conviction: secondary school science and core
                subjects become genuinely enjoyable when concepts are explained
                step by step, using familiar examples and honest worked
                solutions.
              </p>
              <p>
                Too many Nigerian students face thick textbooks with dense
                paragraphs or noisy websites filled with broken links and
                distractions. Our focus in this first release is simplicity and
                substance — reliable study notes organised by class and subject,
                clear guides for WAEC, NECO, and JAMB, and direct human contact
                when students or parents need guidance.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/notes"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-primary-hover"
              >
                Explore Study Notes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="border-t border-border pt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
            Our Educational Approach
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
            What guides every lesson we publish
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Curriculum Alignment",
                description:
                  "Topics follow the structure of Nigerian Junior (JSS1–JSS3) and Senior Secondary (SS1–SS3) syllabi, connecting classroom work directly to BECE, WAEC, NECO, and JAMB.",
              },
              {
                icon: Compass,
                title: "Personalised Clarity",
                description:
                  "Every study note breaks ideas down into learning objectives, plain explanations, highlighted formulas, step-by-step worked examples, and concise revision takeaways.",
              },
              {
                icon: Sparkles,
                title: "Built to Grow Cleanly",
                description:
                  "Version 1 intentionally stays fast, lightweight, and distraction-free — engineered on a modular foundation ready for accounts, CBT, video lessons, and discussions.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Roadmap (Informational only — no fake buttons) */}
        <section className="rounded-3xl border border-border bg-surface-subtle/70 p-7 sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Platform Roadmap
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
              Prepared for future learning features
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Today&apos;s release focuses solely on reliable reading content and
              exam guides. The codebase is structured so the following modules
              can be added progressively without rebuilding the website.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {FUTURE_ROADMAP.map((item) => (
              <div
                key={item.phase}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <span className="font-mono text-xs font-semibold uppercase text-gold-dark">
                  {item.phase} · Planned
                </span>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
