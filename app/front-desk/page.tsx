'use client';

import { BookingTerminal } from '@/components/dashboard/booking-terminal';
import { Badge } from '@/components/ui/badge';
import { Key, Activity, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FrontDeskPage() {
  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      {/* Visual Sub-Header */}
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100 relative group overflow-hidden">
        <div className="space-y-4 relative z-10 transition-transform duration-700 group-hover:translate-x-2">
          <div className="flex items-center gap-6">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium ring-4 ring-stone-50 group-hover:rotate-12 transition-transform duration-500">
               <Key className="size-6 text-emerald-400" />
             </div>
             <h2 className="text-5xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Front Desk Hub</h2>
          </div>
          <p className="text-stone-500 text-[13px] font-black uppercase tracking-widest leading-relaxed max-w-2xl">
            Live guest registration and asset management terminal for the Kuriftu operational network.
          </p>
        </div>
        
        <div className="flex items-center gap-6">
            <div className="flex flex-col items-end gap-1.5 group-hover:scale-105 transition-transform duration-500">
                <span className="text-[11px] font-black text-stone-300 uppercase tracking-[0.4em]">NODE STATUS</span>
                <Badge variant="outline" className="h-10 px-6 rounded-2xl border-stone-100 bg-stone-50 text-emerald-600 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
                    <Activity className="size-4 mr-2" />
                    Synchronized
                </Badge>
            </div>
            <Button variant="ghost" size="icon" className="size-16 rounded-3xl text-stone-100 hover:text-stone-900 hover:bg-stone-50 transition-all border-2 border-stone-100/50 hover:border-stone-100 shadow-soft">
                <ArrowRight className="size-8" />
            </Button>
        </div>

        {/* Decorative Background Accent */}
        <div className="absolute right-0 top-0 p-12 opacity-[0.03] pointer-events-none group-hover:scale-110 group-hover:opacity-[0.05] transition-all duration-1000">
            <Key className="size-64 -rotate-12" />
        </div>
      </div>

      <BookingTerminal />
    </div>
  );
}
