import { useSessionStore } from '@/stores/sessionStore';
import { useCurrentSession } from './useCurrentSession';

export function useSessionNote() {
  const session = useCurrentSession();
  const notes = useSessionStore((state) => state.notes);
  
  if (!session?.noteId) return null;
  
  return notes[session.noteId] || null;
}

