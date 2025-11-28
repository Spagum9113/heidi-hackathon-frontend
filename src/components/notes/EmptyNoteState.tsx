import { Mic, Keyboard, Upload } from 'lucide-react';

export function EmptyNoteState() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="max-w-md text-center space-y-6">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">Start this session using the header</h3>
          <p className="text-sm text-muted-foreground">
            Your note will appear here once your session is complete
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
          <p className="text-sm font-medium">Select your visit mode in the dropdown</p>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center gap-2 p-3 rounded-md bg-white border border-border">
              <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Mic className="h-5 w-5 text-emerald-600" />
              </div>
              <span className="text-xs font-medium">Transcribing</span>
            </div>

            <div className="flex flex-col items-center gap-2 p-3 rounded-md bg-white border border-border">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Keyboard className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-xs font-medium">Dictating</span>
            </div>

            <div className="flex flex-col items-center gap-2 p-3 rounded-md bg-white border border-border">
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Upload className="h-5 w-5 text-purple-600" />
              </div>
              <span className="text-xs font-medium">Upload audio</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

