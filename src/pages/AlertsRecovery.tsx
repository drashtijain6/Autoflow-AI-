import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle, ShieldAlert, CheckCircle2, Clock,
  ArrowRight, X, ChevronRight, AlertCircle, Zap, UserCheck, Mail, RotateCcw
} from 'lucide-react';
import StatusChip from '@/components/shared/StatusChip';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { cn } from '@/lib/utils';
import { useCountUp } from '@/hooks/useAnimations';
import { AlertItem } from '@/types';

const recoveryStepsData = [
  { label: 'Auto action started', icon: Zap, done: true },
  { label: 'Reminder sent', icon: Mail, done: true },
  { label: 'Escalation sent', icon: ArrowRight, done: true },
  { label: 'Reassignment completed', icon: UserCheck, done: false },
  { label: 'Awaiting confirmation', icon: CheckCircle2, done: false },
];

function OverviewCard({ label, value, icon: Icon, color, index }: any) {
  const animated = useCountUp(value, 1200);
  return (
    <div className="card-standard p-4">
      <div className="flex items-center gap-4">
        <div className={cn(
          'p-3 rounded-lg',
          color === 'ruby' ? 'bg-red-50 text-red-600' :
          color === 'emerald' ? 'bg-green-50 text-green-600' :
          'bg-amber-50 text-amber-600'
        )}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <span className="text-slate-900 text-2xl font-bold tracking-tight">{Math.round(animated)}</span>
          <p className="text-slate-500 text-sm mt-0.5">{label}</p>
        </div>
      </div>
    </div>
  );
}

