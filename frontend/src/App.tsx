import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorFallback } from './components/ui/ErrorFallback';
import { Activity } from 'lucide-react';

// Layouts
import { AdminLayout } from './layout/AdminLayout';
import { HodLayout } from './layout/HodLayout';
import { FacultyLayout } from './layout/FacultyLayout';
import { StudentLayout } from './layout/StudentLayout';

// Landing Page
import LandingPage from './pages/LandingPage';

// Lazy loaded pages to optimize bundle size
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Incidents = lazy(() => import('./pages/Incidents'));
const RecoveryPlans = lazy(() => import('./pages/RecoveryPlans'));
const RecoveryPlanDetails = lazy(() => import('./pages/RecoveryPlanDetails'));
const Faculty = lazy(() => import('./pages/Faculty'));
const Settings = lazy(() => import('./pages/Settings'));
const WorkflowVisualization = lazy(() => import('./pages/WorkflowVisualization'));
const DemoMode = lazy(() => import('./pages/DemoMode'));

// New Portal Dashboards
const HodDashboard = lazy(() => import('./pages/HodDashboard'));
const FacultyDashboard = lazy(() => import('./pages/FacultyDashboard'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));

// Placeholder component for unimplemented portal routes
const ComingSoon = () => (
  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground border-2 border-dashed rounded-xl p-8">
    <h3 className="text-xl font-bold mb-2">Coming Soon</h3>
    <p>This module is under development for the hackathon demo.</p>
  </div>
);

// Fallback loader
const PageLoader = () => (
  <div className="w-full h-64 flex flex-col items-center justify-center text-muted-foreground animate-in fade-in">
    <Activity className="w-8 h-8 animate-spin mb-4 text-blue-500" />
    <p>Loading module...</p>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Admin Portal */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
          <Route path="incidents" element={<Suspense fallback={<PageLoader />}><Incidents /></Suspense>} />
          <Route path="recovery-plans" element={<Suspense fallback={<PageLoader />}><RecoveryPlans /></Suspense>} />
          <Route path="recovery-plans/:planId" element={<Suspense fallback={<PageLoader />}><RecoveryPlanDetails /></Suspense>} />
          <Route path="faculty" element={<Suspense fallback={<PageLoader />}><Faculty /></Suspense>} />
          <Route path="settings" element={<Suspense fallback={<PageLoader />}><Settings /></Suspense>} />
          <Route path="workflows/:incidentId" element={<Suspense fallback={<PageLoader />}><WorkflowVisualization /></Suspense>} />
          <Route path="demo" element={<Suspense fallback={<PageLoader />}><DemoMode /></Suspense>} />
        </Route>

        {/* HOD Portal */}
        <Route path="/hod" element={<HodLayout />}>
          <Route index element={<Suspense fallback={<PageLoader />}><HodDashboard /></Suspense>} />
          <Route path="*" element={<ComingSoon />} />
        </Route>

        {/* Faculty Portal */}
        <Route path="/faculty" element={<FacultyLayout />}>
          <Route index element={<Suspense fallback={<PageLoader />}><FacultyDashboard /></Suspense>} />
          <Route path="*" element={<ComingSoon />} />
        </Route>

        {/* Student Portal */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Suspense fallback={<PageLoader />}><StudentDashboard /></Suspense>} />
          <Route path="*" element={<ComingSoon />} />
        </Route>

        <Route path="*" element={<ErrorFallback message="Page not found" />} />
      </Routes>
    </Router>
  );
}

export default App;
