import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, Bell, Megaphone, MapPin } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';

const studentNavItems = [
  { name: 'Dashboard', path: '/student', icon: LayoutDashboard },
  { name: "Today's Timetable", path: '/student/timetable', icon: Calendar },
  { name: 'Announcements', path: '/student/announcements', icon: Megaphone },
  { name: 'Room Changes', path: '/student/rooms', icon: MapPin },
  { name: 'Notifications', path: '/student/notifications', icon: Bell },
];

export const StudentLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        navItems={studentNavItems} 
        subtitle="Student Portal" 
      />
      
      <div className="flex flex-col min-h-screen md:pl-[250px] transition-all duration-300">
        <TopNav onMenuClick={() => setIsSidebarOpen(true)} roleName="Student" />
        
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
