import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatNumber(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toLocaleString();
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    completed: 'emerald',
    active: 'blue',
    in_progress: 'blue',
    delayed: 'amber',
    failed: 'ruby',
    recovered: 'violet',
    pending: 'silver',
    idle: 'silver',
    analyzing: 'blue',
    deciding: 'violet',
    executing: 'emerald',
  };
  return colors[status] || 'silver';
}

export function getSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    critical: 'ruby',
    high: 'amber',
    medium: 'blue',
    low: 'silver',
  };
  return colors[severity] || 'silver';
}
