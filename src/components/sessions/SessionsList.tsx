import { useState } from 'react';
import { useSessionStore } from '@/stores/sessionStore';
import { SessionListItem } from './SessionListItem';
import { cn } from '@/lib/utils';

export function SessionsList() {
  const sessions = useSessionStore((state) => state.sessions);
  const selectedSessionId = useSessionStore((state) => state.selectedSessionId);
  const [filter, setFilter] = useState<'upcoming' | 'past'>('upcoming');

  const filteredSessions = sessions.filter((session) => {
    if (filter === 'upcoming') {
      return session.status === 'upcoming' || session.status === 'in-progress';
    }
    return session.status === 'completed';
  });

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <div className="px-4 pt-4 pb-2">
        <h3 className="text-sm font-semibold mb-2">View sessions</h3>
        <div className="flex gap-1 bg-muted p-1 rounded-md">
          <button
            onClick={() => setFilter('upcoming')}
            className={cn(
              "flex-1 px-3 py-1 text-xs rounded-sm transition-colors",
              filter === 'upcoming'
                ? "bg-background shadow-sm font-medium"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Upcoming
          </button>
          <button
            onClick={() => setFilter('past')}
            className={cn(
              "flex-1 px-3 py-1 text-xs rounded-sm transition-colors",
              filter === 'past'
                ? "bg-background shadow-sm font-medium"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Past
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        {filteredSessions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">No sessions</p>
          </div>
        ) : (
          filteredSessions.map((session) => (
            <SessionListItem
              key={session.id}
              session={session}
              isActive={session.id === selectedSessionId}
            />
          ))
        )}
      </div>
    </div>
  );
}

