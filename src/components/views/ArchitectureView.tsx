import React, { useState } from 'react';
import { ARCHITECTURE_NODES } from '../../data/mockData';
import { ArchitectureComponent } from '../../types';
import {
  Layers,
  Cpu,
  Activity,
  ShieldCheck,
  Gauge,
  AlertTriangle,
  Lock,
  Database,
  ArrowRight,
  Info,
  CheckCircle2,
} from 'lucide-react';

export const ArchitectureView: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-reliability');

  const selectedNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) || ARCHITECTURE_NODES[3];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot':
        return Cpu;
      case 'Activity':
        return Activity;
      case 'Layers':
        return Layers;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Gauge':
        return Gauge;
      case 'AlertTriangle':
        return AlertTriangle;
      case 'Lock':
        return Lock;
      case 'Database':
        return Database;
      default:
        return Cpu;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in font-mono">
      {/* HEADER */}
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" /> System Architecture & Data Flow
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Interactive map distinguishing OUR CORE LOGIC from OPEN-SOURCE INFRASTRUCTURE. Click any component to inspect system responsibilities.
        </p>
      </div>

      {/* CORE vs INFRASTRUCTURE LEGEND BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-indigo-600 border border-indigo-400"></span>
            <span className="font-bold text-indigo-300">OUR CORE LOGIC</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-slate-800 border border-slate-700"></span>
            <span className="font-bold text-slate-400">OPEN-SOURCE INFRASTRUCTURE</span>
          </div>
        </div>

        <span className="text-slate-500">Click any block to inspect runtime parameters</span>
      </div>

      {/* INTERACTIVE FLOW DIAGRAM */}
      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 min-w-[700px]">
          {ARCHITECTURE_NODES.map((node) => {
            const isCore = node.category === 'CORE';
            const isSelected = selectedNodeId === node.id;
            const Icon = getIcon(node.iconName);

            return (
              <div
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'ring-2 ring-indigo-500 bg-slate-950 shadow-xl'
                    : isCore
                    ? 'bg-gradient-to-b from-indigo-950/40 to-slate-950 border-indigo-500/50 hover:border-indigo-400'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`p-1.5 rounded-lg ${
                      isCore ? 'bg-indigo-600/20 text-indigo-400' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      isCore
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {isCore ? 'OUR CORE' : 'INFRA'}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-xs mb-1">{node.shortLabel}</h3>
                <p className="text-[11px] text-slate-400 line-clamp-2">{node.description}</p>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Latency: {node.latencyMs}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SELECTED COMPONENT INSPECTOR PANEL */}
      <div className="p-6 rounded-xl bg-slate-900 border border-indigo-500/40 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <span className="text-[10px] uppercase font-bold text-indigo-400 block">Node Inspector</span>
            <h3 className="text-base font-bold text-slate-100">{selectedNode.name}</h3>
          </div>
          <span
            className={`px-3 py-1 rounded text-xs font-bold uppercase ${
              selectedNode.category === 'CORE'
                ? 'bg-indigo-600 text-white border border-indigo-400'
                : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            {selectedNode.category === 'CORE' ? 'OUR CORE LOGIC' : 'OPEN-SOURCE INFRASTRUCTURE'}
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedNode.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Tech Stack</span>
            <span className="font-bold text-slate-200">{selectedNode.techStack}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Input</span>
            <span className="font-bold text-indigo-300">{selectedNode.input}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Output</span>
            <span className="font-bold text-emerald-300">{selectedNode.output}</span>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <span className="text-xs font-bold text-slate-300 uppercase block">Key System Responsibilities:</span>
          <ul className="space-y-1.5 text-xs text-slate-400">
            {selectedNode.keyResponsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
