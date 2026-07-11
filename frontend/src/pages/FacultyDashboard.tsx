import { Calendar, BrainCircuit, Check, X } from 'lucide-react';
import { KPICard } from '../features/dashboard/components/KPICard';

export default function FacultyDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome, Dr. Johnson</h2>
        <p className="text-muted-foreground">Faculty Portal • Department of Computer Science</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <KPICard title="Classes Today" value="3" icon={<Calendar className="w-4 h-4 text-blue-500" />} />
        <KPICard title="Pending Requests" value="1" icon={<BrainCircuit className="w-4 h-4 text-amber-500" />} />
        <KPICard title="Available Leaves" value="12" icon={<Calendar className="w-4 h-4 text-green-500" />} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* AI Action Card */}
        <div className="bg-card border rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10" />
          <div className="p-6 relative z-10 border-b bg-primary/5">
            <div className="flex items-center gap-2 mb-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-primary">AI Reassignment Request</h3>
            </div>
            <p className="text-sm">CampusFlow AI has identified you as the optimal substitute for an absent colleague based on your schedule availability and skill match (96% Confidence).</p>
          </div>
          <div className="p-6">
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between border-b pb-2"><span className="text-muted-foreground">Original Faculty</span><span className="font-medium">Prof. Smith (Sick Leave)</span></div>
              <div className="flex justify-between border-b pb-2"><span className="text-muted-foreground">Course</span><span className="font-medium">CS-301 Data Structures</span></div>
              <div className="flex justify-between border-b pb-2"><span className="text-muted-foreground">Time</span><span className="font-medium">10:00 AM - 11:30 AM</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Room</span><span className="font-medium">Room 402</span></div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <Check className="w-4 h-4" /> Accept
              </button>
              <button className="flex-1 border hover:bg-muted font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <X className="w-4 h-4" /> Decline
              </button>
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Your Schedule Today</h3>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 border rounded-lg bg-background">
              <div className="text-right shrink-0">
                <div className="font-bold">09:00 AM</div>
                <div className="text-xs text-muted-foreground">1 hr 30 min</div>
              </div>
              <div className="w-1 bg-blue-500 rounded-full" />
              <div>
                <div className="font-bold text-blue-500">Database Management</div>
                <div className="text-sm text-muted-foreground">Room 305</div>
              </div>
            </div>
            <div className="flex gap-4 p-4 border rounded-lg bg-primary/5 border-primary/20">
              <div className="text-right shrink-0">
                <div className="font-bold">10:00 AM</div>
                <div className="text-xs text-muted-foreground">1 hr 30 min</div>
              </div>
              <div className="w-1 bg-primary rounded-full" />
              <div>
                <div className="font-bold text-primary flex items-center gap-2">Data Structures <span className="px-2 py-0.5 bg-primary/10 text-[10px] rounded uppercase tracking-wider">AI Assigned</span></div>
                <div className="text-sm text-muted-foreground">Room 402</div>
              </div>
            </div>
            <div className="flex gap-4 p-4 border rounded-lg bg-background">
              <div className="text-right shrink-0">
                <div className="font-bold">02:00 PM</div>
                <div className="text-xs text-muted-foreground">1 hr</div>
              </div>
              <div className="w-1 bg-slate-300 rounded-full" />
              <div>
                <div className="font-bold">Office Hours</div>
                <div className="text-sm text-muted-foreground">Room 101-B</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
