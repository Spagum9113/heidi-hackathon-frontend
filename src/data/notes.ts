import type { Note } from '@/types';

export const mockNotes: Record<string, Note> = {
  'note-1': {
    id: 'note-1',
    sessionId: 'session-1',
    templateId: 'template-1',
    templateName: 'Goldilocks',
    sections: [
      {
        id: 'section-1-1',
        title: 'HOPC',
        content: 'Patient presents with persistent headaches over the past 3 weeks. Describes pain as throbbing, bilateral, worse in the morning. No visual disturbances, nausea, or vomiting. Has been taking paracetamol with minimal relief.',
        order: 1,
      },
      {
        id: 'section-1-2',
        title: 'Past Medical History',
        content: 'Hypertension (diagnosed 2015)\nMigraine (occasional, well-controlled)\nNo previous hospitalizations',
        order: 2,
      },
      {
        id: 'section-1-3',
        title: 'Medications',
        content: 'Ramipril 5mg daily\nParacetamol 500mg PRN',
        order: 3,
      },
      {
        id: 'section-1-4',
        title: 'Allergies',
        content: 'NKDA (No Known Drug Allergies)',
        order: 4,
      },
      {
        id: 'section-1-5',
        title: 'Social History',
        content: 'Non-smoker, occasional alcohol use (1-2 glasses wine per week)\nWorks as primary school teacher\nLives with partner and two children',
        order: 5,
      },
      {
        id: 'section-1-6',
        title: 'Examination',
        content: 'BP: 138/85 mmHg\nHR: 76 bpm regular\nNeuro exam: Cranial nerves intact, no focal neurological signs\nFundoscopy: Normal',
        order: 6,
      },
      {
        id: 'section-1-7',
        title: 'Assessment',
        content: 'Tension-type headache, likely related to work stress\nBlood pressure slightly elevated, monitor',
        order: 7,
      },
      {
        id: 'section-1-8',
        title: 'Plan',
        content: '1. Headache diary for 2 weeks\n2. Stress management techniques discussed\n3. Consider prophylaxis if headaches persist\n4. BP check in 2 weeks\n5. Safety net advice provided',
        order: 8,
      },
    ],
    createdAt: '2025-11-20T14:00:00Z',
    updatedAt: '2025-11-20T14:45:00Z',
  },
  'note-2': {
    id: 'note-2',
    sessionId: 'session-2',
    templateId: 'template-2',
    templateName: 'Quick Consult',
    sections: [
      {
        id: 'section-2-1',
        title: 'Presenting Issue',
        content: 'Follow-up for type 2 diabetes management. Recent HbA1c 7.2%',
        order: 1,
      },
      {
        id: 'section-2-2',
        title: 'Assessment',
        content: 'Diabetes reasonably well controlled. Blood glucose logs show good compliance with current regimen.',
        order: 2,
      },
      {
        id: 'section-2-3',
        title: 'Plan',
        content: 'Continue current medications\nRepeat HbA1c in 3 months\nDietitian referral arranged',
        order: 3,
      },
    ],
    createdAt: '2025-11-21T10:30:00Z',
    updatedAt: '2025-11-21T10:50:00Z',
  },
  'note-3': {
    id: 'note-3',
    sessionId: 'session-3',
    templateId: 'template-1',
    templateName: 'Goldilocks',
    sections: [
      {
        id: 'section-3-1',
        title: 'HOPC',
        content: 'Presenting with acute onset chest pain, started 2 hours ago. Sharp, left-sided, worse on deep inspiration. No radiation. No shortness of breath.',
        order: 1,
      },
      {
        id: 'section-3-2',
        title: 'Past Medical History',
        content: 'Asthma (well-controlled)\nNo cardiac history',
        order: 2,
      },
      {
        id: 'section-3-3',
        title: 'Medications',
        content: 'Salbutamol inhaler PRN\nBudesonide/formoterol 200/6 BD',
        order: 3,
      },
      {
        id: 'section-3-4',
        title: 'Allergies',
        content: 'Penicillin - rash',
        order: 4,
      },
      {
        id: 'section-3-5',
        title: 'Social History',
        content: 'Non-smoker, no alcohol\nSoftware developer, works from home',
        order: 5,
      },
      {
        id: 'section-3-6',
        title: 'Examination',
        content: 'Vitals stable: BP 125/78, HR 82, RR 16, SpO2 98% on air\nChest: Clear breath sounds bilaterally, no added sounds\nCardiac: Normal heart sounds, no murmurs\nMusculoskeletal: Tenderness over left 5th costochondral junction',
        order: 6,
      },
      {
        id: 'section-3-7',
        title: 'Assessment',
        content: 'Costochondritis - musculoskeletal chest pain\nLow risk for cardiac cause',
        order: 7,
      },
      {
        id: 'section-3-8',
        title: 'Plan',
        content: 'Ibuprofen 400mg TDS for 5-7 days\nReassurance provided\nRed flags discussed - return if pain pattern changes\nFollow-up PRN',
        order: 8,
      },
    ],
    createdAt: '2025-11-22T16:15:00Z',
    updatedAt: '2025-11-22T16:40:00Z',
  },
  'note-4': {
    id: 'note-4',
    sessionId: 'session-4',
    templateId: 'template-1',
    templateName: 'Goldilocks',
    sections: [],
    createdAt: '2025-11-28T08:00:00Z',
    updatedAt: '2025-11-28T08:00:00Z',
  },
};

