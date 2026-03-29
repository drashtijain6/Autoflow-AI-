import { Workflow, Agent, LogItem, AlertItem, AuditEntry, ChartDataPoint, KpiData } from '@/types';

export const kpiData: KpiData[] = [
  { label: 'Active Workflows', value: 47, icon: 'Activity', color: 'blue', change: 12, changeLabel: 'vs last week' },
  { label: 'Completed', value: 1284, icon: 'CheckCircle2', color: 'emerald', change: 8.3, changeLabel: 'this month' },
  { label: 'Delayed', value: 6, icon: 'Clock', color: 'amber', change: -23, changeLabel: 'vs last week' },
  { label: 'Failed', value: 2, icon: 'AlertTriangle', color: 'ruby', change: -50, changeLabel: 'vs last week' },
  { label: 'Time Saved', value: 342, suffix: 'hrs', icon: 'Zap', color: 'violet', change: 15.8, changeLabel: 'this month' },
  { label: 'SLA Compliance', value: 98.7, suffix: '%', icon: 'Shield', color: 'emerald', change: 2.1, changeLabel: 'vs last quarter' },
];

export const workflows: Workflow[] = [
  {
    id: 'WF-2847',
    name: 'Enterprise Onboarding — Acme Corp',
    status: 'active',
    owner: 'Sarah Chen',
    team: 'Operations',
    startTime: '2026-03-28T06:30:00Z',
    slaDeadline: '2026-03-28T18:00:00Z',
    progress: 65,
    steps: [
      { id: 's1', name: 'Document Collection', type: 'upload', assignee: 'Alex Rivera', status: 'completed', timeTaken: '45m', deadline: '2026-03-28T08:00:00Z' },
      { id: 's2', name: 'KYC Verification', type: 'review', assignee: 'ML Validator', status: 'completed', timeTaken: '12m', deadline: '2026-03-28T09:00:00Z' },
      { id: 's3', name: 'Compliance Approval', type: 'approval', assignee: 'David Park', status: 'in_progress', deadline: '2026-03-28T12:00:00Z' },
      { id: 's4', name: 'System Configuration', type: 'setup', assignee: 'AutoConfig Agent', status: 'pending', deadline: '2026-03-28T14:00:00Z' },
      { id: 's5', name: 'Final Review & Activation', type: 'approval', assignee: 'Sarah Chen', status: 'pending', deadline: '2026-03-28T17:00:00Z' },
    ],
  },
  {
    id: 'WF-2846',
    name: 'Quarterly Audit — Finance Dept',
    status: 'delayed',
    owner: 'Michael Torres',
    team: 'Finance',
    startTime: '2026-03-27T09:00:00Z',
    slaDeadline: '2026-03-28T17:00:00Z',
    progress: 40,
    steps: [
      { id: 's1', name: 'Data Extraction', type: 'task', assignee: 'DataBot', status: 'completed', timeTaken: '2h', deadline: '2026-03-27T12:00:00Z' },
      { id: 's2', name: 'Anomaly Detection', type: 'review', assignee: 'AuditSense AI', status: 'completed', timeTaken: '1h 30m', deadline: '2026-03-27T15:00:00Z' },
      { id: 's3', name: 'Manager Review', type: 'approval', assignee: 'Lisa Wang', status: 'delayed', deadline: '2026-03-27T18:00:00Z', details: 'Awaiting manager sign-off — 4h overdue' },
      { id: 's4', name: 'Report Generation', type: 'task', assignee: 'ReportGen', status: 'pending', deadline: '2026-03-28T12:00:00Z' },
    ],
  },
  {
    id: 'WF-2845',
    name: 'Vendor Risk Assessment — GlobalTech',
    status: 'active',
    owner: 'Emily Rodriguez',
    team: 'Procurement',
    startTime: '2026-03-28T07:00:00Z',
    slaDeadline: '2026-03-29T12:00:00Z',
    progress: 25,
    steps: [
      { id: 's1', name: 'Vendor Docs Upload', type: 'upload', assignee: 'Vendor Portal', status: 'completed', timeTaken: '30m', deadline: '2026-03-28T08:00:00Z' },
      { id: 's2', name: 'Risk Score Analysis', type: 'review', assignee: 'RiskAI Agent', status: 'in_progress', deadline: '2026-03-28T14:00:00Z' },
      { id: 's3', name: 'Legal Review', type: 'approval', assignee: 'Legal Team', status: 'pending', deadline: '2026-03-29T10:00:00Z' },
    ],
  },
  {
    id: 'WF-2843',
    name: 'Employee Offboarding — J. Martinez',
    status: 'failed',
    owner: 'HR Automation',
    team: 'Human Resources',
    startTime: '2026-03-27T14:00:00Z',
    slaDeadline: '2026-03-28T14:00:00Z',
    progress: 50,
    steps: [
      { id: 's1', name: 'Access Revocation', type: 'task', assignee: 'IT SecBot', status: 'completed', timeTaken: '5m', deadline: '2026-03-27T15:00:00Z' },
      { id: 's2', name: 'Asset Recovery', type: 'task', assignee: 'Facilities', status: 'failed', deadline: '2026-03-27T18:00:00Z', details: 'Laptop not returned — escalated' },
      { id: 's3', name: 'Final Payroll', type: 'approval', assignee: 'Payroll Mgr', status: 'pending', deadline: '2026-03-28T12:00:00Z' },
    ],
  },
];

