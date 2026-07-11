import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, FileText, AlertCircle, Clock, CheckCircle, 
  User, MapPin, Users, BookOpen, BrainCircuit, Activity 
} from 'lucide-react';
import { apiClient } from '../services/apiClient';
import type { DashboardData, RecoveryPlan, Incident, StandardResponse } from '../types';

export default function RecoveryPlanDetails() {
  const { planId } = useParams();
  const navigate = useNavigate();

  const [plan, setPlan] = useState<RecoveryPlan | null>(null);
  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get<StandardResponse<DashboardData>>('/dashboard/');
        const allPlans = response.data.data.recovery_plans || [];
        const allIncidents = response.data.data.active_incidents || [];
        
        const foundPlan = allPlans.find(p => p.plan_id === planId);
        if (!foundPlan) {
          throw new Error('Recovery plan not found.');
        }

        const foundIncident = allIncidents.find(i => i.incident_id === foundPlan.incident_id);
        
        setPlan(foundPlan);
        if (foundIncident) setIncident(foundIncident);
      } catch (err: any) {
        setError(err.message || 'Failed to load details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [planId]);

  if (loading) {
    return (
      <div className="w-full h-64 flex flex-col items-center justify-center text-muted-foreground animate-in fade-in">
        <Activity className="w-8 h-8 animate-spin mb-4 text-blue-500" />
        <p>Loading AI Recovery Report...</p>
      </div>
    );
  }

  if (error || !plan) {
    return (
      <div className="w-full p-8 text-center bg-red-500/10 border border-red-500/20 rounded-xl">
        <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
        <h3 className="text-red-500 font-bold text-lg">{error || 'Plan not found'}</h3>
        <button onClick={() => navigate('/recovery-plans')} className="mt-4 text-sm text-red-400 hover:underline">
          Return to Recovery Plans
        </button>
      </div>
    );
  }

  // Mocked details based on PRD requirements since backend schema lacks them
  const estimatedRecoveryTime = '15 mins';
  const affectedClasses = 'CS-301 (Data Structures)';
  const affectedStudents = '65';

  const recoveryActions = [
    { label: 'Identify Faculty Conflict', completed: true },
    { label: `Select Replacement: ${plan.replacement_faculty || 'N/A'}`, completed: true },
    { label: `Verify Room: ${plan.replacement_room || 'No Change'}`, completed: true },
    { label: 'Update Master Timetable', completed: plan.status === 'Approved' },
    { label: 'Dispatch Notifications', completed: plan.status === 'Approved' }
  ];

  const workflowSteps = [
    { label: 'Coordinator', time: '0ms' },
    { label: 'Schedule Agent', time: '120ms' },
    { label: 'Faculty Agent', time: '340ms' },
    { label: 'Resource Agent', time: '410ms' },
    { label: 'Recovery Agent', time: '890ms' },
    { label: 'Notification Agent', time: '910ms' },
    { label: 'Analytics Agent', time: '950ms' },
  ];

  return (
    <div className="w-full space-y-6 pb-12 animate-in fade-in duration-500 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="flex items-center justify-between bg-card p-4 rounded-xl border shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/recovery-plans')} className="p-2 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <div>
            <h2 className="text-xl font-bold tracking-tight">AI Recovery Report</h2>
            <div className="text-sm text-muted-foreground mt-0.5">Plan ID: {plan.plan_id}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${
            plan.status === 'Approved' ? 'border-green-500/20 bg-green-500/10 text-green-500' :
            plan.status === 'Rejected' ? 'border-red-500/20 bg-red-500/10 text-red-500' :
            'border-blue-500/20 bg-blue-500/10 text-blue-500'
          }`}>
            {plan.status === 'Approved' ? 'Recovered' : plan.status === 'Pending' ? 'Running' : plan.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Summary & Workflow */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Section 1: Incident Summary */}
          <div className="bg-card rounded-xl border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border/50">
              <div className="p-2 bg-rose-500/10 text-rose-500 rounded-lg"><AlertCircle className="w-5 h-5" /></div>
              <h3 className="font-bold text-lg">Incident Summary</h3>
            </div>
            {incident ? (
              <div className="space-y-4 text-sm">
                <div><span className="text-muted-foreground block text-xs uppercase mb-1">Incident ID</span> <span className="font-medium text-foreground">{incident.incident_id}</span></div>
                <div><span className="text-muted-foreground block text-xs uppercase mb-1">Type</span> <span className="font-medium text-foreground">{incident.incident_type}</span></div>
                <div>
                  <span className="text-muted-foreground block text-xs uppercase mb-1">Priority</span>
                  <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                    incident.priority === 'CRITICAL' ? 'bg-red-500/10 text-red-500' :
                    incident.priority === 'HIGH' ? 'bg-orange-500/10 text-orange-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>{incident.priority}</span>
                </div>
                <div><span className="text-muted-foreground block text-xs uppercase mb-1">Reported Faculty</span> <span className="font-medium text-foreground">{incident.faculty_id || 'N/A'}</span></div>
                <div><span className="text-muted-foreground block text-xs uppercase mb-1">Location</span> <span className="font-medium text-foreground">{incident.room_id || 'N/A'}</span></div>
                <div><span className="text-muted-foreground block text-xs uppercase mb-1">Time</span> <span className="font-medium text-foreground">{new Date(incident.created_at).toLocaleString()}</span></div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">Incident details unavailable in current context.</p>
            )}
          </div>

          {/* Section 5: Workflow Timeline */}
          <div className="bg-card rounded-xl border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border/50">
              <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg"><Activity className="w-5 h-5" /></div>
              <h3 className="font-bold text-lg">Workflow Timeline</h3>
            </div>
            <div className="space-y-4">
              {workflowSteps.map((step, idx) => (
                <div key={idx} className="flex gap-4 relative">
                  {idx !== workflowSteps.length - 1 && <div className="absolute left-2.5 top-6 w-[2px] h-full bg-border/50 -z-10" />}
                  <div className="mt-0.5 z-10 bg-card">
                    <CheckCircle className="w-5 h-5 text-blue-500 bg-card" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{step.label}</div>
                    <div className="text-xs text-muted-foreground font-mono">{step.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: AI Insights & Actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section 2: AI Recommendation */}
          <div className="bg-card rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 text-primary rounded-lg"><BrainCircuit className="w-5 h-5" /></div>
                <h3 className="font-bold text-lg">AI Recommendation</h3>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20">Demo Data</span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="bg-background border rounded-lg p-4 space-y-2">
                <span className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><User className="w-3.5 h-3.5"/> Suggested Faculty</span>
                <div className="font-semibold text-lg">{plan.replacement_faculty || 'None Required'}</div>
              </div>
              <div className="bg-background border rounded-lg p-4 space-y-2">
                <span className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5"/> Suggested Room</span>
                <div className="font-semibold text-lg">{plan.replacement_room || 'None Required'}</div>
              </div>
              <div className="bg-background border rounded-lg p-4 space-y-2">
                <span className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> Est. Recovery</span>
                <div className="font-semibold text-lg">{estimatedRecoveryTime}</div>
              </div>
              <div className="bg-background border rounded-lg p-4 space-y-2">
                <span className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5"/> Affected Classes</span>
                <div className="font-semibold">{affectedClasses}</div>
              </div>
              <div className="bg-background border rounded-lg p-4 space-y-2">
                <span className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><Users className="w-3.5 h-3.5"/> Affected Students</span>
                <div className="font-semibold">{affectedStudents}</div>
              </div>
              <div className="bg-background border rounded-lg p-4 space-y-2 flex flex-col justify-center items-center bg-green-500/5 border-green-500/20">
                <span className="text-xs text-green-500 uppercase font-semibold mb-1">Confidence Score</span>
                <div className="text-3xl font-black text-green-500">{plan.score || 0}%</div>
              </div>
            </div>
          </div>

          {/* Section 4: AI Decision Explanation */}
          <div className="bg-card rounded-xl border shadow-sm p-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border/50">
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg"><FileText className="w-5 h-5" /></div>
              <h3 className="font-bold text-lg">AI Decision Explanation</h3>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground">
              <p className="whitespace-pre-wrap leading-relaxed">{plan.reasoning || "The AI generated this plan based on contextual optimization of available resources, prioritizing minimal disruption to the student timetable while adhering to faculty workload constraints."}</p>
            </div>
          </div>

          {/* Section 3: Recovery Actions */}
          <div className="bg-card rounded-xl border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border/50">
              <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg"><Activity className="w-5 h-5" /></div>
              <h3 className="font-bold text-lg">Recovery Actions</h3>
            </div>
            <div className="space-y-3">
              {recoveryActions.map((action, idx) => (
                <div key={idx} className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${action.completed ? 'bg-green-500/5 border-green-500/20' : 'bg-background border-border'}`}>
                  <div className={`p-1 rounded-full ${action.completed ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'}`}>
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className={`text-sm font-medium ${action.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {action.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
