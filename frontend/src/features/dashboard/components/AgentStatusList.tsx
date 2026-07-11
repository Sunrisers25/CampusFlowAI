import React from 'react';
import { Bot, CheckCircle2, CircleDashed, Clock, XCircle } from 'lucide-react';

interface Agent {
  name: string;
  status: 'Idle' | 'Running' | 'Waiting' | 'Failed';
  role: string;
}

const defaultAgents: Agent[] = [
  { name: 'Coordinator', role: 'Workflow Orchestrator', status: 'Running' },
  { name: 'Schedule', role: 'Conflict Detection', status: 'Idle' },
  { name: 'Faculty', role: 'Replacement Matching', status: 'Idle' },
  { name: 'Resource', role: 'Room Allocation', status: 'Waiting' },
  { name: 'Recovery', role: 'Plan Generation', status: 'Idle' },
  { name: 'Notification', role: 'Stakeholder Comms', status: 'Idle' },
  { name: 'Analytics', role: 'Metrics Logging', status: 'Idle' },
];

export const AgentStatusList: React.FC = () => {
  const getStatusIcon = (status: Agent['status']) => {
    switch (status) {
      case 'Running':
        return <CircleDashed className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'Waiting':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'Failed':
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    }
  };

  const getStatusBadge = (status: Agent['status']) => {
    switch (status) {
      case 'Running':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Waiting':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Failed':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  return (
    <div className="bg-card border rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <Bot className="w-6 h-6 text-primary" />
        <h3 className="text-xl font-bold">AI Agent Status</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {defaultAgents.map((agent) => (
          <div key={agent.name} className="flex items-center justify-between p-4 border rounded-lg bg-background hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
            <div className="flex flex-col">
              <span className="font-semibold">{agent.name} Agent</span>
              <span className="text-xs text-muted-foreground">{agent.role}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2 py-1 rounded-full border ${getStatusBadge(agent.status)}`}>
                {agent.status}
              </span>
              {getStatusIcon(agent.status)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
