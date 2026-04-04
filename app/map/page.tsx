'use client';

import React, { useState } from 'react';
import { ResortHeatmap } from '@/components/dashboard/resort-heatmap';
import { useResort } from '@/components/resort-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRightLeft, ShieldCheck, Zap, Activity, Info } from 'lucide-react';

export default function MapPage() {
  const { activeBranch, allocateEmployees } = useResort();
  const [fromZone, setFromZone] = useState<string>('');
  const [toZone, setToZone] = useState<string>('');
  const [amount, setAmount] = useState([5]);

  const handleAllocate = () => {
    if (fromZone && toZone && fromZone !== toZone) {
      allocateEmployees(fromZone, toZone, amount[0]);
    }
  };

  const selectedFromZone = activeBranch.zones.find(z => z.id === fromZone);

  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <ResortHeatmap />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
         {/* Allocation Control Module */}
         <Card className="lg:col-span-1 shadow-none border-2 border-stone-900 bg-stone-900 rounded-[3rem] overflow-hidden text-white">
            <CardHeader className="p-10 border-b border-white/10">
                <CardTitle className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4">
                    <ArrowRightLeft className="size-6 text-emerald-400" />
                    Personnel Allocation
                </CardTitle>
                <div className="text-[11px] font-black text-white/40 uppercase tracking-widest mt-4">Manual Override Node</div>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
                <div className="space-y-6">
                    <div className="space-y-3">
                        <label className="text-[11px] font-black text-white/40 uppercase tracking-[0.2em]">Source Zone</label>
                        <Select onValueChange={setFromZone} value={fromZone}>
                            <SelectTrigger className="h-14 bg-white/5 border-white/10 rounded-2xl text-[12px] font-black uppercase tracking-widest focus:ring-emerald-500">
                                <SelectValue placeholder="Select Origin" />
                            </SelectTrigger>
                            <SelectContent className="bg-stone-900 border-white/10 text-white rounded-2xl">
                                {activeBranch.zones.map(z => (
                                    <SelectItem key={z.id} value={z.id} className="text-[12px] font-black uppercase py-3 focus:bg-white/10">
                                        {z.label} ({z.count})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex justify-center py-2">
                        <div className="size-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                            <Zap className="size-4 text-emerald-400" />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[11px] font-black text-white/40 uppercase tracking-[0.2em]">Destination Node</label>
                        <Select onValueChange={setToZone} value={toZone}>
                            <SelectTrigger className="h-14 bg-white/5 border-white/10 rounded-2xl text-[12px] font-black uppercase tracking-widest focus:ring-emerald-500">
                                <SelectValue placeholder="Select Target" />
                            </SelectTrigger>
                            <SelectContent className="bg-stone-900 border-white/10 text-white rounded-2xl">
                                {activeBranch.zones.map(z => (
                                    <SelectItem key={z.id} value={z.id} className="text-[12px] font-black uppercase py-3 focus:bg-white/10">
                                        {z.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-white/10">
                    <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-white/40">
                        <span>Transfer Volume</span>
                        <span className="text-white bg-white/10 px-3 py-1 rounded-full">{amount[0]} Nodes</span>
                    </div>
                    <Slider 
                        value={amount} 
                        onValueChange={setAmount} 
                        max={selectedFromZone ? selectedFromZone.count : 50} 
                        step={1} 
                        className="py-4 cursor-pointer"
                    />
                </div>

                <Button 
                    onClick={handleAllocate}
                    disabled={!fromZone || !toZone || fromZone === toZone}
                    className="w-full h-16 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-stone-900 font-black uppercase tracking-[0.2em] text-[12px] shadow-xl disabled:opacity-30 transition-all active:scale-95"
                >
                    Exec Allocation Protocol
                </Button>
            </CardContent>
         </Card>

         {/* Protocol Insights */}
         <div className="lg:col-span-2 space-y-8">
            <div className="p-10 bg-white border-2 border-stone-100 rounded-[3rem] shadow-soft">
               <h3 className="text-sm font-black text-stone-900 uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                  <ShieldCheck className="size-5 text-emerald-500" />
                  Allocation Logic & Risk
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 bg-stone-50 rounded-[2rem] space-y-4">
                     <div className="flex items-center gap-3 text-stone-900 font-black text-[12px] uppercase tracking-widest">
                        <Activity className="size-4" />
                        Network Impact
                     </div>
                     <p className="text-[12px] text-stone-500 font-black leading-relaxed uppercase tracking-widest">
                        Transferring {amount[0]} nodes from {selectedFromZone?.label || 'Origin'} will result in a -{Math.round((amount[0] / (selectedFromZone?.capacity || 100)) * 100)}% density shift.
                     </p>
                  </div>
                  <div className="p-8 bg-stone-50 rounded-[2rem] space-y-4">
                     <div className="flex items-center gap-3 text-stone-300 font-black text-[12px] uppercase tracking-widest">
                        <Info className="size-4" />
                        Optimization Suggestion
                     </div>
                     <p className="text-[12px] text-stone-400 font-black leading-relaxed uppercase tracking-widest">
                        AI Model suggests maintaining a minimum of 8 personnel in {selectedFromZone?.label || 'Origin'} to ensure core operational stability.
                     </p>
                  </div>
               </div>
            </div>

            <div className="p-10 bg-emerald-50 border-2 border-emerald-100 rounded-[3rem] shadow-soft flex items-center justify-between">
                <div className="space-y-2">
                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">Operational Readiness</span>
                    <h4 className="text-2xl font-black text-emerald-900 uppercase tracking-tighter leading-none">Protocol Verified</h4>
                </div>
                <div className="flex items-center gap-2">
                    {[1,2,3,4,5].map(i => (
                        <div key={i} className="w-1.5 h-8 bg-emerald-200 rounded-full" />
                    ))}
                    <div className="w-1.5 h-8 bg-emerald-500 rounded-full animate-pulse" />
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}
