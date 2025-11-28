import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, Globe, Tag } from 'lucide-react';
import { useCurrentSession } from '@/hooks/useCurrentSession';
import { useSessionStore } from '@/stores/sessionStore';
import { Input } from '@/components/ui/input';
import { RecordingButton } from './RecordingButton';
import { RecordingStatus } from './RecordingStatus';

export function SessionHeader() {
  const session = useCurrentSession();
  const updateSession = useSessionStore((state) => state.updateSession);
  const [isEditingPatient, setIsEditingPatient] = useState(false);
  const [patientName, setPatientName] = useState(session?.patientName || '');
  const [diagnosis, setDiagnosis] = useState(session?.diagnosis || '');

  if (!session) return null;

  const handlePatientNameBlur = () => {
    if (patientName.trim() && session.id) {
      updateSession(session.id, { patientName: patientName.trim() });
    }
    setIsEditingPatient(false);
  };

  const handleDiagnosisBlur = () => {
    if (session.id) {
      updateSession(session.id, { diagnosis: diagnosis.trim() || undefined });
    }
  };

  const formattedDate = format(new Date(session.scheduledTime), 'EEEE h:mm a');

  return (
    <div className="border-b border-border bg-background">
      <div className="px-6 py-4">
        {/* Patient name and diagnosis */}
        <div className="flex items-center gap-3 mb-3">
          {!session.patientName && !isEditingPatient ? (
            <button
              onClick={() => setIsEditingPatient(true)}
              className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              Add patient details
            </button>
          ) : isEditingPatient ? (
            <Input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              onBlur={handlePatientNameBlur}
              placeholder="Patient name"
              className="max-w-xs"
              autoFocus
            />
          ) : (
            <h1 className="text-base font-semibold">{session.patientName}</h1>
          )}

          {(session.patientName || isEditingPatient) && (
            <Input
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              onBlur={handleDiagnosisBlur}
              placeholder="Add diagnosis"
              className="max-w-xs"
            />
          )}
        </div>

        {/* Metadata row */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Today {formattedDate}</span>
          </div>

          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <select
              value={session.language}
              onChange={(e) =>
                session.id && updateSession(session.id, { language: e.target.value })
              }
              className="bg-transparent text-sm focus:outline-none"
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>

          {session.followUpDays && (
            <div className="flex items-center gap-2 px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-medium">
              <Tag className="h-3 w-3" />
              {session.followUpDays} days
            </div>
          )}

          <div className="ml-auto flex items-center gap-4">
            <RecordingStatus />
            <RecordingButton />
          </div>
        </div>
      </div>
    </div>
  );
}

