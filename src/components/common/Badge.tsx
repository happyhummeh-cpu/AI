import React from 'react';
import { AutonomyLevel, DecisionResult, RiskRating, ReliabilityStatus } from '../../types';

interface BadgeProps {
  type: 'autonomy' | 'decision' | 'risk' | 'status';
  value: AutonomyLevel | DecisionResult | RiskRating | ReliabilityStatus | string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ type, value, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-mono font-medium',
    md: 'px-2.5 py-1 text-xs font-mono font-semibold',
    lg: 'px-3 py-1.5 text-sm font-mono font-bold',
  }[size];

  let bgClass = 'bg-slate-800 text-slate-300 border-slate-700';
  let label = String(value);

  if (type === 'autonomy') {
    switch (value) {
      case 'L5':
        bgClass = 'bg-emerald-950/80 text-emerald-400 border-emerald-800/60 shadow-emerald-950/50';
        label = 'L5 • FULL AUTONOMY';
        break;
      case 'L4':
        bgClass = 'bg-blue-950/80 text-blue-400 border-blue-800/60 shadow-blue-950/50';
        label = 'L4 • HIGH AUTONOMY';
        break;
      case 'L3':
        bgClass = 'bg-amber-950/80 text-amber-400 border-amber-800/60 shadow-amber-950/50';
        label = 'L3 • SUPERVISED';
        break;
      case 'L2':
        bgClass = 'bg-orange-950/80 text-orange-400 border-orange-800/60 shadow-orange-950/50';
        label = 'L2 • CONSTRAINED';
        break;
      case 'L1':
        bgClass = 'bg-rose-950/80 text-rose-400 border-rose-800/60 shadow-rose-950/50';
        label = 'L1 • QUARANTINED';
        break;
    }
  } else if (type === 'decision') {
    switch (value) {
      case 'ALLOW':
        bgClass = 'bg-emerald-950/90 text-emerald-300 border-emerald-700/80';
        label = 'ALLOW';
        break;
      case 'ALLOW_AUDIT':
        bgClass = 'bg-sky-950/90 text-sky-300 border-sky-700/80';
        label = 'ALLOW (AUDIT)';
        break;
      case 'APPROVAL_REQUIRED':
        bgClass = 'bg-amber-950/90 text-amber-300 border-amber-700/80 animate-pulse';
        label = 'APPROVAL REQUIRED';
        break;
      case 'BLOCKED':
        bgClass = 'bg-rose-950/90 text-rose-300 border-rose-700/80 font-bold';
        label = 'BLOCKED';
        break;
    }
  } else if (type === 'risk') {
    switch (value) {
      case 'LOW':
        bgClass = 'bg-slate-900 text-slate-300 border-slate-700';
        break;
      case 'MEDIUM':
        bgClass = 'bg-sky-950 text-sky-300 border-sky-800';
        break;
      case 'HIGH':
        bgClass = 'bg-amber-950 text-amber-300 border-amber-800';
        break;
      case 'CRITICAL':
        bgClass = 'bg-rose-950 text-rose-300 border-rose-800 font-bold';
        break;
    }
  } else if (type === 'status') {
    switch (value) {
      case 'TRUSTED':
        bgClass = 'bg-emerald-950 text-emerald-400 border-emerald-800';
        break;
      case 'MONITORED':
        bgClass = 'bg-blue-950 text-blue-400 border-blue-800';
        break;
      case 'DEGRADED':
        bgClass = 'bg-amber-950 text-amber-400 border-amber-800';
        break;
      case 'CRITICAL':
        bgClass = 'bg-rose-950 text-rose-400 border-rose-800';
        break;
    }
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border tracking-wide uppercase transition-colors ${sizeClasses} ${bgClass}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  );
};
