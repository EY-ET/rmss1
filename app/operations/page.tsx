'use client';

import { OperationsBoard } from '@/components/dashboard/operations-board';
import { Zap } from 'lucide-react';

export default function OperationsPage() {
  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Operations</h2>
          <p className="text-[13px] text-stone-400 mt-1">Task management across departments</p>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-stone-500 bg-stone-50 border border-stone-200 rounded-lg px-3 py-1.5">
          <Zap className="size-3.5 text-emerald-500" />
          7 active sections
        </div>
      </div>
      <OperationsBoard />
    </div>
  );
}
