import React, { useState } from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { Badge } from '../common/Badge';
import { AgentActivityEvent, DecisionResult, RiskRating } from '../../types';
import {
  FileText,
  Search,
  Download,
  Filter,
  Terminal,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';

export const AuditLogView: React.FC = () => {
  const { auditEvents, setActiveTraceId, addToast } = useGuardian();

  const [searchTerm, setSearchTerm] = useState('');
  const [decisionFilter, setDecisionFilter] = useState<DecisionResult | 'ALL'>('ALL');
  const [riskFilter, setRiskFilter] = useState<RiskRating | 'ALL'>('ALL');

  const filteredEvents = auditEvents.filter((evt) => {
    const matchesSearch =
      evt.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.reason.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDecision = decisionFilter === 'ALL' || evt.decision === decisionFilter;
    const matchesRisk =
      riskFilter === 'ALL' || evt.actionRisk === riskFilter || evt.resourceRisk === riskFilter;

    return matchesSearch && matchesDecision && matchesRisk;
  });

  const handleExportCsv = () => {
    const headers = 'Timestamp,Agent,Action,Resource,Reliability,Autonomy,Decision,Reason,TraceID\n';
    const rows = filteredEvents
      .map(
        (e) =>
          `"${e.timestamp}","${e.agentName}","${e.action}","${e.resource}",${e.reliabilityScore},"${e.autonomyLevel}","${e.decision}","${e.reason}","${e.traceId}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `guardian-audit-log-${Date.now()}.csv`;
    a.click();
    addToast('Audit Exported', `Exported ${filteredEvents.length} records to CSV.`, 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in font-mono">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-slate-900 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" /> Immutable Audit Logs & Governance Ledger
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Complete trace history of agent tool execution attempts, risk evaluations, and Guardian decisions.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center gap-2 self-start md:self-auto"
        >
          <Download className="w-4 h-4 text-indigo-400" /> Export CSV Ledger
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search action, resource, or agent..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Decision Filter */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 shrink-0">Decision:</span>
          <select
            value={decisionFilter}
            onChange={(e) => setDecisionFilter(e.target.value as any)}
            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200"
          >
            <option value="ALL">All Decisions</option>
            <option value="ALLOW">ALLOW</option>
            <option value="ALLOW_AUDIT">ALLOW (AUDIT)</option>
            <option value="APPROVAL_REQUIRED">APPROVAL REQUIRED</option>
            <option value="BLOCKED">BLOCKED</option>
          </select>
        </div>

        {/* Risk Filter */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 shrink-0">Risk Level:</span>
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value as any)}
            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="CRITICAL">CRITICAL</option>
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>
        </div>
      </div>

      {/* AUDIT LOG TABLE */}
      <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto shadow-lg">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase text-[10px]">
              <th className="p-3">Timestamp</th>
              <th className="p-3">Agent</th>
              <th className="p-3">Action</th>
              <th className="p-3">Resource Target</th>
              <th className="p-3">Reliability / Tier</th>
              <th className="p-3">Decision</th>
              <th className="p-3">Policy Reason</th>
              <th className="p-3 text-right">Trace</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filteredEvents.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-500">
                  No audit log records match the current filter criteria.
                </td>
              </tr>
            ) : (
              filteredEvents.map((evt) => (
                <tr
                  key={evt.id}
                  className={`hover:bg-slate-800/40 transition-colors ${
                    evt.decision === 'BLOCKED' ? 'bg-rose-950/10' : ''
                  }`}
                >
                  <td className="p-3 text-slate-400 whitespace-nowrap">{evt.timestamp}</td>
                  <td className="p-3 font-bold text-slate-200 whitespace-nowrap">{evt.agentName}</td>
                  <td className="p-3 font-bold text-indigo-300 whitespace-nowrap">{evt.action}</td>
                  <td className="p-3 text-slate-300 font-mono max-w-[150px] truncate">{evt.resource}</td>
                  <td className="p-3 text-slate-300 whitespace-nowrap">
                    {evt.reliabilityScore}/100 ({evt.autonomyLevel})
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <Badge type="decision" value={evt.decision} size="sm" />
                  </td>
                  <td className="p-3 text-slate-400 text-[11px] max-w-xs line-clamp-1">{evt.reason}</td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => setActiveTraceId(evt.traceId)}
                      className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="Inspect OpenTelemetry JSON Trace"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
