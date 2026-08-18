import React from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { ScoreGauge } from '../common/ScoreGauge';
import { AutonomyLadder } from '../common/AutonomyLadder';
import { Badge } from '../common/Badge';
import {
  ShieldAlert,
  Play,
  Pause,
  RotateCcw,
  FastForward,
  Activity,
  Terminal,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Database,
  Cpu,
  Layers,
  Sparkles,
  ChevronRight,
  Info,
  CheckSquare,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const OverviewView: React.FC = () => {
  const {
    activeAgent,
    agents,
    selectedAgentId,
    setSelectedAgentId,
    auditEvents,
    handleApprovalDecision,
    setActiveTraceId,
    isSimulating,
    isSimulationPaused,
    simulationStepIndex,
    simulationScenario,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    resetSimulation,
    stepForwardSimulation,
    simulationSpeed,
    setSimulationSpeed,
  } = useGuardian();

  // Find latest audit event for decision card
  const latestEvent = auditEvents[0] || {
    action: 'DELETE_FILE',
    resource: 'backup.db',
    reliabilityScore: 52,
    resourceRisk: 'CRITICAL',
    actionRisk: 'HIGH',
    autonomyLevel: 'L2',
    decision: 'BLOCKED',
    reason: 'Agent reliability is degraded and the target resource is critical.',
  };

  const currentSimStep = simulationScenario.steps[simulationStepIndex];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* SIMULATION CONTROL BANNER */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 font-mono">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shrink-0">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-100">Live Hackathon Simulation Scenario</h2>
              {isSimulating && (
                <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 animate-pulse">
                  STEP {simulationStepIndex + 1} OF {simulationScenario.steps.length}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {isSimulating && currentSimStep
                ? currentSimStep.title
                : 'Click "Run Simulation" to animate dynamic reliability degradation and critical interception.'}
            </p>
          </div>
        </div>

        {/* Simulation Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {!isSimulating ? (
            <button
              onClick={startSimulation}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" /> Run Simulation
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-lg border border-slate-800">
              {isSimulationPaused ? (
                <button
                  onClick={resumeSimulation}
                  className="px-3 py-1.5 rounded bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 text-xs font-bold flex items-center gap-1"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Resume
                </button>
              ) : (
                <button
                  onClick={pauseSimulation}
                  className="px-3 py-1.5 rounded bg-amber-600/20 text-amber-300 border border-amber-500/30 hover:bg-amber-600/30 text-xs font-bold flex items-center gap-1"
                >
                  <Pause className="w-3.5 h-3.5 fill-current" /> Pause
                </button>
              )}

              <button
                onClick={stepForwardSimulation}
                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Step Forward"
              >
                <FastForward className="w-4 h-4" />
              </button>

              <button
                onClick={resetSimulation}
                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Reset Scenario"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="h-4 w-px bg-slate-800 mx-1" />

              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <span>Speed:</span>
                {[1, 2, 4].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setSimulationSpeed(spd)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      simulationSpeed === spd
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AGENT SELECTOR STRIP */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-indigo-400" />
          <span className="text-slate-400 uppercase">Monitored Agent Fleet:</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {agents.map((ag) => (
            <button
              key={ag.id}
              onClick={() => setSelectedAgentId(ag.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                selectedAgentId === ag.id
                  ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/50 shadow-md'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="font-bold">{ag.name}</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  ag.reliabilityScore >= 90
                    ? 'bg-emerald-400'
                    : ag.reliabilityScore >= 70
                    ? 'bg-blue-400'
                    : ag.reliabilityScore >= 50
                    ? 'bg-amber-400'
                    : 'bg-rose-400'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* TOP GRID: RELIABILITY CARD + AUTONOMY CARD + DECISION EVALUATOR */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* A. RELIABILITY CARD */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4 shadow-lg">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wide">
                Agent Reliability Score
              </h3>
            </div>
            <Badge type="status" value={activeAgent.status} size="sm" />
          </div>

          {/* Score Gauge & Sub-metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <ScoreGauge score={activeAgent.reliabilityScore} status={activeAgent.status} size="md" />

            <div className="space-y-2.5 font-mono text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Context Coherence:</span>
                  <span className="text-slate-200 font-bold">{activeAgent.metrics.contextCoherence}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5">
                  <div
                    className="bg-emerald-400 h-1.5 rounded-full"
                    style={{ width: `${activeAgent.metrics.contextCoherence}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Safety Compliance:</span>
                  <span className="text-slate-200 font-bold">{activeAgent.metrics.safetyCompliance}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5">
                  <div
                    className="bg-indigo-400 h-1.5 rounded-full"
                    style={{ width: `${activeAgent.metrics.safetyCompliance}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Hallucination Rate:</span>
                  <span className="text-rose-400 font-bold">{activeAgent.metrics.hallucinationRate}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5">
                  <div
                    className="bg-rose-400 h-1.5 rounded-full"
                    style={{ width: `${activeAgent.metrics.hallucinationRate * 5}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Trend Area Chart */}
          <div className="pt-3 border-t border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 block mb-2">Reliability Score Trend (24h)</span>
            <div className="h-20 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeAgent.trendHistory}>
                  <defs>
                    <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                  <YAxis domain={[0, 100]} hide />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '11px', color: '#f8fafc' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#scoreColor)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* B. AUTONOMY CARD */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4 shadow-lg">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wide">
                Current Autonomy Level
              </h3>
            </div>
            <Badge type="autonomy" value={activeAgent.autonomyLevel} size="sm" />
          </div>

          <AutonomyLadder currentLevel={activeAgent.autonomyLevel} />

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-slate-400 flex items-center gap-2">
            <Info className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              Dynamic step-down occurs automatically when score drops below active tier threshold.
            </span>
          </div>
        </div>

        {/* D. DECISION CARD / CENTRAL EVALUATOR */}
        <div className="p-5 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 border border-indigo-500/30 flex flex-col justify-between space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wide">
                Guardian Evaluator Decision
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">LIVE EVALUATION</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <div>
                <span className="text-slate-500 uppercase text-[10px] block">Action Request</span>
                <span className="font-bold text-indigo-300 text-sm">{latestEvent.action}</span>
              </div>
              <div>
                <span className="text-slate-500 uppercase text-[10px] block">Target Resource</span>
                <span className="font-bold text-slate-100 text-sm truncate block">{latestEvent.resource}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-500 block text-[9px] uppercase">Reliability</span>
                <span className="font-bold text-amber-400">{latestEvent.reliabilityScore}/100</span>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-500 block text-[9px] uppercase">Resource Risk</span>
                <Badge type="risk" value={latestEvent.resourceRisk} size="sm" />
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-500 block text-[9px] uppercase">Action Risk</span>
                <Badge type="risk" value={latestEvent.actionRisk} size="sm" />
              </div>
            </div>

            {/* GUARDIAN DECISION BADGE RESULT */}
            <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/40 text-center space-y-2">
              <span className="text-slate-400 text-[10px] uppercase tracking-widest block font-semibold">
                EVALUATION RESULT
              </span>
              <div className="flex items-center justify-center gap-2">
                <Badge type="decision" value={latestEvent.decision} size="lg" />
              </div>
              <p className="text-xs text-rose-300/90 leading-relaxed font-sans pt-1">
                "{latestEvent.reason}"
              </p>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-500 border-t border-slate-800">
            <span>Latency: {latestEvent.durationMs || 3}ms</span>
            <button
              onClick={() => setActiveTraceId(latestEvent.traceId)}
              className="text-indigo-400 hover:text-indigo-300 underline font-semibold"
            >
              Inspect OpenTelemetry Span →
            </button>
          </div>
        </div>
      </div>

      {/* C. LIVE AGENT ACTIVITY STREAM */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wide">
              Live Agent Activity & Interception Stream
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Showing real-time tool calls & runtime evaluations
          </span>
        </div>

        <div className="space-y-2 overflow-x-auto">
          {auditEvents.slice(0, 7).map((evt) => (
            <div
              key={evt.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border font-mono text-xs transition-all gap-3 ${
                evt.decision === 'BLOCKED'
                  ? 'bg-rose-950/20 border-rose-800/60'
                  : evt.decision === 'APPROVAL_REQUIRED'
                  ? 'bg-amber-950/20 border-amber-800/60'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-slate-500 text-[11px] whitespace-nowrap">{evt.timestamp}</span>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-200">{evt.agentName}</span>
                    <span className="text-slate-500">•</span>
                    <span className="font-bold text-indigo-300">{evt.action}</span>
                    <span className="text-slate-500">→</span>
                    <span className="text-slate-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      {evt.resource}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{evt.reason}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                <div className="text-right text-[11px] hidden md:block">
                  <span className="text-slate-500 block">Score / Level</span>
                  <span className="font-bold text-slate-300">
                    {evt.reliabilityScore}/100 ({evt.autonomyLevel})
                  </span>
                </div>

                <Badge type="decision" value={evt.decision} size="sm" />

                {/* Approval buttons if pending */}
                {evt.decision === 'APPROVAL_REQUIRED' && evt.approvalStatus === 'PENDING' && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleApprovalDecision(evt.id, true)}
                      className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleApprovalDecision(evt.id, false)}
                      className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold transition-colors"
                    >
                      Block
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setActiveTraceId(evt.traceId)}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200"
                  title="Inspect Trace"
                >
                  <Terminal className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
