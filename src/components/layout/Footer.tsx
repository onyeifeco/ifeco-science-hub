import Link from "next/link";
import { BookOpen, GraduationCap, Phone } from "lucide-react";
import { FOOTER_EXAM_LINKS, FOOTER_QUICK_LINKS, SITE_CONFIG } from "@/config/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-[#0E241E] text-[#E6ECE9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-10 w-10 shrink-0 ring-1 ring-white/15 rounded-[10px]" />
              <div>
                <p className="font-serif text-xl font-semibold tracking-tight text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs font-medium text-[#D8B46C]">
                  {SITE_CONFIG.slogan}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#BCCAC4]">
              A structured Nigerian secondary school learning platform helping
              students from JSS1 to SS3 build strong subject understanding and
              prepare confidently for WAEC, NECO, and JAMB.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#BCCAC4]">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-[#D8B46C]" aria-hidden="true" />
                JSS1 – SS3 Curriculum
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#D8B46C]" aria-hidden="true" />
                WAEC · NECO · JAMB
              </span>
            </div>
          </div>

          {/* Learning Links */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#D8B46C]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#CBD6D1] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Exams & Info */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#D8B46C]">
              Exams & Info
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_EXAM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#CBD6D1] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#D8B46C]">
              Direct Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-[#CBD6D1]">
              <p>
                Founded by{" "}
                <span className="font-semibold text-white">
                  {SITE_CONFIG.founder}
                </span>
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-4 py-2.5 font-mono text-sm font-semibold text-white transition-colors hover:border-[#D8B46C]/60 hover:bg-white/14"
              >
                <Phone className="h-4 w-4 text-[#D8B46C]" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="text-xs leading-relaxed text-[#A5B6AF]">
                Tap the number on mobile to call directly for academic
                enquiries, study guidance, or student support.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-[#A5B6AF] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Founder: {SITE_CONFIG.founder} · Platform v{SITE_CONFIG.version} (Nigeria)
          </p>
        </div>
      </div>
    </footer>
  );
}
