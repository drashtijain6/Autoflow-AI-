// Workflow types
export type WorkflowStatus = 'active' | 'completed' | 'delayed' | 'failed' | 'recovered';
export type StepStatus = 'pending' | 'in_progress' | 'delayed' | 'failed' | 'completed' | 'recovered';
export type AgentState = 'idle' | 'analyzing' | 'deciding' | 'executing';
export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';
export type StepType = 'upload' | 'approval' | 'review' | 'setup' | 'task';

export interface KpiData {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  change?: number;
  changeLabel?: string;
  icon: string;
  color: 'blue' | 'emerald' | 'amber' | 'ruby' | 'violet';
}

export interface Workflow {
  id: string;
  name: string;
  status: WorkflowStatus;
  owner: string;
  team: string;
  startTime: string;
  slaDeadline: string;
  progress: number;
  steps: WorkflowStep[];
}

export interface WorkflowStep {
  id: string;
  name: string;
  type: StepType;
  assignee: string;
  status: StepStatus;
  timeTaken?: string;
  deadline: string;
  details?: string;
}

export interface Agent {
  id: string;
  name: string;
  currentTask: string;
  state: AgentState;
  lastAction: string;
  confidence: number;
  icon: string;
}

export interface LogItem {
  id: string;
  agentId: string;
  agentName: string;
  message: string;
  reason: string;
  time: string;
  severity: AlertSeverity;
}

export interface AlertItem {
  id: string;
  title: string;
  workflowId: string;
  workflowName: string;
  stepId?: string;
  severity: AlertSeverity;
  rootCause: string;
  suggestedAction: string;
  recoveryStatus: 'pending' | 'in_progress' | 'resolved' | 'escalated';
  timestamp: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  workflowId: string;
  workflowName: string;
  agent: string;
  action: string;
  reason: string;
  result: string;
  confidence: number;
  status: 'success' | 'warning' | 'failure';
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
}

export interface MetricCard {
  label: string;
  value: string;
  subtitle: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export interface AnalyticsResponse {
  topMetrics: Array<{
    label: string;
    value: number;
    suffix?: string;
    change: number;
    trend: 'up' | 'down';
    route: string;
  }>;
  timeSavedData: ChartDataPoint[];
  agentActionData: ChartDataPoint[];
  departmentHealthData: ChartDataPoint[];
  recoveryRateData: ChartDataPoint[];
  roiCards: Array<{
    label: string;
    value: string;
    subtitle: string;
    icon: 'DollarSign' | 'TrendingDown' | 'TrendingUp';
    color: 'emerald' | 'accent' | 'violet';
  }>;
}
