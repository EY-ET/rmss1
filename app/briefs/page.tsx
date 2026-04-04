'use client';

import { Zap, Archive } from 'lucide-react';

export default function BriefsPage() {
  const briefs = [
    { date: 'Tomorrow, Sat Apr 5', mode: 'Protect Guest Experience', status: 'Published', active: true },
    { date: 'Fri Apr 4', mode: 'Balanced Throughput', status: 'Archived', active: false },
    { date: 'Thu Apr 3', mode: 'Recover Maintenance Debt', status: 'Archived', active: false },
    { date: 'Wed Apr 2', mode: 'Balanced Throughput', status: 'Archived', active: false },
  ];

  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Briefs</h2>
          <p className="text-[13px] text-stone-400 mt-1">Daily operational plans</p>
        </div>
        <span className="text-[12px] text-stone-400">{briefs.length} briefs</span>
      </div>

      <div className="space-y-3">
        {briefs.map((brief, i) => (
          <div key={i} className="flex items-center gap-4 p-5 bg-white rounded-xl border border-stone-200 hover:border-stone-300 transition-colors cursor-pointer group">
            <div className={`size-10 rounded-lg flex items-center justify-center ${brief.active ? 'bg-emerald-50 text-emerald-600' : 'bg-stone-50 text-stone-300'}`}>
              {brief.active ? <Zap className="size-4" /> : <Archive className="size-4" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2.5">
                <span className="text-[14px] font-semibold text-stone-900">{brief.mode}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded ${brief.active ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-stone-50 text-stone-400 border border-stone-100'}`}>
                  {brief.status}
                </span>
              </div>
              <span className="text-[12px] text-stone-400 mt-0.5 block">{brief.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
