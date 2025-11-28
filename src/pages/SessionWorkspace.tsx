import { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { MainPanel } from '@/components/layout/MainPanel';
import { useSessionStore } from '@/stores/sessionStore';
import { useCurrentSession } from '@/hooks/useCurrentSession';
import { SessionHeader } from '@/components/sessions/SessionHeader';
import { SessionTabs } from '@/components/sessions/SessionTabs';
import { PromptBar } from '@/components/sessions/PromptBar';

export function SessionWorkspace() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const sessions = useSessionStore((state) => state.sessions);
  const selectSession = useSessionStore((state) => state.selectSession);
  const currentSession = useCurrentSession();

  useEffect(() => {
    if (sessionId) {
      selectSession(sessionId);
    }
  }, [sessionId, selectSession]);

  // Check if session exists
  const sessionExists = sessions.some((s) => s.id === sessionId);
  
  if (!sessionExists) {
    return <Navigate to="/sessions" replace />;
  }

  if (!currentSession) {
    return (
      <MainPanel>
        <div className="flex items-center justify-center h-full">
          <p>Loading session...</p>
        </div>
      </MainPanel>
    );
  }

  return (
    <MainPanel>
      <div className="h-full flex flex-col">
        <SessionHeader />
        <SessionTabs />
        <PromptBar />
      </div>
    </MainPanel>
  );
}

