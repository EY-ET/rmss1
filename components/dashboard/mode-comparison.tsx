'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Zap, Scale, ArrowRight, CheckCircle2, TrendingUp, AlertCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ModeComparisonProps {
  selectedMode: string | null;
  setSelectedMode: (mode: string) => void;
}

export function ModeComparison({ selectedMode, setSelectedMode }: ModeComparisonProps) {
  const modes = [
    {
      id: 'protect',
      title: 'Protect Guest Experience',
      description: 'Prioritize guest satisfaction and responsiveness above all operational nodes. Best for high-occupancy Saturdays.',
      icon: ShieldCheck,
      score: '94.2%',
      rank: '#1 Recommended',
      color: 'emerald',
      cost: 'High',
      tradeoff: 'Engineering Delay'
    },
    {
      id: 'balance',
      title: 'Neutral Balance',
      description: 'Stabilize labor costs while maintaining baseline service levels. Accept moderate queue risks in leisure zones.',
      icon: Scale,
      score: '82.5%',
      rank: '#2 Alternative',
      color: 'stone',
      cost: 'Optimal',
      tradeoff: 'Queue Latency'
    },
    {
      id: 'yield',
      title: 'High Yield Strategy',
      description: 'Maximize RevPar by restricting staffing density to revenue-generating leisure zones. Higher fatigue risk.',
      icon: Zap,
      score: '76.8%',
      rank: '#3 Aggressive',
      color: 'amber',
      cost: 'Low',
      tradeoff: 'Staff Fatigue'
    },
  ];

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000 pb-20">
      <div className="flex flex-col gap-6 px-4">
        <h3 className="text-sm font-black text-stone-900 uppercase tracking-[0.3em] flex items-center gap-4">
            <Sparkles className="size-5 text-teal-400" />
            Strategic Posture Selection
        </h3>
        <p className="text-stone-500 font-bold text-[13px] uppercase tracking-widest leading-relaxed max-w-2xl">
            Select the operational mode for tomorrow. Agents will calibrate all 12 departments based on your choice.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {modes.map((mode) => (
          <Card 
            key={mode.id}
            onClick={() => setSelectedMode(mode.id)}
            className={`cursor-pointer transition-all duration-700 rounded-[3.5rem] overflow-hidden border-4 relative group hover:scale-[1.02] ${
              selectedMode === mode.id 
                ? 'border-stone-900 shadow-premium' 
                : 'border-stone-100 bg-white/50 grayscale hover:grayscale-0 hover:border-stone-400 shadow-soft'
            }`}
          >
            {selectedMode === mode.id && (
                <div className="absolute top-8 right-8 z-10 animate-in zoom-in duration-500">
                    <CheckCircle2 className="size-8 text-stone-900 fill-emerald-400" />
                </div>
            )}
            
            <CardHeader className="p-12 pb-8">
              <div className={`size-20 rounded-[2rem] flex items-center justify-center mb-10 transition-all duration-700 shadow-xl ${
                mode.color === 'emerald' ? 'bg-emerald-500 text-white' :
                mode.color === 'amber' ? 'bg-amber-500 text-white' : 'bg-stone-900 text-white'
              } group-hover:scale-110 group-hover:rotate-6`}>
                <mode.icon className="size-10" />
              </div>
              <Badge className={`w-fit mb-6 h-8 px-5 rounded-full text-[11px] font-black uppercase tracking-widest border-none ${
                mode.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                mode.color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-stone-50 text-stone-900'
              }`}>
                {mode.rank}
              </Badge>
              <CardTitle className="text-3xl font-black text-stone-900 tracking-tighter uppercase leading-tight">{mode.title}</CardTitle>
              <CardDescription className="text-stone-600 font-bold text-[14px] uppercase tracking-widest leading-relaxed mt-6">
                {mode.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-12 pt-0 space-y-12">
              <div className="grid grid-cols-2 gap-6 pb-12 border-b border-stone-100">
                <div className="space-y-3">
                  <span className="text-[12px] font-black text-stone-400 uppercase tracking-widest block">Success Score</span>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-stone-900 tracking-tight">{mode.score}</span>
                    <TrendingUp className="size-5 text-emerald-500" />
                  </div>
                </div>
                <div className="space-y-3">
                  <span className="text-[12px] font-black text-stone-400 uppercase tracking-widest block">Operating Cost</span>
                  <span className="text-lg font-black text-stone-900 tracking-tight uppercase">{mode.cost}</span>
                </div>
              </div>

              <div className="bg-stone-50 p-8 rounded-[2rem] border-2 border-stone-100/50 flex items-center justify-between group-hover:bg-white transition-colors duration-500">
                <div className="space-y-2">
                    <span className="text-[11px] font-black text-stone-400 uppercase tracking-[0.3em] block">Major Tradeoff</span>
                    <span className="text-[12px] font-black text-stone-900 uppercase tracking-widest leading-none">{mode.tradeoff}</span>
                </div>
                <AlertCircle className="size-6 text-stone-200 group-hover:text-amber-500 transition-colors" />
              </div>

              <Button 
                variant={selectedMode === mode.id ? 'default' : 'outline'} 
                className={`w-full h-16 rounded-[1.5rem] font-black uppercase tracking-[0.3em] text-[11px] transition-all flex items-center justify-between px-10 shadow-xl hover:-translate-y-1 ${
                  selectedMode === mode.id ? 'bg-stone-900 text-white border-none' : 'border-2 border-stone-100 text-stone-400 hover:text-stone-900'
                }`}
              >
                {selectedMode === mode.id ? 'Mode Selected' : 'Simulate Mode'}
                <ArrowRight className="size-5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
