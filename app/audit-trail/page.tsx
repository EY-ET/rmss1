'use client';

import { History, User, ShieldCheck, Zap, AlertCircle } from 'lucide-react';

export default function AuditTrailPage() {
  const logs = [
    { time: '12:44', user: 'GM Dawit T.', action: 'Approve Tomorrow Plan', detail: 'Protect Guest Experience', icon: ShieldCheck, color: 'bg-emerald-500' },
    { time: '12:43', user: 'System (AI)', action: 'Simulation Optimized', detail: 'Target: 94% success score', icon: Zap, color: 'bg-stone-900' },
    { time: '12:42', user: 'GM Dawit T.', action: 'Manual Override', detail: 'Front Office +1 staff', icon: User, color: 'bg-amber-500' },
    { time: '12:40', user: 'System (AI)', action: 'Alert Generated', detail: 'Breakfast pressure high', icon: AlertCircle, color: 'bg-rose-500' },
    { time: '11:30', user: 'EAM Sarah', action: 'Data Sync', detail: 'Staffing rosters updated', icon: History, color: 'bg-stone-400' },
  ];

  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Audit Trail</h2>
          <p className="text-[13px] text-stone-400 mt-1">Decision log and system events</p>
        </div>
        <button className="text-[12px] text-stone-500 bg-white border border-stone-200 rounded-lg px-3 py-1.5 hover:border-stone-300 transition-colors">
          Export
        </button>
      </div>

      <div className="space-y-2">
        {logs.map((log, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-stone-200 hover:border-stone-300 transition-colors group">
            <div className={`size-9 min-w-9 rounded-lg flex items-center justify-center text-white ${log.color}`}>
              <log.icon className="size-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-stone-900">{log.action}</span>
                <span className="text-[11px] text-stone-300">·</span>
                <span className="text-[11px] text-stone-400">{log.detail}</span>
              </div>
              <span className="text-[11px] text-stone-400">{log.user}</span>
            </div>
            <span className="text-[12px] text-stone-400 font-mono shrink-0">{log.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
