import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Radio, Clock, User, ChevronRight, Timer, CheckCircle2,
  AlertTriangle, Loader2, Circle, ArrowRight, RotateCcw, Upload, FileCheck, Settings, ClipboardCheck, Play
} from 'lucide-react';
import StatusChip from '@/components/shared/StatusChip';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { timelineEvents } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Workflow, WorkflowStep, StepStatus } from '@/types';

const stepIcons: Record<string, React.ElementType> = {
  upload: Upload,
  review: FileCheck,
  approval: ClipboardCheck,
  setup: Settings,
  task: CheckCircle2,
};

const stepStatusIcons: Record<StepStatus, React.ElementType> = {
  completed: CheckCircle2,
  in_progress: Loader2,
  delayed: Clock,
  failed: AlertTriangle,
  pending: Circle,
  recovered: RotateCcw,
};

const stepStatusColors: Record<StepStatus, string> = {
  completed: 'text-green-700 border-green-200 bg-green-50',
  in_progress: 'text-blue-700 border-blue-200 bg-blue-50',
  delayed: 'text-amber-700 border-amber-200 bg-amber-50',
  failed: 'text-red-700 border-red-200 bg-red-50',
  pending: 'text-slate-600 border-slate-200 bg-slate-50',
  recovered: 'text-indigo-700 border-indigo-200 bg-indigo-50',
};

const connectorColors: Record<StepStatus, string> = {
  completed: 'bg-green-500',
  in_progress: 'bg-blue-500',
  delayed: 'bg-amber-500',
  failed: 'bg-red-500',
  pending: 'bg-slate-300',
  recovered: 'bg-indigo-500',
};

const eventTypeColors: Record<string, { dot: string; text: string }> = {
  success: { dot: 'bg-green-500', text: 'text-green-700' },
  info: { dot: 'bg-blue-500', text: 'text-blue-700' },
  warning: { dot: 'bg-amber-500', text: 'text-amber-700' },
  error: { dot: 'bg-red-500', text: 'text-red-700' },
};

