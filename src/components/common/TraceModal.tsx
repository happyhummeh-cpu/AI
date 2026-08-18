import React, { useState } from 'react';
import { AgentActivityEvent } from '../../types';
import { X, Copy, Check, Terminal, Shield, Cpu, Clock, Layers } from 'lucide-react';
import { Badge } from './Badge';

interface TraceModalProps {
  event: AgentActivityEvent | null;
  onClose: () => void;
}

export const TraceModal: React.FC<TraceModalProps> = ({ event, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!event) return null;

  const rawTraceJson = JSON.stringify(
    {
      trace_id: event.traceId,
      timestamp: event.timestamp,
      agent: {
        id: event.agentId,
        name: event.agentName,
        reliability_score: event.reliabilityScore,
        autonomy_level: event.autonomyLevel,
      },
      action_request: {
        tool_action: event.action,
        target_resource: event.resource,
        action_risk: event.actionRisk,
        resource_risk: event.resourceRisk,
      },
      guardian_decision: {
        decision: event.decision,
        reason: event.reason,
        evaluation_latency_ms: event.durationMs,
        approval_status: event.approvalStatus || 'N/A',
      },
      payload: event.payload || {},
      opentelemetry_span: {
        kind: 'SPAN_KIND_CLIENT',
        instrumentation_scope: 'guardian.otel.interceptor.v2',
        attributes: {
          'ai.agent.id': event.agentId,
          'ai.agent.score': event.reliabilityScore,
          'ai.action.risk': event.actionRisk,
          'ai.resource.criticality': event.resourceRisk,
          'security.decision': event.decision,
        },
      },
    },
    null,
    2
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(rawTraceJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-slate-100 flex items-center gap-2">
                OpenTelemetry Trace Inspector
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-normal">
                  {event.traceId}
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Span Event timestamp: {event.timestamp} • Latency: {event.durationMs}ms
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Summary Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-3 rounded-lg border border-slate-800 font-mono text-xs">
            <div>
              <span className="text-slate-500 uppercase block text-[10px]">Action</span>
              <span className="text-slate-200 font-bold">{event.action}</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block text-[10px]">Target Resource</span>
              <span className="text-slate-200 font-bold truncate block">{event.resource}</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block text-[10px]">Reliability / Autonomy</span>
              <span className="text-slate-200 font-bold">
                {event.reliabilityScore}/100 ({event.autonomyLevel})
              </span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block text-[10px]">Guardian Decision</span>
              <Badge type="decision" value={event.decision} size="sm" />
            </div>
          </div>

          {/* Reason Banner */}
          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 flex items-start gap-2.5">
            <Shield className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-indigo-400 font-bold block mb-0.5">Policy Rationale:</span>
              <p>{event.reason}</p>
            </div>
          </div>

          {/* JSON Inspector */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                Raw OpenTelemetry Span Payload (JSON)
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy JSON
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 bg-slate-950 text-emerald-400 font-mono text-xs rounded-lg border border-slate-800 overflow-x-auto leading-relaxed max-h-80 select-all">
              {rawTraceJson}
            </pre>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-3 bg-slate-950 border-t border-slate-800 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-slate-500" /> Interceptor Mode: Synchronous In-Memory
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors font-semibold"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
