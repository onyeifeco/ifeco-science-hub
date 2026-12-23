import { CLASSES } from "@/data/classes";
import { EXAM_GUIDES } from "@/data/exams";
import { STUDY_NOTES } from "@/data/study-notes";
import { SUBJECTS } from "@/data/subjects";
import type { ClassSlug, ExamSlug, StudyNote, SubjectInfo } from "@/types/curriculum";

/**
 * Curriculum query helpers.
 * Keeping all lookups behind this module allows replacing static arrays
 * with a database or API backend later without changing page components.
 */

export function getAllClasses() {
  return CLASSES;
}

export function getClassBySlug(slug: string) {
  return CLASSES.find((c) => c.slug === slug);
}

export function getAllSubjects() {
  return SUBJECTS;
}

export function getSubjectBySlug(slug: string) {
  return SUBJECTS.find((s) => s.slug === slug);
}

export function getSubjectsForClass(classSlug: ClassSlug): SubjectInfo[] {
  return SUBJECTS.filter((subject) => subject.classes.includes(classSlug));
}

export function getAllStudyNotes() {
  return STUDY_NOTES;
}

export function getStudyNotesForClass(classSlug: ClassSlug): StudyNote[] {
  return STUDY_NOTES.filter((note) => note.classSlug === classSlug);
}

export function getStudyNotesForSubject(subjectSlug: string): StudyNote[] {
  return STUDY_NOTES.filter((note) => note.subjectSlug === subjectSlug);
}

export function getStudyNote(
  classSlug: string,
  subjectSlug: string,
  noteSlug: string
): StudyNote | undefined {
  return STUDY_NOTES.find(
    (note) =>
      note.classSlug === classSlug &&
      note.subjectSlug === subjectSlug &&
      note.slug === noteSlug
  );
}

export function getStudyNotesBySlugs(slugs: string[]): StudyNote[] {
  return slugs
    .map((slug) => STUDY_NOTES.find((note) => note.slug === slug))
    .filter((note): note is StudyNote => Boolean(note));
}

export function getStudyNoteHref(note: StudyNote): string {
  return `/notes/${note.classSlug}/${note.subjectSlug}/${note.slug}`;
}

export function getAllExamGuides() {
  return EXAM_GUIDES;
}

export function getExamGuideBySlug(slug: ExamSlug | string) {
  return EXAM_GUIDES.find((exam) => exam.slug === slug);
}

export function getAdjacentNotes(note: StudyNote): {
  previous?: StudyNote;
  next?: StudyNote;
} {
  const index = STUDY_NOTES.findIndex(
    (n) =>
      n.classSlug === note.classSlug &&
      n.subjectSlug === note.subjectSlug &&
      n.slug === note.slug
  );
  if (index === -1) return {};
  return {
    previous: index > 0 ? STUDY_NOTES[index - 1] : undefined,
    next: index < STUDY_NOTES.length - 1 ? STUDY_NOTES[index + 1] : undefined,
  };
}