export default function WorkflowMonitor() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [selectedWf, setSelectedWf] = useState<Workflow | null>(null);
  const [loading, setLoading] = useState(true);
  const [isTriggering, setIsTriggering] = useState(false);
  const [triggerMessage, setTriggerMessage] = useState<string | null>(null);

  const handleTriggerWorkflow = async () => {
    if (!selectedWf || isTriggering) return;
    setIsTriggering(true);
    setTriggerMessage(null);
    try {
      const response = await fetch(`http://localhost:8000/api/demo/trigger/${selectedWf.id}`, {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error(`Failed with status ${response.status}`);
      }
      setTriggerMessage(`Triggered ${selectedWf.id}. Observer pipeline is now running.`);
    } catch (error) {
      console.error("Failed to trigger workflow pipeline:", error);
      setTriggerMessage("Failed to trigger pipeline. Check backend connection and try again.");
    } finally {
      setIsTriggering(false);
    }
  };

  useEffect(() => {
    fetch('http://localhost:8000/api/workflows')
      .then(res => res.json())
      .then(data => {
        setWorkflows(data);
        if (data.length > 0) setSelectedWf(data[0]);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch workflows from backend API:", err);
        setLoading(false);
      });

    // Real-time WebSocket connection
    const ws = new WebSocket('ws://localhost:8000/ws');
    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === 'WORKFLOW_UPDATED') {
          setWorkflows(prev => prev.map(w => {
            if (w.id === payload.workflow_id) {
              const updatedSteps = w.steps.map(s => 
                s.id === payload.step_id ? { ...s, status: payload.new_status, assignee: payload.new_assignee } : s
              );
              return { ...w, steps: updatedSteps, status: payload.new_workflow_status || w.status };
            }
            return w;
          }));
          
          setSelectedWf(prev => {
            if (prev && prev.id === payload.workflow_id) {
              const updatedSteps = prev.steps.map(s => 
                s.id === payload.step_id ? { ...s, status: payload.new_status, assignee: payload.new_assignee } : s
              );
              return { ...prev, steps: updatedSteps, status: payload.new_workflow_status || prev.status };
            }
            return prev;
          });
        } else if (payload.type === 'AGENT_ACTIVITY') {
          // You can also capture this in a global state, but for now just showing it works broadly
          console.log("Agent event:", payload);
        }
      } catch (e) {
        console.error("WebSocket message parsing error:", e);
      }
    };

    return () => {
      if (ws.readyState === 1) {
        ws.close();
      } else if (ws.readyState === 0) {
        ws.onopen = () => ws.close();
      } else {
        ws.close();
      }
    };
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center text-slate-500 gap-3"><Loader2 className="w-6 h-6 animate-spin" /> Loading AI Workflows...</div>;
  if (!workflows.length || !selectedWf) return <div className="flex h-64 items-center justify-center text-slate-500">No active workflows to monitor.</div>;

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div>
        <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Monitor' }, { label: 'Workflow Monitor' }]} />
        <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6 mt-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Radio className="w-5 h-5 text-blue-600" />
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Live Monitor</h1>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Live
              </span>
            </div>
            <p className="text-slate-600 text-sm mt-1">Observe workflow execution and AI agent activity in real time.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleTriggerWorkflow}
              disabled={!selectedWf || isTriggering}
              className="btn-secondary flex items-center gap-2 text-indigo-600 border-indigo-200 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isTriggering ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {isTriggering ? "Triggering..." : `Trigger ${selectedWf.id} Pipeline`}
            </button>
            <button 
              onClick={() => window.location.href = '/audit'}
              className="btn-primary flex items-center gap-2"
            >
              <FileCheck className="w-4 h-4" />
              View Full Logs
            </button>
          </div>
        </div>
        {triggerMessage && (
          <p className="text-sm text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-md px-3 py-2">
            {triggerMessage}
          </p>
        )}
      </div>

      {/* 3-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: workflow selector */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-slate-500 text-xs font-semibold uppercase tracking-wider px-1">Workflows</h3>
          {workflows.map((wf) => (
            <button
              key={wf.id}
              onClick={() => setSelectedWf(wf)}
              className={cn(
                'w-full text-left p-4 rounded-lg border transition-all duration-200 block',
                selectedWf.id === wf.id
                  ? 'card-standard border-blue-200 hover:shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-500 text-xs font-mono">{wf.id}</span>
                <StatusChip status={wf.status as any} />
              </div>
              <p className="text-slate-900 text-sm font-medium line-clamp-1">{wf.name}</p>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${wf.progress}%` }}
                    className={cn(
                      'h-full rounded-full transition-all duration-1000',
                      wf.status === 'failed' ? 'bg-red-500' :
                      wf.status === 'delayed' ? 'bg-amber-500' : 'bg-blue-600'
                    )}
                  />
                </div>
                <span className="text-slate-500 text-xs font-mono">{wf.progress}%</span>
              </div>
            </button>
          ))}
        </div>

        {/* Center: workflow pipeline */}
        <div
          key={selectedWf.id}
          className="lg:col-span-6 card-standard p-6"
        >
          <div>
            {/* Workflow summary */}
            <div className="mb-6 pb-6 border-b border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-slate-500 text-xs font-mono mb-1">{selectedWf.id}</p>
                  <h2 className="text-slate-900 text-xl font-semibold tracking-tight">{selectedWf.name}</h2>
                </div>
                <StatusChip status={selectedWf.status as any} size="md" />
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2"><User className="w-4 h-4" />{selectedWf.owner}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" />SLA: {new Date(selectedWf.slaDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            {/* Pipeline steps */}
            <div className="space-y-0">
              {selectedWf.steps.map((step, i) => {
                const StepIcon = stepIcons[step.type] || CheckCircle2;
                const StatusIcon = stepStatusIcons[step.status] || Circle;
                const isLast = i === selectedWf.steps.length - 1;
                const isActive = step.status === 'in_progress' || (step.status as any) === 'active';
                const currentStepColor = stepStatusColors[step.status] || stepStatusColors.pending;

                return (
                  <div key={step.id}>
                    <div className={cn(
                      'relative flex items-start gap-4 p-4 rounded-lg transition-all duration-300',
                      currentStepColor
                    )}>
                      {/* Step node */}
                      <div className={cn(
                        'flex-shrink-0 w-10 h-10 rounded-md border flex items-center justify-center',
                        currentStepColor
                      )}>
                        <StepIcon className="w-5 h-5" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className="text-slate-900 text-[15px] font-medium">{step.name}</span>
                          <StatusChip status={step.status} />
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{step.assignee}</span>
                          {step.timeTaken && <span className="flex items-center gap-1.5"><Timer className="w-3.5 h-3.5" />{step.timeTaken}</span>}
                        </div>
                        {step.details && (
                          <p className="text-amber-700 text-sm mt-3 bg-amber-50 border border-amber-200 px-3 py-2 rounded-md">{step.details}</p>
                        )}
                      </div>

                      {/* Status icon */}
                      <StatusIcon className={cn(
                        'w-5 h-5 flex-shrink-0 mt-1',
                        isActive && 'animate-spin'
                      )} />
                    </div>

                    {/* Connector line */}
                    {!isLast && (
                      <div className="flex items-center justify-center h-8">
                        <div className={cn(
                          'w-[2px] h-full rounded-full transition-all duration-500',
                          step.status === 'completed' ? connectorColors[step.status] : 'bg-slate-200'
                        )} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: live event timeline */}
        <div className="lg:col-span-3 card-standard p-6">
          <div>
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
              <h3 className="text-slate-900 text-sm font-semibold uppercase tracking-wider">Live Events</h3>
            </div>
            <div className="space-y-0 mt-2">
              {timelineEvents.map((event, i) => {
                const colors = eventTypeColors[event.type];
                return (
                  <div
                    key={event.id}
                    className="relative pl-6 pb-6 last:pb-0"
                  >
                    {/* Timeline connector */}
                    {i < timelineEvents.length - 1 && (
                      <div className="absolute left-[5px] top-4 bottom-0 w-[2px] bg-slate-200" />
                    )}
                    {/* Dot */}
                    <div className={cn('absolute left-0 top-1.5 w-[12px] h-[12px] rounded-full border-2 border-white', colors.dot)} />
                    {/* Content */}
                    <p className="text-slate-700 text-sm leading-relaxed">{event.message}</p>
                    <span className="text-slate-500 text-xs font-mono block mt-1">{event.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
