import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import type { Session } from '@/types';
import { cn } from '@/lib/utils';
import { Video, UserRound } from 'lucide-react';

interface SessionListItemProps {
  session: Session;
  isActive: boolean;
}

export function SessionListItem({ session, isActive }: SessionListItemProps) {
  const navigate = useNavigate();

  const formattedTime = format(new Date(session.scheduledTime), 'h:mm a');
  const formattedDate = format(new Date(session.scheduledTime), 'MMM d');

  return (
    <button
      onClick={() => navigate(`/sessions/${session.id}`)}
      className={cn(
        "w-full text-left p-3 rounded-md transition-colors mb-1",
        "hover:bg-accent",
        isActive && "bg-accent"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">
            {session.patientName || 'New Session'}
          </p>
          {session.diagnosis && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {session.diagnosis}
            </p>
          )}
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-muted-foreground">
              {formattedDate} • {formattedTime}
            </span>
          </div>
        </div>
        {session.visitMode && (
          <div className="flex-shrink-0">
            {session.visitMode === 'telehealth' ? (
              <Video className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <UserRound className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </div>
        )}
      </div>
    </button>
  );
}

