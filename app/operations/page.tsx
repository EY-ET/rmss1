'use client';

import { OperationsBoard } from '@/components/dashboard/operations-board';
import { Badge } from '@/components/ui/badge';
import { Zap, Activity, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OperationsPage() {
  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium transition-all hover:scale-110">
               <Zap className="size-6 text-emerald-400 font-bold" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Operational Workspace Node</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Real-time resort status and task management synchronized across 12 core departments
          </p>
        </div>
        <div className="flex items-center gap-4">
            <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
                <Activity className="size-4 mr-2 text-emerald-500" />
                7 Active Sections
            </Badge>
            <Button variant="ghost" size="icon" className="size-12 rounded-xl text-stone-300 hover:text-stone-900 hover:bg-stone-50 transition-all">
                <ArrowRight className="size-6" />
            </Button>
        </div>
      </div>

      <div className="mt-12">
        <OperationsBoard />
      </div>
    </div>
  );
}
