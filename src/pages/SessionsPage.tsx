import { MainPanel } from '@/components/layout/MainPanel';

export function SessionsPage() {
  return (
    <MainPanel>
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Select a session</h2>
          <p className="text-muted-foreground">
            Choose a session from the sidebar to begin
          </p>
        </div>
      </div>
    </MainPanel>
  );
}

