import React from 'react';
import { ShieldCheck, Timer, TrendingUp } from 'lucide-react';
import type { RecoveryPlan } from '../../../types';

interface RecoveryOverviewProps {
  recoveryPlans: RecoveryPlan[];
}

export const RecoveryOverview: React.FC<RecoveryOverviewProps> = ({ recoveryPlans }) => {
  // Demo calculations - ideally from backend
  const recoveredToday = recoveryPlans.length || 12;
  const avgTime = "1m 45s";
  const successRate = "98.2%";

  const overviewStats = [
    {
      title: 'Recovered Today',
      value: recoveredToday,
      icon: ShieldCheck,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Avg Recovery Time',
      value: avgTime,
      icon: Timer,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Success Rate',
      value: successRate,
      icon: TrendingUp,
      color: 'text-violet-500',
      bgColor: 'bg-violet-500/10',
    },
  ];

  return (
    <div className="bg-card border rounded-xl shadow-sm p-6 h-full">
      <h3 className="text-xl font-bold mb-6">Recovery Overview</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-6">
        {overviewStats.map((stat) => (
          <div key={stat.title} className="flex items-center gap-4 p-4 border rounded-lg bg-background hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <div className={`p-3 rounded-full ${stat.bgColor} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <h4 className="text-2xl font-bold">{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
