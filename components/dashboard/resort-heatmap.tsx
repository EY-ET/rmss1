'use client';

import React from 'react';
import { useResort } from '@/components/resort-context';
import { Badge } from '@/components/ui/badge';
import { Users, Activity, Target, Map as MapIcon, ArrowUpRight, Zap, LucideIcon, Satellite, Layout } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { GoogleResortMap } from '@/components/dashboard/google-resort-map';

export function ResortHeatmap({ isMini = false }: { isMini?: boolean }) {
  const { activeBranch } = useResort();

  const renderGeometry = () => {
    const zones = activeBranch.zones;

    if (activeBranch.id === 'lakeside') {
      return (
        <svg viewBox="0 0 500 400" className="w-full h-full drop-shadow-2xl">
          {/* Main Road / Path */}
          <path d="M0 50 L450 60 Q500 65 500 100 L500 400" stroke="#cbd5e1" strokeWidth="24" fill="none" strokeLinecap="round" opacity="0.3" />
          
          {/* Secondary Paths */}
          <path d="M100 60 L100 150 M300 60 L300 250" stroke="#cbd5e1" strokeWidth="12" fill="none" opacity="0.2" />

          {/* Building Blocks (Lakeside) */}
          {/* Main Dining */}
          <rect x="50" y="80" width="120" height="80" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          {/* Reception */}
          <rect x="220" y="70" width="80" height="60" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          {/* Bungalow Cluster */}
          {[0,1,2,3].map(i => (
             <rect key={i} x={350} y={120 + i * 60} width="40" height="40" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          ))}
          {/* Water Node */}
          <rect x="50" y="220" width="200" height="120" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="2" rx="8" />

          {/* Labels & Heat Nodes */}
          {zones.map((zone, i) => {
            // Mapping zones to buildings
            let x = 0, y = 0;
            if (zone.id === 'water-park') { x = 150; y = 280; }
            if (zone.id === 'bungalows') { x = 370; y = 210; }
            if (zone.id === 'dining') { x = 110; y = 120; }
            if (zone.id === 'reception') { x = 260; y = 100; }

            const intensity = zone.count / zone.capacity;
            
            return (
              <g key={zone.id}>
                <defs>
                   <radialGradient id={`heat-${zone.id}`}>
                      <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity={intensity * 0.4} />
                      <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0" />
                   </radialGradient>
                </defs>
                <circle cx={x} cy={y} r={60} fill={`url(#heat-${zone.id})`} className="animate-pulse" />
                <circle cx={x} cy={y} r="4" fill="#334155" />
                <text x={x} y={y + 20} textAnchor="middle" className="text-[9px] font-black uppercase tracking-[0.2em] fill-stone-400">{zone.label}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (activeBranch.id === 'entoto') {
       return (
        <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
          {/* Winding Trail */}
          <path d="M50 450 Q100 400 50 350 T50 250 T150 150 T250 50" stroke="#cbd5e1" strokeWidth="20" fill="none" strokeLinecap="round" opacity="0.3" />
          
          {/* Facility Blocks */}
          <rect x="300" y="50" width="100" height="100" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          <rect x="250" y="200" width="60" height="80" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          <rect x="100" y="300" width="140" height="80" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          
          {/* Heat Overlay */}
          {zones.map((zone, i) => {
            let x = 0, y = 0;
            if (zone.id === 'zipline') { x = 350; y = 100; }
            if (zone.id === 'forest') { x = 200; y = 60; }
            if (zone.id === 'camp') { x = 170; y = 340; }
            if (zone.id === 'office') { x = 280; y = 240; }

            const intensity = zone.count / zone.capacity;
            
            return (
              <g key={zone.id}>
                <defs>
                   <radialGradient id={`heat-${zone.id}`}>
                      <stop offset="0%" stopColor="rgb(245, 158, 11)" stopOpacity={intensity * 0.4} />
                      <stop offset="100%" stopColor="rgb(245, 158, 11)" stopOpacity="0" />
                   </radialGradient>
                </defs>
                <circle cx={x} cy={y} r={70} fill={`url(#heat-${zone.id})`} className="animate-pulse" />
                <circle cx={x} cy={y} r="4" fill="#334155" />
                <text x={x} y={y + 20} textAnchor="middle" className="text-[9px] font-black uppercase tracking-[0.2em] fill-stone-400">{zone.label}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
          {/* Circular Lake Outline */}
          <ellipse cx="250" cy="250" rx="120" ry="100" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="8 8" opacity="0.3" />
          
          {/* Surrounding Buildings */}
          <rect x="80" y="80" width="100" height="60" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          <rect x="320" y="80" width="100" height="60" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          <rect x="80" y="360" width="100" height="60" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />
          <rect x="320" y="360" width="100" height="60" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="4" />

          {/* Central Hub */}
          <rect x="220" y="220" width="60" height="60" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="2" rx="4" />

          {/* Zones */}
          {zones.map((zone, i) => {
            let x = 0, y = 0;
            if (zone.id === 'lake-view') { x = 130; y = 110; }
            if (zone.id === 'garden') { x = 370; y = 110; }
            if (zone.id === 'spa') { x = 130; y = 390; }
            if (zone.id === 'lobby') { x = 370; y = 390; }

            const intensity = zone.count / zone.capacity;
            
            return (
              <g key={zone.id}>
                <defs>
                   <radialGradient id={`heat-${zone.id}`}>
                      <stop offset="0%" stopColor="rgb(20, 184, 166)" stopOpacity={intensity * 0.4} />
                      <stop offset="100%" stopColor="rgb(20, 184, 166)" stopOpacity="0" />
                   </radialGradient>
                </defs>
                <circle cx={x} cy={y} r={80} fill={`url(#heat-${zone.id})`} className="animate-pulse" />
                <circle cx={x} cy={y} r="4" fill="#334155" />
                <text x={x} y={y + 20} textAnchor="middle" className="text-[9px] font-black uppercase tracking-[0.2em] fill-stone-400">{zone.label}</text>
              </g>
            );
          })}
        </svg>
    );
  };

  if (isMini) {
    return (
      <div className="w-full bg-stone-50/50 rounded-3xl p-6 border border-stone-100 shadow-inner group overflow-hidden h-[240px] relative">
         <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity duration-1000 p-4">
            {renderGeometry()}
         </div>
         <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4 text-center">
            <Badge className="bg-stone-900 text-white border-none text-[10px] uppercase font-black tracking-widest px-4 py-1.5 rounded-full shadow-premium">Live Heat View</Badge>
            <div className="flex flex-col gap-1">
                <span className="text-[11px] font-black text-stone-300 uppercase tracking-[0.2em]">{activeBranch.name}</span>
                <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2 justify-center">
                    <Activity className="size-3 animate-pulse" />
                    Network Healthy
                </span>
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-12 pb-32">
       <div className="flex items-center justify-between">
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
                    <MapIcon className="size-6 text-emerald-400" />
                </div>
                <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Resort Heat Node</h2>
             </div>
             <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
                Live worker density across {activeBranch.name} operational zones
             </p>
          </div>
          <div className="flex items-center gap-4">
             <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
                <Users className="size-4 mr-2 text-stone-400" />
                {activeBranch.zones.reduce((acc, z) => acc + z.count, 0)} Active Personnel
             </Badge>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 bg-stone-900 border-2 border-stone-800 rounded-[4rem] shadow-soft transition-all duration-1000 relative overflow-hidden min-h-[600px] group">
                <GoogleResortMap />

                {/* Legend Overlay */}
                <div className="absolute bottom-10 left-10 flex flex-col gap-4 z-10 bg-stone-900/80 p-6 rounded-3xl backdrop-blur-md border border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="size-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-sm" />
                        <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Personnel Node</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="size-3 bg-[#cbd5e1] opacity-30 rounded-sm" />
                        <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Operational Conduit</span>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
               <h3 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em] px-4">Zone Density Logic</h3>
               <div className="space-y-4">
                  {activeBranch.zones.map((zone) => (
                    <div key={zone.id} className="p-8 bg-white border-2 border-stone-100 rounded-[2.5rem] hover:border-stone-900 transition-all group cursor-pointer shadow-soft">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[11px] font-black text-stone-300 uppercase tracking-[0.2em]">{zone.label}</span>
                            <Badge className="bg-stone-50 text-stone-900 border-none text-[10px] font-black uppercase px-3 h-6">Node ID: #{zone.id.slice(0,4)}</Badge>
                        </div>
                        <div className="flex items-baseline gap-4">
                            <span className="text-4xl font-black text-stone-900 tracking-tighter">{zone.count}</span>
                            <span className="text-[12px] font-black text-stone-300 uppercase tracking-[0.2em]">Nodes</span>
                        </div>
                        <div className="mt-8 space-y-3">
                            <div className="flex justify-between text-[10px] font-black text-stone-400 uppercase tracking-widest">
                                <span>Density Utilization</span>
                                <span>{Math.round((zone.count / zone.capacity) * 100)}%</span>
                            </div>
                            <div className="w-full h-2 bg-stone-50 rounded-full overflow-hidden shadow-inner">
                                <div 
                                    className="h-full bg-stone-900 group-hover:bg-emerald-500 transition-all duration-700" 
                                    style={{ width: `${(zone.count / zone.capacity) * 100}%` }} 
                                />
                            </div>
                        </div>
                    </div>
                  ))}
               </div>
            </div>
       </div>
    </div>
  );
}
