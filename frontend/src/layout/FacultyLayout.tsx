import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, ClipboardList, Bell, BrainCircuit } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';

const facultyNavItems = [
  { name: 'Dashboard', path: '/faculty', icon: LayoutDashboard },
  { name: "Today's Schedule", path: '/faculty/schedule', icon: Calendar },
  { name: 'AI Requests', path: '/faculty/ai-requests', icon: BrainCircuit },
  { name: 'Leave Requests', path: '/faculty/leave', icon: ClipboardList },
  { name: 'Notifications', path: '/faculty/notifications', icon: Bell },
];

export const FacultyLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        navItems={facultyNavItems} 
        subtitle="Faculty Portal" 
      />
      
      <div className="flex flex-col min-h-screen md:pl-[250px] transition-all duration-300">
        <TopNav onMenuClick={() => setIsSidebarOpen(true)} roleName="Faculty" />
        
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
