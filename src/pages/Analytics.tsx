import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  Shield,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';
import ChartCard from '@/components/shared/ChartCard';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { cn } from '@/lib/utils';
import { useCountUp } from '@/hooks/useAnimations';
import { AnalyticsResponse, ChartDataPoint } from '@/types';

const fallbackTopMetrics = [
  { label: 'Hours Saved', value: 0, suffix: 'hrs', icon: Clock, change: 0, trend: 'up' as const, route: '/audit' },
  { label: 'Recovery Success', value: 0, suffix: '%', icon: Target, change: 0, trend: 'up' as const, route: '/alerts' },
  { label: 'Avg Delay Reduced', value: 0, suffix: '%', icon: Zap, change: 0, trend: 'up' as const, route: '/monitor' },
  { label: 'SLA Breaches Prevented', value: 0, icon: Shield, change: 0, trend: 'down' as const, route: '/alerts' },
  { label: 'Tasks Automated', value: 0, icon: BarChart3, change: 0, trend: 'up' as const, route: '/builder' },
];

const fallbackRoiCards = [
  { label: 'Estimated Cost Saved', value: '$0', subtitle: 'Waiting for workflow data', icon: DollarSign, color: 'emerald' },
  { label: 'Manual Effort Reduced', value: '0%', subtitle: 'Waiting for workflow data', icon: TrendingDown, color: 'accent' },
  { label: 'Completion Improvement', value: '+0%', subtitle: 'Waiting for workflow data', icon: TrendingUp, color: 'violet' },
];

const timeRanges = ['7 Days', '30 Days', '90 Days', 'This Year'] as const;

function MetricCard({ label, value, suffix, icon: Icon, change, trend, route }: any) {
  const navigate = useNavigate();
  const animated = useCountUp(value, 1600);
  const display = suffix === '%' ? animated.toFixed(1) : Math.round(animated).toLocaleString();
  return (
    <div
      onClick={() => navigate(route)}
      className="card-standard p-5 cursor-pointer group hover:shadow-md hover:border-slate-300 transition-all duration-200"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{label}</p>
          <Icon className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
        </div>
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-slate-900 text-3xl font-bold tracking-tight">{display}</span>
          {suffix && <span className="text-slate-500 text-lg font-medium">{suffix}</span>}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
            <span className={cn('text-xs font-semibold', trend === 'up' ? 'text-green-600' : 'text-red-600')}>
              {change > 0 ? '+' : ''}
              {change}%
            </span>
            <span className="text-slate-400 text-xs">vs last period</span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </div>
  );
}

export default function Analytics() {
  const navigate = useNavigate();
  const [selectedRange, setSelectedRange] = useState<typeof timeRanges[number]>('30 Days');
  const [exportState, setExportState] = useState<'idle' | 'exporting' | 'done'>('idle');
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/analytics')
      .then((res) => res.json())
      .then((data) => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch analytics', err);
        setLoading(false);
      });
  }, []);

  const handleExport = () => {
    setExportState('exporting');
    setTimeout(() => {
      setExportState('done');
      setTimeout(() => setExportState('idle'), 2000);
    }, 1200);
  };

  const chartFallback: ChartDataPoint[] = [{ name: 'No Data', value: 0 }];
  const metricIconMap = { Clock, Target, Zap, Shield, BarChart3 } as const;
  const roiIconMap = { DollarSign, TrendingDown, TrendingUp } as const;

  const topMetrics =
    analytics?.topMetrics?.map((m) => ({
      ...m,
      icon: metricIconMap[
        (m.label.includes('Hours')
          ? 'Clock'
          : m.label.includes('Recovery')
          ? 'Target'
          : m.label.includes('Delay')
          ? 'Zap'
          : m.label.includes('Breaches')
          ? 'Shield'
          : 'BarChart3') as keyof typeof metricIconMap
      ],
    })) || fallbackTopMetrics;

  const roiCards = (analytics?.roiCards || fallbackRoiCards).map((card) => ({
    ...card,
    icon: roiIconMap[(card.icon as keyof typeof roiIconMap) || 'DollarSign'] || DollarSign,
  }));

  const timeSavedData = analytics?.timeSavedData?.length ? analytics.timeSavedData : chartFallback;
  const agentActionData = analytics?.agentActionData?.length ? analytics.agentActionData : chartFallback;
  const departmentHealthData = analytics?.departmentHealthData?.length ? analytics.departmentHealthData : chartFallback;
  const recoveryRateData = analytics?.recoveryRateData?.length ? analytics.recoveryRateData : chartFallback;

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      <div>
        <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Analytics' }]} />
        <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Analytics & Impact</h1>
            </div>
            <p className="text-slate-600 text-sm mt-1">Measurable business value from your AI-powered workflow automation.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden p-0.5 shadow-sm">
              {timeRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => setSelectedRange(range)}
                  className={cn(
                    'px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 relative',
                    selectedRange === range
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  )}
                >
                  <span className="relative z-10">{range}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleExport}
              disabled={exportState !== 'idle'}
              className={cn(
                'btn-secondary flex items-center justify-center gap-2 w-36',
                exportState === 'done' && 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
                exportState === 'exporting' && 'animate-pulse'
              )}
            >
              {exportState === 'done' ? <CheckCircle2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              {exportState === 'done' ? 'Exported!' : exportState === 'exporting' ? 'Exporting...' : 'Export Report'}
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="card-standard p-4 text-slate-500 text-sm">Loading analytics...</div>}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {topMetrics.map((metric, i) => (
          <MetricCard key={`${metric.label}-${i}`} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCard title="Time Saved Over Time" subtitle={`Monthly trend - ${selectedRange}`} type="bar" data={timeSavedData} index={0} />
        <ChartCard title="Agent Action Distribution" subtitle="Actions by category" type="bar" data={agentActionData} index={1} />
        <ChartCard title="Department-wise Health" subtitle="Workflow completion %" type="bar" data={departmentHealthData} index={2} />
        <ChartCard title="Recovery Effectiveness" subtitle="Auto vs Manual" type="donut" data={recoveryRateData} index={3} />
      </div>

      <div>
        <h2 className="text-slate-900 text-lg font-semibold mb-4">ROI Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roiCards.map((card) => (
            <div
              key={card.label}
              onClick={() => navigate('/audit')}
              className="card-standard p-6 group hover:shadow-md hover:border-slate-300 transition-all duration-200 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={cn(
                      'p-3 rounded-lg',
                      card.color === 'emerald' ? 'bg-green-50 text-green-600' : card.color === 'accent' ? 'bg-blue-50 text-blue-600' : 'bg-indigo-50 text-indigo-600'
                    )}
                  >
                    <card.icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">{card.label}</p>
                <p className="text-slate-900 text-3xl font-bold tracking-tight mb-2">{card.value}</p>
                <p className="text-slate-500 text-sm mt-3 pt-3 border-t border-slate-100">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