export default function AlertsRecovery() {
  const [alertsList, setAlertsList] = useState<AlertItem[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [recoverySteps, setRecoverySteps] = useState(recoveryStepsData);
  const [loading, setLoading] = useState(true);

  const loadAlerts = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/alerts');
      const data = await res.json();
      setAlertsList(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('Failed to load alerts', e);
      showToast('Failed to load alerts from backend', 'info');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleExecute = async (alert: AlertItem) => {
    if (!alert.stepId) {
      showToast('Alert is missing step reference', 'info');
      return;
    }
    try {
      const res = await fetch(
        `http://localhost:8000/api/alerts/${alert.workflowId}/${alert.stepId}/execute`,
        { method: 'POST' }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSelectedAlert(null);
      showToast('Recovery action executed successfully');
      await loadAlerts();
    } catch (e) {
      console.error('Execute alert failed', e);
      showToast('Failed to execute recovery action', 'info');
      return;
    }

    // Advance recovery pipeline
    setRecoverySteps(prev => {
      const firstUndone = prev.findIndex(s => !s.done);
      if (firstUndone === -1) return prev;
      return prev.map((s, i) => i === firstUndone ? { ...s, done: true } : s);
    });
  };

  const handleDismiss = async (alert: AlertItem) => {
    if (!alert.stepId) {
      showToast('Alert is missing step reference', 'info');
      return;
    }
    try {
      const res = await fetch(
        `http://localhost:8000/api/alerts/${alert.workflowId}/${alert.stepId}/dismiss`,
        { method: 'POST' }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSelectedAlert(null);
      showToast('Alert dismissed', 'info');
      await loadAlerts();
    } catch (e) {
      console.error('Dismiss alert failed', e);
      showToast('Failed to dismiss alert', 'info');
    }
  };

  const openAlerts = alertsList.filter(a => a.recoveryStatus !== 'resolved').length;
  const criticalAlerts = alertsList.filter(a => a.severity === 'critical').length;
  const resolvedToday = alertsList.filter(a => a.recoveryStatus === 'resolved').length;
  const pendingAlerts = alertsList.filter(a => a.recoveryStatus === 'pending' || a.recoveryStatus === 'in_progress').length;

  const overviewCards = [
    { label: 'Open Alerts', value: openAlerts, icon: AlertCircle, color: 'ruby' },
    { label: 'Critical Issues', value: criticalAlerts, icon: ShieldAlert, color: 'ruby' },
    { label: 'Auto-recovered Today', value: 12 + resolvedToday, icon: RotateCcw, color: 'emerald' },
    { label: 'Pending Actions', value: pendingAlerts, icon: Clock, color: 'amber' },
  ];

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className={cn(
              'fixed top-20 left-1/2 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 text-sm font-medium border',
              toast.type === 'success'
                ? 'bg-green-50 text-green-800 border-green-200'
                : 'bg-blue-50 text-blue-800 border-blue-200'
            )}
          >
            {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <AlertCircle className="w-5 h-5 text-blue-500" />}
            {toast.message}
            <button onClick={() => setToast(null)} className="ml-3 p-1 rounded-md hover:bg-black/5 transition-colors text-slate-500">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div>
        <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Monitor' }, { label: 'Alerts & Recovery' }]} />
        <div className="flex items-center gap-3 mb-1 mt-4">
          <AlertTriangle className="w-6 h-6 text-amber-500" />
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Alerts & Recovery</h1>
        </div>
        <p className="text-slate-600 text-sm mt-1">Track failures, monitor auto-recovery, and take action on unresolved issues.</p>
        <div className="mt-6 border-b border-slate-200" />
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewCards.map((card, i) => (
          <OverviewCard key={card.label} {...card} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Alert feed */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-silver-400 text-xs font-semibold uppercase tracking-wider px-1">Alert Feed</h3>
          {loading && (
            <div className="card-standard p-6 text-slate-500 text-sm">Loading alerts...</div>
          )}
          <AnimatePresence mode="popLayout">
            {alertsList.map((alert, i) => (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50, height: 0, marginBottom: 0, padding: 0 }}
                transition={{ delay: 0.1 + i * 0.03, duration: 0.3 }}
                onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
                className={cn(
                  'card-standard p-5 border-l-[3px] cursor-pointer transition-all duration-200 hover:shadow-md',
                  alert.severity === 'critical' ? 'border-l-red-500' :
                  alert.severity === 'high' ? 'border-l-amber-500' :
                  alert.severity === 'medium' ? 'border-l-blue-500' : 'border-l-slate-400',
                  selectedAlert === alert.id && 'ring-1 ring-blue-200 border-r-blue-100'
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="text-slate-900 text-base font-semibold">{alert.title}</span>
                        <StatusChip status={alert.severity as any} />
                        <StatusChip status={alert.recoveryStatus as any} />
                      </div>
                      <p className="text-slate-600 text-sm mb-3">{alert.rootCause}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded">{alert.workflowId}</span>
                        <span className="text-slate-500">{alert.workflowName}</span>
                        <span className="text-slate-400">{alert.timestamp}</span>
                      </div>
                    </div>
                    <ChevronRight className={cn(
                      'w-4 h-4 text-silver-600 transition-transform duration-200 flex-shrink-0',
                      selectedAlert === alert.id && 'rotate-90'
                    )} />
                  </div>

                  <AnimatePresence>
                    {selectedAlert === alert.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 mt-4">
                            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Suggested Action</p>
                            <p className="text-blue-700 text-sm font-medium">{alert.suggestedAction}</p>
                            <div className="flex gap-3 mt-4">
                              <button
                                onClick={(e) => { e.stopPropagation(); handleExecute(alert); }}
                                className="btn-primary"
                              >
                                Execute Action
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); handleDismiss(alert); }}
                                className="btn-secondary"
                              >
                                Dismiss
                              </button>
                            </div>
                          </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {alertsList.length === 0 && (
            <div className="card-standard p-8 flex flex-col items-center justify-center text-center mt-6">
              <CheckCircle2 className="w-10 h-10 text-green-500 mb-4 mx-auto" />
              <p className="text-slate-900 text-base font-semibold">All Clear</p>
              <p className="text-slate-500 text-sm mt-1 mb-2">No active alerts. All issues have been resolved.</p>
            </div>
          )}
        </div>

        {/* Recovery tracker */}
        <div className="card-standard p-6">
          <div>
            <h3 className="text-slate-900 text-lg font-semibold mb-2">Recovery Pipeline</h3>
            <p className="text-slate-500 text-sm mb-6 pb-4 border-b border-slate-100">Current recovery sequence for WF-2846</p>
            <div className="space-y-0">
              {recoverySteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="relative"
                >
                  <div className="flex items-center gap-4 py-3">
                    <div className={cn(
                      'w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0 transition-all duration-300',
                      step.done
                        ? 'bg-green-50 border-green-200'
                        : 'bg-slate-50 border-slate-200'
                    )}>
                      <step.icon className={cn(
                        'w-5 h-5 transition-colors duration-300',
                        step.done ? 'text-green-600' : 'text-slate-400'
                      )} />
                    </div>
                    <span className={cn(
                      'text-base font-medium transition-colors duration-300',
                      step.done ? 'text-slate-900' : 'text-slate-500'
                    )}>
                      {step.label}
                    </span>
                    {step.done && (
                      <div className="ml-auto">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      </div>
                    )}
                  </div>
                  {i < recoverySteps.length - 1 && (
                    <div className={cn(
                      'ml-[19px] h-4 w-[2px] transition-colors duration-300',
                      step.done ? 'bg-green-200' : 'bg-slate-200'
                    )} />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
