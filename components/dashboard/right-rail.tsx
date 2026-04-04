'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle2, TrendingUp, Zap, ArrowRight, ShieldCheck, PieChart, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function RightRail() {
  const assumptions = [
    { label: 'Leisure Arrival Surge', risk: 'High', color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' },
    { label: 'Breakfast Efficiency', risk: 'Stable', color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    { label: 'Staff Energy Index', risk: 'Medium', color: 'text-stone-500', bg: 'bg-stone-500/10 border-stone-500/20' },
  ];

  return (
    <div className="w-full h-full flex flex-col gap-10 animate-in slide-in-from-right-10 fade-in duration-700">
      <div className="space-y-4">
        <h3 className="text-[12px] font-black text-stone-900 uppercase tracking-[0.3em] px-2 flex items-center gap-3">
            <Activity className="size-4" />
            Active Intel Nodes
        </h3>
        
        {/* Risk Graph Visual */}
        <Card className="shadow-none border-none bg-stone-900 rounded-[2.5rem] p-8 text-white overflow-hidden relative shadow-2xl group hover:translate-y-[-4px] transition-all duration-500 cursor-pointer">
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-[30deg] transition-transform duration-700">
                <PieChart className="size-20" />
            </div>
            
            <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-start">
                    <Badge className="bg-emerald-500 text-white border-none rounded-full px-5 h-7 text-[10px] font-black uppercase tracking-widest font-bold">Optimized</Badge>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Resort Core v2.4</div>
                </div>
                
                <div className="space-y-3">
                    <div className="text-4xl font-black tracking-tighter leading-none">94.2%</div>
                    <div className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-400">Predicted Success Score</div>
                </div>
                
                <div className="flex items-center gap-2 pt-6 border-t border-white/10">
                    <Zap className="size-4 text-amber-500 fill-amber-500" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-white/70">Risk Mitigation Activated</span>
                </div>
            </div>
        </Card>
      </div>

      <div className="flex-1 space-y-8">
        <Card className="shadow-none border-stone-100 bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-8 space-y-8 border-2 shadow-soft hover:shadow-premium transition-all duration-500 overflow-hidden group">
            <div className="flex items-center justify-between">
                <CardHeader className="p-0">
                    <CardTitle className="text-sm font-black uppercase tracking-[0.2em] text-stone-900">Operating Assumptions</CardTitle>
                    <CardDescription className="text-[11px] font-black uppercase tracking-widest text-stone-500 mt-2">Saturday, Apr 4 Forecast</CardDescription>
                </CardHeader>
                <div className="size-10 bg-stone-50 rounded-xl flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-all duration-500">
                    <ShieldCheck className="size-5" />
                </div>
            </div>

            <div className="space-y-4">
                {assumptions.map((item, i) => (
                    <div key={i} className={`flex items-center justify-between p-6 rounded-2xl border transition-all duration-500 ${item.bg}`}>
                        <div className="flex flex-col gap-2">
                            <span className="text-[12px] font-black uppercase tracking-widest text-stone-900 leading-none">{item.label}</span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Confidence: 92%</span>
                        </div>
                        <Badge variant="ghost" className={`text-[11px] font-black uppercase tracking-widest h-8 px-4 border-none ${item.color} bg-white shadow-sm font-bold`}>
                            {item.risk}
                        </Badge>
                    </div>
                ))}
            </div>

            <Button variant="outline" className="w-full h-14 rounded-2xl border-stone-100 text-[11px] font-black uppercase tracking-[0.25em] text-stone-500 hover:bg-stone-900 hover:text-white hover:border-none transition-all gap-4 font-bold border-2 shadow-sm">
                Verify with Agents
                <ArrowRight className="size-4" />
            </Button>
        </Card>

        {/* Global Action Node */}
        <Card className="shadow-none border-stone-100 bg-emerald-50/20 rounded-[2.5rem] p-8 space-y-6 border-dashed border-2 relative overflow-hidden group">
            <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                   <div className="size-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm ring-1 ring-emerald-100">
                      <CheckCircle2 className="size-6" />
                   </div>
                   <div className="flex flex-col">
                       <span className="text-sm font-black text-stone-900 uppercase tracking-widest leading-none">Decision Terminal</span>
                       <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest mt-2">Ready for publishing</span>
                   </div>
                </div>
                <p className="text-[12px] font-bold leading-relaxed tracking-tight text-stone-600 uppercase tracking-wider">
                    The currently simulated posture "Protect Guest Experience" is ready to be published to all 12 operational departments.
                </p>
                <Button className="w-full h-16 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] shadow-xl hover:translate-y-[-2px] transition-all border-none">
                    Broadcast Tomorrow's Plan
                </Button>
            </div>
        </Card>
      </div>
    </div>
  );
}
