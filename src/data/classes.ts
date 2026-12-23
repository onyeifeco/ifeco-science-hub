import type { ClassInfo } from "@/types/curriculum";

export const CLASSES: ClassInfo[] = [
  {
    slug: "jss1",
    name: "JSS1",
    fullName: "Junior Secondary School 1",
    level: "JSS",
    order: 1,
    stageLabel: "Foundation Year",
    summary:
      "Builds confident study habits and strong foundations in numeracy, literacy, scientific observation, and everyday technology.",
    keyFocus: [
      "Whole numbers, fractions, and basic geometry",
      "Living and non-living things, matter, and energy basics",
      "Reading comprehension, parts of speech, and clear writing",
      "Foundations of ICT, tools, and workshop safety",
    ],
  },
  {
    slug: "jss2",
    name: "JSS2",
    fullName: "Junior Secondary School 2",
    level: "JSS",
    order: 2,
    stageLabel: "Development Year",
    summary:
      "Deepens analytical thinking across algebra, introductory chemistry and physics concepts, civic duties, and structured writing.",
    keyFocus: [
      "Algebraic expressions, ratios, and plane shapes",
      "Work, energy, power, and simple machines",
      "Chemical symbols, elements, and basic changes in matter",
      "Formal letters, comprehension, and civic values",
    ],
  },
  {
    slug: "jss3",
    name: "JSS3",
    fullName: "Junior Secondary School 3",
    level: "JSS",
    order: 3,
    stageLabel: "BECE Readiness Year",
    summary:
      "Consolidates junior secondary mastery and prepares students smoothly for the Basic Education Certificate Examination (BECE) and Senior Secondary subject selection.",
    keyFocus: [
      "Simultaneous equations, Pythagoras' theorem, and statistics",
      "Light, sound, electricity, and human reproductive health",
      "Choosing Science, Commercial, or Arts tracks for SS1",
      "Structured BECE past-topic revision",
    ],
    examMilestone: "BECE & Senior Secondary Transition",
  },
  {
    slug: "ss1",
    name: "SS1",
    fullName: "Senior Secondary School 1",
    level: "SSS",
    order: 4,
    stageLabel: "Senior Foundation",
    summary:
      "Introduces formal senior secondary principles in Physics, Chemistry, Biology, Mathematics, and specialist track subjects aligned with the NERDC curriculum.",
    keyFocus: [
      "Indices, logarithms, sets, and quadratic expressions",
      "Units, scalars, vectors, motion, and Newton's laws",
      "Atomic structure, periodic table, and chemical bonding",
      "Cell structure, ecology, and plant/animal nutrition",
    ],
  },
  {
    slug: "ss2",
    name: "SS2",
    fullName: "Senior Secondary School 2",
    level: "SSS",
    order: 5,
    stageLabel: "Core Mastery Year",
    summary:
      "Covers the highest volume of core syllabus topics tested across WAEC, NECO, and JAMB, pairing conceptual understanding with problem-solving drills.",
    keyFocus: [
      "Trigonometry, sequences, series, and coordinate geometry",
      "Waves, optics, heat energy, and gas laws",
      "Stoichiometry, acids, bases, salts, and redox reactions",
      "Circulatory, respiratory, and nervous systems",
    ],
    examMilestone: "Core WAEC / NECO Syllabus Mastery",
  },
  {
    slug: "ss3",
    name: "SS3",
    fullName: "Senior Secondary School 3",
    level: "SSS",
    order: 6,
    stageLabel: "Final Exam Year",
    summary:
      "Brings together advanced senior topics, practical theory mastery, and focused revision strategies for WAEC, NECO, and JAMB UTME excellence.",
    keyFocus: [
      "Calculus basics, probability, and mensuration revision",
      "Electromagnetism, nuclear physics, and alternating currents",
      "Organic chemistry, equilibrium, and qualitative analysis",
      "Genetics, evolution, and timed exam-technique mastery",
    ],
    examMilestone: "WAEC, NECO & JAMB UTME",
  },
];

export const JSS_CLASSES = CLASSES.filter((c) => c.level === "JSS");
export const SSS_CLASSES = CLASSES.filter((c) => c.level === "SSS");
