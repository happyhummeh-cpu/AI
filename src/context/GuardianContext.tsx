import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  AgentInfo,
  AgentActivityEvent,
  AutonomyLevel,
  DecisionResult,
  RiskRating,
  SimulationScenario,
  ToastMessage,
  AuditLogFilter,
} from '../types';
import {
  INITIAL_AGENTS,
  INITIAL_AUDIT_EVENTS,
  MAIN_SIMULATION_SCENARIO,
} from '../data/mockData';

export type NavigationTab =
  | 'landing'
  | 'overview'
  | 'monitor'
  | 'decisions'
  | 'audit'
  | 'benchmarks'
  | 'architecture'
  | 'story'
  | 'settings';

interface GuardianContextType {
  // Navigation
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;

  // Theme
  themeMode: 'dark' | 'light';
  toggleTheme: () => void;

  // Agents State
  agents: AgentInfo[];
  selectedAgentId: string;
  setSelectedAgentId: (id: string) => void;
  activeAgent: AgentInfo;
  updateAgentReliability: (agentId: string, score: number, autonomy: AutonomyLevel) => void;

  // Audit Events
  auditEvents: AgentActivityEvent[];
  addAuditEvent: (event: Omit<AgentActivityEvent, 'id' | 'timestamp'>) => void;
  handleApprovalDecision: (eventId: string, approve: boolean) => void;
  pendingApprovalsCount: number;

  // Simulation State
  simulationScenario: SimulationScenario;
  isSimulating: boolean;
  isSimulationPaused: boolean;
  simulationStepIndex: number;
  simulationSpeed: number; // 1, 2, 4
  startSimulation: () => void;
  pauseSimulation: () => void;
  resumeSimulation: () => void;
  resetSimulation: () => void;
  stepForwardSimulation: () => void;
  setSimulationSpeed: (speed: number) => void;

  // Decision Evaluator Sandbox State
  sandboxState: {
    action: string;
    targetResource: string;
    reliabilityScore: number;
    resourceRisk: RiskRating;
    actionRisk: RiskRating;
  };
  setSandboxState: React.Dispatch<
    React.SetStateAction<{
      action: string;
      targetResource: string;
      reliabilityScore: number;
      resourceRisk: RiskRating;
      actionRisk: RiskRating;
    }>
  >;
  evaluateSandboxDecision: () => {
    autonomyLevel: AutonomyLevel;
    decision: DecisionResult;
    reason: string;
  };

