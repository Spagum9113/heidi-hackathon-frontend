import { 
  CheckSquare, 
  FileText, 
  Users, 
  Settings, 
  Building2 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

function NavItem({ icon, label, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-2.5 text-sm",
        "text-muted-foreground hover:text-foreground hover:bg-accent",
        "transition-colors rounded-md"
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function SidebarNav() {
  return (
    <nav className="px-2 py-4 space-y-1">
      <NavItem 
        icon={<CheckSquare className="h-4 w-4" />} 
        label="Tasks" 
      />
      <NavItem 
        icon={<FileText className="h-4 w-4" />} 
        label="Template library" 
      />
      <NavItem 
        icon={<Users className="h-4 w-4" />} 
        label="Community" 
      />
      <NavItem 
        icon={<Building2 className="h-4 w-4" />} 
        label="Team" 
      />
      <NavItem 
        icon={<Settings className="h-4 w-4" />} 
        label="Settings" 
      />
    </nav>
  );
}

