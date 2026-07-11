import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, FileWarning, Bell, Activity } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';

const hodNavItems = [
  { name: 'Dashboard', path: '/hod', icon: LayoutDashboard },
  { name: 'Timetable', path: '/hod/timetable', icon: Calendar },
  { name: 'Faculty Status', path: '/hod/faculty-status', icon: Users },
  { name: 'Recovery Requests', path: '/hod/recovery-requests', icon: FileWarning },
  { name: 'Department Analytics', path: '/hod/analytics', icon: Activity },
  { name: 'Notifications', path: '/hod/notifications', icon: Bell },
];

export const HodLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        navItems={hodNavItems} 
        subtitle="HOD Portal" 
      />
      
      <div className="flex flex-col min-h-screen md:pl-[250px] transition-all duration-300">
        <TopNav onMenuClick={() => setIsSidebarOpen(true)} roleName="HOD" />
        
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
