import { Megaphone, MapPin, Clock, AlertCircle } from 'lucide-react';

export default function StudentDashboard() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome, Alex</h2>
        <p className="text-muted-foreground">Student Portal • B.Tech Computer Science (3rd Year)</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Alerts / Announcements */}
        <div className="md:col-span-2 space-y-6">
          
          <div className="bg-amber-500/10 border-l-4 border-amber-500 p-4 rounded-r-xl flex gap-4">
            <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <h3 className="font-bold text-amber-600 dark:text-amber-500">Timetable Update (Urgent)</h3>
              <p className="text-sm mt-1">Prof. Smith is on leave today. **Data Structures (10:00 AM)** has a substitute faculty and room change. Please review your updated timetable.</p>
            </div>
          </div>

          <div className="bg-card border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Megaphone className="w-5 h-5 text-blue-500" /> Recent Announcements</h3>
            <div className="space-y-4">
              <div className="pb-4 border-b">
                <h4 className="font-medium text-sm">Library Hours Extended</h4>
                <p className="text-sm text-muted-foreground mt-1">The main library will remain open until midnight during the mid-term week.</p>
                <div className="text-xs text-muted-foreground mt-2">Posted 2 hours ago</div>
              </div>
              <div>
                <h4 className="font-medium text-sm">HackTheMatrix Registration Open</h4>
                <p className="text-sm text-muted-foreground mt-1">Register your team for the annual hackathon by Friday.</p>
                <div className="text-xs text-muted-foreground mt-2">Posted yesterday</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timetable Widget */}
        <div className="bg-card border rounded-xl p-0 overflow-hidden shadow-sm flex flex-col h-full">
          <div className="p-4 border-b bg-muted/30">
            <h3 className="font-bold flex items-center gap-2"><Clock className="w-5 h-5" /> Today's Timetable</h3>
          </div>
          <div className="p-4 space-y-4 flex-1">
            
            <div className="relative pl-4 border-l-2 border-muted pb-4">
              <div className="absolute w-3 h-3 bg-muted rounded-full -left-[7px] top-1" />
              <div className="text-xs font-bold text-muted-foreground mb-1">09:00 AM - 10:30 AM</div>
              <div className="font-medium">Computer Networks</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> Room 301</div>
            </div>

            <div className="relative pl-4 border-l-2 border-amber-500 pb-4">
              <div className="absolute w-3 h-3 bg-amber-500 rounded-full -left-[7px] top-1 animate-pulse" />
              <div className="text-xs font-bold text-amber-500 mb-1">10:00 AM - 11:30 AM (UPDATED)</div>
              <div className="font-medium">Data Structures</div>
              <div className="text-xs flex items-center gap-1 mt-1 text-primary"><MapPin className="w-3 h-3" /> Room 402 (Changed)</div>
              <div className="text-xs bg-amber-500/10 text-amber-600 px-2 py-1 rounded mt-2 inline-block font-medium">Substitute: Dr. Johnson</div>
            </div>

            <div className="relative pl-4 border-l-2 border-transparent">
              <div className="absolute w-3 h-3 bg-muted rounded-full -left-[7px] top-1" />
              <div className="text-xs font-bold text-muted-foreground mb-1">01:00 PM - 03:00 PM</div>
              <div className="font-medium">Operating Systems Lab</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> CS Lab 1</div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
