import type { TranscriptSegment } from '@/types';

export const mockTranscripts: Record<string, TranscriptSegment[]> = {
  'transcript-1': [
    {
      id: 'seg-1-1',
      sessionId: 'session-1',
      speaker: 'clinician',
      text: 'Good afternoon Sophie, what brings you in today?',
      timestamp: 0,
      createdAt: '2025-11-20T14:00:15Z',
    },
    {
      id: 'seg-1-2',
      sessionId: 'session-1',
      speaker: 'patient',
      text: "Hi Doctor. I've been having these headaches for about three weeks now. They're really persistent and I'm getting worried.",
      timestamp: 5,
      createdAt: '2025-11-20T14:00:20Z',
    },
    {
      id: 'seg-1-3',
      sessionId: 'session-1',
      speaker: 'clinician',
      text: 'I understand. Can you describe the headaches for me? Where do you feel the pain?',
      timestamp: 15,
      createdAt: '2025-11-20T14:00:30Z',
    },
    {
      id: 'seg-1-4',
      sessionId: 'session-1',
      speaker: 'patient',
      text: "It's on both sides of my head, kind of throbbing. It's worse when I wake up in the morning.",
      timestamp: 22,
      createdAt: '2025-11-20T14:00:37Z',
    },
  ],
  'transcript-2': [
    {
      id: 'seg-2-1',
      sessionId: 'session-3',
      speaker: 'clinician',
      text: 'Hello Emily, I see you came in urgently. Tell me what happened.',
      timestamp: 0,
      createdAt: '2025-11-22T16:15:10Z',
    },
    {
      id: 'seg-2-2',
      sessionId: 'session-3',
      speaker: 'patient',
      text: 'I started having this sharp pain in my chest about two hours ago. It hurts more when I breathe deeply.',
      timestamp: 7,
      createdAt: '2025-11-22T16:15:17Z',
    },
    {
      id: 'seg-2-3',
      sessionId: 'session-3',
      speaker: 'clinician',
      text: 'Okay. Is the pain in the center of your chest or more to one side?',
      timestamp: 18,
      createdAt: '2025-11-22T16:15:28Z',
    },
    {
      id: 'seg-2-4',
      sessionId: 'session-3',
      speaker: 'patient',
      text: "It's on the left side. No pain going down my arm or anything like that.",
      timestamp: 24,
      createdAt: '2025-11-22T16:15:34Z',
    },
  ],
};

