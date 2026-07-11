import React from 'react';
import type { Incident } from '../../../types';
import { FileText, Clock } from 'lucide-react';

interface IncidentsTableProps {
  incidents: Incident[];
}

export const IncidentsTable: React.FC<IncidentsTableProps> = ({ incidents }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default:
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  return (
    <div className="bg-card border rounded-xl shadow-sm overflow-hidden h-full">
      <div className="p-6 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-bold">Recent Incidents</h3>
        </div>
        <button className="text-sm text-primary hover:underline font-medium">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground bg-muted/50 uppercase border-b">
            <tr>
              <th className="px-6 py-4 font-medium">Incident Type</th>
              <th className="px-6 py-4 font-medium">Faculty ID</th>
              <th className="px-6 py-4 font-medium">Priority</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Created Time</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {incidents.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                  No active incidents.
                </td>
              </tr>
            ) : (
              incidents.map((incident) => (
                <tr key={incident.incident_id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{incident.incident_type}</td>
                  <td className="px-6 py-4 text-muted-foreground">{incident.faculty_id || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getPriorityBadge(incident.priority)}`}>
                      {incident.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">{incident.status}</td>
                  <td className="px-6 py-4 text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {formatDate(incident.created_at)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
