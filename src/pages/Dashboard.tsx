import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, PlayCircle, History, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import KpiCard from '@/components/shared/KpiCard';
import ChartCard from '@/components/shared/ChartCard';
import StatusChip from '@/components/shared/StatusChip';
import { kpiData, workflowTrendData, delayDistributionData, recoveryRateData, alerts } from '@/data/mockData';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const priorityAlerts = alerts.filter(a => a.severity === 'critical' || a.severity === 'high');

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      {/* Hero header */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Command Center</h1>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium border border-green-200">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                All Systems Operational
              </span>
            </div>
            <p className="text-slate-600 text-sm mt-1 mb-6">Monitor system activity, threat volume, and model performance in one place.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/audit')}
              className="btn-secondary"
            >
              <History className="w-4 h-4" />
              Audit Trail
            </button>
            <button
              onClick={() => navigate('/builder')}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              New Workflow
            </button>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {kpiData.map((kpi, i) => (
          <KpiCard key={kpi.label} {...kpi} index={i} loading={loading} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ChartCard
          title="Workflow Success Trend"
          subtitle="Completed vs Started — Last 7 days"
          type="area"
          data={workflowTrendData}
          index={0}
          loading={loading}
        />
        <ChartCard
          title="Delay Distribution"
          subtitle="By time bracket"
          type="bar"
          data={delayDistributionData}
          index={1}
          loading={loading}
        />
        <ChartCard
          title="Recovery Rate"
          subtitle="Auto vs Manual recovery"
          type="donut"
          data={recoveryRateData}
          index={2}
          loading={loading}
        />
      </div>

      {/* Priority Alerts + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Alerts */}
        <div className="lg:col-span-2 card-standard p-6">
          <div>
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h3 className="text-slate-900 text-sm font-semibold">Priority Alerts</h3>
                <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-semibold">{priorityAlerts.length}</span>
              </div>
              <button
                onClick={() => navigate('/alerts')}
                className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center gap-1 transition-colors"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-3">
              {priorityAlerts.map((alert, i) => (
                <div
                  key={alert.id}
                  onClick={() => navigate('/alerts')}
                  className="flex items-start gap-4 p-4 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all duration-200 cursor-pointer group"
                >
                  <div className={`w-1 h-full min-h-[40px] rounded-full flex-shrink-0 ${alert.severity === 'critical' ? 'bg-red-500' : 'bg-amber-500'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-slate-900 text-sm font-medium">{alert.title}</span>
                      <StatusChip status={alert.severity as any} />
                    </div>
                    <p className="text-slate-600 text-sm line-clamp-1">{alert.rootCause}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-slate-500 text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">{alert.workflowId}</span>
                      <span className="text-slate-500 text-xs">{alert.timestamp}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-transform flex-shrink-0 mt-2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card-standard p-6">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-100">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <h3 className="text-slate-900 text-sm font-semibold">Quick Actions</h3>
            </div>
            <div className="space-y-3">
              {[
                { icon: Plus, label: 'Create Workflow', desc: 'Start a new automated workflow', color: 'blue', route: '/builder' },
                { icon: PlayCircle, label: 'Run Simulation', desc: 'Test onboarding flow end-to-end', color: 'green', route: '/monitor' },
                { icon: History, label: 'View Audit Trail', desc: 'Recent AI actions and decisions', color: 'indigo', route: '/audit' },
              ].map((action, i) => (
                <button
                  key={action.label}
                  onClick={() => navigate(action.route)}
                  className="w-full flex items-center gap-4 p-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all duration-200 text-left group"
                >
                  <div className={`p-2.5 rounded-lg ${
                    action.color === 'blue' ? 'bg-blue-50' :
                    action.color === 'green' ? 'bg-green-50' :
                    'bg-indigo-50'
                  }`}>
                    <action.icon className={`w-4 h-4 ${
                      action.color === 'blue' ? 'text-blue-600' :
                      action.color === 'green' ? 'text-green-600' :
                      'text-indigo-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 text-sm font-medium">{action.label}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{action.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
