import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, MessageSquare, Phone, UserCheck } from "lucide-react";
import { CopyPhoneButton } from "@/components/ui/CopyPhoneButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_CONFIG.name} directly on ${SITE_CONFIG.phoneDisplay} for academic enquiries, study notes guidance, and WAEC, NECO & JAMB support.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Direct Support"
        title="Contact IFECO Science Hub"
        description="Have a question about study notes, secondary school subject pathways, or exam preparation guidance? Reach out directly using our official telephone line."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Phone Card */}
          <div className="rounded-3xl border border-border bg-surface p-7 sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
              Official Telephone Line
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
              Call or text us directly
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
              Tap the telephone number below from any smartphone to dial{" "}
              <strong className="text-ink">{SITE_CONFIG.name}</strong> directly,
              or copy the number to save it in your contacts.
            </p>

            {/* Large clickable tel: link */}
            <a
              href={SITE_CONFIG.phoneHref}
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-5 font-mono text-2xl font-semibold tracking-wide text-canvas transition-colors hover:bg-primary-hover sm:w-auto sm:px-8 sm:text-3xl"
            >
              <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.phoneDisplay}
            </a>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.smsHref}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Send SMS
              </a>
              <CopyPhoneButton />
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-start gap-3">
                <UserCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div className="text-sm text-ink-secondary">
                  <p className="font-semibold text-ink">
                    Founder &amp; Academic Lead: {SITE_CONFIG.founder}
                  </p>
                  <p className="mt-1">
                    Nigeria · Serving JSS1–JSS3 &amp; SS1–SS3 students nationwide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Helpful Guidance Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-sage/60 p-6 sm:p-7">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Helpful details when reaching out
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="text-ink">Student&apos;s class level</strong>{" "}
                    (e.g., JSS2, SS1, or SS3).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="text-ink">Subject or topic</strong> you
                    need study support or clarification on.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="text-ink">Upcoming exam target</strong>{" "}
                    such as BECE, WAEC, NECO, or JAMB UTME.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Start Reading Immediately
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                No account is required in Version 1. Browse all available study
                notes and exam guides freely anytime.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/notes"
                  className="inline-flex items-center justify-between rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-sage"
                >
                  <span>Study Notes Library</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/exams"
                  className="inline-flex items-center justify-between rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-sage"
                >
                  <span>WAEC, NECO &amp; JAMB Guides</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
