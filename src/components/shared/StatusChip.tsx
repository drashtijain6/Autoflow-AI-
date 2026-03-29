import { cn } from '@/lib/utils';

type Status = 'completed' | 'in_progress' | 'delayed' | 'failed' | 'recovered' | 'pending' |
  'active' | 'idle' | 'analyzing' | 'deciding' | 'executing' |
  'success' | 'warning' | 'failure' | 'critical' | 'high' | 'medium' | 'low' |
  'resolved' | 'escalated';

const statusStyles: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  completed: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: 'Completed' },
  in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: 'In Progress' },
  active: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: 'Active' },
  delayed: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Delayed' },
  failed: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: 'Failed' },
  recovered: { bg: 'bg-indigo-100', text: 'text-indigo-700', dot: 'bg-indigo-500', label: 'Recovered' },
  pending: { bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-500', label: 'Pending' },
  idle: { bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-500', label: 'Idle' },
  analyzing: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: 'Analyzing' },
  deciding: { bg: 'bg-indigo-100', text: 'text-indigo-700', dot: 'bg-indigo-500', label: 'Deciding' },
  executing: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: 'Executing' },
  success: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: 'Success' },
  warning: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Warning' },
  failure: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: 'Failure' },
  critical: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: 'Critical' },
  high: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', label: 'High' },
  medium: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: 'Medium' },
  low: { bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-500', label: 'Low' },
  resolved: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: 'Resolved' },
  escalated: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Escalated' },
};

interface StatusChipProps {
  status: Status;
  className?: string;
  showDot?: boolean;
  size?: 'sm' | 'md';
}

export default function StatusChip({ status, className, showDot = true, size = 'sm' }: StatusChipProps) {
  const style = statusStyles[status] || statusStyles.pending;
  const isActive = ['in_progress', 'active', 'analyzing', 'executing', 'deciding'].includes(status);

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full font-medium',
      style.bg, style.text,
      size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs',
      className
    )}>
      {showDot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full flex-shrink-0',
          style.dot
        )} />
      )}
      {style.label}
    </span>
  );
}
