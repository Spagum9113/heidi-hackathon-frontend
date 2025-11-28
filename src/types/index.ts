// Core data types for the Heidi Scribe application

export interface ClinicianUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  specialty?: string;
}

export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  mrn?: string; // Medical record number
}

export type SessionStatus = 'upcoming' | 'in-progress' | 'completed';
export type VisitMode = 'telehealth' | 'in-person' | null;
export type RecordingState = 'idle' | 'transcribing' | 'paused';

export interface Session {
  id: string;
  patientId: string | null;
  patientName?: string; // Denormalized for quick display
  diagnosis?: string;
  scheduledTime: string; // ISO date
  status: SessionStatus;
  visitMode: VisitMode;
  language: string; // e.g., "English", "Spanish"
  followUpDays?: number; // e.g., 14
  noteId: string | null;
  transcriptId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface NoteSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface Note {
  id: string;
  sessionId: string;
  templateId: string | null;
  templateName?: string; // e.g., "Goldilocks"
  sections: NoteSection[];
  createdAt: string;
  updatedAt: string;
}

export interface NoteTemplate {
  id: string;
  name: string;
  description?: string;
  sections: Array<{ title: string; placeholder?: string }>;
}

export type SpeakerType = 'clinician' | 'patient';

export interface TranscriptSegment {
  id: string;
  sessionId: string;
  speaker: SpeakerType;
  text: string;
  timestamp: number; // seconds from start
  createdAt: string;
}

export type TabName = 'context' | 'transcript' | 'note';

