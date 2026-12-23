import type { ExamGuide } from "@/types/curriculum";

export const EXAM_GUIDES: ExamGuide[] = [
  {
    slug: "waec",
    name: "WAEC (WASSCE)",
    fullName: "West African Senior School Certificate Examination",
    conductingBody: "West African Examinations Council",
    targetClasses: ["ss2", "ss3"],
    summary:
      "The benchmark regional O-Level examination qualifying students for Nigerian and international universities. Success requires strong theory explanations, accurate calculations, and practical familiarity.",
    formatHighlights: [
      { label: "Typical Entry", value: "SS3 (May/June) or Private Nov/Dec" },
      { label: "Subject Load", value: "8 to 9 subjects (English & Maths core)" },
      { label: "Papers per Science", value: "Objective, Theory Essay & Practical" },
      { label: "University Pass", value: "Minimum 5 credits incl. Maths & English" },
    ],
    gradingSystem: {
      title: "WAEC 9-Point Grading Scale",
      details: [
        { grade: "A1", meaning: "Excellent (Distinction)" },
        { grade: "B2 – B3", meaning: "Very Good / Good (Upper Credit)" },
        { grade: "C4 – C6", meaning: "Credit (University Requirement)" },
        { grade: "D7 – E8", meaning: "Pass (Below standard credit line)" },
        { grade: "F9", meaning: "Fail" },
      ],
    },
    recommendedCombinations: [
      {
        track: "Medicine, Pharmacy & Biological Sciences",
        subjects: ["English", "Mathematics", "Physics", "Chemistry", "Biology", "Civic Ed."],
      },
      {
        track: "Engineering, Computer Science & Physical Sciences",
        subjects: ["English", "Mathematics", "Physics", "Chemistry", "Further Maths / Computer", "Civic Ed."],
      },
      {
        track: "Commercial & Management Sciences",
        subjects: ["English", "Mathematics", "Economics", "Accounting / Commerce", "Government", "Civic Ed."],
      },
      {
        track: "Law, Arts & Humanities",
        subjects: ["English", "Mathematics", "Literature-in-English", "Government", "CRS/IRS", "Civic Ed."],
      },
    ],
    preparationSteps: [
      {
        title: "Audit the Official Syllabus Topic by Topic",
        description:
          "Start in SS2 by checking off mastered topics in Mathematics, English, and your core sciences. Never leave high-weight topics like organic chemistry or waves for the final month.",
      },
      {
        title: "Practise Full Theory Steps & Units",
        description:
          "In WAEC Paper 2, method marks matter. Always write formulas, substitute cleanly, show working steps, and attach SI units to final physical quantities.",
      },
      {
        title: "Revise Practical Diagrams & Qualitative Analysis",
        description:
          "Review salt-test colour changes, titration calculations, optics ray diagrams, and well-labelled biological drawings well before practical week.",
      },
    ],
    commonPitfalls: [
      "Omitting SI units or converting °C to Kelvin too late in gas law problems.",
      "Writing vague essay answers without naming exact definitions or examples.",
      "Running out of time on comprehension summary passages in English Paper 2.",
    ],
    featuredNoteSlugs: [
      "gas-laws-and-kinetic-theory",
      "organic-chemistry-hydrocarbons",
      "waves-sound-and-optics",
      "differentiation-and-rates-of-change",
    ],
  },
  {
    slug: "neco",
    name: "NECO (SSCE)",
    fullName: "National Examinations Council Senior School Certificate",
    conductingBody: "National Examinations Council (Nigeria)",
    targetClasses: ["ss2", "ss3"],
    summary:
      "Nigeria's national O-Level certification accepted alongside WAEC for university, polytechnic, and college admissions nationwide. Emphasises clear syllabus coverage across core and vocational subjects.",
    formatHighlights: [
      { label: "Typical Entry", value: "SS3 June/July & External Nov/Dec" },
      { label: "Subject Load", value: "8 to 9 subjects including Trade subject" },
      { label: "Papers per Science", value: "Objective, Essay & Practical/Alt." },
      { label: "Recognition", value: "Accepted by all Nigerian institutions" },
    ],
    gradingSystem: {
      title: "NECO 9-Point Grading Scale",
      details: [
        { grade: "A1", meaning: "Distinction" },
        { grade: "B2 – B3", meaning: "Very Good / Good" },
        { grade: "C4 – C6", meaning: "Credit (Acceptable for admission)" },
        { grade: "D7 – E8", meaning: "Pass" },
        { grade: "F9", meaning: "Fail" },
      ],
    },
    recommendedCombinations: [
      {
        track: "Core Science Track",
        subjects: ["English", "Mathematics", "Physics", "Chemistry", "Biology", "Agricultural Science"],
      },
      {
        track: "Technology & Computing Track",
        subjects: ["English", "Mathematics", "Physics", "Chemistry", "Computer Studies", "Further Maths"],
      },
      {
        track: "Social Science Track",
        subjects: ["English", "Mathematics", "Economics", "Geography", "Government", "Civic Ed."],
      },
    ],
    preparationSteps: [
      {
        title: "Build Steady Reading Continuity After WAEC",
        description:
          "Because NECO typically follows WAEC, avoid taking a long break between both exams. Keep your formula sheet warm and patch any tricky topics immediately.",
      },
      {
        title: "Balance Objective Speed with Essay Depth",
        description:
          "NECO essay questions reward structured, numbered points with crisp introductory definitions rather than long unorganised paragraphs.",
      },
      {
        title: "Check Marking Conventions for Practicals",
        description:
          "Double-check graph axes labels, scales, decimal-place consistency in titration tables, and straight ruler lines in ray diagrams.",
      },
    ],
    commonPitfalls: [
      "Ignoring spelling accuracy for biological and chemical terms.",
      "Plotting tiny graphs that fail to span at least half the graph sheet.",
      "Leaving required sub-questions blank instead of writing known definitions.",
    ],
    featuredNoteSlugs: [
      "motion-scalars-and-vectors",
      "atomic-structure-and-chemical-bonding",
      "mendelian-genetics-and-heredity",
      "demand-supply-and-elasticity",
    ],
  },
  {
    slug: "jamb",
    name: "JAMB (UTME)",
    fullName: "Unified Tertiary Matriculation Examination",
    conductingBody: "Joint Admissions and Matriculation Board",
    targetClasses: ["ss2", "ss3"],
    summary:
      "The national computer-based entrance examination for admission into Nigerian universities, polytechnics, and colleges of education. High scores come from speed, accuracy, and smart elimination.",
    formatHighlights: [
      { label: "Total Score", value: "400 marks (100 marks per subject)" },
      { label: "Subjects Taken", value: "Use of English + 3 relevant subjects" },
      { label: "Delivery Mode", value: "Computer-Based Test (180 questions)" },
      { label: "Time Allowed", value: "2 hours (120 minutes total)" },
    ],
    gradingSystem: {
      title: "UTME Score Benchmarks (Out of 400)",
      details: [
        { grade: "300 – 400", meaning: "Highly competitive (Medicine, Law, Top Engineering)" },
        { grade: "250 – 299", meaning: "Strong score for most science & professional degrees" },
        { grade: "200 – 249", meaning: "Competitive for many university programmes" },
        { grade: "160 – 199", meaning: "Meets general thresholds for select programmes/schools" },
      ],
    },
    recommendedCombinations: [
      {
        track: "Medicine / Dentistry / Nursing / Pharmacy",
        subjects: ["Use of English", "Biology", "Chemistry", "Physics"],
      },
      {
        track: "Engineering / Computer Science / Physics",
        subjects: ["Use of English", "Mathematics", "Physics", "Chemistry"],
      },
      {
        track: "Economics / Accounting / Business Admin",
        subjects: ["Use of English", "Mathematics", "Economics", "Government / Commerce"],
      },
      {
        track: "Law / Mass Communication / International Relations",
        subjects: ["Use of English", "Literature-in-English", "Government", "CRS / History"],
      },
    ],
    preparationSteps: [
      {
        title: "Verify Your Exact Subject Combination Early",
        description:
          "Always confirm your chosen university's required 4 subjects in the official JAMB brochure before registration — one wrong subject can prevent admission.",
      },
      {
        title: "Master Mental Arithmetic & Rapid Estimation",
        description:
          "With roughly 40 seconds per question, train yourself to cancel common factors, recognise Pythagorean triples, and recall key formulas without hesitation.",
      },
      {
        title: "Prioritise High-Frequency Conceptual Topics",
        description:
          "Focus deeply on Use of English lexis/structure, indices & calculus, gas laws & organic chemistry, waves & electricity, and genetics & ecology.",
      },
    ],
    commonPitfalls: [
      "Spending 4 minutes stuck on one difficult calculation question early in the exam.",
      "Confusing similar-sounding biological or economic terms under time pressure.",
      "Registering an incorrect subject combination for your preferred degree course.",
    ],
    featuredNoteSlugs: [
      "indices-and-logarithms-essentials",
      "differentiation-and-rates-of-change",
      "organic-chemistry-hydrocarbons",
      "mendelian-genetics-and-heredity",
    ],
  },
];
