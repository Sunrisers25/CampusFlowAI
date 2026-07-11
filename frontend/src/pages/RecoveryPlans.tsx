import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Loader2, FileText, ChevronRight, User, MapPin } from 'lucide-react';
import { apiClient } from '../services/apiClient';
import type { DashboardData, RecoveryPlan, StandardResponse } from '../types';

const RecoveryPlans: React.FC = () => {
  const [plans, setPlans] = useState<RecoveryPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Navigation
  const navigate = useNavigate();

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<StandardResponse<DashboardData>>('/dashboard/');
      setPlans(response.data.data.recovery_plans || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch recovery plans.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const filteredPlans = plans.filter((plan) => {
    const matchesSearch = 
      plan.plan_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plan.incident_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plan.plan_name && plan.plan_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (plan.reasoning && plan.reasoning.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesStatus = statusFilter === 'All' || plan.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="w-full space-y-6 pb-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Recovery Plans</h2>
          <p className="text-muted-foreground mt-1">Review AI-generated contingency and recovery strategies</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 bg-card p-4 rounded-xl border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search plans by ID, Incident, or Reasoning..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select
              className="pl-9 pr-8 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none transition-shadow"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-card border rounded-xl shadow-sm overflow-hidden h-full">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground border-b text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Plan & Incident ID</th>
                <th className="px-6 py-4 font-medium">Resolution Target</th>
                <th className="px-6 py-4 font-medium">Confidence Score</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                    Loading recovery plans...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-red-500">
                    Failed to load plans: {error}
                  </td>
                </tr>
              ) : filteredPlans.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    <FileText className="w-8 h-8 mx-auto mb-3 opacity-20" />
                    No recovery plans found.
                  </td>
                </tr>
              ) : (
                filteredPlans.map((plan) => (
                  <tr 
                    key={plan.plan_id} 
                    className="hover:bg-muted/50 transition-colors cursor-pointer group"
                    onClick={() => navigate(`/recovery-plans/${plan.plan_id}`)}
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">{plan.plan_name || 'AI Recovery Strategy'}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Plan: {plan.plan_id} • Inc: {plan.incident_id}</div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {plan.replacement_faculty ? (
                        <div className="flex items-center gap-1.5"><User className="w-3.5 h-3.5"/>{plan.replacement_faculty}</div>
                      ) : null}
                      {plan.replacement_room ? (
                        <div className="flex items-center gap-1.5 mt-0.5"><MapPin className="w-3.5 h-3.5"/>{plan.replacement_room}</div>
                      ) : null}
                      {!plan.replacement_faculty && !plan.replacement_room && '-'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[80px] bg-secondary rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              (plan.score || 0) >= 80 ? 'bg-green-500' : (plan.score || 0) >= 50 ? 'bg-orange-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${plan.score || 0}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium">{plan.score || 0}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                        plan.status === 'Approved' ? 'border-green-500/20 bg-green-500/10 text-green-500' :
                        plan.status === 'Rejected' ? 'border-red-500/20 bg-red-500/10 text-red-500' :
                        'border-blue-500/20 bg-blue-500/10 text-blue-500'
                      }`}>
                        {plan.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-muted-foreground group-hover:text-foreground transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecoveryPlans;
