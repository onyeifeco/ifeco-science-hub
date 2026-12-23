import type { Metadata } from "next";
import { StudyNotesBrowser } from "@/components/notes/StudyNotesBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  getAllClasses,
  getAllStudyNotes,
  getAllSubjects,
} from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Study Notes Library",
  description:
    "Browse curriculum-aligned Nigerian secondary school study notes organised by class (JSS1–SS3) and subject, complete with worked examples and key takeaways.",
};

export default function NotesIndexPage() {
  const notes = getAllStudyNotes();
  const classes = getAllClasses();
  const subjects = getAllSubjects();

  return (
    <>
      <PageHeader
        eyebrow="Structured Lesson Library"
        title="Study Notes by Class & Subject"
        description="Read clear explanations, formulas, step-by-step worked examples, and revision takeaways organised from JSS1 through SS3. Every note is print-ready for offline study."
        breadcrumbs={[{ label: "Study Notes" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <StudyNotesBrowser notes={notes} classes={classes} subjects={subjects} />
      </div>
    </>
  );
}
