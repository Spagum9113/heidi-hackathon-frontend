import { Mic, Pause, Square, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useRecordingControls } from '@/hooks/useRecordingControls';

export function RecordingButton() {
  const { recordingState, startRecording, pauseRecording, stopRecording } =
    useRecordingControls();

  if (recordingState === 'idle') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Mic className="h-4 w-4 mr-2" />
            Transcribe
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={startRecording}>
            <Mic className="h-4 w-4 mr-2" />
            Start transcribing
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Mic className="h-4 w-4 mr-2" />
            Dictating
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Upload className="h-4 w-4 mr-2" />
            Upload session audio
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  if (recordingState === 'transcribing') {
    return (
      <div className="flex gap-2">
        <Button
          onClick={pauseRecording}
          variant="outline"
          size="sm"
        >
          <Pause className="h-4 w-4 mr-2" />
          Pause
        </Button>
        <Button
          onClick={stopRecording}
          variant="destructive"
          size="sm"
        >
          <Square className="h-4 w-4 mr-2" />
          Stop
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Button
        onClick={startRecording}
        className="bg-emerald-600 hover:bg-emerald-700"
        size="sm"
      >
        <Mic className="h-4 w-4 mr-2" />
        Resume
      </Button>
      <Button
        onClick={stopRecording}
        variant="destructive"
        size="sm"
      >
        <Square className="h-4 w-4 mr-2" />
        Stop
      </Button>
    </div>
  );
}

