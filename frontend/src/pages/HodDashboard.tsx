import { Users, FileWarning, Activity, Calendar } from 'lucide-react';
import { KPICard } from '../features/dashboard/components/KPICard';

export default function HodDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Department Overview</h2>
        <p className="text-muted-foreground">Computer Science & Engineering Department</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Faculty" value="42" icon={<Users className="w-4 h-4 text-muted-foreground" />} description="Active in department" />
        <KPICard title="Faculty on Leave" value="3" icon={<FileWarning className="w-4 h-4 text-amber-500" />} description="2 Sick, 1 Casual" />
        <KPICard title="Classes Today" value="28" icon={<Calendar className="w-4 h-4 text-blue-500" />} description="All scheduled" />
        <KPICard title="AI Interventions" value="2" icon={<Activity className="w-4 h-4 text-green-500" />} description="Conflicts resolved today" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Recent AI Interventions</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg bg-background">
              <div>
                <p className="font-medium text-sm">Prof. Smith absent (Data Structures)</p>
                <p className="text-xs text-muted-foreground">Covered by Dr. Johnson</p>
              </div>
              <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded">Resolved</span>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg bg-background">
              <div>
                <p className="font-medium text-sm">CS Lab 2 Unavailable</p>
                <p className="text-xs text-muted-foreground">Moved to IT Lab 1</p>
              </div>
              <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded">Resolved</span>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Department Notifications</h3>
          <div className="space-y-4 text-sm">
            <div className="p-3 border-l-4 border-blue-500 bg-background rounded-r-lg">
              <p className="font-medium">Mid-term schedule published</p>
              <p className="text-xs text-muted-foreground mt-1">10 minutes ago</p>
            </div>
            <div className="p-3 border-l-4 border-amber-500 bg-background rounded-r-lg">
              <p className="font-medium">Please review substitute request for Friday</p>
              <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
