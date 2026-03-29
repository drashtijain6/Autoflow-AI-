import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSearch, Search, Filter, CheckCircle2,
  AlertTriangle, X, ChevronRight, Shield, Inbox
} from 'lucide-react';
import StatusChip from '@/components/shared/StatusChip';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import EmptyState from '@/components/shared/EmptyState';
import { cn } from '@/lib/utils';
import { useCountUp } from '@/hooks/useAnimations';
import { AuditEntry } from '@/types';

function HeaderStat({ label, value, suffix, icon: Icon, index }: any) {
  const animated = useCountUp(value, 1400);
  return (
    <div className="flex items-center gap-4">
      <div className="p-3 bg-slate-50 rounded-lg text-slate-500">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-slate-900 text-2xl font-bold tracking-tight">
            {suffix === '%' ? animated.toFixed(1) : Math.round(animated)}
          </span>
          {suffix && <span className="text-slate-500 font-medium">{suffix}</span>}
        </div>
        <p className="text-slate-500 text-sm">{label}</p>
      </div>
    </div>
  );
}

export default function AuditTrail() {
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);
  const [filterAgent, setFilterAgent] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('30D');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/audit-trail')
      .then((res) => res.json())
      .then((data) => {
        setAuditEntries(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch audit trail', err);
        setLoading(false);
      });
  }, []);

  const agents = [...new Set(auditEntries.map(e => e.agent))];
  const filtered = auditEntries.filter(e => {
    const matchesAgent = filterAgent === 'all' || e.agent === filterAgent;
    const matchesSearch = searchQuery.trim() === '' ||
      e.workflowId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.agent.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAgent && matchesSearch;
  });

  const headerStats = [
    { label: 'Total Actions', value: auditEntries.length, icon: FileSearch },
    { label: 'Auto-recoveries', value: auditEntries.filter(e => e.action.toLowerCase().includes('recovery')).length, icon: CheckCircle2 },
    { label: 'Human Escalations', value: auditEntries.filter(e => e.action.toLowerCase().includes('escalat')).length, icon: AlertTriangle },
    {
      label: 'Explainability Score',
      value: auditEntries.length ? (auditEntries.filter(e => (e.reason || '').trim().length > 10).length / auditEntries.length) * 100 : 0,
      suffix: '%',
      icon: Shield
    },
  ];

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div>
        <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Workflows' }, { label: 'Audit Trail' }]} />
        <div className="flex items-center gap-3 mb-1">
          <FileSearch className="w-6 h-6 text-indigo-600" />
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Audit Trail</h1>
        </div>
        <p className="text-slate-600 text-sm mt-1">Every AI decision explained — full transparency and trust.</p>
        <div className="mt-6 border-b border-slate-200" />
      </div>

      {/* Stats header */}
      <div className="card-standard p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          {headerStats.map((stat, i) => (
            <HeaderStat key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>

      {loading && (
        <div className="card-standard p-4 text-slate-500 text-sm">Loading audit trail...</div>
      )}

      {/* Filter bar */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 flex items-center gap-4 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by workflow ID or action..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-500" />
          <select
            value={filterAgent}
            onChange={(e) => setFilterAgent(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="all">All Agents</option>
            {agents.map(a => <option key={a} value={a}>{a}</option>)}
          </select>

          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden p-0.5">
            {['Today', '7D', '30D', 'All'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200',
                  dateRange === range
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Audit table + drawer */}
      <div className="relative flex gap-4">
        {/* Table */}
        <div className="flex-1 card-standard overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left text-slate-500 font-semibold px-4 py-3 whitespace-nowrap">Timestamp</th>
                  <th className="text-left text-slate-500 font-semibold px-4 py-3 whitespace-nowrap">Workflow</th>
                  <th className="text-left text-slate-500 font-semibold px-4 py-3 whitespace-nowrap">Agent</th>
                  <th className="text-left text-slate-500 font-semibold px-4 py-3 whitespace-nowrap">Action</th>
                  <th className="text-left text-slate-500 font-semibold px-4 py-3 whitespace-nowrap">Confidence</th>
                  <th className="text-left text-slate-500 font-semibold px-4 py-3 whitespace-nowrap">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length > 0 ? (
                  filtered.map((entry, i) => (
                    <tr
                      key={entry.id}
                      onClick={() => setSelectedEntry(entry)}
                      className={cn(
                        'cursor-pointer transition-colors duration-150',
                        selectedEntry?.id === entry.id
                          ? 'bg-blue-50/50'
                          : 'hover:bg-slate-50'
                      )}
                    >
                      <td className="px-4 py-3 text-slate-500 font-mono whitespace-nowrap text-xs">
                        {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-slate-600 text-xs font-mono bg-slate-100 px-2 py-0.5 rounded">{entry.workflowId}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap text-xs font-medium">{entry.agent}</td>
                      <td className="px-4 py-3 text-slate-900 font-medium whitespace-nowrap">{entry.action}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={cn(
                                'h-full rounded-full',
                                entry.confidence > 0.9 ? 'bg-green-500' : entry.confidence > 0.8 ? 'bg-blue-500' : 'bg-amber-500'
                              )}
                              style={{ width: `${entry.confidence * 100}%` }}
                            />
                          </div>
                          <span className="text-slate-500 font-mono text-xs">{(entry.confidence * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusChip status={entry.status} />
                      </td>
                      <td className="px-4 py-3">
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-0">
                      <EmptyState
                        icon={Inbox}
                        title="No entries found"
                        description="Try adjusting your search query or filters to find what you're looking for."
                        action={{
                          label: "Clear Search",
                          onClick: () => setSearchQuery('')
                        }}
                        className="rounded-none border-0 py-20"
                      />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail drawer */}
        <AnimatePresence>
          {selectedEntry && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 360, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="card-standard overflow-hidden flex-shrink-0"
            >
              <div className="p-6 w-[360px]">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h3 className="text-slate-900 font-semibold">Action Detail</h3>
                  <button onClick={() => setSelectedEntry(null)} className="p-1 rounded-md hover:bg-slate-100 transition-colors">
                    <X className="w-4 h-4 text-slate-400" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Action</p>
                    <p className="text-slate-900 text-sm font-medium">{selectedEntry.action}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Why It Happened</p>
                    <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">{selectedEntry.reason}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Result</p>
                    <p className="text-slate-900 text-sm">{selectedEntry.result}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Agent</p>
                      <p className="text-slate-900 text-sm">{selectedEntry.agent}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Confidence</p>
                      <p className="text-slate-900 font-mono text-sm">{(selectedEntry.confidence * 100).toFixed(0)}%</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Workflow</p>
                    <p className="text-slate-900 text-sm">{selectedEntry.workflowName} <span className="text-slate-500 font-mono text-xs ml-1">({selectedEntry.workflowId})</span></p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
