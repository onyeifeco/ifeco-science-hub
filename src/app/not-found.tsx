import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
        Page Not Found (404)
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-ink sm:text-5xl">
        We couldn&apos;t find that study page
      </h1>
      <p className="mt-4 text-base text-ink-secondary">
        The link may have moved or the topic URL may be incomplete. Head back to
        the homepage or browse our full study notes library.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Browse Study Notes
        </Link>
      </div>
    </section>
  );
}
