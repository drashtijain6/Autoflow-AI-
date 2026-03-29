import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, RefreshCw, Calendar, Shield, Bell, Cpu, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import StatusChip from '@/components/shared/StatusChip';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { cn } from '@/lib/utils';

const agentIcons: Record<string, React.ElementType> = {
  Eye,
  RefreshCw,
  Calendar,
  Shield,
  Bell,
  Cpu,
};

const severityBorder: Record<string, string> = {
  critical: 'border-l-red-500',
  high: 'border-l-amber-500',
  medium: 'border-l-blue-500',
  low: 'border-l-slate-400',
};

type AgentData = {
  id: string;
  name: string;
  currentTask: string;
  state: 'idle' | 'analyzing' | 'deciding' | 'executing';
  lastAction: string;
  confidence: number;
  icon: string;
};

type AgentLog = {
  id: string;
  agentId: string;
  agentName: string;
  message: string;
  reason: string;
  time: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
};

export default function AgentActivity() {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [agents, setAgents] = useState<AgentData[]>([]);
  const [liveLogs, setLiveLogs] = useState<AgentLog[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/agent-activity')
      .then((res) => res.json())
      .then((data) => {
        setAgents(Array.isArray(data?.agents) ? data.agents : []);
        setLiveLogs(Array.isArray(data?.logs) ? data.logs : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch agent activity', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws');
    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === 'AGENT_ACTIVITY') {
          const existing = agents.find((a) => a.name === payload.agent);
          const agentId = existing?.id || `ag-live-${Date.now()}`;
          const newLog: AgentLog = {
            id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
            agentId,
            agentName: payload.agent,
            message: payload.message,
            reason: payload.workflowId || 'Live event',
            time: new Date().toISOString(),
            severity: payload.agent === 'System' ? 'low' : 'high',
          };
          setLiveLogs((prev) => [newLog, ...prev]);
        }
      } catch (e) {
        console.error('WS error:', e);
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
  }, [agents]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const selectedAgentData = agents.find((a) => a.id === selectedAgent);
  const filteredLogs = selectedAgent ? liveLogs.filter((l) => l.agentId === selectedAgent) : liveLogs;
  const activeCount = agents.filter((a) => a.state !== 'idle').length;

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-20 left-1/2 z-50 px-4 py-2.5 rounded-lg shadow-lg bg-slate-800 text-white border border-slate-700 flex items-center gap-2 text-sm font-medium"
          >
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Monitor' }, { label: 'Agent Activity' }]} />
        <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Cpu className="w-5 h-5 text-indigo-600" />
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Agent Activity</h1>
              <span className="px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium border border-green-200">
                {activeCount} Active
              </span>
            </div>
            <p className="text-slate-600 text-sm mt-1">Monitor AI agents performing autonomous decisions and actions.</p>
          </div>
          <button onClick={() => navigate('/audit')} className="btn-secondary">
            View Audit Trail
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading && <div className="card-standard p-4 text-slate-500 text-sm">Loading agent activity...</div>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-slate-500 text-xs font-semibold uppercase tracking-wider px-1">Active Agents</h3>
          {agents.map((agent) => {
            const Icon = agentIcons[agent.icon] || Cpu;
            const isSelected = selectedAgent === agent.id;
            return (
              <div
                key={agent.id}
                onClick={() => setSelectedAgent(isSelected ? null : agent.id)}
                className={cn(
                  'card-standard p-4 group cursor-pointer transition-all duration-200',
                  isSelected ? 'border-blue-300 ring-1 ring-blue-300 shadow-md' : 'hover:border-slate-300 hover:shadow-sm'
                )}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-slate-900 text-sm font-semibold">{agent.name}</span>
                      <StatusChip status={agent.state as any} />
                    </div>
                    <p className="text-slate-600 text-xs mb-3">{agent.currentTask}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 text-[11px]">Last: {agent.lastAction}</span>
                      <span className="text-slate-600 text-[10px] font-mono font-medium">{(agent.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 card-standard p-6">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                <h3 className="text-slate-900 text-sm font-semibold">{selectedAgentData ? `${selectedAgentData.name} Logs` : 'Live Agent Logs'}</h3>
                {selectedAgent && (
                  <button
                    onClick={() => setSelectedAgent(null)}
                    className="ml-2 px-2 py-0.5 rounded flex items-center gap-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700 text-xs transition-colors"
                  >
                    Clear Filter <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <span className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Auto-refresh Active</span>
            </div>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              <AnimatePresence mode="popLayout">
                {filteredLogs.map((log, i) => (
                  <motion.div
                    key={log.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: 0.05 + i * 0.02, duration: 0.2 }}
                    onClick={() => navigate('/audit')}
                    className={cn(
                      'p-4 rounded-lg bg-white border border-slate-200 border-l-[3px] hover:border-r-slate-300 hover:shadow-sm transition-all duration-200 cursor-pointer group',
                      severityBorder[log.severity] || severityBorder.low
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className="text-slate-600 text-xs font-semibold bg-slate-100 px-2 py-0.5 rounded">{log.agentName}</span>
                          <StatusChip status={log.severity as any} />
                        </div>
                        <p className="text-slate-900 text-sm font-medium mb-1">{log.message}</p>
                        <p className="text-slate-500 text-xs">{log.reason}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0 pt-1">
                        <span className="text-slate-400 text-xs font-mono whitespace-nowrap">
                          {new Date(log.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {filteredLogs.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-200 rounded-lg">
                  <Cpu className="w-8 h-8 text-slate-400 mb-3" />
                  <p className="text-slate-500 text-sm">No logs for this agent yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
