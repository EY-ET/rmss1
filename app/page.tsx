'use client';

import { useState } from 'react';
import { TomorrowOverview } from '@/components/dashboard/tomorrow-overview';
import { AIInsights } from '@/components/dashboard/ai-insights';
import { ModeComparison } from '@/components/dashboard/mode-comparison';
import { ModeSimulation } from '@/components/dashboard/mode-simulation';
import { ApprovalPanel } from '@/components/dashboard/approval-panel';
import { DepartmentBriefs } from '@/components/dashboard/department-briefs';
import { RoleTree } from '@/components/dashboard/role-tree';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Activity, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [isApproved, setIsApproved] = useState(false);

  const handleApprove = () => {
    setIsApproved(true);
  };

  return (
    <div className="w-full pb-64 selection:bg-stone-100 selection:text-stone-900 animate-in fade-in duration-1000">
      
      {/* 1. Header Area - UX Pro Max Design */}
      <div className="flex flex-col lg:flex-row items-center justify-between py-12 mb-12 border-b border-stone-100 relative overflow-hidden group">
        {/* Subtle Background Accent */}
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
            <Sparkles className="size-48" />
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-5">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium ring-4 ring-stone-50 transition-all hover:scale-110">
               <Sparkles className="size-6 text-teal-400 group-hover:animate-pulse" />
             </div>
             <div className="space-y-1">
                <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Resort Control Tower</h2>
                <div className="flex items-center gap-3">
                    <span className="text-[12px] font-black text-stone-400 uppercase tracking-[0.3em]">AI-Operational Node System</span>
                    <Badge className="bg-stone-50 text-stone-600 border-stone-100 font-black tracking-widest text-[9px] h-5 rounded-full px-3">v2.4.92</Badge>
                </div>
             </div>
          </div>
          <div className="flex items-center gap-8 text-[12px] font-black uppercase tracking-[0.25em] text-stone-600 leading-none">
             <div className="flex items-center gap-3">
                <Activity className="size-4 text-emerald-500" />
                <span>Simulation Active</span>
             </div>
             <div className="size-1.5 bg-stone-100 rounded-full" />
             <div className="flex items-center gap-3">
                <ShieldCheck className="size-4 text-stone-400" />
                <span>Secure Sync: 22ms</span>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-8 lg:mt-0">
            <Button variant="outline" className="h-14 px-10 rounded-2xl border-stone-100 text-[11px] font-black uppercase tracking-[0.2em] text-stone-500 border-2 hover:bg-stone-50 transition-all font-bold shadow-sm">
                Export Intel
            </Button>
            <Badge className="h-14 px-12 rounded-2xl border-none bg-stone-900 text-stone-100 font-black uppercase tracking-[0.3em] text-[12px] shadow-premium">
               Live Control Node
            </Badge>
        </div>
      </div>

      {/* 2. Main Dashboard Layout */}
      <div className="space-y-32">
         <AIInsights />
         <TomorrowOverview />
         
         <div className="pt-32 border-t border-stone-100" id="mode-compare">
           <ModeComparison 
             selectedMode={selectedMode} 
             setSelectedMode={(m) => {
               setSelectedMode(m);
               if(isApproved) setIsApproved(false);
             }} 
           />
         </div>

         {selectedMode && (
           <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 space-y-32">
             <div className="relative">
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white px-10 py-3 rounded-full border-2 border-stone-100 shadow-soft">
                    <Zap className="size-5 text-emerald-500 fill-emerald-500" />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-stone-900 leading-none">Simulation Layer Injected</span>
                </div>
                <ModeSimulation selectedMode={selectedMode} />
             </div>
             
             <div className="mt-12">
               <ApprovalPanel 
                 selectedMode={selectedMode} 
                 isApproved={isApproved}
                 onApprove={handleApprove}
               />
             </div>
           </div>
         )}

         {isApproved && selectedMode && (
           <div className="pt-32 border-t border-emerald-100 space-y-32 relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-600 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] shadow-premium">
                Plan Official-Node: Published
             </div>
             <DepartmentBriefs />
             <div className="pt-32 border-t border-stone-100">
                <RoleTree isApproved={isApproved} />
             </div>
           </div>
         )}
      </div>
    </div>
  );
}
