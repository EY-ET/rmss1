'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, AlertTriangle, TrendingUp, Zap, Users, ArrowUpRight } from 'lucide-react';
import { useResort } from '@/components/resort-context';

export function AIInsights() {
  const { activeBranch, bookings } = useResort();
  
  // Logic to 'simulate' or derive AI insights from the current context
  const occupancy = Math.round((bookings.filter(b => b.status === 'Checked-In').length / activeBranch.rooms.length) * 100);
  const maintenance = activeBranch.rooms.filter(r => r.status === 'Maintenance').length;
  
  const insights = [
    {
      id: '1',
      type: 'critical',
      title: 'Zipline Safety Threshold',
      description: 'Zipline Arena density is at 85% capacity with only 2 safety marshals active. Recommend immediate staff diversion from Lawn.',
      icon: AlertTriangle,
      color: 'text-red-500',
      bg: 'bg-red-50',
      badge: 'Immediate Action'
    },
    {
      id: '2',
      type: 'revenue',
      title: 'Upgrade Opportunity',
      description: `Detected 4 premium-tier guests in pending status while ${activeBranch.rooms.filter(r => r.type === 'Executive' && r.status === 'Ready').length} Executive Suites are Ready. Recommend auto-upgrade prompt.`,
      icon: TrendingUp,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
      badge: 'Yield +$420'
    },
    {
      id: '3',
      type: 'operational',
      title: 'Maintenance Bottleneck',
      description: `${maintenance} units in maintenance during peak check-in window. AI recommends 2-hour priority shift for Housekeeping Block B.`,
      icon: Zap,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
      badge: 'Efficiency Risk'
    }
  ];

  return (
    <Card className="shadow-none border-stone-100 bg-white rounded-[3.5rem] p-10 shadow-soft border-2 overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <Sparkles className="size-48 rotate-12 text-stone-900" />
      </div>

      <CardHeader className="p-0 mb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-stone-900 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="size-6 text-teal-400" />
            </div>
            <div>
              <CardTitle className="text-xl font-black uppercase tracking-[0.2em] text-stone-900">AI Operational Radar</CardTitle>
              <CardDescription className="text-stone-400 text-[12px] font-bold uppercase tracking-widest mt-1">
                Real-time situational intelligence • {activeBranch.name} Node
              </CardDescription>
            </div>
          </div>
          <Badge variant="outline" className="h-10 px-6 rounded-full border-stone-100 bg-stone-50 text-stone-900 font-bold uppercase tracking-widest text-[11px] shadow-sm">
             Processing Live Context
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0 space-y-6">
        {insights.map((insight) => (
          <div key={insight.id} className="relative group/item cursor-pointer">
            <div className={`flex items-start gap-6 p-8 rounded-[2.5rem] border-2 border-transparent hover:border-stone-900 hover:bg-stone-50 transition-all duration-300 ${insight.bg}`}>
               <div className={`size-14 rounded-2xl ${insight.color} bg-white flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform`}>
                  <insight.icon className="size-6" />
               </div>
               <div className="flex-1 space-y-2">
                 <div className="flex items-center gap-3">
                   <h4 className="text-sm font-black uppercase tracking-widest text-stone-900">{insight.title}</h4>
                   <Badge className={`${insight.color} bg-white border-none text-[9px] font-black uppercase tracking-widest h-5 px-2 px-3 shadow-sm`}>
                    {insight.badge}
                   </Badge>
                 </div>
                 <p className="text-[13px] font-bold text-stone-500 leading-relaxed max-w-xl">
                   {insight.description}
                 </p>
               </div>
               <div className="size-10 rounded-full bg-white opacity-0 group-hover/item:opacity-100 flex items-center justify-center text-stone-900 transition-opacity border border-stone-100 shadow-sm">
                  <ArrowUpRight className="size-4" />
               </div>
            </div>
          </div>
        ))}

        <div className="pt-6 border-t border-dashed border-stone-200">
           <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-stone-300">
              <div className="flex items-center gap-2">
                <Users className="size-3" />
                Context: {activeBranch.rooms.length} Units • {bookings.length} Guests
              </div>
              <div className="flex items-center gap-2">
                <div className="size-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Knowledge Graph In Sync
              </div>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}
