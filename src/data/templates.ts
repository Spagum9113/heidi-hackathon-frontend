import type { NoteTemplate } from '@/types';

export const mockTemplates: NoteTemplate[] = [
  {
    id: 'template-1',
    name: 'Goldilocks',
    description: 'Comprehensive general practice consultation template',
    sections: [
      { title: 'HOPC', placeholder: 'History of Presenting Complaint...' },
      { title: 'Past Medical History', placeholder: 'Previous medical conditions...' },
      { title: 'Medications', placeholder: 'Current medications...' },
      { title: 'Allergies', placeholder: 'Known allergies...' },
      { title: 'Social History', placeholder: 'Occupation, living situation...' },
      { title: 'Examination', placeholder: 'Physical examination findings...' },
      { title: 'Assessment', placeholder: 'Clinical assessment...' },
      { title: 'Plan', placeholder: 'Management plan...' },
    ],
  },
  {
    id: 'template-2',
    name: 'Quick Consult',
    description: 'Brief consultation template',
    sections: [
      { title: 'Presenting Issue', placeholder: 'Main complaint...' },
      { title: 'Assessment', placeholder: 'Clinical findings...' },
      { title: 'Plan', placeholder: 'Treatment plan...' },
    ],
  },
  {
    id: 'template-3',
    name: 'Pediatric Visit',
    description: 'Template for pediatric consultations',
    sections: [
      { title: 'Chief Complaint', placeholder: 'Reason for visit...' },
      { title: 'Growth & Development', placeholder: 'Height, weight, milestones...' },
      { title: 'Examination', placeholder: 'Physical examination...' },
      { title: 'Immunizations', placeholder: 'Vaccination status...' },
      { title: 'Assessment & Plan', placeholder: 'Clinical impression and management...' },
    ],
  },
];

