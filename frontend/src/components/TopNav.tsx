import React from 'react';
import { User, Bell, Menu } from 'lucide-react';

interface TopNavProps {
  onMenuClick: () => void;
  roleName?: string;
}

export const TopNav: React.FC<TopNavProps> = ({ onMenuClick, roleName = "Admin" }) => {
  return (
    <header className="fixed top-0 right-0 z-40 h-16 border-b bg-card w-full md:w-[calc(100%-250px)] flex items-center justify-between px-4 sm:px-6 transition-all duration-300">
      <div className="flex items-center gap-4">
        <button 
          className="md:hidden p-2 text-muted-foreground hover:bg-muted rounded-md transition-colors"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </button>
        {roleName !== "Admin" && (
          <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20">
            Demo Environment
          </span>
        )}
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        <button className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground shrink-0">
            <User className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium hidden sm:inline-block">{roleName}</span>
        </div>
      </div>
    </header>
  );
};
