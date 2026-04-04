'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, ArrowRight, ShieldCheck, Sparkles, Send, Zap } from 'lucide-react';

interface ApprovalPanelProps {
  selectedMode: string;
  isApproved: boolean;
  onApprove: () => void;
}

export function ApprovalPanel({ selectedMode, isApproved, onApprove }: ApprovalPanelProps) {
  const [approving, setApproving] = useState(false);

  const handleApprove = () => {
    setApproving(true);
    setTimeout(() => {
      setApproving(false);
      onApprove();
    }, 2000);
  };

  if (isApproved) return null;

  return (
    <Card className="border-4 border-stone-900 bg-white shadow-premium overflow-hidden rounded-[4rem] mt-32 animate-in fade-in zoom-in-95 duration-1000 relative group">
      {/* Dynamic Background Pulse */}
      <div className="absolute inset-0 -z-10 opacity-5 bg-gradient-to-br from-emerald-500 to-stone-900 group-hover:opacity-10 transition-opacity duration-1000" />
      
      <CardContent className="p-20 lg:p-32 flex flex-col xl:flex-row gap-24 items-center justify-between relative z-10">
        
        <div className="flex-1 space-y-16">
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-14 rounded-[1.5rem] bg-stone-900 flex items-center justify-center text-white shadow-premium ring-8 ring-stone-50">
                <ShieldCheck className="size-7" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-black text-stone-900 uppercase tracking-[0.4em]">Executive Authorization Required</span>
                <div className="flex items-center gap-2">
                    <span className="size-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">Protocol Node: RCT-9.22.X</span>
                </div>
              </div>
            </div>
            <h2 className="text-5xl font-black tracking-tighter text-stone-900 uppercase leading-none">Finalize Operational Directives</h2>
            <p className="text-stone-400 text-base font-bold uppercase tracking-[0.15em] leading-relaxed max-w-3xl">
              This action will broadcast department-ready action briefs for Kuriftu Lakeside Resort's Saturday operations. Your approval triggers a 60-second rollout to all 12 operational departments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-stone-50/50 p-14 rounded-[3.5rem] border-2 border-stone-100 shadow-soft relative overflow-hidden group/box">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover/box:rotate-12 transition-transform duration-700">
                <Zap className="size-32" />
            </div>
            
            <div className="space-y-4 relative z-10">
              <span className="block text-[11px] text-stone-400 uppercase tracking-[0.3em] font-black border-b border-stone-200 pb-3 mb-6">Active Operational Mode</span>
              <div className="flex items-center gap-4">
                  <Badge className="bg-stone-900 text-white rounded-xl px-5 h-10 text-[10px] font-black uppercase tracking-[0.3em] shadow-premium">
                    {selectedMode.toUpperCase()}
                  </Badge>
                  <span className="text-lg font-black text-stone-900 tracking-tight uppercase">
                    {selectedMode === 'protect' && 'Protect Guest Experience'}
                    {selectedMode === 'yield' && 'High Yield Strategy'}
                    {selectedMode === 'balance' && 'Neutral Balance'}
                  </span>
              </div>
            </div>
            <div className="space-y-4 relative z-10">
              <span className="block text-[11px] text-stone-400 uppercase tracking-[0.3em] font-black border-b border-stone-200 pb-3 mb-6">AI-Quantified Tradeoff</span>
              <span className="text-sm text-stone-600 font-bold uppercase tracking-[0.15em] leading-relaxed block">
                {selectedMode === 'protect' && '4 Non-critical engineering jobs deferred for guest response'}
                {selectedMode === 'yield' && 'Staffing density restricted to leisure zones for maximize RevPar'}
                {selectedMode === 'balance' && 'Moderate breakfast queue risk for stable cost maintenance'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-5 text-[11px] text-stone-400 font-black uppercase tracking-[0.3em] bg-stone-50 w-fit px-8 py-3 rounded-2xl border border-stone-100">
            <AlertCircle className="size-5 text-stone-900" />
            <span>Verification Node: GM_DAWIT_T • KURIFTU_LAKESIDE</span>
          </div>
        </div>

        <div className="flex flex-col gap-8 min-w-[420px] w-full xl:w-auto">
          <Button 
            size="lg" 
            className="w-full bg-stone-900 hover:bg-black text-white shadow-premium border-none h-32 text-base font-black uppercase tracking-[0.4em] transition-all group rounded-[2.5rem] hover:translate-y-[-4px] relative active:scale-95"
            onClick={handleApprove}
            disabled={approving}
          >
            {approving ? (
              <span className="flex flex-col items-center gap-4">
                <span className="animate-spin rounded-full h-8 w-8 border-4 border-stone-700 border-b-white"></span>
                <span className="text-[10px] tracking-[0.5em]">Broadcasting Nodes...</span>
              </span>
            ) : (
              <span className="flex items-center justify-between w-full px-12">
                Approve & Publish
                <Send className="size-8 group-hover:translate-x-4 transition-transform text-emerald-400" />
              </span>
            )}
          </Button>
          <div className="grid grid-cols-2 gap-6">
             <Button variant="outline" className="text-stone-400 hover:text-stone-900 hover:bg-stone-50 text-[10px] font-black uppercase tracking-[0.3em] h-16 rounded-2xl border-2 border-stone-100 shadow-soft transition-all">
                Export Intel
             </Button>
             <Button variant="ghost" className="text-stone-400 hover:text-stone-900 hover:bg-transparent text-[10px] font-black uppercase tracking-[0.3em] h-16 rounded-2xl transition-all">
                Review Nodes
             </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
