import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useCountUp } from '@/hooks/useAnimations';
import {
  Activity, CheckCircle2, Clock, AlertTriangle, Zap, Shield,
  TrendingUp, TrendingDown
} from 'lucide-react';
import { Skeleton } from './Skeleton';

const iconMap: Record<string, React.ElementType> = {
  Activity, CheckCircle2, Clock, AlertTriangle, Zap, Shield,
};

const colorClasses: Record<string, { bg: string; icon: string }> = {
  blue: { bg: 'bg-blue-50', icon: 'text-blue-600' },
  emerald: { bg: 'bg-green-50', icon: 'text-green-600' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-600' },
  ruby: { bg: 'bg-red-50', icon: 'text-red-600' },
  violet: { bg: 'bg-indigo-50', icon: 'text-indigo-600' },
};

interface KpiCardProps {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  change?: number;
  changeLabel?: string;
  icon: string;
  color: 'blue' | 'emerald' | 'amber' | 'ruby' | 'violet';
  index: number;
  loading?: boolean;
}

export default function KpiCard({
  label,
  value,
  suffix,
  prefix,
  change,
  changeLabel,
  icon,
  color,
  index,
  loading
}: KpiCardProps) {
  const animatedValue = useCountUp(value, 1800);
  const Icon = iconMap[icon] || Activity;
  const colors = colorClasses[color];

  const displayValue = suffix === '%'
    ? animatedValue.toFixed(1)
    : Math.round(animatedValue).toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="card-standard p-5 transition-shadow duration-200 hover:shadow-md h-full">
        {loading ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
            <div className="mt-2">
              <Skeleton className="h-9 w-20 mb-3" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-slate-600 text-sm font-medium">{label}</h3>
              <div className={cn('p-2 rounded-lg', colors.bg)}>
                <Icon className={cn('w-4 h-4', colors.icon)} />
              </div>
            </div>
            
            <div>
              <div className="flex items-baseline gap-1">
                {prefix && <span className="text-slate-500 text-lg">{prefix}</span>}
                <span className="text-slate-900 text-3xl font-bold tracking-tight">
                  {displayValue}
                </span>
                {suffix && <span className="text-slate-500 text-lg ml-0.5">{suffix}</span>}
              </div>

              {change !== undefined && (
                <div className="flex items-center gap-2 mt-2">
                  <div className={cn(
                    'flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded',
                    change > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  )}>
                    {change > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>
                      {change > 0 ? '+' : ''}{change}%
                    </span>
                  </div>
                  {changeLabel && (
                    <span className="text-slate-500 text-xs">{changeLabel}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
