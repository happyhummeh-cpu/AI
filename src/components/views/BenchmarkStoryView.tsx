import React from 'react';
import { BENCHMARK_STORY_TIMELINE } from '../../data/mockData';
import { History, CheckCircle2, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';

export const BenchmarkStoryView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in font-mono">
      {/* HEADER */}
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <History className="w-5 h-5 text-indigo-400" /> Benchmark Story & Engineering Journey
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          How hackathon benchmarks exposed static governance limitations and shaped our 3D dynamic autonomy decision engine.
        </p>
      </div>

      {/* BENCHMARK TIMELINE STEPS */}
      <div className="space-y-4 relative before:absolute before:inset-0 before:left-6 before:w-0.5 before:bg-slate-800">
        {BENCHMARK_STORY_TIMELINE.map((step) => (
          <div
            key={step.day}
            className="relative flex items-start gap-4 p-5 rounded-xl bg-slate-900 border border-slate-800 ml-2 shadow-lg"
          >
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-md">
              D{step.day}
            </div>

            <div className="space-y-2 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-sm font-bold text-slate-100">{step.title}</h3>
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/30 self-start sm:self-auto">
                  {step.phase}
                </span>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-slate-300 space-y-1">
                <span className="text-indigo-400 font-bold block">Discovery & Failure Analysis:</span>
                <p className="font-sans leading-relaxed text-slate-300">{step.discovery}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px] uppercase">Architectural Evolution</span>
                  <span className="text-slate-200 font-bold">{step.architectureChange}</span>
                </div>
                <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                  <span className="text-emerald-400 block text-[10px] uppercase font-bold">Impact Result</span>
                  <span className="text-emerald-300 font-extrabold">{step.impactMetric}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
