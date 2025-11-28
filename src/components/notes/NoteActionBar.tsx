import { Copy, Maximize2, History } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NoteActionBar() {
  const handleCopyNote = () => {
    // TODO: Implement copy functionality
    console.log('Copy note');
  };

  return (
    <div className="absolute top-4 right-6 flex flex-col gap-2">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={handleCopyNote}
        title="Copy note"
      >
        <Copy className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        title="Expand all"
      >
        <Maximize2 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        title="Version history"
      >
        <History className="h-4 w-4" />
      </Button>
    </div>
  );
}

