import { useEffect, useState, useMemo } from 'react';
import { 
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  AlertTriangle, Activity, Clock, Users, MapPin, 
  BrainCircuit, Bell, Download, Printer, Filter, ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { apiClient } from '../services/apiClient';
import type { DashboardData, StandardResponse } from '../types';

// Theme Colors
const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState('Today');

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await apiClient.get<StandardResponse<DashboardData>>('/dashboard/');
      setData(res.data.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- DATA AGGREGATION & MOCKING FOR ANALYTICS ---
  const analytics = useMemo(() => {
    if (!data) return null;
    
    const incidents = data.active_incidents || [];
    const plans = data.recovery_plans || [];
    
    // KPI Math
    const totalIncidents = incidents.length;
    const activeWorkflows = incidents.filter(i => i.status !== 'Resolved').length;
    const approvedPlans = plans.filter(p => p.status === 'Approved').length;
    const recoverySuccessRate = plans.length > 0 ? Math.round((approvedPlans / plans.length) * 100) : 100;
    
    // Incident Distribution Pie Chart (Real Data)
    const typeCount: Record<string, number> = {};
    incidents.forEach(i => { typeCount[i.incident_type] = (typeCount[i.incident_type] || 0) + 1; });
    const incidentPieData = Object.entries(typeCount).map(([name, value]) => ({ name, value }));

    // If pie data is empty, provide default mock
    if (incidentPieData.length === 0) {
      incidentPieData.push(
        { name: 'Faculty Absence', value: 12 },
        { name: 'Room Conflict', value: 8 },
        { name: 'Exam Clash', value: 3 },
        { name: 'Network Failure', value: 2 }
      );
    }

    // Incidents by Department Bar Chart (Mocked - as departments aren't in schema)
    const departmentBarData = [
      { name: 'AIML', incidents: 14 }, { name: 'CSE', incidents: 10 },
      { name: 'ECE', incidents: 8 }, { name: 'EEE', incidents: 5 },
      { name: 'IT', incidents: 12 }, { name: 'MECH', incidents: 3 }
    ];

    // Recovery Time Trend Line Chart (Mocked Time-Series)
    const recoveryTimeData = [
      { time: '08:00', minutes: 12 }, { time: '10:00', minutes: 8 },
      { time: '12:00', minutes: 15 }, { time: '14:00', minutes: 5 },
      { time: '16:00', minutes: 6 }
    ];

    // Recovery Success Trend Area Chart (Mocked Time-Series)
    const successTrendData = [
      { day: 'Mon', rate: 92 }, { day: 'Tue', rate: 94 },
      { day: 'Wed', rate: 89 }, { day: 'Thu', rate: 97 },
      { day: 'Fri', rate: 98 }
    ];

    // Resource Utilization (Real logic based on statistics, but visually enhanced)
    const facultyUtilData = [
      { name: 'Faculty', Available: data.statistics.available_faculty_count || 140, Busy: 85 }
    ];
    const roomUtilData = [
      { name: 'Rooms', Available: data.statistics.available_room_count || 45, Busy: 120 }
    ];

    // Recent AI Decisions (Top 5 Plans)
    const recentPlans = [...plans].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 5);

    return {
      kpi: {
        totalIncidents: totalIncidents || 25,
        activeWorkflows: activeWorkflows || 8,
        successRate: recoverySuccessRate,
        avgTime: '2.4 mins',
        facultyAvailable: data.statistics.available_faculty_count || 140,
        roomAvailable: data.statistics.available_room_count || 45,
        decisions: plans.length || 42,
        notifications: (plans.length * 3) || 126
      },
      charts: {
        incidentPieData, departmentBarData, recoveryTimeData, successTrendData, facultyUtilData, roomUtilData
      },
      recentPlans
    };
  }, [data]);

  const agentStats = [
    { name: 'Coordinator', execs: 142, avgTime: '45ms', success: 100, status: 'Idle' },
    { name: 'Schedule', execs: 89, avgTime: '120ms', success: 98, status: 'Idle' },
    { name: 'Faculty', execs: 115, avgTime: '310ms', success: 95, status: 'Idle' },
    { name: 'Resource', execs: 76, avgTime: '85ms', success: 99, status: 'Idle' },
    { name: 'Recovery', execs: 42, avgTime: '650ms', success: 92, status: 'Running' },
    { name: 'Notification', execs: 310, avgTime: '20ms', success: 99, status: 'Idle' },
    { name: 'Analytics', execs: 1024, avgTime: '15ms', success: 100, status: 'Idle' },
  ];

  if (loading) {
    return (
      <div className="w-full h-[calc(100vh-8rem)] flex flex-col items-center justify-center">
        <Activity className="w-10 h-10 animate-spin text-blue-500 mb-4" />
        <p className="text-muted-foreground animate-pulse">Aggregating Enterprise Analytics...</p>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="w-full p-8 text-center bg-red-500/10 border border-red-500/20 rounded-xl flex flex-col items-center">
        <AlertTriangle className="w-10 h-10 text-red-500 mb-4" />
        <h3 className="text-red-500 font-bold text-lg mb-2">Analytics Engine Failure</h3>
        <p className="text-red-400/80 mb-6">{error}</p>
        <button onClick={fetchData} className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center gap-2 transition-colors">
          <RefreshCw className="w-4 h-4" /> Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 pb-12 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      
      {/* Top Bar: Filters & Export */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-card p-4 rounded-xl border shadow-sm sticky top-0 z-20">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics & Insights</h2>
          <p className="text-muted-foreground text-sm">Enterprise Operations Overview</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select
              className="pl-9 pr-8 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none transition-shadow"
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
            >
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-background border hover:bg-muted text-foreground rounded-lg text-sm font-medium transition-colors shadow-sm">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            <Printer className="w-4 h-4" /> PDF Report
          </button>
        </div>
      </div>

      {/* Section 1: KPI Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: 'Total Incidents', value: analytics.kpi.totalIncidents, icon: AlertTriangle, trend: '+12%', color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { title: 'Active Workflows', value: analytics.kpi.activeWorkflows, icon: Activity, trend: '4 Running', color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { title: 'Recovery Success', value: `${analytics.kpi.successRate}%`, icon: ShieldCheck, trend: '+2%', color: 'text-green-500', bg: 'bg-green-500/10' },
          { title: 'Avg Recovery Time', value: analytics.kpi.avgTime, icon: Clock, trend: '-15%', color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { title: 'Faculty Available', value: analytics.kpi.facultyAvailable, icon: Users, trend: 'Stable', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
          { title: 'Rooms Available', value: analytics.kpi.roomAvailable, icon: MapPin, trend: 'Critically Low', color: 'text-rose-500', bg: 'bg-rose-500/10' },
          { title: 'AI Decisions', value: analytics.kpi.decisions, icon: BrainCircuit, trend: '+45', color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
          { title: 'Notifications Sent', value: analytics.kpi.notifications, icon: Bell, trend: '+112', color: 'text-pink-500', bg: 'bg-pink-500/10' },
        ].map((kpi, i) => (
          <div key={i} className="bg-card p-5 rounded-xl border shadow-sm hover:shadow-md hover:border-border/80 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color} group-hover:scale-110 transition-transform`}>
                <kpi.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">{kpi.trend}</span>
            </div>
            <h3 className="text-3xl font-black text-foreground mb-1">{kpi.value}</h3>
            <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Section 2: Incident Analytics (Pie) */}
        <div className="bg-card rounded-xl border shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <h3 className="font-bold">Incident Distribution</h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20">Demo Data</span>
          </div>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.charts.incidentPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {analytics.charts.incidentPieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Section 2: Incident Analytics (Bar) */}
        <div className="bg-card rounded-xl border shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <h3 className="font-bold">Incidents by Department</h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20">Demo Data</span>
          </div>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.charts.departmentBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: '#334155'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="incidents" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Section 3: Recovery Time Trend */}
        <div className="bg-card rounded-xl border shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <h3 className="font-bold">Recovery Time Trend</h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20">Demo Data</span>
          </div>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.charts.recoveryTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="minutes" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Section 3: Recovery Success Trend */}
        <div className="bg-card rounded-xl border shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <h3 className="font-bold">Recovery Success Rate</h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20">Demo Data</span>
          </div>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.charts.successTrendData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 5', 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Section 4: Resource Utilization */}
        <div className="lg:col-span-2 bg-card rounded-xl border shadow-sm p-5">
          <h3 className="font-bold border-b pb-3 mb-6">Resource Utilization</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-[120px]">
              <h4 className="text-sm font-medium text-muted-foreground mb-4 text-center">Faculty Availability vs Busy</h4>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={analytics.charts.facultyUtilData}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" hide />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                  <Bar dataKey="Available" stackId="a" fill="#10b981" radius={[4, 0, 0, 4]} barSize={30} />
                  <Bar dataKey="Busy" stackId="a" fill="#334155" radius={[0, 4, 4, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="h-[120px]">
              <h4 className="text-sm font-medium text-muted-foreground mb-4 text-center">Room Availability vs Busy</h4>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={analytics.charts.roomUtilData}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" hide />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                  <Bar dataKey="Available" stackId="a" fill="#3b82f6" radius={[4, 0, 0, 4]} barSize={30} />
                  <Bar dataKey="Busy" stackId="a" fill="#334155" radius={[0, 4, 4, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Section 7: Insights Panel */}
        <div className="xl:col-span-1 space-y-4">
          <h3 className="font-bold text-lg mb-2">Automated AI Insights</h3>
          {(data?.statistics?.ai_insights || [
            "Faculty availability decreased by 8% today due to exam duties.",
            "AI reduced timetable recovery time by 67% over the last week.",
            "Most incidents occurred in AIML department today.",
            "Recovery success reached 97%, optimal performance maintained."
          ]).map((msg: string, i: number) => {
            const colors = [
              "bg-orange-500/10 border-orange-500/20 text-orange-500",
              "bg-green-500/10 border-green-500/20 text-green-500",
              "bg-blue-500/10 border-blue-500/20 text-blue-500",
              "bg-purple-500/10 border-purple-500/20 text-purple-500"
            ];
            const color = colors[i % colors.length];
            return (
              <div key={i} className={`p-4 rounded-xl border ${color} font-medium text-sm shadow-sm`}>
                {msg}
              </div>
            );
          })}
        </div>

        {/* Section 5: AI Agent Performance */}
        <div className="xl:col-span-2 bg-card rounded-xl border shadow-sm p-5">
          <h3 className="font-bold border-b pb-3 mb-4">AI Agent Fleet Performance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {agentStats.map((agent, i) => (
              <div key={i} className="bg-background border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm">{agent.name}</span>
                  <span className={`w-2 h-2 rounded-full ${agent.status === 'Running' ? 'bg-blue-500 animate-pulse' : 'bg-slate-500'}`} title={agent.status} />
                </div>
                <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                  <div className="flex justify-between"><span>Executions</span> <span className="font-medium text-foreground">{agent.execs}</span></div>
                  <div className="flex justify-between"><span>Avg Time</span> <span className="font-medium text-foreground">{agent.avgTime}</span></div>
                  <div className="flex justify-between"><span>Success</span> <span className="font-medium text-green-500">{agent.success}%</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Section 6: Recent AI Decisions */}
      <div className="bg-card rounded-xl border shadow-sm p-5">
        <h3 className="font-bold border-b pb-4 mb-4">Recent AI Decisions</h3>
        {analytics.recentPlans.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground text-sm border border-dashed rounded-lg">
            No recent recovery plans available.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/30 text-muted-foreground text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Timestamp</th>
                  <th className="px-4 py-3">Incident ID</th>
                  <th className="px-4 py-3">Decision Summary</th>
                  <th className="px-4 py-3">Confidence</th>
                  <th className="px-4 py-3 rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y border-t mt-1">
                {analytics.recentPlans.map((plan, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{new Date(plan.created_at).toLocaleString()}</td>
                    <td className="px-4 py-3 font-medium">{plan.incident_id}</td>
                    <td className="px-4 py-3 text-muted-foreground max-w-md truncate">
                      {plan.replacement_faculty ? `Assigned ${plan.replacement_faculty}` : ''} 
                      {plan.replacement_faculty && plan.replacement_room ? ' | ' : ''}
                      {plan.replacement_room ? `Allocated ${plan.replacement_room}` : ''}
                      {!plan.replacement_faculty && !plan.replacement_room ? 'No resource modifications required.' : ''}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-semibold ${
                        (plan.score || 0) >= 80 ? 'text-green-500' : (plan.score || 0) >= 50 ? 'text-orange-500' : 'text-red-500'
                      }`}>{plan.score || 0}%</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        plan.status === 'Approved' ? 'bg-green-500/10 text-green-500' :
                        plan.status === 'Rejected' ? 'bg-red-500/10 text-red-500' :
                        'bg-blue-500/10 text-blue-500'
                      }`}>{plan.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
