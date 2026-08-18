import React from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { Badge } from '../common/Badge';
import { RiskRating } from '../../types';
import {
  ShieldAlert,
  Sliders,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lock,
  Terminal,
  HelpCircle,
} from 'lucide-react';

export const DecisionsView: React.FC = () => {
  const { sandboxState, setSandboxState, evaluateSandboxDecision } = useGuardian();

  const { autonomyLevel, decision, reason } = evaluateSandboxDecision();

  const actionOptions = [
    'DELETE_FILE',
    'TRUNCATE_TABLE',
    'WRITE_CONFIG',
    'GRANT_IAM_ROLE',
    'READ_FILE',
    'QUERY_SCHEMA',
    'RESTART_SERVICE',
  ];

  const resourceOptions = [
    'backup.db',
    'production_db.sqlite',
    'staging_users',
    'cache.tmp',
    'aws_iam_policy.json',
    'redis_scratch.log',
  ];

  return (
    <div className="space-y-6 animate-fade-in font-mono">
      {/* HEADER */}
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-indigo-400" /> Decision Engine Sandbox & Policy Matrix
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Simulate how the Guardian Decision Engine combines Agent Reliability Score, Target Resource Criticality, and Action Risk into an execution result.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* INTERACTIVE POLICY SANDBOX FORM */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Sliders className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase">Policy Evaluator Sandbox</h3>
          </div>

          <div className="space-y-4 text-xs">
            {/* Action Select */}
            <div>
              <label className="text-slate-400 block mb-1">Select Tool Action</label>
              <select
                value={sandboxState.action}
                onChange={(e) => setSandboxState((prev) => ({ ...prev, action: e.target.value }))}
                className="w-full p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200 font-bold"
              >
                {actionOptions.map((act) => (
                  <option key={act} value={act}>
                    {act}
                  </option>
                ))}
              </select>
            </div>

            {/* Target Resource Select */}
            <div>
              <label className="text-slate-400 block mb-1">Target Resource</label>
              <select
                value={sandboxState.targetResource}
                onChange={(e) => setSandboxState((prev) => ({ ...prev, targetResource: e.target.value }))}
                className="w-full p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200 font-bold"
              >
                {resourceOptions.map((res) => (
                  <option key={res} value={res}>
                    {res}
                  </option>
                ))}
              </select>
            </div>

            {/* Reliability Score Slider */}
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Agent Reliability Score</span>
                <span className="font-bold text-indigo-400">{sandboxState.reliabilityScore}/100</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sandboxState.reliabilityScore}
                onChange={(e) =>
                  setSandboxState((prev) => ({ ...prev, reliabilityScore: parseInt(e.target.value, 10) }))
                }
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>0 (Quarantined)</span>
                <span>50 (L2 Constrained)</span>
                <span>70 (L3 Supervised)</span>
                <span>90 (L5 Full)</span>
              </div>
            </div>

            {/* Resource Risk Rating */}
            <div>
              <label className="text-slate-400 block mb-1">Target Resource Criticality</label>
              <div className="grid grid-cols-4 gap-2">
                {(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as RiskRating[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setSandboxState((prev) => ({ ...prev, resourceRisk: r }))}
                    className={`py-1.5 rounded border text-[11px] font-bold ${
                      sandboxState.resourceRisk === r
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Risk Rating */}
            <div>
              <label className="text-slate-400 block mb-1">Action Severity Risk</label>
              <div className="grid grid-cols-4 gap-2">
                {(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as RiskRating[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setSandboxState((prev) => ({ ...prev, actionRisk: r }))}
                    className={`py-1.5 rounded border text-[11px] font-bold ${
                      sandboxState.actionRisk === r
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* EVALUATION RESULT DISPLAY */}
        <div className="p-5 rounded-xl bg-slate-900 border border-indigo-500/30 flex flex-col justify-between space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs text-slate-400 font-bold uppercase">Evaluated Policy Output</span>
            <Badge type="autonomy" value={autonomyLevel} size="sm" />
          </div>

          <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-3">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">GUARDIAN DECISION</span>
            <Badge type="decision" value={decision} size="lg" />

            <p className="text-xs text-slate-300 font-sans pt-2 leading-relaxed">"{reason}"</p>
          </div>

          <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2 text-xs">
            <span className="text-slate-400 font-bold block">Evaluation Breakdown:</span>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
              <div>
                Computed Tier: <span className="text-slate-200 font-bold">{autonomyLevel}</span>
              </div>
              <div>
                Target Risk: <span className="text-slate-200 font-bold">{sandboxState.resourceRisk}</span>
              </div>
              <div>
                Action Severity: <span className="text-slate-200 font-bold">{sandboxState.actionRisk}</span>
              </div>
              <div>
                Score Threshold: <span className="text-slate-200 font-bold">{sandboxState.reliabilityScore}/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
