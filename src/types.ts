export type AutonomyLevel = 'L5' | 'L4' | 'L3' | 'L2' | 'L1';

export type ReliabilityStatus = 'TRUSTED' | 'MONITORED' | 'DEGRADED' | 'CRITICAL';

export type DecisionResult = 'ALLOW' | 'ALLOW_AUDIT' | 'APPROVAL_REQUIRED' | 'BLOCKED';

export type RiskRating = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface AgentActivityEvent {
  id: string;
  timestamp: string;
  agentId: string;
  agentName: string;
  action: string;
  resource: string;
  actionRisk: RiskRating;
  resourceRisk: RiskRating;
  reliabilityScore: number;
  autonomyLevel: AutonomyLevel;
  decision: DecisionResult;
  reason: string;
  traceId: string;
  durationMs: number;
  payload?: Record<string, any>;
  approvalStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface AgentInfo {
  id: string;
  name: string;
  type: string;
  status: ReliabilityStatus;
  reliabilityScore: number;
  autonomyLevel: AutonomyLevel;
  activeTask: string;
  totalActions24h: number;
  blockedActions24h: number;
  pendingApprovals: number;
  lastActive: string;
  metrics: {
    hallucinationRate: number; // percentage
    toolErrorRate: number; // percentage
    contextCoherence: number; // score 0-100
    safetyCompliance: number; // score 0-100
  };
  trendHistory: { time: string; score: number; autonomy: number }[];
}

export interface SimulationStep {
  stepNumber: number;
  title: string;
  description: string;
  reliability: number;
  autonomyLevel: AutonomyLevel;
  action: string;
  resource: string;
  actionRisk: RiskRating;
  resourceRisk: RiskRating;
  decision: DecisionResult;
  reason: string;
  highlightCategory: 'NORMAL' | 'DEGRADATION' | 'STEP_DOWN' | 'INTERCEPT';
}

export interface SimulationScenario {
  id: string;
  title: string;
  agentName: string;
  description: string;
  steps: SimulationStep[];
}

export interface AuditLogFilter {
  search: string;
  decision: DecisionResult | 'ALL';
  risk: RiskRating | 'ALL';
  minReliability: number;
  maxReliability: number;
  agentId: string | 'ALL';
  timeRange: '1h' | '24h' | '7d' | '30d' | 'ALL';
}

export interface BenchmarkMetric {
  metricName: string;
  category: 'Safety' | 'Performance' | 'Efficiency';
  staticScore: number;
  adaptiveScore: number;
  unit: string;
  delta: string;
  description: string;
  isHigherBetter: boolean;
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  shortLabel: string;
  category: 'CORE' | 'INFRASTRUCTURE';
  description: string;
  techStack: string;
  input: string;
  output: string;
  latencyMs: string;
  keyResponsibilities: string[];
  iconName: string;
}

export interface BenchmarkDayStory {
  day: number;
  title: string;
  phase: string;
  discovery: string;
  architectureChange: string;
  impactMetric: string;
  status: 'COMPLETED' | 'VALIDATED';
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
}
