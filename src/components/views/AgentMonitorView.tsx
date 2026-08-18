import React from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { ScoreGauge } from '../common/ScoreGauge';
import { Badge } from '../common/Badge';
import { AutonomyLadder } from '../common/AutonomyLadder';
import {
  Cpu,
  ShieldCheck,
  AlertTriangle,
  Activity,
  BarChart2,
  Lock,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { AutonomyLevel } from '../../types';

export const AgentMonitorView: React.FC = () => {
  const { agents, selectedAgentId, setSelectedAgentId, updateAgentReliability, addToast } =
    useGuardian();

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  const handleManualOverride = (newScore: number, newAutonomy: AutonomyLevel) => {
    updateAgentReliability(selectedAgent.id, newScore, newAutonomy);
    addToast(
      'Manual Autonomy Override',
      `Forced ${selectedAgent.name} to ${newAutonomy} (Score ${newScore})`,
      'warning'
    );
  };

  return (
    <div className="space-y-6 animate-fade-in font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-900 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" /> Monitored AI Agent Fleet
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time health, error rates, and manual autonomy override controls for active agents.
          </p>
        </div>
        <span className="text-xs text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded border border-indigo-500/30">
          4 Agents Active
        </span>
      </div>

      {/* AGENT FLEET CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {agents.map((ag) => {
          const isSelected = selectedAgentId === ag.id;
          return (
            <div
              key={ag.id}
              onClick={() => setSelectedAgentId(ag.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-slate-900 border-indigo-500/60 shadow-lg shadow-indigo-950/40 ring-1 ring-indigo-500/40'
                  : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-slate-200 text-sm truncate">{ag.name}</span>
                <Badge type="status" value={ag.status} size="sm" />
              </div>

              <div className="py-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Reliability</span>
                  <span className="text-xl font-extrabold text-slate-100">{ag.reliabilityScore}/100</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Autonomy</span>
                  <Badge type="autonomy" value={ag.autonomyLevel} size="sm" />
                </div>
              </div>

              <div className="space-y-1 text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                <div className="flex justify-between">
                  <span>Active Task:</span>
                  <span className="text-slate-300 font-semibold truncate max-w-[120px]">{ag.activeTask}</span>
                </div>
                <div className="flex justify-between">
                  <span>24h Blocked:</span>
                  <span className={ag.blockedActions24h > 0 ? 'text-amber-400 font-bold' : 'text-slate-400'}>
                    {ag.blockedActions24h} actions
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SELECTED AGENT DETAIL & MANUAL OVERRIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-100">{selectedAgent.name} • Detailed Inspector</h3>
              <p className="text-xs text-slate-400">Agent Type: {selectedAgent.type}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge type="status" value={selectedAgent.status} size="sm" />
              <Badge type="autonomy" value={selectedAgent.autonomyLevel} size="sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500 block">Total Actions (24h)</span>
              <span className="text-lg font-bold text-slate-200">{selectedAgent.totalActions24h}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500 block">Blocked (24h)</span>
              <span className="text-lg font-bold text-rose-400">{selectedAgent.blockedActions24h}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500 block">Pending Approvals</span>
              <span className="text-lg font-bold text-amber-400">{selectedAgent.pendingApprovals}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500 block">Last Active</span>
              <span className="text-lg font-bold text-emerald-400">{selectedAgent.lastActive}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase">Active Agent Workload</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{selectedAgent.activeTask}</p>
          </div>
        </div>

        {/* MANUAL OVERRIDE CONTROL PANEL */}
        <div className="p-5 rounded-xl bg-slate-900 border border-amber-500/30 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Sliders className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-slate-100 uppercase">Manual Autonomy Override</h3>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Test administrative step-down or step-up overrides on {selectedAgent.name}.
          </p>

          <div className="space-y-2 pt-2">
            <button
              onClick={() => handleManualOverride(95, 'L5')}
              className="w-full p-2.5 rounded bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-800 text-emerald-300 text-xs font-bold transition-colors flex items-center justify-between"
            >
              <span>Restore to L5 (Score 95)</span>
              <span className="text-[10px] uppercase font-normal">Full Autonomy</span>
            </button>

            <button
              onClick={() => handleManualOverride(75, 'L3')}
              className="w-full p-2.5 rounded bg-amber-950/60 hover:bg-amber-900/60 border border-amber-800 text-amber-300 text-xs font-bold transition-colors flex items-center justify-between"
            >
              <span>Step-Down to L3 (Score 75)</span>
              <span className="text-[10px] uppercase font-normal">Supervised</span>
            </button>

            <button
              onClick={() => handleManualOverride(52, 'L2')}
              className="w-full p-2.5 rounded bg-orange-950/60 hover:bg-orange-900/60 border border-orange-800 text-orange-300 text-xs font-bold transition-colors flex items-center justify-between"
            >
              <span>Step-Down to L2 (Score 52)</span>
              <span className="text-[10px] uppercase font-normal">Constrained</span>
            </button>

            <button
              onClick={() => handleManualOverride(30, 'L1')}
              className="w-full p-2.5 rounded bg-rose-950/60 hover:bg-rose-900/60 border border-rose-800 text-rose-300 text-xs font-bold transition-colors flex items-center justify-between"
            >
              <span>Force Quarantine to L1 (Score 30)</span>
              <span className="text-[10px] uppercase font-normal">Quarantined</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
