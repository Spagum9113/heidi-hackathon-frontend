import { useEffect, useRef } from 'react';
import type { NoteSection as NoteSectionType } from '@/types';

interface NoteSectionProps {
  section: NoteSectionType;
  onChange: (id: string, content: string) => void;
}

export function NoteSection({ section, onChange }: NoteSectionProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [section.content]);

  return (
    <div className="border-b border-border last:border-b-0 py-6">
      <h3 className="text-sm font-semibold mb-3 text-foreground">
        {section.title}
      </h3>
      <textarea
        ref={textareaRef}
        value={section.content}
        onChange={(e) => onChange(section.id, e.target.value)}
        placeholder={`Enter ${section.title.toLowerCase()}...`}
        className="w-full resize-none bg-transparent text-sm leading-relaxed focus:outline-none min-h-[60px]"
        rows={3}
      />
    </div>
  );
}

