
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import { cn } from '@/lib/utils';
import { ChartDataPoint } from '@/types';
import { Skeleton } from './Skeleton';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  type: 'line' | 'area' | 'bar' | 'donut';
  data: ChartDataPoint[];
  index: number;
  className?: string;
  loading?: boolean;
}

const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="text-slate-500 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-slate-900 font-medium">
          {entry.name}: <span style={{ color: entry.color }}>{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function ChartCard({ title, subtitle, type, data, index, className, loading }: ChartCardProps) {
  return (
    <div className={cn('card-standard p-6', className)}>
      <div className="mb-6">
        {loading ? (
          <>
            <Skeleton className="h-5 w-32 mb-2" />
            <Skeleton className="h-3 w-48" />
          </>
        ) : (
          <>
            <h3 className="text-slate-900 text-sm font-semibold">{title}</h3>
            {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
          </>
        )}
      </div>

      <div className="h-48">
        {loading ? (
          <Skeleton className="w-full h-full" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
              {type === 'area' ? (
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fill={`url(#gradient-${index})`} name="Completed" />
                  {data[0]?.value2 !== undefined && (
                    <Area type="monotone" dataKey="value2" stroke="#8b5cf6" strokeWidth={2} fill="transparent" name="Started" strokeDasharray="4 4" />
                  )}
                </AreaChart>
              ) : type === 'line' ? (
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6' }} name="Value" />
                </LineChart>
              ) : type === 'bar' ? (
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} name="Count">
                    {data.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              ) : (
                <PieChart>
                  <Tooltip content={<CustomTooltip />} />
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              )}
            </ResponsiveContainer>
        )}
      </div>

      {type === 'donut' && (
        <div className="flex flex-wrap gap-3 mt-4 justify-center">
          {loading ? (
            <Skeleton className="h-4 w-48" />
          ) : (
            data.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ background: CHART_COLORS[i] }} />
                <span className="text-slate-500 text-[10px] uppercase font-medium tracking-wide">{item.name}</span>
                <span className="text-slate-900 text-[10px] font-bold">{item.value}%</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
