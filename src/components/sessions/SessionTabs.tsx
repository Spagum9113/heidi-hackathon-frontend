import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useUIStore } from '@/stores/uiStore';
import { ContextView } from './ContextView';
import { TranscriptView } from './TranscriptView';
import { NoteView } from '@/components/notes/NoteView';

export function SessionTabs() {
  const activeTab = useUIStore((state) => state.activeTab);
  const setActiveTab = useUIStore((state) => state.setActiveTab);

  return (
    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="flex-1 flex flex-col">
      <div className="border-b border-border px-6">
        <TabsList className="bg-transparent p-0 h-auto">
          <TabsTrigger 
            value="context" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            Context
          </TabsTrigger>
          <TabsTrigger 
            value="transcript"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            Transcript
          </TabsTrigger>
          <TabsTrigger 
            value="note"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            Note
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="context" className="flex-1 m-0 overflow-auto">
        <ContextView />
      </TabsContent>

      <TabsContent value="transcript" className="flex-1 m-0 overflow-auto">
        <TranscriptView />
      </TabsContent>

      <TabsContent value="note" className="flex-1 m-0 overflow-auto">
        <NoteView />
      </TabsContent>
    </Tabs>
  );
}

