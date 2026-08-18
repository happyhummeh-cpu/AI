import React from 'react';
import { ShieldCheck, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { ReliabilityStatus } from '../../types';

interface ScoreGaugeProps {
  score: number;
  status: ReliabilityStatus;
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  status,
  size = 'md',
  showSubtext = true,
}) => {
  let colorClass = 'text-emerald-400 stroke-emerald-500';
  let bgGlow = 'from-emerald-500/10 to-transparent';
  let Icon = ShieldCheck;

  if (score >= 90) {
    colorClass = 'text-emerald-400 stroke-emerald-500';
    bgGlow = 'from-emerald-500/20 to-transparent';
    Icon = ShieldCheck;
  } else if (score >= 70) {
    colorClass = 'text-blue-400 stroke-blue-500';
    bgGlow = 'from-blue-500/20 to-transparent';
    Icon = CheckCircle2;
  } else if (score >= 50) {
    colorClass = 'text-amber-400 stroke-amber-500';
    bgGlow = 'from-amber-500/20 to-transparent';
    Icon = AlertTriangle;
  } else {
    colorClass = 'text-rose-400 stroke-rose-500';
    bgGlow = 'from-rose-500/20 to-transparent';
    Icon = ShieldAlert;
  }

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className={`relative flex items-center justify-center p-2 rounded-full bg-gradient-to-b ${bgGlow}`}>
        <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Gauge progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            className={`transition-all duration-700 ease-out ${colorClass}`}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-0.5">
            <span className={`font-mono text-3xl font-extrabold tracking-tight ${colorClass}`}>
              {score}
            </span>
            <span className="text-xs text-slate-500 font-mono">/100</span>
          </div>
          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 flex items-center gap-1 mt-0.5">
            <Icon className="w-3 h-3" /> {status}
          </span>
        </div>
      </div>

      {showSubtext && (
        <div className="mt-2 text-center">
          <p className="text-xs text-slate-400 font-mono">
            {score >= 90
              ? 'High Coherence • Normal Operation'
              : score >= 70
              ? 'Monitored • Low Error Rate'
              : score >= 50
              ? 'Degraded • Autonomy Restricted'
              : 'Critical Risk • Quarantined'}
          </p>
        </div>
      )}
    </div>
  );
};
