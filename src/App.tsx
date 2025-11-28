import { useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { SessionsPage } from '@/pages/SessionsPage';
import { SessionWorkspace } from '@/pages/SessionWorkspace';
import { useSessionStore } from '@/stores/sessionStore';
import { useUserStore } from '@/stores/userStore';
import { mockSessions, mockNotes, mockClinician } from '@/data/mockData';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/sessions" replace />,
      },
      {
        path: 'sessions',
        element: <SessionsPage />,
      },
      {
        path: 'sessions/:sessionId',
        element: <SessionWorkspace />,
      },
    ],
  },
]);

function App() {
  const setSessions = useSessionStore((state) => state.setSessions);
  const setNotes = useSessionStore((state) => state.setNotes);
  const setUser = useUserStore((state) => state.setUser);

  // Initialize stores with mock data on mount
  useEffect(() => {
    setSessions(mockSessions);
    setNotes(mockNotes);
    setUser(mockClinician);
  }, [setSessions, setNotes, setUser]);

  return <RouterProvider router={router} />;
}

export default App;