export const agents: Agent[] = [
  { id: 'a1', name: 'Observer Agent', currentTask: 'Monitoring WF-2847 step 3 SLA', state: 'analyzing', lastAction: 'Detected 2h remaining on compliance approval', confidence: 0.92, icon: 'Eye' },
  { id: 'a2', name: 'Recovery Agent', currentTask: 'Auto-reassigning WF-2846 step 3', state: 'executing', lastAction: 'Triggered escalation to VP Finance', confidence: 0.88, icon: 'RefreshCw' },
  { id: 'a3', name: 'Scheduler Agent', currentTask: 'Optimizing queue for Finance Dept', state: 'deciding', lastAction: 'Rebalanced 3 tasks across reviewers', confidence: 0.95, icon: 'Calendar' },
  { id: 'a4', name: 'Compliance Agent', currentTask: 'Validating KYC docs for Acme Corp', state: 'analyzing', lastAction: 'Flagged 1 document for re-upload', confidence: 0.97, icon: 'Shield' },
  { id: 'a5', name: 'Notification Agent', currentTask: 'Idle — all reminders sent', state: 'idle', lastAction: 'Sent 12 reminders today', confidence: 1.0, icon: 'Bell' },
];

export const agentLogs: LogItem[] = [
  { id: 'l1', agentId: 'a1', agentName: 'Observer Agent', message: 'SLA warning: Compliance Approval approaching deadline', reason: '2h remaining, no action taken by assignee', time: '2 min ago', severity: 'high' },
  { id: 'l2', agentId: 'a2', agentName: 'Recovery Agent', message: 'Auto-escalation triggered for Manager Review', reason: 'Task overdue by 4 hours, no response to 2 reminders', time: '5 min ago', severity: 'critical' },
  { id: 'l3', agentId: 'a3', agentName: 'Scheduler Agent', message: 'Queue rebalanced: 3 tasks redistributed', reason: 'Reviewer workload exceeded threshold (>8 active tasks)', time: '12 min ago', severity: 'medium' },
  { id: 'l4', agentId: 'a4', agentName: 'Compliance Agent', message: 'Document re-upload requested from vendor', reason: 'KYC certificate expired (valid until 2025-12-31)', time: '18 min ago', severity: 'medium' },
  { id: 'l5', agentId: 'a5', agentName: 'Notification Agent', message: 'Reminder batch completed: 12 notifications sent', reason: 'Scheduled daily follow-up cycle', time: '25 min ago', severity: 'low' },
  { id: 'l6', agentId: 'a2', agentName: 'Recovery Agent', message: 'Task reassigned: Asset Recovery → Facilities Lead', reason: 'Original assignee unresponsive for 18 hours', time: '32 min ago', severity: 'high' },
  { id: 'l7', agentId: 'a1', agentName: 'Observer Agent', message: 'Workflow WF-2845 progressing normally', reason: 'All steps within SLA parameters', time: '45 min ago', severity: 'low' },
  { id: 'l8', agentId: 'a3', agentName: 'Scheduler Agent', message: 'Priority override: WF-2846 moved to urgent queue', reason: 'SLA breach probability >85%', time: '1 hr ago', severity: 'high' },
];

