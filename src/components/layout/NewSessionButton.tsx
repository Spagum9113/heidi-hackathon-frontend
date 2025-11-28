import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useSessionStore } from '@/stores/sessionStore';

export function NewSessionButton() {
  const navigate = useNavigate();
  const sessions = useSessionStore((state) => state.sessions);

  const handleNewSession = () => {
    // Find an in-progress session with no patient
    const emptySession = sessions.find(
      (s) => s.status === 'in-progress' && !s.patientId
    );

    if (emptySession) {
      navigate(`/sessions/${emptySession.id}`);
    } else {
      // In a real app, we'd create a new session here
      console.log('Create new session');
    }
  };

  return (
    <div className="px-4 py-3">
      <Button 
        onClick={handleNewSession} 
        className="w-full"
        size="sm"
      >
        <Plus className="h-4 w-4 mr-2" />
        New session
      </Button>
    </div>
  );
}

