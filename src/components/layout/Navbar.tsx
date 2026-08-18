import React from 'react';
import { useGuardian, NavigationTab } from '../../context/GuardianContext';
import {
  ShieldAlert,
  Play,
  Pause,
  RotateCcw,
  Activity,
  Layers,
  FileText,
  BarChart2,
  Cpu,
  History,
  Settings,
  Sun,
  Moon,
  Home,
  CheckSquare,
  Sparkles,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    themeMode,
    toggleTheme,
    isSimulating,
    isSimulationPaused,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    resetSimulation,
    pendingApprovalsCount,
  } = useGuardian();

  const navItems: { id: NavigationTab; label: string; icon: React.ElementType }[] = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'monitor', label: 'Agent Monitor', icon: Cpu },
    { id: 'decisions', label: 'Decisions', icon: ShieldAlert },
    { id: 'audit', label: 'Audit Logs', icon: FileText },
    { id: 'benchmarks', label: 'Benchmarks', icon: BarChart2 },
    { id: 'architecture', label: 'Architecture', icon: Layers },
    { id: 'story', label: 'Story', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      {/* Top Banner / System Bar */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-slate-900/80 border-b border-slate-800/80 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            SYSTEM GUARDIAN ACTIVE
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:inline text-slate-400">Latency: <span className="text-slate-200">3.8ms</span></span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-400">Policy Matrix: <span className="text-slate-200">v2.4 (L1-L5 Autonomy)</span></span>
        </div>

        <div className="flex items-center gap-3">
          {pendingApprovalsCount > 0 && (
            <button
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-colors animate-pulse"
            >
              <CheckSquare className="w-3 h-3" />
              <span>{pendingApprovalsCount} Approval Pending</span>
            </button>
          )}

          <button
            onClick={toggleTheme}
            className="p-1 rounded text-slate-400 hover:text-slate-100 transition-colors"
            title="Toggle theme"
          >
            {themeMode === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Header Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between px-4 py-3 gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center justify-between">
          <div
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-slate-900 border border-indigo-500/50 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-mono font-bold tracking-tight text-slate-100 group-hover:text-indigo-400 transition-colors">
                  Adaptive Agent Guardian
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  PROTOTYPE
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono hidden sm:block">
                Agents earn autonomy — and lose it when reliability degrades.
              </p>
            </div>
          </div>

          {/* Mobile Run Simulation CTA */}
          <div className="flex items-center gap-2 lg:hidden">
            {!isSimulating ? (
              <button
                onClick={startSimulation}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold shadow-md transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Demo
              </button>
            ) : (
              <button
                onClick={resetSimulation}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Controls & Run Simulation Button */}
        <div className="hidden lg:flex items-center gap-2">
          {!isSimulating ? (
            <button
              onClick={startSimulation}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-mono text-xs font-bold shadow-lg shadow-indigo-600/25 border border-indigo-400/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-indigo-200 animate-spin-slow" />
              <span>Run Live Simulation</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-indigo-500/40">
              <span className="px-2 text-xs font-mono font-bold text-indigo-300 animate-pulse flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                SIMULATING
              </span>

              {isSimulationPaused ? (
                <button
                  onClick={resumeSimulation}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400"
                  title="Resume simulation"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  onClick={pauseSimulation}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-400"
                  title="Pause simulation"
                >
                  <Pause className="w-3.5 h-3.5 fill-current" />
                </button>
              )}

              <button
                onClick={resetSimulation}
                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200"
                title="Reset simulation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
