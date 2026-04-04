'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Sparkles, Activity, Clock, Users, Wrench, Zap, Sliders, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ModeSimulationProps {
  selectedMode: string;
}

export function ModeSimulation({ selectedMode }: ModeSimulationProps) {
  const [bfStaffing, setBfStaffing] = useState([2]);
  const [overridePool, setOverridePool] = useState(true);

  // Dynamic values based on lever
  const staffDelta = bfStaffing[0];
  const queueTime = selectedMode === 'protect' ? Math.max(2, 6 - staffDelta * 2) : Math.max(4, 12 - staffDelta * 2);
  const readiness = selectedMode === 'protect' ? Math.min(100, 89 + staffDelta * 2) : Math.min(100, 75 + staffDelta * 2);

  return (
    <Card className="shadow-premium border-2 border-stone-900 mt-32 overflow-hidden relative rounded-[4rem] animate-in fade-in slide-in-from-bottom-10 duration-1000">
      <CardHeader className="bg-stone-900 text-white pb-16 p-12 lg:p-20 relative overflow-hidden">
        {/* Abstract Background Decal */}
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
            <Sliders className="size-64" />
        </div>
        
        <div className="flex flex-wrap justify-between items-end gap-10 relative z-10">
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <Badge className="bg-emerald-500 text-white font-black text-[12px] uppercase tracking-[0.4em] h-8 px-6 rounded-full border-none shadow-premium">
                Simulation Node: LIVE
              </Badge>
              <div className="flex items-center gap-2 text-[11px] text-white/60 font-black uppercase tracking-[0.3em] font-bold">
                <Activity className="size-3.5 animate-pulse" />
                Processing Calibration
              </div>
            </div>
            <CardTitle className="text-5xl font-black tracking-tighter uppercase leading-none text-white whitespace-nowrap">
              {selectedMode === 'protect' && 'Protect Guest Experience'}
              {selectedMode === 'yield' && 'High Yield Strategy'}
              {selectedMode === 'balance' && 'Neutral Balance'}
            </CardTitle>
            <CardDescription className="text-white/40 font-bold text-[12px] uppercase tracking-[0.3em] mt-3">
               Calibrating operational parameters for Kuriftu Lakeside Resort | Tomorrow, Sat Apr 4
            </CardDescription>
          </div>
          <div className="text-right space-y-4">
            <span className="block text-[12px] text-white/40 font-black uppercase tracking-[0.4em] leading-none mb-2">Authority Protocol</span>
            <span className="inline-flex items-center text-[11px] font-black text-white bg-white/10 backdrop-blur-xl px-8 py-3 rounded-2xl border border-white/10 uppercase tracking-[0.3em] shadow-xl">
              {overridePool || staffDelta !== 2 ? 'CALIBRATED BY GM DAWIT T.' : 'PRE-COMPUTED BY AGENTS'}
            </span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-stone-100">
          
          {/* LEFT: Operational Levers */}
          <div className="p-16 lg:p-20 bg-stone-50/20 space-y-20">
            <div className="space-y-10">
              <h3 className="text-[12px] font-black text-stone-900 uppercase tracking-[0.4em] mb-6 border-b-2 border-stone-900 w-fit pb-2">Active Strategy Nodes</h3>
              <ul className="space-y-6 text-[12px] text-stone-600 font-bold uppercase tracking-[0.2em] leading-relaxed">
                <li className="flex gap-4 items-start"><CheckCircle2 className="size-4 text-emerald-500 shrink-0" /> <span>Moves 3 multi-department floaters into breakfast zone</span></li>
                <li className="flex gap-4 items-start"><CheckCircle2 className="size-4 text-emerald-500 shrink-0" /> <span>Activates block-A suite priority for early check-ins</span></li>
                {selectedMode === 'protect' && <li className="flex gap-4 items-start"><CheckCircle2 className="size-4 text-amber-500 shrink-0" /> <span>Defers non-critical engineering maintenance (~4 nodes)</span></li>}
                <li className="flex gap-4 items-start"><CheckCircle2 className="size-4 text-emerald-500 shrink-0" /> <span>Synced with Saturday 14:00 PM Arrival Surge</span></li>
              </ul>
            </div>

            <div className="space-y-16">
              <h3 className="text-[12px] font-black text-stone-900 uppercase tracking-[0.4em] mb-6 border-b-2 border-stone-900 w-fit pb-2">Manual Calibration</h3>
              <div className="space-y-20">
                <div className="space-y-8">
                  <div className="flex justify-between items-end">
                    <Label className="text-stone-900 font-black flex flex-col gap-2">
                      <span className="uppercase tracking-[0.25em] text-[13px]">Breakfast Staffing Flex</span>
                      <span className="text-[11px] text-stone-500 uppercase tracking-widest font-black">AI Baseline: {selectedMode === 'protect' ? '+2' : '+0'} shifts</span>
                    </Label>
                    <div className="bg-stone-900 text-white px-6 py-2 rounded-2xl text-xl font-black tracking-tighter shadow-premium">
                        {staffDelta > 0 ? `+${staffDelta}` : staffDelta} <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Shifts</span>
                    </div>
                  </div>
                  <Slider 
                    value={bfStaffing} 
                    onValueChange={setBfStaffing} 
                    max={4} 
                    min={-4} 
                    step={1}
                    className="py-6 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-black text-stone-400 uppercase tracking-widest leading-none mt-2">
                      <span>Minimum (Cautious)</span>
                      <span>Aggressive Surge</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-8 bg-white rounded-[2.5rem] border-2 border-stone-100 transition-all hover:border-stone-900 shadow-soft hover:shadow-premium group/switch cursor-pointer transform hover:scale-[1.02]">
                  <Label className="text-stone-900 font-black flex flex-col gap-2 cursor-pointer">
                    <span className="uppercase tracking-[0.2em] text-[13px]">Elevated Pool Coverage</span>
                    <span className="text-[11px] text-stone-400 uppercase tracking-widest font-black">Adaptive Leisure Deployment</span>
                  </Label>
                  <Switch checked={overridePool} onCheckedChange={setOverridePool} className="data-[state=checked]:bg-emerald-600 scale-150 ring-stone-100 ring-4" />
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: Simulated Outcomes Nodes */}
          <div className="p-16 lg:p-20 bg-white space-y-16">
            <h3 className="text-[12px] font-black text-stone-900 uppercase tracking-[0.4em] mb-6 border-b-2 border-stone-900 w-fit pb-2">Outcome Projections</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {[
                { label: 'Breakfast Peak Queue', val: queueTime, unit: 'min', icon: Clock, color: 'text-amber-500' },
                { label: 'Room Ready by 3PM', val: readiness, unit: '%', icon: Users, color: 'text-emerald-500' },
                { label: 'Pool Response Speed', val: overridePool ? '< 2' : '4', unit: 'min', icon: Activity, color: 'text-emerald-500' },
                { label: 'Labor Cost Variance', val: `+${selectedMode === 'protect' ? 8 + staffDelta : 3 + staffDelta}%`, unit: '', icon: Zap, color: 'text-stone-900' }
              ].map((outcome, i) => (
                <Card key={i} className="border-2 border-stone-100 shadow-soft bg-white rounded-[2.5rem] p-10 flex flex-col justify-between hover:border-stone-900 transition-all duration-500 hover:shadow-premium group/card">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                       <span className="block text-[12px] font-black text-stone-500 uppercase tracking-[0.25em]">{outcome.label}</span>
                       <outcome.icon className={`size-5 ${outcome.color}`} />
                    </div>
                    <div className="text-5xl font-black text-stone-900 transition-all duration-700 tracking-tighter group-hover/card:scale-110 origin-left mb-2">
                      {outcome.val} <span className="text-sm uppercase text-stone-300 font-black tracking-[0.2em]">{outcome.unit}</span>
                    </div>
                  </div>
                  <div className="mt-8 flex items-center gap-2">
                    <span className="text-[10px] font-black text-stone-400 uppercase tracking-[0.3em]">Confidence Node: 91%</span>
                  </div>
                </Card>
              ))}
            </div>

            <div className="bg-stone-900 text-white rounded-[3rem] p-12 shadow-premium space-y-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                    <Activity className="size-24" />
                </div>
               <h4 className="text-[12px] font-black text-white/40 uppercase tracking-[0.4em] pb-6 border-b border-white/10 relative z-10">Impact Summary</h4>
               <div className="space-y-8 relative z-10">
                 <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/10">
                   <span className="text-white/50 font-black uppercase text-[11px] tracking-[0.25em]">Global Multiplier</span>
                   <span className="font-black text-white text-xl tracking-tight">1.24x Effectiveness</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/10">
                   <span className="text-white/50 font-black uppercase text-[11px] tracking-[0.25em]">Engineering Risk</span>
                   <span className="font-black text-amber-500 text-xl tracking-tight">{selectedMode === 'yield' ? 'Minimal' : 'Medium-Low'}</span>
                 </div>
                 <Button variant="outline" className="w-full h-14 bg-white/10 border-white/20 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-white hover:text-stone-900 transition-all h-16 shadow-xl">
                    Generate Sensitivity Map
                 </Button>
               </div>
            </div>
          </div>

          {/* RIGHT: Operational Calibration Pipeline */}
          <div className="p-16 lg:p-20 bg-stone-50/40 space-y-16">
            <h3 className="text-[12px] font-black text-stone-900 uppercase tracking-[0.4em] mb-6 border-b-2 border-stone-900 w-fit pb-2">Calibration Pipeline</h3>
            <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-[15px] before:w-1 before:bg-stone-100 before:rounded-full">
              {[
                { label: 'Housekeeping draft ready', active: true },
                { label: 'Maintenance conflicts resolved', active: true },
                { label: 'F&B supply check sync', active: true },
                { label: 'Front office shift note: Sat', active: true },
                { label: 'Operational nodes validated', active: true }
              ].map((status, i) => (
                <div key={i} className="flex gap-8 items-start relative bg-transparent group/step cursor-default">
                  <div className={`size-8 rounded-full border-[6px] border-white ring-2 ring-stone-100 z-10 transition-all duration-700 ${status.active ? 'bg-stone-900 ring-stone-900/10' : 'bg-stone-100'} group-hover/step:scale-125 group-hover/step:ring-stone-900`} />
                  <div className="space-y-2">
                    <span className="text-[12px] text-stone-900 font-black uppercase tracking-[0.3em] block leading-none">{status.label}</span>
                    <span className="text-[10px] text-stone-400 font-black uppercase tracking-[0.4em] leading-none font-bold">Verified: Node 6.223.1</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-[3rem] p-12 border-2 border-stone-100 space-y-10 shadow-soft group hover:border-stone-900 transition-all">
              <h4 className="text-[11px] font-black text-stone-500 uppercase tracking-[0.4em] mb-4">Baseline Calibration</h4>
              <ul className="space-y-8">
                <li className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.3em]">
                  <span className="text-stone-400">Weather Bias</span>
                  <span className="text-stone-900 font-black tracking-tight bg-stone-50 px-4 py-2 rounded-xl ring-1 ring-stone-100">Clear Forecast</span>
                </li>
                <li className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.3em]">
                  <span className="text-stone-400">Inventory Node</span>
                  <span className="text-stone-900 font-black tracking-tight bg-stone-50 px-4 py-2 rounded-xl ring-1 ring-stone-100 shadow-sm">Full Sync: 12ms</span>
                </li>
                <li className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.3em]">
                  <span className="text-stone-400">Staff Buffer</span>
                  <span className="text-stone-900 font-black tracking-tight bg-stone-50 px-4 py-2 rounded-xl ring-1 ring-stone-100">Active (4%)</span>
                </li>
              </ul>
            </div>
          </div>
          
        </div>
      </CardContent>
    </Card>
  );
}
