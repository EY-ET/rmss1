'use client';

import * as React from 'react';
import { 
  Bell, 
  Search, 
  Settings, 
  LayoutDashboard, 
  ChevronRight, 
  Activity, 
  ShieldCheck, 
  Zap,
  Bot
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useResort } from '@/components/resort-context';

export function TopBar() {
  const { activeBranch } = useResort();

  return (
    <header className="sticky top-0 z-30 flex h-24 w-full items-center justify-between border-b border-stone-100 bg-white/80 px-12 backdrop-blur-3xl animate-in fade-in slide-in-from-top-4 duration-1000">
      
      {/* 1. Left: Branding & Context Node */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-2.5 rounded-xl text-white shadow-premium ring-4 ring-stone-50">
               <Zap className="size-5 text-emerald-400" />
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] leading-none mb-1.5">Active Network Node</span>
                <div className="flex items-center gap-3">
                    <h1 className="text-xl font-black tracking-tighter text-stone-900 uppercase">Kuriftu Lakeside</h1>
                    <ChevronRight className="size-4 text-stone-200" />
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 font-black tracking-widest text-[10px] h-6 px-3 rounded-full">Primary Hub</Badge>
                </div>
             </div>
        </div>

        <div className="h-10 w-1 bg-stone-100 rounded-full mx-4" />

        <div className="flex items-center gap-8 group">
            <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em] leading-none">Sync Accuracy</span>
                <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[94%] shadow-sm" />
                    </div>
                    <span className="text-[11px] font-black text-stone-900">94.2%</span>
                </div>
            </div>
            <div className="flex flex-col gap-1.5 border-l border-stone-50 pl-8">
                <span className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em] leading-none">Latency</span>
                <span className="text-[11px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1.5">
                    <div className="size-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    22ms Secure
                </span>
            </div>
        </div>
      </div>

      {/* 2. Center: Global Intelligence Query */}
      <div className="hidden lg:flex flex-1 max-w-xl mx-20">
        <div className="relative w-full group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 size-5 text-stone-300 group-hover:text-stone-900 transition-colors" />
          <Input 
            placeholder="Query operational knowledge graph..." 
            className="h-14 w-full pl-16 pr-10 border-none bg-stone-50/50 rounded-2xl text-sm font-bold tracking-tight focus-visible:ring-stone-900 transition-all placeholder:text-stone-300" 
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-focus-within:opacity-100 transition-opacity">
            <Badge className="bg-white border-stone-200 text-stone-400 text-[9px] font-black h-5 px-1.5">CMD</Badge>
            <Badge className="bg-white border-stone-200 text-stone-400 text-[9px] font-black h-5 px-1.5">K</Badge>
          </div>
        </div>
      </div>

      {/* 3. Right: System Alerts & GM Controls */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 pr-4 border-r border-stone-100">
            <Button variant="ghost" size="icon" className="size-12 rounded-xl text-stone-400 hover:text-stone-900 hover:bg-stone-50 relative group">
                <Bell className="size-5" />
                <span className="absolute top-3 right-3 size-2.5 bg-amber-500 rounded-full border-4 border-white shadow-md animate-bounce" />
            </Button>
            <Button variant="ghost" size="icon" className="size-12 rounded-xl text-stone-400 hover:text-stone-900 hover:bg-stone-50">
                <Settings className="size-5" />
            </Button>
        </div>
        
        <div className="flex items-center gap-4 bg-stone-900 p-2 pl-6 rounded-[1.25rem] shadow-premium hover:translate-y-[-2px] transition-all cursor-pointer group">
            <div className="flex flex-col items-end gap-1">
                <span className="text-[11px] font-black text-white uppercase tracking-[0.2em] leading-none">GM Authorized</span>
                <span className="text-[9px] text-white/40 font-black uppercase tracking-[0.1em] leading-none">Dawit T.</span>
            </div>
            <div className="size-10 bg-white/10 rounded-xl flex items-center justify-center text-teal-300 group-hover:scale-110 transition-transform">
                <Bot className="size-5" />
            </div>
        </div>
      </div>
    </header>
  );
}
