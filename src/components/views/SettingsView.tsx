import React, { useState } from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { Settings, Sliders, Bell, Terminal, Sun, Moon, Shield, Save } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { themeMode, toggleTheme, addToast } = useGuardian();

  const [thresholdL5, setThresholdL5] = useState(90);
  const [thresholdL4, setThresholdL4] = useState(80);
  const [thresholdL3, setThresholdL3] = useState(70);
  const [thresholdL2, setThresholdL2] = useState(50);

  const [otelEndpoint, setOtelEndpoint] = useState('grpc://otel.guardian.internal:4317');
  const [langfuseKey, setLangfuseKey] = useState('pk-lf-guardian-live-9912883');
  const [webhookUrl, setWebhookUrl] = useState('https://hooks.slack.com/services/T000/B000/XXXX');

  const handleSave = () => {
    addToast('Settings Saved', 'Updated Guardian policy thresholds & OpenTelemetry endpoints.', 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in font-mono max-w-4xl mx-auto">
      <div className="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-400" /> Guardian Platform Configuration
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure dynamic autonomy thresholds, OpenTelemetry span collectors, and alert webhooks.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Configuration
        </button>
      </div>

      {/* AUTONOMY TIER THRESHOLDS */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-2">
          <Sliders className="w-4 h-4 text-indigo-400" /> Autonomy Tier Thresholds
        </h3>

        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>L5 Full Autonomy Minimum Score</span>
              <span className="font-bold text-emerald-400">≥ {thresholdL5}</span>
            </div>
            <input
              type="range"
              min="85"
              max="98"
              value={thresholdL5}
              onChange={(e) => setThresholdL5(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>L4 High Autonomy Minimum Score</span>
              <span className="font-bold text-blue-400">≥ {thresholdL4}</span>
            </div>
            <input
              type="range"
              min="75"
              max="88"
              value={thresholdL4}
              onChange={(e) => setThresholdL4(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>L3 Supervised Autonomy Minimum Score</span>
              <span className="font-bold text-amber-400">≥ {thresholdL3}</span>
            </div>
            <input
              type="range"
              min="60"
              max="78"
              value={thresholdL3}
              onChange={(e) => setThresholdL3(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>L2 Constrained Autonomy Minimum Score</span>
              <span className="font-bold text-orange-400">≥ {thresholdL2}</span>
            </div>
            <input
              type="range"
              min="40"
              max="68"
              value={thresholdL2}
              onChange={(e) => setThresholdL2(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* TELEMETRY & WEBHOOKS */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-2">
          <Terminal className="w-4 h-4 text-indigo-400" /> OpenTelemetry & Alert Integrations
        </h3>

        <div className="space-y-3 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">OpenTelemetry Span Collector gRPC Endpoint</label>
            <input
              type="text"
              value={otelEndpoint}
              onChange={(e) => setOtelEndpoint(e.target.value)}
              className="w-full p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Langfuse Project API Key</label>
            <input
              type="password"
              value={langfuseKey}
              onChange={(e) => setLangfuseKey(e.target.value)}
              className="w-full p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Security Interception Webhook (Slack / PagerDuty)</label>
            <input
              type="text"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="w-full p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200"
            />
          </div>
        </div>
      </div>

      {/* APPEARANCE */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-100">Interface Theme Mode</h3>
          <p className="text-xs text-slate-400 mt-0.5">Toggle between Enterprise Dark and Light themes.</p>
        </div>

        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center gap-2"
        >
          {themeMode === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
          <span>{themeMode === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</span>
        </button>
      </div>
    </div>
  );
};
