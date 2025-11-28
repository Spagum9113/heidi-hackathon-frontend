import { useCurrentSession } from '@/hooks/useCurrentSession';
import { mockTranscripts } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function TranscriptView() {
  const session = useCurrentSession();
  
  const transcriptSegments = session?.transcriptId 
    ? mockTranscripts[session.transcriptId] || []
    : [];

  if (transcriptSegments.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-muted-foreground">
            No transcript available yet. Start recording to generate a transcript.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        {transcriptSegments.map((segment) => (
          <div
            key={segment.id}
            className={cn(
              "flex gap-3 p-4 rounded-lg",
              segment.speaker === 'clinician'
                ? "bg-blue-50 ml-8"
                : "bg-gray-50 mr-8"
            )}
          >
            <div className="flex-shrink-0">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium",
                  segment.speaker === 'clinician'
                    ? "bg-blue-200 text-blue-900"
                    : "bg-gray-300 text-gray-900"
                )}
              >
                {segment.speaker === 'clinician' ? 'Dr' : 'Pt'}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium">
                  {segment.speaker === 'clinician' ? 'Clinician' : 'Patient'}
                </span>
                <span className="text-xs text-muted-foreground">
                  {Math.floor(segment.timestamp / 60)}:{(segment.timestamp % 60).toString().padStart(2, '0')}
                </span>
              </div>
              <p className="text-sm">{segment.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

