import React from 'react';
import { NavLink } from 'react-router-dom';
import { DatabaseZap, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
}

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  navItems: NavItem[];
  subtitle?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, navItems, subtitle = "Ops Center" }) => {
  return (
    <aside 
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-[250px] border-r border-slate-800 bg-[#0F172A] flex flex-col h-full shadow-2xl transition-transform duration-300 ease-in-out md:translate-x-0 shrink-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="p-6 flex items-center justify-between border-b border-slate-800/80 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg text-white shadow-sm">
            <DatabaseZap className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-[17px] font-bold tracking-tight bg-gradient-to-r from-blue-100 to-white bg-clip-text text-transparent leading-tight">CampusFlow AI</h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-semibold mt-0.5">{subtitle}</span>
          </div>
        </div>
        <button 
          className="md:hidden text-slate-400 hover:text-white transition-colors p-1"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2 custom-scrollbar">
        <div className="px-3 mb-4 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500">
          Core Modules
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-200 overflow-hidden',
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-md before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              )
            }
          >
            <item.icon className={cn("w-5 h-5 transition-transform duration-200 group-hover:scale-110")} />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800/80 text-xs text-slate-500 text-center font-medium shrink-0">
        CampusFlow AI v1.0.0
      </div>
    </aside>
  );
};
