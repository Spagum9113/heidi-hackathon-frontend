# Heidi Scribe Frontend Clone

A frontend-only web application that replicates the Heidi Health Scribe interface. Built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Features

- **Session Management**: View and manage upcoming and past clinical sessions
- **Patient Details**: Add and edit patient information for each session
- **Recording Controls**: Mock transcription, dictation, and audio upload controls
- **Multi-tab Interface**: 
  - Context: Patient history and context
  - Transcript: Session transcription with speaker labels
  - Note: Clinical note editor with structured sections
- **Template System**: Multiple note templates (Goldilocks, Quick Consult, etc.)
- **Real-time UI**: Recording timer, audio level indicators
- **AI Assistant**: Heidi prompt bar for natural language commands

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Project Structure

```
src/
├── components/
│   ├── layout/         # AppLayout, Sidebar, navigation
│   ├── sessions/       # Session list, header, tabs, recording
│   ├── notes/          # Note editor, sections, toolbar
│   └── ui/             # shadcn/ui primitives (Button, Input, etc.)
├── data/               # Mock data (patients, sessions, notes, templates)
├── hooks/              # Custom hooks (useCurrentSession, useSessionNote, etc.)
├── pages/              # Route pages (SessionsPage, SessionWorkspace)
├── stores/             # Zustand stores (session, UI, user)
├── types/              # TypeScript type definitions
└── lib/                # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 20.16.0 or higher
- npm 10.8.1 or higher

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Usage

### Navigating the App

1. **Sidebar**: Browse upcoming and past sessions, create new sessions
2. **Session Workspace**: Click any session to open the full workspace
3. **Add Patient Details**: For new sessions, click "Add patient details" in the header
4. **Recording**: Use the "Transcribe" dropdown to start/stop/pause recording (simulated)
5. **Note Tabs**: Switch between Context, Transcript, and Note views
6. **Editing Notes**: Click into any section to edit the clinical note
7. **Heidi Assistant**: Type commands in the bottom prompt bar

### Mock Data

The app includes pre-populated mock data:

- **Current User**: Harmony Harding (General Practice)
- **Patients**: Sophie Anderson, James Mitchell, Emily Chen, and others
- **Sessions**: Mix of upcoming, in-progress, and completed sessions
- **Notes**: Fully populated clinical notes for completed sessions
- **Templates**: Goldilocks (comprehensive), Quick Consult, Pediatric Visit

### Key Session Examples

- **Session 4** (session-4): Empty in-progress session - shows "Add patient details" state
- **Session 1** (session-1): Sophie Anderson - completed with full clinical note
- **Session 2** (session-2): James Mitchell - diabetes follow-up with quick note
- **Session 3** (session-3): Emily Chen - chest pain with full examination notes

## Development Notes

### State Management

- **Session Store**: Manages sessions, notes, and updates
- **UI Store**: Controls active tab, recording state, sidebar collapse
- **User Store**: Current clinician information

### Future Integration Points

The codebase is structured for easy integration with backend services:

- `useRecordingControls`: Hook for real audio recording integration
- `addPrompt`: Function for AI/LLM API integration
- Mock data structure matches expected API response shapes
- All data updates go through Zustand stores for easy API sync

### Adding New Components

1. Create component in appropriate directory under `src/components/`
2. Import and use shadcn/ui primitives from `@/components/ui/`
3. Use `@/` path alias for clean imports
4. Follow existing patterns for state management

## Design Guidelines

- **Colors**: 
  - Background: Off-white (#FAFAFA)
  - Primary action: Emerald green (#10B981)
  - Accents: Purple (#8B5CF6)
- **Typography**: System font stack, clear hierarchy
- **Spacing**: Generous padding (16-32px)
- **Borders**: Subtle, rounded corners (8-12px)
- **Transitions**: Smooth (200-300ms)

## License

This is a demonstration project created for hackathon purposes.

## Next Steps

To evolve this into a production application:

1. **Authentication**: Add user login/logout with JWT or OAuth
2. **Backend API**: Connect to REST or GraphQL API for real data
3. **Real Recording**: Integrate WebRTC or audio recording library
4. **AI Integration**: Connect Heidi prompt bar to LLM API
5. **EMR Integration**: Add HL7/FHIR connectors
6. **RPA**: Automate data entry into external systems
7. **Testing**: Add Jest + React Testing Library tests
8. **Error Handling**: Add error boundaries and user-friendly error messages
9. **Performance**: Add code splitting, lazy loading, caching
10. **Accessibility**: Full WCAG 2.1 AA compliance