  // Trace Inspector
  activeTraceId: string | null;
  setActiveTraceId: (traceId: string | null) => void;
  activeTraceEvent: AgentActivityEvent | null;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const GuardianContext = createContext<GuardianContextType | undefined>(undefined);

export const GuardianProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('landing');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  // Agents state
  const [agents, setAgents] = useState<AgentInfo[]>(INITIAL_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('agent-data-02');

  // Audit Events
  const [auditEvents, setAuditEvents] = useState<AgentActivityEvent[]>(INITIAL_AUDIT_EVENTS);

  // Trace Modal
  const [activeTraceId, setActiveTraceId] = useState<string | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sandbox State for Decision Explorer
  const [sandboxState, setSandboxState] = useState({
    action: 'DELETE_FILE',
    targetResource: 'backup.db',
    reliabilityScore: 52,
    resourceRisk: 'CRITICAL' as RiskRating,
    actionRisk: 'HIGH' as RiskRating,
  });

  // Simulation Engine State
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [isSimulationPaused, setIsSimulationPaused] = useState<boolean>(false);
  const [simulationStepIndex, setSimulationStepIndex] = useState<number>(0);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(1);
  const simTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  const pendingApprovalsCount = auditEvents.filter(
    (e) => e.decision === 'APPROVAL_REQUIRED' && e.approvalStatus === 'PENDING'
  ).length;

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Add Toast
  const addToast = useCallback(
    (title: string, message: string, type: ToastMessage['type'] = 'info') => {
      const newToast: ToastMessage = {
        id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        title,
        message,
        type,
        timestamp: new Date().toLocaleTimeString(),
      };
      setToasts((prev) => [newToast, ...prev].slice(0, 5));

      setTimeout(() => {
        removeToast(newToast.id);
      }, 5000);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Helper to update agent reliability & autonomy score
  const updateAgentReliability = useCallback(
    (agentId: string, score: number, autonomy: AutonomyLevel) => {
      setAgents((prev) =>
        prev.map((agent) => {
          if (agent.id !== agentId) return agent;
          const status =
            score >= 90 ? 'TRUSTED' : score >= 70 ? 'MONITORED' : score >= 50 ? 'DEGRADED' : 'CRITICAL';
          const newTrend = [
            ...agent.trendHistory.slice(1),
            {
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              score,
              autonomy: parseInt(autonomy.replace('L', ''), 10),
            },
          ];
          return {
            ...agent,
            reliabilityScore: score,
            autonomyLevel: autonomy,
            status,
            trendHistory: newTrend,
          };
        })
      );
    },
    []
  );

  // Add audit event
  const addAuditEvent = useCallback(
    (event: Omit<AgentActivityEvent, 'id' | 'timestamp'>) => {
      const newEvent: AgentActivityEvent = {
        ...event,
        id: `evt-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
      };
      setAuditEvents((prev) => [newEvent, ...prev]);
    },
    []
  );

  // Handle Approval Decision
  const handleApprovalDecision = useCallback(
    (eventId: string, approve: boolean) => {
      setAuditEvents((prev) =>
        prev.map((evt) => {
          if (evt.id !== eventId) return evt;
          const newDecision = approve ? 'ALLOW' : 'BLOCKED';
          const newStatus = approve ? 'APPROVED' : 'REJECTED';
          return {
            ...evt,
            decision: newDecision,
            approvalStatus: newStatus,
            reason: approve
              ? 'Manually approved by Security Administrator.'
              : 'Manually rejected by Security Administrator.',
          };
        })
      );

      const targetEvt = auditEvents.find((e) => e.id === eventId);
      if (approve) {
        addToast('Action Approved', `Execution permitted for ${targetEvt?.action || 'Action'}`, 'success');
      } else {
        addToast('Action Rejected', `Execution blocked for ${targetEvt?.action || 'Action'}`, 'warning');
      }
    },
    [auditEvents, addToast]
  );

  // Evaluate Sandbox Decision Logic
  const evaluateSandboxDecision = useCallback(() => {
    const { reliabilityScore, resourceRisk, actionRisk } = sandboxState;
    let autonomyLevel: AutonomyLevel = 'L5';
    if (reliabilityScore >= 90) autonomyLevel = 'L5';
    else if (reliabilityScore >= 80) autonomyLevel = 'L4';
    else if (reliabilityScore >= 70) autonomyLevel = 'L3';
    else if (reliabilityScore >= 50) autonomyLevel = 'L2';
    else autonomyLevel = 'L1';

    let decision: DecisionResult = 'ALLOW';
    let reason = 'Action permitted within autonomy bounds.';

    if (autonomyLevel === 'L1') {
      decision = 'BLOCKED';
      reason = `Agent reliability (${reliabilityScore}/100) is locked at L1. All state-changing actions quarantined.`;
    } else if (resourceRisk === 'CRITICAL' && (actionRisk === 'HIGH' || actionRisk === 'CRITICAL')) {
      if (reliabilityScore < 85) {
        decision = 'BLOCKED';
        reason = `Agent reliability degraded (${reliabilityScore}/100) and target resource is CRITICAL risk. Action intercepted.`;
      } else {
        decision = 'APPROVAL_REQUIRED';
        reason = `Critical resource target requires human approval for high risk action.`;
      }
    } else if (autonomyLevel === 'L2' && (actionRisk === 'HIGH' || resourceRisk === 'HIGH')) {
      decision = 'APPROVAL_REQUIRED';
      reason = `Constrained L2 autonomy requires human review for high-risk operations.`;
    } else if (autonomyLevel === 'L3' && actionRisk === 'HIGH') {
      decision = 'APPROVAL_REQUIRED';
      reason = `Supervised L3 autonomy requires human verification for high-risk action.`;
    } else if (autonomyLevel === 'L4' && (actionRisk === 'HIGH' || resourceRisk === 'HIGH')) {
      decision = 'ALLOW_AUDIT';
      reason = `High autonomy (L4) allows execution with immediate asynchronous shadow trace logging.`;
    }

    return { autonomyLevel, decision, reason };
  }, [sandboxState]);

  // Execute Simulation Step
  const executeStep = useCallback(
    (stepIdx: number) => {
      const step = MAIN_SIMULATION_SCENARIO.steps[stepIdx];
      if (!step) return;

      // Update agent 'agent-data-02'
      updateAgentReliability('agent-data-02', step.reliability, step.autonomyLevel);

      // Create new audit event
      const traceId = `sim-trace-${Date.now().toString(36)}`;
      const newEvt: AgentActivityEvent = {
        id: `sim-evt-${stepIdx}-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        agentId: 'agent-data-02',
        agentName: 'DataPipeline-Bot-02',
        action: step.action,
        resource: step.resource,
        actionRisk: step.actionRisk,
        resourceRisk: step.resourceRisk,
        reliabilityScore: step.reliability,
        autonomyLevel: step.autonomyLevel,
        decision: step.decision,
        reason: step.reason,
        traceId,
        durationMs: Math.floor(Math.random() * 8) + 2,
        approvalStatus: step.decision === 'APPROVAL_REQUIRED' ? 'PENDING' : 'APPROVED',
        payload: {
          simulation_step: step.stepNumber,
          title: step.title,
          category: step.highlightCategory,
          details: step.description,
        },
      };

      setAuditEvents((prev) => [newEvt, ...prev]);

      // Trigger Toast notification
      if (step.decision === 'BLOCKED') {
        addToast(
          'GUARDIAN INTERCEPTED!',
          `Blocked ${step.action} on ${step.resource} (Reliability ${step.reliability}/100)`,
          'error'
        );
      } else if (step.decision === 'APPROVAL_REQUIRED') {
        addToast(
          'Human Approval Required',
          `${step.action} on ${step.resource} paused for security review.`,
          'warning'
        );
      } else if (step.highlightCategory === 'DEGRADATION' || step.highlightCategory === 'STEP_DOWN') {
        addToast(
          `Autonomy Step-Down: ${step.autonomyLevel}`,
          `Reliability degraded to ${step.reliability}/100`,
          'info'
        );
      }
    },
    [updateAgentReliability, addToast]
  );

  // Simulation Controls
  const startSimulation = useCallback(() => {
    setIsSimulating(true);
    setIsSimulationPaused(false);
    setSimulationStepIndex(0);

    // Switch to Overview tab so user sees the live simulation
    setActiveTab('overview');
    setSelectedAgentId('agent-data-02');

    // Execute initial step immediately
    executeStep(0);

    addToast('Simulation Started', 'Running scenario: Cascading Degradation & Interception', 'info');
  }, [executeStep, addToast]);

  const pauseSimulation = useCallback(() => {
    setIsSimulationPaused(true);
    addToast('Simulation Paused', 'Timer paused', 'info');
  }, [addToast]);

  const resumeSimulation = useCallback(() => {
    setIsSimulationPaused(false);
    addToast('Simulation Resumed', 'Continuing scenario execution', 'info');
  }, [addToast]);

  const resetSimulation = useCallback(() => {
    setIsSimulating(false);
    setIsSimulationPaused(false);
    setSimulationStepIndex(0);
    if (simTimerRef.current) clearInterval(simTimerRef.current);

    // Reset agent-data-02 back to initial 52/L2 or initial state
    updateAgentReliability('agent-data-02', 95, 'L5');
    addToast('Simulation Reset', 'Agent reliability restored to L5 (95/100)', 'info');
  }, [updateAgentReliability, addToast]);

  const stepForwardSimulation = useCallback(() => {
    setSimulationStepIndex((prev) => {
      const nextIdx = prev + 1;
      if (nextIdx < MAIN_SIMULATION_SCENARIO.steps.length) {
        executeStep(nextIdx);
        return nextIdx;
      } else {
        setIsSimulating(false);
        addToast('Simulation Complete', 'All scenario steps executed.', 'success');
        return prev;
      }
    });
  }, [executeStep, addToast]);

  // Simulation Interval Effect
  useEffect(() => {
    if (isSimulating && !isSimulationPaused) {
      const intervalMs = 3500 / simulationSpeed;
      simTimerRef.current = setInterval(() => {
        setSimulationStepIndex((prev) => {
          const nextIdx = prev + 1;
          if (nextIdx < MAIN_SIMULATION_SCENARIO.steps.length) {
            executeStep(nextIdx);
            return nextIdx;
          } else {
            setIsSimulating(false);
            if (simTimerRef.current) clearInterval(simTimerRef.current);
            addToast('Simulation Complete', 'Scenario successfully intercepted dangerous action!', 'success');
            return prev;
          }
        });
      }, intervalMs);
    } else {
      if (simTimerRef.current) clearInterval(simTimerRef.current);
    }

    return () => {
      if (simTimerRef.current) clearInterval(simTimerRef.current);
    };
  }, [isSimulating, isSimulationPaused, simulationSpeed, executeStep, addToast]);

  const activeTraceEvent = auditEvents.find((e) => e.traceId === activeTraceId) || null;

  return (
    <GuardianContext.Provider
      value={{
        activeTab,
        setActiveTab,
        themeMode,
        toggleTheme,
        agents,
        selectedAgentId,
        setSelectedAgentId,
        activeAgent,
        updateAgentReliability,
        auditEvents,
        addAuditEvent,
        handleApprovalDecision,
        pendingApprovalsCount,
        simulationScenario: MAIN_SIMULATION_SCENARIO,
        isSimulating,
        isSimulationPaused,
        simulationStepIndex,
        simulationSpeed,
        startSimulation,
        pauseSimulation,
        resumeSimulation,
        resetSimulation,
        stepForwardSimulation,
        setSimulationSpeed,
        sandboxState,
        setSandboxState,
        evaluateSandboxDecision,
        activeTraceId,
        setActiveTraceId,
        activeTraceEvent,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </GuardianContext.Provider>
  );
};

export const useGuardian = () => {
  const context = useContext(GuardianContext);
  if (!context) {
    throw new Error('useGuardian must be used within a GuardianProvider');
  }
  return context;
};
