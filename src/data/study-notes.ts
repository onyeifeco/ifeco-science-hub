import type { StudyNote } from "@/types/curriculum";

export const STUDY_NOTES: StudyNote[] = [
  // ===================== JSS1 =====================
  {
    slug: "number-bases-and-place-value",
    title: "Whole Numbers, Place Value & Number Bases",
    classSlug: "jss1",
    subjectSlug: "mathematics",
    term: "First Term",
    weekRange: "Weeks 1 – 2",
    readTimeMinutes: 7,
    difficulty: "Foundational",
    summary:
      "Understand how digits take value from their position, read large numbers confidently, and convert simple values between Base 10 and Base 2.",
    objectives: [
      "Identify the place value of every digit in a whole number up to billions.",
      "Write numbers accurately in expanded form and words.",
      "Convert whole numbers from Base 10 (denary) to Base 2 (binary) and back.",
    ],
    sections: [
      {
        heading: "Understanding Place Value",
        paragraphs: [
          "In our everyday Base 10 (decimal) system, we use ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, and 9. The value of a digit depends on its position inside the number.",
          "Moving one place to the left multiplies the place value by 10: Units (1), Tens (10), Hundreds (100), Thousands (1,000), Ten Thousands (10,000), Hundred Thousands (100,000), and Millions (1,000,000).",
        ],
        bullets: [
          "In 4,582, the digit 5 stands for 5 hundreds (500).",
          "In 70,319, the zero holds the thousands place so the 7 keeps its value of 70,000.",
        ],
      },
      {
        heading: "Converting Base 10 to Base 2 (Binary)",
        paragraphs: [
          "Computers store and process information using Base 2 (binary), which only contains the digits 0 and 1. To convert a Base 10 number to Base 2, divide repeatedly by 2 and record each remainder.",
          "Read the remainders from the bottom up to obtain the final binary number.",
        ],
        formula: {
          label: "Binary Place Values",
          expression: "...  32 (2^5)   16 (2^4)   8 (2^3)   4 (2^2)   2 (2^1)   1 (2^0)",
          note: "Each position moving left doubles in value.",
        },
        workedExample: {
          prompt: "Convert 13 (Base 10) to Base 2.",
          steps: [
            "13 ÷ 2 = 6 remainder 1",
            "6 ÷ 2 = 3 remainder 0",
            "3 ÷ 2 = 1 remainder 1",
            "1 ÷ 2 = 0 remainder 1",
          ],
          answer: "Reading remainders upwards gives 1101₂.",
        },
      },
    ],
    keyTakeaways: [
      "Zero acts as a vital placeholder in both decimal and binary systems.",
      "Always divide by the target base and read remainders from bottom to top.",
      "Check binary conversions by adding the active powers of 2: 8 + 4 + 0 + 1 = 13.",
    ],
    examTags: ["waec", "neco"],
  },
  {
    slug: "living-and-non-living-things",
    title: "Characteristics of Living & Non-Living Things",
    classSlug: "jss1",
    subjectSlug: "basic-science",
    term: "First Term",
    weekRange: "Weeks 2 – 3",
    readTimeMinutes: 6,
    difficulty: "Foundational",
    summary:
      "Learn the classic MRS GREN framework to distinguish living organisms from non-living objects and classify plants and animals clearly.",
    objectives: [
      "State the seven key characteristics shared by all living organisms.",
      "Explain why a moving car or a growing crystal is still non-living.",
      "Compare two visible differences between plants and animals.",
    ],
    sections: [
      {
        heading: "The Seven Characteristics (MRS GREN)",
        paragraphs: [
          "Living things are organisms that carry out life processes to stay alive, adapt, and reproduce. Non-living things such as stones, desks, and water cannot perform these coordinated biological processes.",
        ],
        bullets: [
          "Movement: changing position or posture (animals move whole bodies; plants bend toward light).",
          "Respiration: breaking down food inside cells to release usable energy.",
          "Sensitivity (Irritability): detecting and responding to changes in the environment.",
          "Growth: permanent increase in size and dry mass from inside the organism.",
          "Reproduction: producing new offspring of the same kind.",
          "Excretion: removing metabolic waste products (like carbon dioxide and sweat).",
          "Nutrition: taking in or making food for energy, growth, and repair.",
        ],
      },
      {
        heading: "Comparing Plants and Animals",
        paragraphs: [
          "Although both plants and animals are living things, they carry out nutrition and movement differently. Green plants manufacture their own food using sunlight through photosynthesis, while animals depend directly or indirectly on plants and other organisms.",
        ],
        bullets: [
          "Plants usually stay fixed in one spot and show slow growth movements.",
          "Animals move freely from place to place to find food, water, and shelter.",
          "Plant cells have rigid cellulose cell walls and chloroplasts; animal cells do not.",
        ],
      },
    ],
    keyTakeaways: [
      "All seven MRS GREN traits must work together in a living organism.",
      "Respiration is the release of energy from food — not merely breathing in and out.",
      "Green plants are producers because they make food by photosynthesis.",
    ],
    examTags: ["waec", "neco"],
  },
  {
    slug: "parts-of-speech-foundations",
    title: "Parts of Speech & Clear Sentence Building",
    classSlug: "jss1",
    subjectSlug: "english-studies",
    term: "First Term",
    weekRange: "Weeks 1 – 3",
    readTimeMinutes: 6,
    difficulty: "Foundational",
    summary:
      "Master the eight parts of speech with clear Nigerian classroom examples so every sentence you write is grammatically accurate.",
    objectives: [
      "Identify nouns, pronouns, verbs, adjectives, and adverbs in a sentence.",
      "Use prepositions, conjunctions, and interjections accurately.",
      "Write simple, complete sentences containing a subject and predicate.",
    ],
    sections: [
      {
        heading: "Core Building Blocks",
        paragraphs: [
          "Every word in English performs a specific job inside a sentence. Understanding these roles makes essay writing, comprehension, and objective grammar questions far easier.",
        ],
        bullets: [
          "Noun: names a person, place, thing, or idea (Ada, Enugu, microscope, honesty).",
          "Pronoun: replaces a noun to avoid repetition (she, it, they, we).",
          "Verb: expresses an action or state of being (calculate, observed, is, remain).",
          "Adjective: describes a noun or pronoun (accurate measurement, green leaf).",
          "Adverb: modifies a verb, adjective, or another adverb (worked carefully, very fast).",
        ],
      },
      {
        heading: "Connecting Words Properly",
        paragraphs: [
          "Prepositions show relationships of position, direction, or time (on the bench, before noon, under the tree). Conjunctions join words or clauses (and, but, because, although). Interjections express sudden feeling (Oh!, Bravo!).",
        ],
        workedExample: {
          prompt: "Identify the noun, verb, adjective, and adverb in: 'The diligent student solved the sum quickly.'",
          steps: [
            "Who performed the action? 'student' (noun) and what did they solve? 'sum' (noun).",
            "Which word describes 'student'? 'diligent' (adjective).",
            "What action happened? 'solved' (verb).",
            "How was it solved? 'quickly' (adverb).",
          ],
          answer: "Nouns: student, sum | Adjective: diligent | Verb: solved | Adverb: quickly.",
        },
      },
    ],
    keyTakeaways: [
      "A word's part of speech depends on how it is used inside the sentence.",
      "Check subject-verb agreement before finalizing any sentence.",
      "Prefer strong, precise verbs and nouns over vague fillers.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },

  // ===================== JSS2 =====================
  {
    slug: "algebraic-expressions-and-simplification",
    title: "Algebraic Expressions & Like Terms",
    classSlug: "jss2",
    subjectSlug: "mathematics",
    term: "First Term",
    weekRange: "Weeks 3 – 4",
    readTimeMinutes: 7,
    difficulty: "Foundational",
    summary:
      "Learn how to translate word problems into algebraic expressions, collect like terms accurately, and expand simple brackets.",
    objectives: [
      "Distinguish between variables, coefficients, and constants.",
      "Simplify algebraic expressions by collecting like terms.",
      "Expand single brackets using the distributive law.",
    ],
    sections: [
      {
        heading: "Like Terms vs Unlike Terms",
        paragraphs: [
          "Algebra uses letters such as x, y, or a to represent unknown numbers. Terms are called like terms only when they contain the exact same variables raised to the exact same powers.",
          "For example, 4x and -7x are like terms and can be combined into -3x. However, 4x and 4x² are unlike terms because their powers differ.",
        ],
      },
      {
        heading: "Expanding Brackets",
        paragraphs: [
          "When a number or letter sits outside a bracket, multiply it by every single term inside the bracket, paying close attention to negative signs.",
        ],
        formula: {
          label: "Distributive Law",
          expression: "a(b + c) = ab + ac",
          note: "Remember: (−) × (−) = (+) and (−) × (+) = (−).",
        },
        workedExample: {
          prompt: "Expand and simplify: 3(2x − 4) − 2(x − 5).",
          steps: [
            "Expand first bracket: 3 × 2x = 6x and 3 × (−4) = −12.",
            "Expand second bracket: −2 × x = −2x and −2 × (−5) = +10.",
            "Combine: 6x − 12 − 2x + 10.",
            "Collect like terms: (6x − 2x) + (−12 + 10).",
          ],
          answer: "4x − 2",
        },
      },
    ],
    keyTakeaways: [
      "Always carry the sign (+ or −) immediately in front of a term when rearranging.",
      "Only like terms can be added or subtracted.",
      "Verify your answer by substituting a simple test number like x = 2.",
    ],
    examTags: ["waec", "neco"],
  },
  {
    slug: "work-energy-and-power",
    title: "Work, Energy & Simple Machines",
    classSlug: "jss2",
    subjectSlug: "basic-science",
    term: "Second Term",
    weekRange: "Weeks 2 – 4",
    readTimeMinutes: 8,
    difficulty: "Intermediate",
    summary:
      "Explore the scientific meaning of work, kinetic and potential energy, power, and how everyday simple machines reduce effort.",
    objectives: [
      "Define work, energy, and power with their correct SI units.",
      "Calculate work done and power in straightforward word problems.",
      "Classify levers, pulleys, inclined planes, and wheel-and-axle devices.",
    ],
    sections: [
      {
        heading: "Scientific Work and Power",
        paragraphs: [
          "In science, work is done only when a force moves an object through a distance in the direction of the force. Pushing against a rigid concrete wall that does not move results in zero scientific work, even if you feel tired.",
          "Power measures how quickly work is done or energy is transferred. Its SI unit is the Watt (W), equal to one Joule per second.",
        ],
        formula: {
          label: "Work & Power Equations",
          expression: "Work (J) = Force (N) × Distance (m)   |   Power (W) = Work (J) ÷ Time (s)",
        },
        workedExample: {
          prompt: "A student lifts a 40 N bag of books through a vertical height of 3 m in 6 seconds. Find the work done and power.",
          steps: [
            "Work = Force × Distance = 40 N × 3 m = 120 J.",
            "Power = Work ÷ Time = 120 J ÷ 6 s = 20 W.",
          ],
          answer: "Work done = 120 J, Power = 20 W.",
        },
      },
      {
        heading: "Kinetic and Potential Energy",
        paragraphs: [
          "Energy is the capacity to do work, measured in Joules (J). Moving objects possess kinetic energy, while objects held above ground or stretched springs store potential energy.",
        ],
        bullets: [
          "Potential energy increases with height and weight (water at the top of a dam).",
          "Kinetic energy increases with mass and speed (a moving bicycle or flowing river).",
          "Energy cannot be created or destroyed — it transforms from one form to another.",
        ],
      },
    ],
    keyTakeaways: [
      "No displacement means zero mechanical work done.",
      "SI units: Force (Newton, N), Work/Energy (Joule, J), Power (Watt, W).",
      "Simple machines make work easier by changing force size or direction.",
    ],
    examTags: ["waec", "neco"],
  },
  {
    slug: "workshop-safety-and-hand-tools",
    title: "Workshop Safety & Basic Hand Tools",
    classSlug: "jss2",
    subjectSlug: "basic-technology",
    term: "First Term",
    weekRange: "Weeks 1 – 2",
    readTimeMinutes: 5,
    difficulty: "Foundational",
    summary:
      "Review essential laboratory and workshop safety habits alongside proper uses and maintenance of measuring, cutting, and holding tools.",
    objectives: [
      "State key personal and environmental workshop safety rules.",
      "Group common workshop tools into measuring, marking, cutting, and holding tools.",
      "Explain why regular tool maintenance prevents accidents.",
    ],
    sections: [
      {
        heading: "Why Safety Comes First",
        paragraphs: [
          "School workshops contain sharp blades, heavy hammers, hot soldering irons, and electrical equipment. Safe habits protect both the learner and classmates while keeping tools accurate for years.",
        ],
        bullets: [
          "Wear fitted clothing, closed shoes, and protective goggles when cutting or grinding.",
          "Never run, play, or distract someone operating a sharp tool.",
          "Keep workbenches tidy and wipe away oil or water spills immediately.",
          "Report damaged plugs, frayed wires, or loose hammer heads to the teacher.",
        ],
      },
      {
        heading: "Categories of Hand Tools",
        paragraphs: [
          "Organising tools by purpose helps you pick the correct instrument for every job instead of misusing a screwdriver as a chisel.",
        ],
        bullets: [
          "Measuring tools: steel rule, measuring tape, vernier calipers.",
          "Marking-out tools: scriber, try square, compass, divider.",
          "Cutting tools: hacksaw, wood chisel, tin snips, jack plane.",
          "Holding tools: bench vice, G-clamp, pliers.",
        ],
      },
    ],
    keyTakeaways: [
      "Always use the right tool for the task and store it cleanly after use.",
      "Sharp tools are safer than blunt tools because they require less forced pressure.",
      "Clean, dry metal tools with a light coat of oil to prevent rusting.",
    ],
    examTags: [],
  },

  // ===================== JSS3 =====================
  {
    slug: "pythagoras-theorem-and-applications",
    title: "Pythagoras' Theorem & Right-Angled Triangles",
    classSlug: "jss3",
    subjectSlug: "mathematics",
    term: "Second Term",
    weekRange: "Weeks 1 – 2",
    readTimeMinutes: 7,
    difficulty: "Intermediate",
    summary:
      "Master the relationship between the sides of a right-angled triangle and solve practical ladder, diagonal, and distance questions.",
    objectives: [
      "Identify the hypotenuse as the longest side opposite the 90° angle.",
      "Find unknown side lengths using Pythagoras' theorem.",
      "Recognise common Pythagorean triples used frequently in BECE and WAEC.",
    ],
    sections: [
      {
        heading: "The Theorem Explained",
        paragraphs: [
          "In any right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two perpendicular sides.",
        ],
        formula: {
          label: "Pythagoras' Theorem",
          expression: "c² = a² + b²   (where c is the hypotenuse)",
          note: "To find a shorter side: a² = c² − b².",
        },
        workedExample: {
          prompt: "A 10 m ladder leans against a vertical wall. Its foot is 6 m from the wall. How high up the wall does it reach?",
          steps: [
            "The wall and ground form a 90° angle; the ladder (10 m) is the hypotenuse c.",
            "h² + 6² = 10²",
            "h² = 100 − 36 = 64",
            "h = √64 = 8 m.",
          ],
          answer: "The ladder reaches 8 m up the wall.",
        },
      },
      {
        heading: "Common Pythagorean Triples",
        paragraphs: [
          "Memorising classic whole-number triples saves time during objective exams and helps spot arithmetic slips immediately.",
        ],
        bullets: [
          "(3, 4, 5) and multiples such as (6, 8, 10) or (9, 12, 15)",
          "(5, 12, 13) and (10, 24, 26)",
          "(8, 15, 17) and (7, 24, 25)",
        ],
      },
    ],
    keyTakeaways: [
      "Pythagoras' theorem applies ONLY to right-angled triangles.",
      "Always square first, add or subtract second, and take the square root last.",
      "Always sketch and label the triangle before substituting numbers.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "light-reflection-and-electricity-basics",
    title: "Reflection of Light & Basic Electric Circuits",
    classSlug: "jss3",
    subjectSlug: "basic-science",
    term: "Second Term",
    weekRange: "Weeks 3 – 5",
    readTimeMinutes: 7,
    difficulty: "Intermediate",
    summary:
      "Prepare for BECE and Senior Secondary Physics by reviewing laws of reflection, plane mirror images, and simple series vs parallel circuits.",
    objectives: [
      "State the two laws of reflection of light.",
      "Describe the properties of an image formed by a plane mirror.",
      "Distinguish between series and parallel bulb connections.",
    ],
    sections: [
      {
        heading: "Laws of Reflection",
        paragraphs: [
          "When a light ray strikes a smooth polished surface such as a plane mirror, it bounces back in a predictable way.",
        ],
        bullets: [
          "First Law: The incident ray, the reflected ray, and the normal at the point of incidence all lie in the same plane.",
          "Second Law: The angle of incidence (i) equals the angle of reflection (r).",
          "Images in a plane mirror are virtual, upright, same size as the object, laterally inverted, and the same distance behind the mirror.",
        ],
      },
      {
        heading: "Simple Electric Circuits",
        paragraphs: [
          "An electric current flows only around a complete closed loop connected to a power source such as a dry cell or battery.",
        ],
        bullets: [
          "Series circuit: components share one single path. If one bulb breaks, all go out.",
          "Parallel circuit: components sit on separate branches. Each gets full battery voltage, and if one fails the others keep glowing.",
          "Always use a switch to open or close the circuit safely.",
        ],
      },
    ],
    keyTakeaways: [
      "Measure angles of incidence and reflection from the normal line, not the mirror surface.",
      "Home lighting uses parallel wiring so appliances operate independently.",
    ],
    examTags: ["waec", "neco"],
  },
  {
    slug: "computer-logic-and-digital-safety",
    title: "Hardware, Software & Digital Citizenship",
    classSlug: "jss3",
    subjectSlug: "computer-studies",
    term: "First Term",
    weekRange: "Weeks 4 – 5",
    readTimeMinutes: 6,
    difficulty: "Foundational",
    summary:
      "Consolidate BECE ICT concepts covering input/output/storage devices, operating systems, spreadsheets, and safe online habits.",
    objectives: [
      "Differentiate between system software and application software.",
      "Classify common computer hardware into input, processing, output, and storage.",
      "Apply strong password and digital safety practices.",
    ],
    sections: [
      {
        heading: "How Computer Systems Work Together",
        paragraphs: [
          "A computer receives raw data through input devices (keyboard, mouse, scanner), processes it inside the Central Processing Unit (CPU), presents useful information via output devices (monitor, printer, speakers), and keeps files in storage (SSD, flash drive, hard disk).",
        ],
        bullets: [
          "System software manages hardware and runs the machine (e.g., Windows, Linux, Android).",
          "Application software performs user tasks (e.g., word processors, spreadsheets, browsers).",
        ],
      },
      {
        heading: "Responsible Digital Citizenship",
        paragraphs: [
          "As students prepare to use online study tools and future CBT platforms, protecting personal information and verifying credible sources is essential.",
        ],
        bullets: [
          "Use long, unique passwords combining letters, numbers, and symbols.",
          "Never share login details or one-time passwords with strangers.",
          "Cross-check academic facts against trusted textbooks and official syllabi.",
        ],
      },
    ],
    keyTakeaways: [
      "RAM is temporary (volatile) memory; SSDs and hard drives provide permanent storage.",
      "Hardware needs software instructions to accomplish any useful task.",
    ],
    examTags: ["waec", "neco"],
  },

  // ===================== SS1 =====================
  {
    slug: "motion-scalars-and-vectors",
    title: "Scalars, Vectors & Equations of Linear Motion",
    classSlug: "ss1",
    subjectSlug: "physics",
    term: "Second Term",
    weekRange: "Weeks 1 – 3",
    readTimeMinutes: 9,
    difficulty: "Intermediate",
    summary:
      "Build rock-solid SS1 Physics foundations by mastering vector quantities, velocity-time graphs, and the four kinematic equations of motion.",
    objectives: [
      "Distinguish clearly between scalar and vector quantities with examples.",
      "Interpret displacement, velocity, and uniform acceleration.",
      "Apply the equations of uniformly accelerated motion accurately.",
    ],
    sections: [
      {
        heading: "Scalars vs Vectors",
        paragraphs: [
          "Scalar quantities have magnitude (size) only — for example distance, speed, mass, temperature, and time. Vector quantities have both magnitude and a specified direction — for example displacement, velocity, force, acceleration, and momentum.",
        ],
      },
      {
        heading: "Equations of Uniformly Accelerated Motion",
        paragraphs: [
          "When an object moves in a straight line with constant acceleration a, five variables link its journey: initial velocity (u), final velocity (v), acceleration (a), time (t), and displacement (s).",
        ],
        formula: {
          label: "Three Core Equations",
          expression: "v = u + at    |    s = ut + ½at²    |    v² = u² + 2as",
          note: "When a body starts from rest, u = 0. When decelerating, a is negative.",
        },
        workedExample: {
          prompt: "A car starts from rest and accelerates uniformly at 4 m/s² for 5 seconds. Calculate its final velocity and total distance covered.",
          steps: [
            "Given: u = 0 m/s, a = 4 m/s², t = 5 s.",
            "v = u + at = 0 + (4 × 5) = 20 m/s.",
            "s = ut + ½at² = 0 + ½(4)(5²) = 2 × 25 = 50 m.",
          ],
          answer: "Final velocity = 20 m/s; Distance covered = 50 m.",
        },
      },
    ],
    keyTakeaways: [
      "Always write down your known variables and SI units before picking an equation.",
      "The area under a velocity-time graph gives displacement; its slope gives acceleration.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "atomic-structure-and-chemical-bonding",
    title: "Atomic Structure, Electronic Configuration & Bonding",
    classSlug: "ss1",
    subjectSlug: "chemistry",
    term: "First Term",
    weekRange: "Weeks 3 – 5",
    readTimeMinutes: 9,
    difficulty: "Intermediate",
    summary:
      "Understand protons, neutrons, electrons, shell configurations for the first 20 elements, and how ionic and covalent bonds form.",
    objectives: [
      "Compute atomic number, mass number, and neutron count for any neutral atom.",
      "Write K-L-M-N shell configurations for elements 1 to 20.",
      "Compare electrovalent (ionic) and covalent bonding properties.",
    ],
    sections: [
      {
        heading: "Subatomic Particles & Isotopes",
        paragraphs: [
          "Atoms consist of a tiny central nucleus containing positively charged protons and neutral neutrons, surrounded by negatively charged electrons moving in energy shells.",
          "The atomic number (Z) equals the number of protons. The mass number (A) equals protons plus neutrons. Isotopes are atoms of the same element with the same atomic number but different mass numbers (for example, Carbon-12 and Carbon-14).",
        ],
        formula: {
          label: "Mass & Neutron Relation",
          expression: "A = Z + N   ⇒   Number of Neutrons (N) = A − Z",
        },
      },
      {
        heading: "Ionic vs Covalent Bonding",
        paragraphs: [
          "Atoms bond to achieve a stable noble-gas outer shell (usually an octet of 8 valence electrons, or a duplet of 2 for hydrogen and helium).",
        ],
        bullets: [
          "Ionic (electrovalent) bonding: transfer of electrons from a metal to a non-metal (e.g., NaCl). High melting points and conduct electricity when molten or dissolved in water.",
          "Covalent bonding: sharing of electron pairs between non-metals (e.g., H₂O, CO₂, CH₄). Usually lower melting points and poor electrical conductors.",
        ],
      },
    ],
    keyTakeaways: [
      "Shell capacities for the first 20 elements follow the 2, 8, 8, 2 pattern.",
      "Valence electrons determine an element's chemical reactivity and group number.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "indices-and-logarithms-essentials",
    title: "Laws of Indices & Introductory Logarithms",
    classSlug: "ss1",
    subjectSlug: "mathematics",
    term: "First Term",
    weekRange: "Weeks 2 – 3",
    readTimeMinutes: 8,
    difficulty: "Intermediate",
    summary:
      "Master the laws of indices, fractional and negative exponents, and the direct link between exponential equations and logarithms.",
    objectives: [
      "Apply multiplication, division, zero, negative, and fractional index laws.",
      "Simplify expressions involving powers without a calculator.",
      "Convert between index form and logarithmic form fluently.",
    ],
    sections: [
      {
        heading: "Essential Laws of Indices",
        paragraphs: [
          "Indices (exponents) offer a compact way to write repeated multiplication and form the foundation of algebra, physics formulas, and population growth models.",
        ],
        formula: {
          label: "Core Index Laws (base a ≠ 0)",
          expression: "a^m × a^n = a^(m+n)   |   a^m ÷ a^n = a^(m−n)   |   (a^m)^n = a^(mn)   |   a^0 = 1   |   a^(−n) = 1/a^n",
        },
        workedExample: {
          prompt: "Evaluate 16^(3/4) ÷ 2^(−1).",
          steps: [
            "Write 16 as 2⁴, so 16^(3/4) = (2⁴)^(3/4) = 2³ = 8.",
            "2^(−1) = 1/2.",
            "8 ÷ (1/2) = 8 × 2 = 16.",
          ],
          answer: "16",
        },
      },
      {
        heading: "Bridge to Logarithms",
        paragraphs: [
          "A logarithm answers the question: 'To what power must we raise the base to obtain this number?' Thus log₁₀(1000) = 3 because 10³ = 1000.",
        ],
      },
    ],
    keyTakeaways: [
      "Index laws for addition/subtraction apply only when bases are identical.",
      "Never confuse a^(−1) with −a: negative indices mean reciprocals, not negative numbers.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },

  // ===================== SS2 =====================
  {
    slug: "gas-laws-and-kinetic-theory",
    title: "Gas Laws & Kinetic Theory of Matter",
    classSlug: "ss2",
    subjectSlug: "chemistry",
    term: "First Term",
    weekRange: "Weeks 2 – 4",
    readTimeMinutes: 9,
    difficulty: "Exam-Ready",
    summary:
      "Connect particle motion to pressure, volume, and Kelvin temperature using Boyle's, Charles', and the General Gas Equation.",
    objectives: [
      "Convert temperatures accurately between Celsius (°C) and Kelvin (K).",
      "State Boyle's Law and Charles' Law mathematically and in words.",
      "Solve numerical problems using the General Gas Equation.",
    ],
    sections: [
      {
        heading: "Kelvin Temperature & Boyle's / Charles' Laws",
        paragraphs: [
          "Gas law calculations must always use absolute temperature in Kelvin: T(K) = θ(°C) + 273. Using degrees Celsius directly is the most common exam mistake in SS2 Chemistry and Physics.",
        ],
        bullets: [
          "Boyle's Law (constant temperature): Pressure is inversely proportional to volume (P₁V₁ = P₂V₂).",
          "Charles' Law (constant pressure): Volume is directly proportional to Kelvin temperature (V₁/T₁ = V₂/T₂).",
        ],
        formula: {
          label: "General Gas Equation",
          expression: "(P₁V₁) / T₁  =  (P₂V₂) / T₂",
          note: "Ensure P₁ & P₂ share identical units, V₁ & V₂ share identical units, and T is in Kelvin.",
        },
        workedExample: {
          prompt: "A gas occupies 400 cm³ at 27 °C and 760 mmHg. What volume will it occupy at 127 °C and 380 mmHg?",
          steps: [
            "Convert temperatures: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.",
            "Rearrange for V₂: V₂ = (P₁V₁T₂) ÷ (P₂T₁).",
            "V₂ = (760 × 400 × 400) ÷ (380 × 300) = (2 × 400 × 400) ÷ 300.",
            "V₂ = 320,000 ÷ 300 ≈ 1,066.7 cm³.",
          ],
          answer: "1,066.7 cm³ (approx. 1.07 dm³).",
        },
      },
    ],
    keyTakeaways: [
      "Always convert °C to Kelvin first before substituting.",
      "Halving pressure doubles volume when temperature is unchanged.",
      "Standard Temperature and Pressure (s.t.p.) means 0 °C (273 K) and 760 mmHg (1 atm).",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "waves-sound-and-optics",
    title: "Properties of Waves & the Wave Equation",
    classSlug: "ss2",
    subjectSlug: "physics",
    term: "Second Term",
    weekRange: "Weeks 2 – 4",
    readTimeMinutes: 8,
    difficulty: "Exam-Ready",
    summary:
      "Learn transverse and longitudinal waves, frequency-wavelength relationships, reflection, refraction, diffraction, and interference.",
    objectives: [
      "Contrast mechanical and electromagnetic waves, plus transverse and longitudinal waves.",
      "Apply v = fλ and T = 1/f cleanly to wave questions.",
      "Explain why sound requires a material medium while light travels through a vacuum.",
    ],
    sections: [
      {
        heading: "Key Wave Terms & Formula",
        paragraphs: [
          "A wave transfers energy from one point to another without permanently transferring matter. Wavelength (λ) is the distance between two consecutive crests (or compressions), while frequency (f) counts complete oscillations per second in Hertz (Hz).",
        ],
        formula: {
          label: "Fundamental Wave Equation",
          expression: "v = f λ     and     f = 1 / T",
          note: "v = velocity (m/s), f = frequency (Hz), λ = wavelength (m), T = period (s).",
        },
        workedExample: {
          prompt: "A sound wave of frequency 660 Hz travels through air at 330 m/s. Find its wavelength.",
          steps: [
            "Rearrange v = fλ to λ = v ÷ f.",
            "λ = 330 m/s ÷ 660 Hz = 0.5 m.",
          ],
          answer: "Wavelength λ = 0.5 m.",
        },
      },
      {
        heading: "Behaviours Shared by All Waves",
        paragraphs: [
          "Water ripples, sound waves, and light waves all undergo reflection (bouncing off a barrier), refraction (bending due to speed change across media), diffraction (spreading around obstacles), and interference (overlapping to reinforce or cancel).",
        ],
      },
    ],
    keyTakeaways: [
      "When a wave enters a denser medium, its speed and wavelength change, but its frequency stays constant.",
      "Sound is longitudinal and mechanical; light is transverse and electromagnetic.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "demand-supply-and-elasticity",
    title: "Demand, Supply & Price Determination",
    classSlug: "ss2",
    subjectSlug: "economics",
    term: "First Term",
    weekRange: "Weeks 1 – 3",
    readTimeMinutes: 7,
    difficulty: "Intermediate",
    summary:
      "Grasp how buyers and sellers determine equilibrium market prices in Nigeria and calculate price elasticity of demand step by step.",
    objectives: [
      "State the laws of demand and supply with real-market examples.",
      "Distinguish between a movement along a demand curve and a shift in demand.",
      "Compute and interpret price elasticity of demand.",
    ],
    sections: [
      {
        heading: "Market Equilibrium",
        paragraphs: [
          "Ceteris paribus (all other factors equal), consumers buy more of a good at lower prices and less at higher prices, while producers supply more at higher prices. The market reaches equilibrium where quantity demanded equals quantity supplied.",
          "A change in the good's own price causes movement along the curve. A change in consumer income, taste, population, or prices of substitutes shifts the entire curve left or right.",
        ],
      },
      {
        heading: "Price Elasticity of Demand (PED)",
        paragraphs: [
          "Elasticity measures how strongly quantity demanded responds to a change in price.",
        ],
        formula: {
          label: "PED Formula",
          expression: "PED = (% Change in Quantity Demanded) ÷ (% Change in Price)",
          note: "If |PED| > 1: elastic. If |PED| < 1: inelastic. If |PED| = 1: unitary.",
        },
        workedExample: {
          prompt: "When the price of a notebook rises from ₦500 to ₦600, weekly demand falls from 100 to 90 units. Compute PED.",
          steps: [
            "% change in price = (100 ÷ 500) × 100% = +20%.",
            "% change in quantity = (−10 ÷ 100) × 100% = −10%.",
            "Magnitude of PED = 10% ÷ 20% = 0.5.",
          ],
          answer: "PED = 0.5 (inelastic demand).",
        },
      },
    ],
    keyTakeaways: [
      "Necessities like staple food tend to have inelastic demand; luxuries tend to be elastic.",
      "Surpluses push prices down toward equilibrium; shortages push prices up.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },

  // ===================== SS3 =====================
  {
    slug: "organic-chemistry-hydrocarbons",
    title: "Organic Chemistry: Alkanes, Alkenes & Functional Groups",
    classSlug: "ss3",
    subjectSlug: "chemistry",
    term: "First Term",
    weekRange: "Weeks 1 – 4",
    readTimeMinutes: 10,
    difficulty: "Exam-Ready",
    summary:
      "Conquer WAEC, NECO, and JAMB organic chemistry by recognising homologous series, general formulas, isomerism, and key chemical tests.",
    objectives: [
      "State the general formulas and suffix endings for alkanes, alkenes, alkynes, and alkanols.",
      "Explain the distinction between saturated and unsaturated hydrocarbons.",
      "Recall the laboratory test that distinguishes alkenes from alkanes.",
    ],
    sections: [
      {
        heading: "Homologous Series Reference",
        paragraphs: [
          "Carbon's ability to catenate (form stable chains and rings) produces millions of organic compounds. A homologous series groups compounds with the same functional group, similar chemical properties, and consecutive members differing by a —CH₂— unit.",
        ],
        bullets: [
          "Alkanes (saturated, single C–C bonds): CₙH₂ₙ₊₂ (methane, ethane, propane).",
          "Alkenes (unsaturated, C=C double bond): CₙH₂ₙ (ethene, propene, butene).",
          "Alkynes (unsaturated, C≡C triple bond): CₙH₂ₙ₋₂ (ethyne, propyne).",
          "Alkanols (—OH hydroxyl group): CₙH₂ₙ₊₁OH (methanol, ethanol).",
        ],
      },
      {
        heading: "Key Exam Reactions & Tests",
        paragraphs: [
          "Examiners frequently test how to tell saturated alkanes apart from unsaturated alkenes or alkynes in practical theory questions.",
        ],
        bullets: [
          "Bromine water test: Alkenes rapidly decolourise reddish-brown bromine water; alkanes do not in the dark.",
          "Potassium permanganate (KMnO₄): Purple acidified KMnO₄ is decolourised by alkenes.",
          "Combustion: Complete combustion yields CO₂ + H₂O; incomplete combustion gives soot and toxic CO.",
          "Esterification: Alkanol + Alkanoic acid (with conc. H₂SO₄ catalyst) produces a sweet-smelling ester + water.",
        ],
      },
    ],
    keyTakeaways: [
      "Alkanes undergo substitution reactions; alkenes undergo addition reactions.",
      "Always number the carbon chain from the end closest to the functional group or double bond.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "mendelian-genetics-and-heredity",
    title: "Mendelian Genetics, Alleles & Blood Groups",
    classSlug: "ss3",
    subjectSlug: "biology",
    term: "Second Term",
    weekRange: "Weeks 1 – 3",
    readTimeMinutes: 9,
    difficulty: "Exam-Ready",
    summary:
      "Master monohybrid crosses, genotype vs phenotype ratios, dominance, and sickle-cell inheritance patterns frequently tested in WAEC & JAMB.",
    objectives: [
      "Define gene, allele, dominant, recessive, homozygous, heterozygous, genotype, and phenotype.",
      "Work out Punnett square ratios for standard monohybrid crosses.",
      "Predict sickle-cell genotype probabilities accurately.",
    ],
    sections: [
      {
        heading: "Core Genetic Terms",
        paragraphs: [
          "Genetics studies how traits pass from parents to offspring through DNA segments called genes. Alternative forms of the same gene are called alleles. Genotype describes the genetic make-up (e.g., Tt), while phenotype describes the observable trait (e.g., tall).",
        ],
      },
      {
        heading: "Worked Monohybrid Cross (Sickle-Cell Inheritance)",
        paragraphs: [
          "Using Punnett squares prevents careless probability errors in WAEC Paper 2 and JAMB UTME questions.",
        ],
        workedExample: {
          prompt: "Two carriers of the sickle-cell trait (both AS) have children. What are the expected genotype ratios and the chance of having an SS child?",
          steps: [
            "Parent gametes: Parent 1 gives A or S; Parent 2 gives A or S.",
            "Combine all 4 pairs: A+A = AA, A+S = AS, S+A = AS, S+S = SS.",
            "Count outcomes: 1 AA : 2 AS : 1 SS.",
          ],
          answer: "Genotype ratio is 1 AA : 2 AS : 1 SS. Probability of an SS child is 1/4 (25%) for each pregnancy.",
        },
      },
    ],
    keyTakeaways: [
      "Heterozygous × Heterozygous cross (Tt × Tt) yields 3:1 phenotype ratio and 1:2:1 genotype ratio.",
      "Probability resets with every pregnancy — having one SS child does not reduce the next pregnancy's 25% probability.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
  {
    slug: "differentiation-and-rates-of-change",
    title: "Introduction to Differentiation & Turning Points",
    classSlug: "ss3",
    subjectSlug: "mathematics",
    term: "First Term",
    weekRange: "Weeks 3 – 5",
    readTimeMinutes: 9,
    difficulty: "Exam-Ready",
    summary:
      "Get exam-ready for calculus questions in WAEC, NECO, and JAMB by mastering the power rule, gradient at a point, and maxima/minima.",
    objectives: [
      "Differentiate polynomial terms using the power rule.",
      "Find the gradient of a curve at a specified x-coordinate.",
      "Determine stationary (turning) points by setting dy/dx = 0.",
    ],
    sections: [
      {
        heading: "The Power Rule",
        paragraphs: [
          "Differentiation calculates the instantaneous rate of change — geometrically, the gradient (slope) of the tangent to a curve at any point x.",
        ],
        formula: {
          label: "Power Rule & Constant Rule",
          expression: "If y = a xⁿ, then dy/dx = n · a xⁿ⁻¹    |    If y = constant, dy/dx = 0",
        },
        workedExample: {
          prompt: "Find the turning point of y = x² − 6x + 5 and state whether it is a minimum or maximum.",
          steps: [
            "Differentiate: dy/dx = 2x − 6.",
            "At a turning point, dy/dx = 0 ⇒ 2x − 6 = 0 ⇒ x = 3.",
            "Find y: y = (3)² − 6(3) + 5 = 9 − 18 + 5 = −4.",
            "Second derivative: d²y/dx² = 2 > 0, so the point is a minimum.",
          ],
          answer: "Minimum turning point at (3, −4).",
        },
      },
    ],
    keyTakeaways: [
      "Always simplify fractions or negative/root powers into xⁿ form before differentiating.",
      "d²y/dx² > 0 confirms a minimum point; d²y/dx² < 0 confirms a maximum point.",
    ],
    examTags: ["waec", "neco", "jamb"],
  },
];
