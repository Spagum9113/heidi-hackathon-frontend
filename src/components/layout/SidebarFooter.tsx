import { HelpCircle, Command, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FooterLinkProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

function FooterLink({ icon, label, onClick }: FooterLinkProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2 px-4 py-2 text-xs",
        "text-muted-foreground hover:text-foreground",
        "transition-colors"
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function SidebarFooter() {
  return (
    <div className="mt-auto border-t border-border py-2">
      <FooterLink 
        icon={<HelpCircle className="h-3.5 w-3.5" />} 
        label="Help" 
      />
      <FooterLink 
        icon={<Command className="h-3.5 w-3.5" />} 
        label="Shortcuts" 
      />
      <FooterLink 
        icon={<DollarSign className="h-3.5 w-3.5" />} 
        label="Earn $50" 
      />
    </div>
  );
}

