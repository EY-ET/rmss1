'use client';

import * as React from 'react';
import { Activity, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function RightRail() {
  const assumptions = [
    { label: 'Leisure Arrival Surge', risk: 'High', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100' },
    { label: 'Breakfast Efficiency', risk: 'Stable', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
    { label: 'Staff Energy Index', risk: 'Medium', color: 'text-stone-600', bg: 'bg-stone-50 border-stone-100' },
  ];

  return (
    <div className="w-full h-full flex flex-col gap-6 p-5 animate-in slide-in-from-right-4 fade-in duration-500">
      {/* Score Card */}
      <div className="bg-stone-900 rounded-xl p-5 text-white">
        <div className="flex justify-between items-start mb-6">
          <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded">Optimized</span>
          <span className="text-[10px] text-white/40">v2.4</span>
        </div>
        <div className="space-y-1.5">
          <div className="text-[32px] font-semibold tracking-[-0.03em] leading-none">94.2%</div>
          <div className="text-[11px] text-emerald-400">Predicted Success Score</div>
        </div>
        <div className="flex items-center gap-2 pt-4 mt-4 border-t border-white/10">
          <Activity className="size-3.5 text-amber-400" />
          <span className="text-[11px] text-white/50">Risk mitigation active</span>
        </div>
      </div>

      {/* Operating Assumptions */}
      <div className="bg-white rounded-xl border border-stone-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[14px] font-semibold text-stone-900">Assumptions</h3>
            <p className="text-[11px] text-stone-400 mt-0.5">Saturday forecast</p>
          </div>
          <ShieldCheck className="size-4 text-stone-300" />
        </div>

        <div className="space-y-2.5">
          {assumptions.map((item, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-lg border ${item.bg}`}>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] font-medium text-stone-900">{item.label}</span>
                <span className="text-[10px] text-stone-400">Confidence: 92%</span>
              </div>
              <span className={`text-[11px] font-medium ${item.color}`}>{item.risk}</span>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full h-9 rounded-lg border-stone-200 text-[12px] text-stone-500 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all gap-2 mt-4">
          Verify with AI
          <ArrowRight className="size-3.5" />
        </Button>
      </div>

      {/* Decision Terminal */}
      <div className="bg-emerald-50 rounded-xl border border-emerald-100 p-5">
        <div className="flex items-center gap-3 mb-3">
          <CheckCircle2 className="size-4 text-emerald-600" />
          <div>
            <span className="text-[13px] font-semibold text-stone-900 block leading-none">Decision Terminal</span>
            <span className="text-[11px] text-stone-400 mt-0.5 block">Ready for publishing</span>
          </div>
        </div>
        <p className="text-[12px] text-stone-500 leading-relaxed mb-4">
          The current operational posture is ready to be published to all departments.
        </p>
        <Button className="w-full h-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[12px] font-medium">
          Broadcast Plan
        </Button>
      </div>
    </div>
  );
}
