import { create } from 'zustand';
import type { Session, Note, NoteSection } from '@/types';

interface SessionStore {
  sessions: Session[];
  notes: Record<string, Note>;
  selectedSessionId: string | null;
  
  // Actions
  setSessions: (sessions: Session[]) => void;
  setNotes: (notes: Record<string, Note>) => void;
  selectSession: (id: string) => void;
  updateSession: (id: string, updates: Partial<Session>) => void;
  updateNote: (sessionId: string, sections: NoteSection[]) => void;
  addPrompt: (sessionId: string, prompt: string) => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
  sessions: [],
  notes: {},
  selectedSessionId: null,
  
  setSessions: (sessions) => set({ sessions }),
  
  setNotes: (notes) => set({ notes }),
  
  selectSession: (id) => set({ selectedSessionId: id }),
  
  updateSession: (id, updates) =>
    set((state) => ({
      sessions: state.sessions.map((session) =>
        session.id === id
          ? { ...session, ...updates, updatedAt: new Date().toISOString() }
          : session
      ),
    })),
  
  updateNote: (sessionId, sections) =>
    set((state) => {
      const session = state.sessions.find((s) => s.id === sessionId);
      if (!session?.noteId) return state;
      
      const note = state.notes[session.noteId];
      if (!note) return state;
      
      return {
        notes: {
          ...state.notes,
          [session.noteId]: {
            ...note,
            sections,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    }),
  
  addPrompt: (sessionId, prompt) => {
    // TODO: Store prompts for future use
    console.log('Prompt added for session', sessionId, ':', prompt);
  },
}));

