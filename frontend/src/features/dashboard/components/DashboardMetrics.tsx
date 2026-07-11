import React from 'react';
import { AlertTriangle, Users, Building, Activity, CalendarDays, Cpu } from 'lucide-react';

interface DashboardMetricsProps {
  activeIncidents: number;
  availableFaculty: number;
  availableRooms: number;
  recoveryPlansCount: number;
  todaysClasses?: number; // fallback to demo
  activeWorkflows?: number; // fallback to demo
}

export const DashboardMetrics: React.FC<DashboardMetricsProps> = ({
  activeIncidents,
  availableFaculty,
  availableRooms,
  recoveryPlansCount,
  todaysClasses = 142,
  activeWorkflows = 1,
}) => {
  const metrics = [
    {
      title: 'Active Incidents',
      value: activeIncidents,
      icon: AlertTriangle,
      trend: '+2 since yesterday',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
    },
    {
      title: 'Available Faculty',
      value: availableFaculty,
      icon: Users,
      trend: 'Currently on standby',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Available Rooms',
      value: availableRooms,
      icon: Building,
      trend: 'Across 3 buildings',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Recovery Plans',
      value: recoveryPlansCount,
      icon: Activity,
      trend: 'Generated automatically',
      color: 'text-violet-500',
      bgColor: 'bg-violet-500/10',
    },
    {
      title: "Today's Classes",
      value: todaysClasses,
      icon: CalendarDays,
      trend: '94% attendance rate',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'AI Workflows Running',
      value: activeWorkflows,
      icon: Cpu,
      trend: 'Agents active',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
      {metrics.map((m) => (
        <div key={m.title} className="bg-card p-6 rounded-xl border shadow-sm flex items-start gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
          <div className={`p-3 rounded-lg ${m.bgColor} ${m.color} transition-colors group-hover:bg-opacity-80`}>
            <m.icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{m.title}</p>
            <h3 className="text-3xl font-bold">{m.value}</h3>
            <p className="text-xs text-muted-foreground mt-1">{m.trend}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
