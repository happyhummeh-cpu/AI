import React from 'react';
import { useGuardian } from '../../context/GuardianContext';
import { ShieldAlert, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useGuardian();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        let Icon = Info;
        let borderClass = 'border-slate-700 bg-slate-900/95 text-slate-100';
        let iconColor = 'text-blue-400';

        if (toast.type === 'error') {
          Icon = ShieldAlert;
          borderClass = 'border-rose-500/80 bg-slate-950/95 text-slate-100 shadow-rose-950/50';
          iconColor = 'text-rose-400';
        } else if (toast.type === 'warning') {
          Icon = AlertTriangle;
          borderClass = 'border-amber-500/80 bg-slate-950/95 text-slate-100 shadow-amber-950/50';
          iconColor = 'text-amber-400';
        } else if (toast.type === 'success') {
          Icon = CheckCircle2;
          borderClass = 'border-emerald-500/80 bg-slate-950/95 text-slate-100 shadow-emerald-950/50';
          iconColor = 'text-emerald-400';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3 rounded-lg border shadow-xl backdrop-blur-md transition-all duration-300 font-mono text-xs ${borderClass}`}
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="font-bold tracking-tight text-slate-100">{toast.title}</h4>
                <span className="text-[10px] text-slate-500">{toast.timestamp}</span>
              </div>
              <p className="text-slate-300 mt-0.5 line-clamp-2 leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-500 hover:text-slate-300 p-0.5 rounded shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
