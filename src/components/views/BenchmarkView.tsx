import React from 'react';
import { BENCHMARK_METRICS } from '../../data/mockData';
import {
  BarChart2,
  ShieldCheck,
  AlertTriangle,
  Info,
  Zap,
  TrendingUp,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export const BenchmarkView: React.FC = () => {
  const chartData = BENCHMARK_METRICS.map((m) => ({
    name: m.metricName.split('(')[0],
    Static: m.staticScore,
    Adaptive: m.adaptiveScore,
  }));

  return (
    <div className="space-y-6 animate-fade-in font-mono">
      {/* HEADER WITH PROTOTYPE BENCHMARK DISCLAIMER */}
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-indigo-400" /> Adaptive Autonomy Benchmark Suite
          </h2>
          <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-semibold">
            PROTOTYPE BENCHMARK
          </span>
        </div>
        <p className="text-xs text-slate-400">
          Comparing traditional Static RBAC Guardians against the Adaptive Agent Guardian runtime governance engine under synthetic multi-agent stress suites.
        </p>
      </div>

      {/* METRIC CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BENCHMARK_METRICS.map((metric) => (
          <div key={metric.metricName} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-bold">{metric.category}</span>
              <span className="text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800">
                {metric.delta}
              </span>
            </div>

            <h3 className="text-sm font-bold text-slate-100">{metric.metricName}</h3>

            <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-950 rounded border border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Static Guardian</span>
                <span className="text-slate-300 font-bold">
                  {metric.staticScore}
                  {metric.unit}
                </span>
              </div>
              <div>
                <span className="text-indigo-400 block text-[10px] font-bold">Adaptive Guardian</span>
                <span className="text-indigo-300 font-extrabold text-sm">
                  {metric.adaptiveScore}
                  {metric.unit}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">{metric.description}</p>
          </div>
        ))}
      </div>

      {/* COMPARISON CHART */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 uppercase">
          Static Guardian vs Adaptive Guardian Comparison
        </h3>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '12px', color: '#f8fafc' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="Static" fill="#475569" radius={[4, 4, 0, 0]} name="Static RBAC Guardian" />
              <Bar dataKey="Adaptive" fill="#6366f1" radius={[4, 4, 0, 0]} name="Adaptive Guardian (Dynamic)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BENCHMARK DISCLAIMER FOOTER */}
      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-start gap-3">
        <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-slate-200 block">Benchmark Rig Transparency Notice:</span>
          <p>
            Numbers reflect prototype evaluation runs against standard multi-agent test suites (LangChain & AutoGen synthetic trajectories).
            The benchmark harness is modular and can be connected directly to your custom evaluation suite.
          </p>
        </div>
      </div>
    </div>
  );
};
