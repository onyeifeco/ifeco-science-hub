export type SchoolLevel = "JSS" | "SSS";

export type ClassSlug = "jss1" | "jss2" | "jss3" | "ss1" | "ss2" | "ss3";

export type SubjectCategory =
  | "Core"
  | "Science"
  | "Technology"
  | "Commercial & Social"
  | "Humanities";

export type ExamSlug = "waec" | "neco" | "jamb";

export interface ClassInfo {
  slug: ClassSlug;
  name: string;
  fullName: string;
  level: SchoolLevel;
  order: number;
  stageLabel: string;
  summary: string;
  keyFocus: string[];
  examMilestone?: string;
}

export interface SubjectInfo {
  slug: string;
  name: string;
  shortName: string;
  category: SubjectCategory;
  levels: SchoolLevel[];
  classes: ClassSlug[];
  description: string;
  keyTopics: string[];
  examRelevance: ExamSlug[];
  isCore?: boolean;
  /**
   * Future extension seam for video lessons, CBT banks, and discussion rooms.
   * Left unused in v1 to keep the bundle lightweight.
   */
  moduleId?: string;
}

export interface StudyNoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formula?: {
    label: string;
    expression: string;
    note?: string;
  };
  workedExample?: {
    prompt: string;
    steps: string[];
    answer: string;
  };
}

export interface StudyNote {
  slug: string;
  title: string;
  classSlug: ClassSlug;
  subjectSlug: string;
  term: "First Term" | "Second Term" | "Third Term";
  weekRange: string;
  readTimeMinutes: number;
  difficulty: "Foundational" | "Intermediate" | "Exam-Ready";
  summary: string;
  objectives: string[];
  sections: StudyNoteSection[];
  keyTakeaways: string[];
  examTags: ExamSlug[];
  /**
   * Future extension seam for attaching video walkthroughs, CBT question sets,
   * or student bookmark progress without altering route structures.
   */
  futureMeta?: {
    cbtBankId?: string;
    videoLessonId?: string;
    discussionTopicId?: string;
  };
}

export interface ExamGuide {
  slug: ExamSlug;
  name: string;
  fullName: string;
  conductingBody: string;
  targetClasses: ClassSlug[];
  summary: string;
  formatHighlights: {
    label: string;
    value: string;
  }[];
  gradingSystem: {
    title: string;
    details: {
      grade: string;
      meaning: string;
    }[];
  };
  recommendedCombinations: {
    track: string;
    subjects: string[];
  }[];
  preparationSteps: {
    title: string;
    description: string;
  }[];
  commonPitfalls: string[];
  featuredNoteSlugs: string[];
}
