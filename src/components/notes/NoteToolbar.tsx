import { MoreHorizontal, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockTemplates } from '@/data/mockData';

interface NoteToolbarProps {
  templateName?: string;
}

export function NoteToolbar({ templateName }: NoteToolbarProps) {
  return (
    <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-2" />
            Select a template
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {mockTemplates.map((template) => (
            <DropdownMenuItem key={template.id}>
              {template.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {templateName && (
        <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-medium">
          {templateName}
        </div>
      )}

      <div className="ml-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Export note</DropdownMenuItem>
            <DropdownMenuItem>Print</DropdownMenuItem>
            <DropdownMenuItem>Share</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

