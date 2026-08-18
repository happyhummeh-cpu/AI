import React from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { Shield, Github, BookOpen, Layers, Terminal, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab } = useGuardian();

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 mt-16 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          {/* Col 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-100 text-sm tracking-tight">Adaptive Agent Guardian</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Runtime governance and dynamic autonomy control for autonomous AI agents. Earn autonomy through proven reliability.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-slate-300 text-[11px] mb-3">Platform Views</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('overview')} className="hover:text-indigo-400 transition-colors">
                  Live Demo Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('monitor')} className="hover:text-indigo-400 transition-colors">
                  Agent Monitor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('decisions')} className="hover:text-indigo-400 transition-colors">
                  Decision Rules Matrix
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('audit')} className="hover:text-indigo-400 transition-colors">
                  Immutable Audit Logs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Architecture */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-slate-300 text-[11px] mb-3">Research & Docs</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('benchmarks')} className="hover:text-indigo-400 transition-colors">
                  Benchmark Suite
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('architecture')} className="hover:text-indigo-400 transition-colors">
                  System Architecture
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('story')} className="hover:text-indigo-400 transition-colors">
                  7-Day Build Timeline
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('settings')} className="hover:text-indigo-400 transition-colors">
                  OpenTelemetry Configuration
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Open Source Tech */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-slate-300 text-[11px] mb-3">Integrations</h4>
            <div className="flex flex-wrap gap-1.5">
              {['OpenTelemetry', 'Langfuse', 'Supabase', 'React 19', 'Tailwind v4', 'Recharts', 'eBPF Interceptor'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Built for Enterprise AI Agent Security & Runtime Governance</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>v2.4.0-guardian</span>
            <span>•</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              All Engines Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