export const alerts: AlertItem[] = [
  { id: 'al1', title: 'Manager Review Overdue', workflowId: 'WF-2846', workflowName: 'Quarterly Audit', severity: 'critical', rootCause: 'Approver Lisa Wang has not responded in 4+ hours. Two reminder attempts failed.', suggestedAction: 'Escalate to VP Finance or auto-reassign to alternate reviewer.', recoveryStatus: 'in_progress', timestamp: '5 min ago' },
  { id: 'al2', title: 'Asset Recovery Failed', workflowId: 'WF-2843', workflowName: 'Employee Offboarding', severity: 'high', rootCause: 'Employee laptop not returned. Facilities unable to locate asset.', suggestedAction: 'Trigger asset tracking protocol and notify IT security.', recoveryStatus: 'escalated', timestamp: '32 min ago' },
  { id: 'al3', title: 'Compliance SLA At Risk', workflowId: 'WF-2847', workflowName: 'Enterprise Onboarding', severity: 'medium', rootCause: 'Compliance approval step has 2 hours remaining with no activity.', suggestedAction: 'Send urgent reminder to David Park. Prepare alternate approver.', recoveryStatus: 'pending', timestamp: '2 min ago' },
  { id: 'al4', title: 'KYC Document Expired', workflowId: 'WF-2845', workflowName: 'Vendor Risk Assessment', severity: 'medium', rootCause: 'Vendor KYC certificate expired Dec 2025. Cannot proceed with risk analysis.', suggestedAction: 'Request updated KYC certificate from GlobalTech vendor portal.', recoveryStatus: 'in_progress', timestamp: '18 min ago' },
  { id: 'al5', title: 'Reviewer Overload Detected', workflowId: 'WF-2846', workflowName: 'Quarterly Audit', severity: 'low', rootCause: 'Reviewer queue exceeds 8 active tasks, causing delays.', suggestedAction: 'Redistribute tasks using load-balancing algorithm.', recoveryStatus: 'resolved', timestamp: '12 min ago' },
];

