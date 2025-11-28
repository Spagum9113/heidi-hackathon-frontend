import type { ReactNode } from 'react';

interface MainPanelProps {
  children: ReactNode;
}

export function MainPanel({ children }: MainPanelProps) {
  return (
    <div className="h-full flex flex-col bg-background">
      {children}
    </div>
  );
}

