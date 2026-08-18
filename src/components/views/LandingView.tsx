import React from 'react';
import { useGuardian } from '../../context/GuardianContext';
import {
  ShieldAlert,
  Play,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Cpu,
  Activity,
  Lock,
  Sparkles,
  ChevronRight,
  Terminal,
  BarChart2,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setActiveTab, startSimulation } = useGuardian();

  return (
    <div className="space-y-16 py-6 animate-fade-in">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border border-slate-800 p-8 sm:p-12 text-center">
        {/* Subtle grid background effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto space-y-6">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Agent Runtime Governance Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-mono font-extrabold tracking-tight text-slate-100 leading-tight">
            Adaptive Agent Guardian
          </h1>

          <p className="text-lg sm:text-xl font-mono text-indigo-300 max-w-2xl mx-auto font-medium">
            "Agents should earn autonomy — and lose it when reliability degrades."
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Measure agent reliability in real-time. Evaluate action and target resource risk.
            Automatically downgrade autonomy and intercept unsafe execution before damage occurs.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setActiveTab('overview');
                startSimulation();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-mono text-sm font-bold shadow-xl shadow-indigo-600/30 border border-indigo-400/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Live Demo</span>
            </button>

            <button
              onClick={() => setActiveTab('architecture')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-mono text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <Layers className="w-4 h-4 text-slate-400" />
              <span>View Architecture</span>
            </button>
          </div>
        </div>

        {/* ANIMATED FLOW DIAGRAM */}
        <div className="mt-12 pt-8 border-t border-slate-800/80">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">
            Runtime Interception Pipeline
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 max-w-5xl mx-auto font-mono text-xs">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center gap-2 text-slate-300 shadow-md">
              <Cpu className="w-6 h-6 text-indigo-400" />
              <span className="font-bold">1. AI AGENT</span>
              <span className="text-[10px] text-slate-400 text-center">Emits tool action request</span>
            </div>

            <div className="hidden md:flex items-center justify-center text-indigo-500 font-bold text-lg">
              ↓
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center gap-2 text-slate-300 shadow-md">
              <Activity className="w-6 h-6 text-blue-400" />
              <span className="font-bold">2. RELIABILITY</span>
              <span className="text-[10px] text-slate-400 text-center">Scores coherence & error rate</span>
            </div>

            <div className="hidden md:flex items-center justify-center text-indigo-500 font-bold text-lg">
              ↓
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center gap-2 text-slate-300 shadow-md">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
              <span className="font-bold">3. RISK MATRIX</span>
              <span className="text-[10px] text-slate-400 text-center">Rates Action & Target Criticality</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="text-indigo-400 font-bold text-xl">↓</div>
            <div className="inline-flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/40 text-slate-200 shadow-xl max-w-md w-full justify-center">
              <ShieldCheck className="w-6 h-6 text-indigo-400 shrink-0" />
              <div className="text-left font-mono">
                <span className="font-extrabold text-sm text-indigo-300 block">4. GUARDIAN INTERCEPTOR</span>
                <span className="text-[11px] text-slate-300 flex items-center gap-1.5 flex-wrap mt-1">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">ALLOW</span>
                  <span className="px-1.5 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">AUDIT</span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">APPROVAL</span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-bold">BLOCK</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM VS SOLUTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Problem Card */}
        <div className="p-6 rounded-xl bg-slate-900/80 border border-rose-500/20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-mono font-bold text-slate-100">The Problem: Static Permission Creep</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            Traditional AI guardrails rely on static role-based access control (RBAC). Once an agent is granted write permissions, it maintains full access regardless of context window degradation, hallucinations, or prompt injection attacks.
          </p>
          <ul className="space-y-2 text-xs font-mono text-slate-400">
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold">✗</span> No awareness of agent context coherence drops.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold">✗</span> Over-blocking restricts benign developer actions.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold">✗</span> Under-blocking allows rogue agents to wipe critical production data.
            </li>
          </ul>
        </div>

        {/* Solution Card */}
        <div className="p-6 rounded-xl bg-slate-900/80 border border-emerald-500/20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-mono font-bold text-slate-100">The Solution: Dynamic Autonomy Control</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            Adaptive Agent Guardian continuously monitors LLM tool error rates, hallucination metrics, and execution trajectories. As reliability drops, the agent dynamically loses autonomy tiers (L5 → L1) before catastrophic operations execute.
          </p>
          <ul className="space-y-2 text-xs font-mono text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Real-time step-down state machine across 5 Autonomy Levels.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Dual-matrix evaluation of Action Risk + Target Resource Criticality.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Sub-4ms synchronous interceptor overhead.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* BENCHMARK CALLOUT */}
      <section className="p-6 sm:p-8 rounded-xl bg-slate-900 border border-indigo-500/30 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-mono font-semibold mb-2">
              <BarChart2 className="w-3.5 h-3.5 text-indigo-400" /> PROTOTYPE BENCHMARK SUITE
            </div>
            <h3 className="text-xl font-mono font-bold text-slate-100">
              +30.8% Safety Improvement with 3.1% False Positives
            </h3>
            <p className="text-sm text-slate-400 max-w-2xl mt-1">
              Evaluated against synthetic multi-agent stress benchmarks comparing static RBAC against dynamic Guardian autonomy control.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('benchmarks')}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold transition-colors whitespace-nowrap self-start md:self-auto"
          >
            Explore Benchmark Data →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-center font-mono">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-500 block">Unsafe Action Intercept</span>
            <span className="text-xl font-extrabold text-emerald-400">99.2%</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-500 block">False Positive Blocks</span>
            <span className="text-xl font-extrabold text-blue-400">3.1%</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-500 block">Task Utility</span>
            <span className="text-xl font-extrabold text-indigo-400">94.6%</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-500 block">Decision Latency</span>
            <span className="text-xl font-extrabold text-amber-400">3.8ms</span>
          </div>
        </div>
      </section>

      {/* TECH STACK GRID */}
      <section className="space-y-4">
        <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400 text-center">
          Open Governance Architecture
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 font-mono text-xs text-center">
          {[
            { name: 'OpenTelemetry', desc: 'Trace Spans' },
            { name: 'Langfuse', desc: 'Eval Tracing' },
            { name: 'Supabase', desc: 'Immutable Logs' },
            { name: 'Reliability Engine', desc: 'Core Math' },
            { name: 'Autonomy Tiers', desc: 'L1 - L5 Matrix' },
            { name: 'React 19 + Vite', desc: 'Control Plane' },
          ].map((item) => (
            <div key={item.name} className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
              <span className="font-bold text-slate-200 block truncate">{item.name}</span>
              <span className="text-[10px] text-slate-500 block">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <section className="text-center p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-2xl font-mono font-bold text-slate-100">Ready to test the Live Simulation?</h3>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Experience the step-by-step reliability degradation scenario and watch the Guardian intercept destructive database deletion in real-time.
        </p>
        <button
          onClick={() => {
            setActiveTab('overview');
            startSimulation();
          }}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-sm font-bold shadow-xl transition-all"
        >
          Run Interactive Simulation Now →
        </button>
      </section>
    </div>
  );
};
