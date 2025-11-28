# Quick Start Guide

## Getting Started in 2 Minutes

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the dev server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Navigate to `http://localhost:5173`

## First Steps in the App

### Exploring Sessions

1. **View the sidebar**: See upcoming and past sessions
2. **Click on "Sophie Anderson"** (first completed session): See a fully populated clinical note
3. **Click on "New Session"** button: Opens an empty in-progress session
4. **Switch tabs**: Try Context, Transcript, and Note views

### Testing Features

#### Recording Controls
- Click "Transcribe" button in the header
- Select "Start transcribing" from dropdown
- Watch the timer and audio level animation
- Click "Stop" to end recording

#### Editing Notes
- Go to a session with a populated note (Sophie Anderson)
- Click into any section to edit
- Text auto-saves to the store
- Try the action buttons on the right (Copy, Expand, History)

#### AI Assistant
- Type a prompt in the bottom bar: "Ask Heidi to do anything..."
- Press Enter (currently just logs to console)

#### Patient Management
- Go to an empty session (session-4)
- Click "Add patient details"
- Enter a patient name
- Add a diagnosis tag

### Exploring Mock Data

All data is pre-populated in `src/data/`:

- **Users**: Harmony Harding (current clinician)
- **Patients**: 6 mock patients
- **Sessions**: 7 sessions (3 upcoming, 1 in-progress, 3 completed)
- **Notes**: 3 fully populated notes with clinical content
- **Templates**: Goldilocks, Quick Consult, Pediatric Visit
- **Transcripts**: 2 sample transcripts with speaker labels

### Key Components to Explore

```
src/
├── components/
│   ├── layout/Sidebar.tsx         # Left navigation
│   ├── sessions/SessionHeader.tsx # Patient details & recording
│   ├── sessions/SessionTabs.tsx   # Context/Transcript/Note tabs
│   └── notes/NoteView.tsx         # Clinical note editor
├── stores/
│   ├── sessionStore.ts            # Sessions & notes state
│   ├── uiStore.ts                 # UI state (tabs, recording, etc.)
│   └── userStore.ts               # Current user state
└── pages/
    └── SessionWorkspace.tsx       # Main workspace page
```

## Common Tasks

### Viewing Different Session States

- **Empty session**: Click "New session" button → shows empty state
- **Upcoming session**: Click "Michael Rodriguez" → future appointment
- **Completed with full note**: Click "Sophie Anderson" → detailed clinical note

### Switching Between Views

1. **Context Tab**: Patient history and context (placeholder)
2. **Transcript Tab**: Session transcription (available for some sessions)
3. **Note Tab**: Structured clinical note (main editor)

### Filter Sessions

- In the sidebar, toggle between "Upcoming" and "Past"
- Upcoming shows: in-progress + upcoming sessions
- Past shows: completed sessions

## Build for Production

```bash
npm run build
```

Built files will be in `dist/` directory.

## Troubleshooting

**Port already in use?**
```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9
npm run dev
```

**Build errors?**
- Make sure all dependencies are installed: `npm install`
- Clear build cache: `rm -rf dist node_modules/.vite`
- Reinstall: `rm -rf node_modules package-lock.json && npm install`

**TypeScript errors?**
- Check that all type imports use `import type { ... }`
- Run `npm run build` to see all errors at once

## Next Steps

1. **Customize mock data**: Edit files in `src/data/`
2. **Add new components**: Follow existing patterns in `src/components/`
3. **Connect to backend**: Replace mock data with API calls in stores
4. **Add features**: Recording, AI integration, EMR connections

## Useful Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint (if configured)
```

## Key URLs

- Dev Server: `http://localhost:5173`
- Empty Session: `http://localhost:5173/sessions/session-4`
- Sophie Anderson: `http://localhost:5173/sessions/session-1`
- James Mitchell: `http://localhost:5173/sessions/session-2`

## Tips

- **Hot Module Replacement**: Changes auto-reload in dev mode
- **State Persistence**: All state is in-memory (refresh clears data)
- **Console Logging**: Check browser console for debug messages
- **Responsive**: Best viewed at 1280px+ width

Enjoy exploring the Heidi Scribe clone! 🎉