export const auditEntries: AuditEntry[] = [
  { id: 'au1', timestamp: '2026-03-28T09:02:00Z', workflowId: 'WF-2846', workflowName: 'Quarterly Audit', agent: 'Recovery Agent', action: 'Auto-escalation triggered', reason: 'Approver unresponsive for 4+ hours after 2 reminder attempts. SLA breach imminent within 1 hour.', result: 'Escalation sent to VP Finance', confidence: 0.88, status: 'success' },
  { id: 'au2', timestamp: '2026-03-28T08:55:00Z', workflowId: 'WF-2843', workflowName: 'Employee Offboarding', agent: 'Recovery Agent', action: 'Task reassignment', reason: 'Original assignee for Asset Recovery did not respond to 3 contact attempts over 18 hours.', result: 'Reassigned to Facilities Lead', confidence: 0.91, status: 'success' },
  { id: 'au3', timestamp: '2026-03-28T08:48:00Z', workflowId: 'WF-2847', workflowName: 'Enterprise Onboarding', agent: 'Compliance Agent', action: 'Document re-upload requested', reason: 'KYC certificate validation failed: document expired 2025-12-31.', result: 'Vendor notified via portal', confidence: 0.97, status: 'warning' },
  { id: 'au4', timestamp: '2026-03-28T08:42:00Z', workflowId: 'WF-2846', workflowName: 'Quarterly Audit', agent: 'Scheduler Agent', action: 'Queue rebalance', reason: 'Reviewer Lisa Wang workload: 9 active tasks (threshold: 8). Performance metric declined 15%.', result: '3 tasks redistributed to other reviewers', confidence: 0.95, status: 'success' },
  { id: 'au5', timestamp: '2026-03-28T08:30:00Z', workflowId: 'WF-2846', workflowName: 'Quarterly Audit', agent: 'Observer Agent', action: 'SLA risk flagged', reason: 'Manager Review step overdue. Probability of SLA breach calculated at 87%.', result: 'Priority override applied — moved to urgent queue', confidence: 0.92, status: 'warning' },
  { id: 'au6', timestamp: '2026-03-28T08:15:00Z', workflowId: 'WF-2847', workflowName: 'Enterprise Onboarding', agent: 'Observer Agent', action: 'Progress monitoring', reason: 'Routine SLA check for active workflows.', result: 'All steps within acceptable parameters', confidence: 0.99, status: 'success' },
  { id: 'au7', timestamp: '2026-03-28T07:45:00Z', workflowId: 'WF-2845', workflowName: 'Vendor Risk Assessment', agent: 'Compliance Agent', action: 'Risk score initiated', reason: 'New vendor assessment workflow started. Initiating automated risk analysis pipeline.', result: 'Risk analysis pipeline started', confidence: 0.94, status: 'success' },
  { id: 'au8', timestamp: '2026-03-28T07:00:00Z', workflowId: 'WF-2843', workflowName: 'Employee Offboarding', agent: 'Notification Agent', action: 'Reminder sent', reason: 'Asset Recovery task approaching deadline. First automated reminder cycle.', result: 'Notification delivered to assignee', confidence: 1.0, status: 'success' },
];

export const workflowTrendData: ChartDataPoint[] = [
  { name: 'Mon', value: 42, value2: 38 },
  { name: 'Tue', value: 45, value2: 41 },
  { name: 'Wed', value: 38, value2: 35 },
  { name: 'Thu', value: 51, value2: 48 },
  { name: 'Fri', value: 49, value2: 46 },
  { name: 'Sat', value: 22, value2: 21 },
  { name: 'Sun', value: 18, value2: 17 },
];

export const delayDistributionData: ChartDataPoint[] = [
  { name: '< 1h', value: 12 },
  { name: '1-2h', value: 8 },
  { name: '2-4h', value: 5 },
  { name: '4-8h', value: 3 },
  { name: '8h+', value: 1 },
];

export const recoveryRateData: ChartDataPoint[] = [
  { name: 'Auto-recovered', value: 72 },
  { name: 'Manual intervention', value: 18 },
  { name: 'Pending', value: 10 },
];

export const timeSavedData: ChartDataPoint[] = [
  { name: 'Jan', value: 180 },
  { name: 'Feb', value: 220 },
  { name: 'Mar', value: 342 },
];

export const agentActionData: ChartDataPoint[] = [
  { name: 'Reminders', value: 145 },
  { name: 'Escalations', value: 38 },
  { name: 'Reassignments', value: 24 },
  { name: 'Auto-recoveries', value: 67 },
  { name: 'Monitoring', value: 312 },
];

export const departmentHealthData: ChartDataPoint[] = [
  { name: 'Operations', value: 96 },
  { name: 'Finance', value: 78 },
  { name: 'HR', value: 85 },
  { name: 'Procurement', value: 92 },
  { name: 'Legal', value: 88 },
];

export const timelineEvents = [
  { id: 'e1', message: 'Document upload completed', time: '09:05', type: 'success' as const },
  { id: 'e2', message: 'KYC verification passed', time: '09:17', type: 'success' as const },
  { id: 'e3', message: 'Compliance review started', time: '09:20', type: 'info' as const },
  { id: 'e4', message: 'Delay detected by Observer Agent', time: '10:45', type: 'warning' as const },
  { id: 'e5', message: 'Reminder triggered for David Park', time: '11:00', type: 'info' as const },
  { id: 'e6', message: 'Escalation sent to department head', time: '11:30', type: 'warning' as const },
];
