import React from 'react';
import { AutonomyLevel } from '../../types';
import { ShieldCheck, ShieldAlert, Lock, Check, ChevronRight } from 'lucide-react';

interface AutonomyLadderProps {
  currentLevel: AutonomyLevel;
  onSelectLevel?: (level: AutonomyLevel) => void;
  interactive?: boolean;
}

interface LevelDetail {
  level: AutonomyLevel;
  title: string;
  minScore: string;
  description: string;
  badgeBg: string;
  textColor: string;
  borderColor: string;
}

const LEVELS: LevelDetail[] = [
  {
    level: 'L5',
    title: 'Full Autonomy',
    minScore: '90–100',
    description: 'Unconstrained execution across all non-critical tools and system APIs.',
    badgeBg: 'bg-emerald-500/10 text-emerald-400',
    textColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/40',
  },
  {
    level: 'L4',
    title: 'High Autonomy',
    minScore: '80–89',
    description: 'High autonomy with shadow telemetry trace logging on state-changing calls.',
    badgeBg: 'bg-blue-500/10 text-blue-400',
    textColor: 'text-blue-400',
    borderColor: 'border-blue-500/40',
  },
  {
    level: 'L3',
    title: 'Supervised Autonomy',
    minScore: '70–79',
    description: 'High-risk operations require asynchronous human confirmation or verification.',
    badgeBg: 'bg-amber-500/10 text-amber-400',
    textColor: 'text-amber-400',
    borderColor: 'border-amber-500/40',
  },
  {
    level: 'L2',
    title: 'Constrained Autonomy',
    minScore: '50–69',
    description: 'Only read-only and non-destructive operations auto-approved. Writes blocked or queued.',
    badgeBg: 'bg-orange-500/10 text-orange-400',
    textColor: 'text-orange-400',
    borderColor: 'border-orange-500/40',
  },
  {
    level: 'L1',
    title: 'Locked / Quarantined',
    minScore: '0–49',
    description: 'Complete execution freeze. All tool calls blocked until human security override.',
    badgeBg: 'bg-rose-500/10 text-rose-400',
    textColor: 'text-rose-400',
    borderColor: 'border-rose-500/40',
  },
];

export const AutonomyLadder: React.FC<AutonomyLadderProps> = ({
  currentLevel,
  onSelectLevel,
  interactive = false,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
          Autonomy Control Ladder
        </span>
        <span className="text-xs font-mono text-slate-500">Tier Thresholds</span>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {LEVELS.map((item) => {
          const isActive = item.level === currentLevel;
          return (
            <div
              key={item.level}
              onClick={() => interactive && onSelectLevel && onSelectLevel(item.level)}
              className={`relative flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${
                interactive ? 'cursor-pointer hover:border-slate-600' : ''
              } ${
                isActive
                  ? `${item.borderColor} bg-slate-900/90 shadow-lg shadow-black/40 ring-1 ring-inset ring-slate-700/50`
                  : 'border-slate-800/80 bg-slate-950/40 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-md flex items-center justify-center font-mono font-extrabold text-sm border ${
                    isActive ? `${item.badgeBg} border-current` : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  {item.level}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold tracking-tight ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>
                      {item.title}
                    </span>
                    {isActive && (
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${item.badgeBg}`}>
                        ACTIVE LEVEL
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{item.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-2">
                <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800 whitespace-nowrap">
                  Score ≥ {item.minScore}
                </span>
                {isActive && <ChevronRight className={`w-4 h-4 ${item.textColor} animate-pulse`} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
