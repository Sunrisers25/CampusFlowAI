import { useNavigate } from 'react-router-dom';
import { DatabaseZap, ShieldCheck, UserCog, GraduationCap, Users } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const roles = [
    {
      title: 'Administrator',
      description: 'Full system access. Manage incidents, workflows, and global university resources.',
      icon: ShieldCheck,
      path: '/admin',
      color: 'bg-blue-500',
    },
    {
      title: 'HOD',
      description: 'Head of Department portal. View department analytics, faculty availability, and timetable disruptions.',
      icon: UserCog,
      path: '/hod',
      color: 'bg-indigo-500',
    },
    {
      title: 'Faculty',
      description: 'View daily schedule, accept AI replacement requests, and manage leave.',
      icon: Users,
      path: '/faculty',
      color: 'bg-emerald-500',
    },
    {
      title: 'Student',
      description: 'View updated timetables, room changes, and campus announcements in real-time.',
      icon: GraduationCap,
      path: '/student',
      color: 'bg-amber-500',
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />
      
      <div className="max-w-5xl w-full space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
        
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl shadow-blue-500/20 mb-4">
            <DatabaseZap className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white">
            CampusFlow <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl mx-auto">
            AI Powered Autonomous Campus Operations Platform
          </p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {roles.map((role) => (
            <div 
              key={role.title}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl group flex flex-col"
            >
              <div className={`${role.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <role.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{role.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
                {role.description}
              </p>
              <button 
                onClick={() => navigate(role.path)}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all ${role.color} hover:brightness-110 shadow-lg`}
              >
                Enter Portal
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center text-slate-500 text-sm pt-12">
          HackTheMatrix 2026 • Demo Environment
        </div>
      </div>
    </div>
  );
}
