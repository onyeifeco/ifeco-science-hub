import type { Metadata } from "next";
import { SubjectLibraryClient } from "@/components/subjects/SubjectLibraryClient";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllStudyNotes, getAllSubjects } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Subject Library",
  description:
    "Browse core, science, technology, commercial, and humanities subjects for Nigerian secondary school students from JSS1 to SS3.",
};

export default function SubjectsPage() {
  const subjects = getAllSubjects();
  const notes = getAllStudyNotes();

  const noteCountBySubject: Record<string, number> = {};
  for (const note of notes) {
    noteCountBySubject[note.subjectSlug] =
      (noteCountBySubject[note.subjectSlug] ?? 0) + 1;
  }

  return (
    <>
      <PageHeader
        eyebrow="Nigerian Secondary Curriculum"
        title="Subject Library"
        description="Explore all core, science, technology, commercial, and humanities subjects taught across JSS1–JSS3 and SS1–SS3. Filter by level or topic to find syllabus outlines and study notes."
        breadcrumbs={[{ label: "Subjects" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SubjectLibraryClient
          subjects={subjects}
          noteCountBySubject={noteCountBySubject}
        />
      </div>
    </>
  );
}
