import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/utils';
import { SidebarHeader } from './SidebarHeader';
import { NewSessionButton } from './NewSessionButton';
import { SessionsList } from '@/components/sessions/SessionsList';
import { SidebarNav } from './SidebarNav';
import { SidebarFooter } from './SidebarFooter';

export function Sidebar() {
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-gray-50 border-r border-border transition-all duration-300 flex flex-col",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
    >
      <SidebarHeader />
      <NewSessionButton />
      <SessionsList />
      <SidebarNav />
      <SidebarFooter />
    </aside>
  );
}

