import { useSessionStore } from '@/stores/sessionStore';

export function useCurrentSession() {
  const sessions = useSessionStore((state) => state.sessions);
  const selectedSessionId = useSessionStore((state) => state.selectedSessionId);
  
  return sessions.find((s) => s.id === selectedSessionId) || null;
}

