import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import Dashboard from '@/pages/Dashboard';
import WorkflowMonitor from '@/pages/WorkflowMonitor';
import WorkflowBuilder from '@/pages/WorkflowBuilder';
import AlertsRecovery from '@/pages/AlertsRecovery';
import AuditTrail from '@/pages/AuditTrail';
import Analytics from '@/pages/Analytics';
import AgentActivity from '@/pages/AgentActivity';
import SettingsPage from '@/pages/Settings';
import Landing from '@/pages/Landing';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Authenticated App Shell */}
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/monitor" element={<WorkflowMonitor />} />
          <Route path="/builder" element={<WorkflowBuilder />} />
          <Route path="/alerts" element={<AlertsRecovery />} />
          <Route path="/audit" element={<AuditTrail />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/agents" element={<AgentActivity />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
