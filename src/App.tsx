import React, { useEffect } from 'react';
import { GuardianProvider, useGuardian, NavigationTab } from './context/GuardianContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/layout/ToastContainer';
import { TraceModal } from './components/common/TraceModal';

import { LandingView } from './components/views/LandingView';
import { OverviewView } from './components/views/OverviewView';
import { AgentMonitorView } from './components/views/AgentMonitorView';
import { DecisionsView } from './components/views/DecisionsView';
import { AuditLogView } from './components/views/AuditLogView';
import { BenchmarkView } from './components/views/BenchmarkView';
import { ArchitectureView } from './components/views/ArchitectureView';
import { BenchmarkStoryView } from './components/views/BenchmarkStoryView';
import { SettingsView } from './components/views/SettingsView';

const MainAppContent: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    activeTraceEvent,
    setActiveTraceId,
    isSimulating,
    isSimulationPaused,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
  } = useGuardian();

  // Keyboard Navigation & Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input/select/textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT'
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        if (!isSimulating) {
          startSimulation();
        } else if (isSimulationPaused) {
          resumeSimulation();
        } else {
          pauseSimulation();
        }
      } else if (e.key === 'Escape') {
        setActiveTraceId(null);
      } else if (['1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(e.key)) {
        const tabs: NavigationTab[] = [
          'landing',
          'overview',
          'monitor',
          'decisions',
          'audit',
          'benchmarks',
          'architecture',
          'story',
          'settings',
        ];
        const tabIndex = parseInt(e.key, 10) - 1;
        if (tabs[tabIndex]) {
          setActiveTab(tabs[tabIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isSimulating,
    isSimulationPaused,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    setActiveTraceId,
    setActiveTab,
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'landing' && <LandingView />}
        {activeTab === 'overview' && <OverviewView />}
        {activeTab === 'monitor' && <AgentMonitorView />}
        {activeTab === 'decisions' && <DecisionsView />}
        {activeTab === 'audit' && <AuditLogView />}
        {activeTab === 'benchmarks' && <BenchmarkView />}
        {activeTab === 'architecture' && <ArchitectureView />}
        {activeTab === 'story' && <BenchmarkStoryView />}
        {activeTab === 'settings' && <SettingsView />}
      </main>

      <Footer />

      {/* Global Modals & Notifications */}
      <TraceModal event={activeTraceEvent} onClose={() => setActiveTraceId(null)} />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <GuardianProvider>
      <MainAppContent />
    </GuardianProvider>
  );
}
