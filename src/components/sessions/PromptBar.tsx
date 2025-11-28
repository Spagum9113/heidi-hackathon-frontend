import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCurrentSession } from '@/hooks/useCurrentSession';
import { useSessionStore } from '@/stores/sessionStore';

export function PromptBar() {
  const [prompt, setPrompt] = useState('');
  const session = useCurrentSession();
  const addPrompt = useSessionStore((state) => state.addPrompt);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!prompt.trim() || !session) return;

    addPrompt(session.id, prompt);
    setPrompt('');
  };

  return (
    <div className="border-t border-border bg-background p-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white text-xs font-semibold">H</span>
            </div>
          </div>

          <div className="flex-1 relative">
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask Heidi to do anything..."
              className="pr-12 bg-gray-50"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
              disabled={!prompt.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

