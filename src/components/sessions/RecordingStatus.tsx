import { useEffect, useState } from 'react';
import { Timer, Mic } from 'lucide-react';
import { useRecordingControls } from '@/hooks/useRecordingControls';

export function RecordingStatus() {
  const { recordingState } = useRecordingControls();
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (recordingState === 'transcribing') {
      const interval = setInterval(() => {
        setElapsedTime((t) => t + 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (recordingState === 'idle') {
      setElapsedTime(0);
    }
  }, [recordingState]);

  if (recordingState === 'idle') {
    return null;
  }

  const minutes = Math.floor(elapsedTime / 60);
  const seconds = elapsedTime % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Mic className="h-4 w-4" />
        <span className="text-xs">Default - MacBook Pro</span>
      </div>
      <div className="flex items-center gap-2">
        <Timer className="h-4 w-4 text-muted-foreground" />
        <span className="font-mono">{timeString}</span>
      </div>
      {recordingState === 'transcribing' && (
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-emerald-600 rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 12 + 4}px`,
                animationDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

