import { useSessionNote } from '@/hooks/useSessionNote';
import { useSessionStore } from '@/stores/sessionStore';
import { useCurrentSession } from '@/hooks/useCurrentSession';
import { NoteToolbar } from './NoteToolbar';
import { NoteSection } from './NoteSection';
import { NoteActionBar } from './NoteActionBar';
import { EmptyNoteState } from './EmptyNoteState';

export function NoteView() {
  const session = useCurrentSession();
  const note = useSessionNote();
  const updateNote = useSessionStore((state) => state.updateNote);

  const handleSectionChange = (sectionId: string, content: string) => {
    if (!note || !session) return;

    const updatedSections = note.sections.map((section) =>
      section.id === sectionId ? { ...section, content } : section
    );

    updateNote(session.id, updatedSections);
  };

  // Show empty state if note has no sections
  const isEmpty = !note || note.sections.length === 0;

  return (
    <div className="h-full flex flex-col">
      <NoteToolbar templateName={note?.templateName} />

      {isEmpty ? (
        <EmptyNoteState />
      ) : (
        <div className="flex-1 overflow-auto relative">
          <div className="max-w-4xl mx-auto px-6 py-6">
            {note.sections.map((section) => (
              <NoteSection
                key={section.id}
                section={section}
                onChange={handleSectionChange}
              />
            ))}
          </div>
          <NoteActionBar />
        </div>
      )}
    </div>
  );
}

