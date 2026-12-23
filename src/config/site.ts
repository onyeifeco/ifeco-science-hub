export const SITE_CONFIG = {
  name: "IFECO SCIENCE HUB",
  shortName: "IFECO Hub",
  slogan: "Excellence through personalised learning.",
  founder: "Dominic Ifeanyi Emmanuel",
  founderRole: "Founder & Lead Educator",
  phoneDisplay: "08137040702",
  phoneHref: "tel:+2348137040702",
  smsHref: "sms:+2348137040702",
  country: "Nigeria",
  description:
    "IFECO SCIENCE HUB provides clear, curriculum-aligned study notes, subject guides, and WAEC, NECO & JAMB preparation resources for Nigerian secondary school students from JSS1 to SS3.",
  version: "1.0",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Classes", href: "/classes" },
  { label: "Subjects", href: "/subjects" },
  { label: "Study Notes", href: "/notes" },
  { label: "Exam Prep", href: "/exams" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "Homepage", href: "/" },
  { label: "JSS1 – JSS3 Classes", href: "/classes#jss" },
  { label: "SS1 – SS3 Classes", href: "/classes#sss" },
  { label: "Subject Library", href: "/subjects" },
  { label: "Study Notes Library", href: "/notes" },
];

export const FOOTER_EXAM_LINKS: NavItem[] = [
  { label: "WAEC Preparation", href: "/exams/waec" },
  { label: "NECO Preparation", href: "/exams/neco" },
  { label: "JAMB (UTME) Guide", href: "/exams/jamb" },
  { label: "About the Founder", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

/**
 * Planned expansion phases documented for transparency (no interactive stubs in v1).
 */
export const FUTURE_ROADMAP = [
  {
    phase: "Phase 2",
    title: "Student Accounts & Progress Tracking",
    description:
      "Personalised study dashboards allowing learners to bookmark notes, track completed topics by class, and revisit weak areas.",
  },
  {
    phase: "Phase 3",
    title: "Computer-Based Testing (CBT) Practice",
    description:
      "Timed WAEC, NECO, and JAMB-style practice questions with worked explanations and instant topic feedback.",
  },
  {
    phase: "Phase 4",
    title: "Structured Video Lessons",
    description:
      "Short, focused walkthroughs for challenging science derivations, practical demonstrations, and mathematics problems.",
  },
  {
    phase: "Phase 5",
    title: "Guided Study Discussions",
    description:
      "Moderated subject-based Q&A spaces where students can clarify difficult concepts with educators and peers.",
  },
] as const;
