import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, ShieldCheck, Users, Settings, PlaySquare } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';

const adminNavItems = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Incidents', path: '/admin/incidents', icon: AlertTriangle },
  { name: 'Recovery Plans', path: '/admin/recovery-plans', icon: ShieldCheck },
  { name: 'Faculty', path: '/admin/faculty', icon: Users },
  { name: 'Demo Mode', path: '/admin/demo', icon: PlaySquare },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        navItems={adminNavItems} 
        subtitle="Ops Center" 
      />
      
      <div className="flex flex-col min-h-screen md:pl-[250px] transition-all duration-300">
        <TopNav onMenuClick={() => setIsSidebarOpen(true)} roleName="Admin" />
        
        <main className="flex-1 mt-16 p-4 sm:p-6 lg:p-8 animate-in fade-in duration-500">
          <Outlet />
        </main>
      </div>
      
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};
