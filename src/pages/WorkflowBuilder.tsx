import { useState } from 'react';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import {
  Workflow, Plus, GripVertical, Trash2, Upload, ClipboardCheck,
  FileCheck, Settings, CheckCircle2, X, Save, Play, Layers
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import EmptyState from '@/components/shared/EmptyState';
import { StepType } from '@/types';

interface BuilderStep {
  id: string;
  name: string;
  type: StepType;
  assignee: string;
  deadline: string;
  sla: string;
}

const typeIcons: Record<StepType, React.ElementType> = {
  upload: Upload,
  approval: ClipboardCheck,
  review: FileCheck,
  setup: Settings,
  task: CheckCircle2,
};

const typeLabels: Record<StepType, string> = {
  upload: 'Upload',
  approval: 'Approval',
  review: 'Review',
  setup: 'Setup',
  task: 'Task',
};

const defaultSteps: BuilderStep[] = [
  { id: '1', name: 'Document Collection', type: 'upload', assignee: '', deadline: '', sla: '2h' },
  { id: '2', name: 'Verification Review', type: 'review', assignee: '', deadline: '', sla: '4h' },
  { id: '3', name: 'Manager Approval', type: 'approval', assignee: '', deadline: '', sla: '8h' },
];

export default function WorkflowBuilder() {
  const [steps, setSteps] = useState<BuilderStep[]>(defaultSteps);
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [workflowName, setWorkflowName] = useState('New Workflow');
  const [showAddModal, setShowAddModal] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [testState, setTestState] = useState<'idle' | 'running' | 'passed'>('idle');

  const addStep = (type: StepType) => {
    const newStep: BuilderStep = {
      id: Date.now().toString(),
      name: `New ${typeLabels[type]} Step`,
      type,
      assignee: '',
      deadline: '',
      sla: '4h',
    };
    setSteps([...steps, newStep]);
    setSelectedStep(newStep.id);
    setShowAddModal(false);
  };

  const removeStep = (id: string) => {
    setSteps(steps.filter(s => s.id !== id));
    if (selectedStep === id) setSelectedStep(null);
  };

  const updateStep = (id: string, field: keyof BuilderStep, value: string) => {
    setSteps(steps.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSave = async () => {
    setSaveState('saving');
    try {
      const payload = {
        name: workflowName,
        owner: 'System User',
        team: 'Operations',
        slaDeadline: '2026-03-29T18:00:00Z',
        steps: steps
      };
      
      const res = await fetch('http://localhost:8000/api/workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        setSaveState('saved');
        setTimeout(() => setSaveState('idle'), 2000);
      } else {
        setSaveState('idle');
        alert("Failed to save workflow");
      }
    } catch {
      setSaveState('idle');
      alert("Error reaching backend");
    }
  };

  const handleTestRun = () => {
    setTestState('running');
    setTimeout(() => {
      setTestState('passed');
      setTimeout(() => setTestState('idle'), 2500);
    }, 1500);
  };

  const selected = steps.find(s => s.id === selectedStep);

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div>
        <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Workflows' }, { label: 'Workflow Builder' }]} />
        <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Workflow className="w-6 h-6 text-indigo-600" />
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Workflow Builder</h1>
            </div>
            <p className="text-slate-500 text-sm mt-1">Design automation workflows with configurable steps and SLA rules.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleTestRun}
              disabled={testState !== 'idle'}
              className={cn(
                'btn-secondary flex items-center justify-center gap-2 w-36',
                testState === 'passed' && 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
                testState === 'running' && 'animate-pulse text-amber-600'
              )}
            >
              {testState === 'passed' ? <CheckCircle2 className="w-4 h-4" /> : testState === 'running' ? <Play className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {testState === 'passed' ? 'Passed' : testState === 'running' ? 'Running' : 'Test Run'}
            </button>
            <button
              onClick={handleSave}
              disabled={saveState !== 'idle'}
              className={cn(
                'btn-primary flex items-center justify-center gap-2 w-40',
                saveState === 'saved' && 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
                saveState === 'saving' && 'opacity-80'
              )}
            >
              {saveState === 'saved' ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {saveState === 'saved' ? 'Saved' : saveState === 'saving' ? 'Saving' : 'Save Workflow'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Workflow meta */}
        <div className="lg:col-span-3 card-standard p-6">
          <div className="space-y-5">
            <h3 className="text-slate-900 text-sm font-semibold pb-4 border-b border-slate-100">Workflow Details</h3>
            <div>
              <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Name</label>
              <input
                value={workflowName}
                onChange={(e) => setWorkflowName(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-sm"
              />
            </div>
            <div>
              <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Description</label>
              <textarea
                placeholder="What does this workflow automate?"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-y min-h-[80px] shadow-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Department</label>
                <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 shadow-sm cursor-pointer">
                  <option>Operations</option>
                  <option>Finance</option>
                  <option>HR</option>
                  <option>Legal</option>
                </select>
              </div>
              <div>
                <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Priority</label>
                <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 shadow-sm cursor-pointer">
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Default Owner</label>
              <input
                placeholder="Assign workflow owner"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Builder canvas */}
        <div className="lg:col-span-5">
          <div className="space-y-0">
            {steps.length > 0 ? (
              <Reorder.Group axis="y" values={steps} onReorder={setSteps} className="space-y-0 flex flex-col items-center">
                {steps.map((step, i) => {
                  const Icon = typeIcons[step.type];
                  const isSelected = selectedStep === step.id;
                  return (
                    <div key={step.id} className="w-full">
                      <Reorder.Item
                        value={step}
                        className="list-none"
                      >
                        <div
                          onClick={() => setSelectedStep(step.id)}
                          className={cn(
                            'card-standard p-4 cursor-pointer transition-all duration-200 group',
                            isSelected ? 'border-blue-400 ring-1 ring-blue-400 shadow-md bg-blue-50/20' : 'hover:border-slate-300 hover:shadow-sm'
                          )}
                        >
                          <div className="flex items-center gap-4">
                            <GripVertical className="w-4 h-4 text-slate-300 group-hover:text-slate-400 cursor-grab active:cursor-grabbing flex-shrink-0" />
                            <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-slate-900 text-sm font-semibold">{step.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-slate-500 text-xs bg-slate-100 px-2 py-0.5 rounded-full">{typeLabels[step.type]}</span>
                                <span className="text-slate-400 text-[10px] uppercase tracking-wider">SLA: {step.sla}</span>
                              </div>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); removeStep(step.id); }}
                              className="p-2 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </Reorder.Item>

                      {/* Connector */}
                      <div className="flex items-center justify-center py-1.5 h-6">
                        <div className="w-[2px] h-full bg-slate-200" />
                      </div>
                    </div>
                  );
                })}
              </Reorder.Group>
            ) : (
              <EmptyState
                icon={Layers}
                title="Your workflow is empty"
                description="Start building your automation by adding the first step. You can drag and drop to reorder later."
                action={{
                  label: "Add First Step",
                  onClick: () => setShowAddModal(true)
                }}
                className="mb-6"
              />
            )}

            {/* Add step button */}
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full p-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50/50 text-slate-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 text-sm font-semibold mt-2"
            >
              <Plus className="w-4 h-4" />
              Add Step
            </button>
          </div>

          {/* Add step modal */}
          <AnimatePresence>
            {showAddModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                onClick={() => setShowAddModal(false)}
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="card-standard p-6 w-[380px] shadow-xl border border-slate-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-slate-900 text-lg font-semibold">Add Step</h3>
                      <button onClick={() => setShowAddModal(false)} className="p-1 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {(Object.keys(typeIcons) as StepType[]).map((type) => {
                        const Icon = typeIcons[type];
                        return (
                          <button
                            key={type}
                            onClick={() => addStep(type)}
                            className="flex flex-col items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-sm transition-all text-left"
                          >
                            <div className="p-2 bg-white rounded-md shadow-sm border border-slate-100">
                              <Icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-slate-700 text-sm font-semibold">{typeLabels[type]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Step config panel */}
        <div className="lg:col-span-4 card-standard p-6">
          <div>
            <h3 className="text-slate-900 text-sm font-semibold pb-4 border-b border-slate-100 mb-5">Step Configuration</h3>
            {selected ? (
              <div
                key={selected.id}
                className="space-y-5"
              >
                <div>
                  <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Step Name</label>
                  <input
                    value={selected.name}
                    onChange={(e) => updateStep(selected.id, 'name', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-sm"
                  />
                </div>
                <div>
                  <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Step Type</label>
                  <select
                    value={selected.type}
                    onChange={(e) => updateStep(selected.id, 'type', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 shadow-sm cursor-pointer"
                  >
                    {(Object.keys(typeLabels) as StepType[]).map(t => (
                      <option key={t} value={t}>{typeLabels[t]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Assigned Role</label>
                  <input
                    value={selected.assignee}
                    onChange={(e) => updateStep(selected.id, 'assignee', e.target.value)}
                    placeholder="e.g. Operations Manager"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">SLA</label>
                    <input
                      value={selected.sla}
                      onChange={(e) => updateStep(selected.id, 'sla', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Deadline</label>
                    <input
                      type="time"
                      value={selected.deadline}
                      onChange={(e) => updateStep(selected.id, 'deadline', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-sm"
                    />
                  </div>
                </div>
                <div className="pt-5 border-t border-slate-100 space-y-4">
                  <div>
                    <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Recovery Rule</label>
                    <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 shadow-sm cursor-pointer">
                      <option>Auto-reassign after SLA breach</option>
                      <option>Send 3 reminders then escalate</option>
                      <option>Escalate immediately</option>
                      <option>No auto-recovery</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-600 text-[11px] font-semibold uppercase tracking-wider block mb-1.5">Escalation Rule</label>
                    <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 shadow-sm cursor-pointer">
                      <option>Escalate to department head</option>
                      <option>Escalate to VP</option>
                      <option>Notify admin only</option>
                      <option>No escalation</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <Settings className="w-10 h-10 text-slate-300 mb-4" />
                <p className="text-slate-900 font-semibold mb-1">Select a step</p>
                <p className="text-slate-500 text-sm">Click on any step in the canvas to configure it</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
