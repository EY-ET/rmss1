'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Utensils, Waves, Calendar, TrendingUp, TrendingDown, ArrowUpRight, Zap, Target, Activity } from 'lucide-react';
import { useResort } from '@/components/resort-context';

export function TomorrowOverview() {
  const { activeBranch } = useResort();

  const metrics = [
    { 
      label: 'Occupancy Forecast', 
      value: '86%', 
      delta: '+12%', 
      icon: Users,
      color: 'text-emerald-500', 
      bg: 'bg-emerald-500/10',
      description: 'Saturday Leisure Rush',
      trend: 'up'
    },
    { 
      label: 'Breakfast Pressure', 
      value: '9.2', 
      delta: 'High', 
      icon: Utensils,
      color: 'text-amber-500', 
      bg: 'bg-amber-500/10',
      description: 'Peak: 08:30 - 09:45',
      trend: 'alert'
    },
    { 
      label: 'Water Park Volume', 
      value: '1.2k', 
      delta: 'Targeted', 
      icon: Waves,
      color: 'text-stone-900', 
      bg: 'bg-stone-900/10',
      description: 'Day Pass Ceiling Reached',
      trend: 'stable'
    },
    { 
        label: 'Housekeeping Load', 
        value: '142', 
        delta: 'Rooms', 
        icon: Zap,
        color: 'text-emerald-500', 
        bg: 'bg-emerald-500/10',
        description: '22 Early Arrivals Detected',
        trend: 'up'
      },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex items-center justify-between px-2">
        <div className="space-y-4">
            <h3 className="text-sm font-black text-stone-900 uppercase tracking-[0.3em] flex items-center gap-4">
                <Target className="size-5" />
                Tomorrow's Operating Context
            </h3>
            <div className="flex items-center gap-4">
                <Badge className="bg-stone-900 text-white border-none rounded-full px-5 h-8 text-[11px] font-black uppercase tracking-widest font-bold">Priority Sat Apr 4</Badge>
                <div className="flex items-center gap-2 text-[11px] text-stone-500 font-black uppercase tracking-widest leading-none">
                    <Calendar className="size-4 text-stone-300" />
                    <span>86% Peak Leisure Profile</span>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-3 bg-stone-50 p-2 rounded-2xl border border-stone-100/50 shadow-inner">
            {[1,2,3].map(i => (
                <div key={i} className={`size-3 rounded-full ${i === 1 ? 'bg-emerald-500' : 'bg-stone-200'}`} />
            ))}
            <span className="text-[11px] font-black text-stone-900 uppercase tracking-widest pl-2 pr-4">Active Plan v4</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {metrics.map((metric, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 cursor-pointer group border-2 hover:border-stone-900 active:scale-95">
            <CardHeader className="p-10 pb-4">
                <div className="flex justify-between items-start mb-8">
                    <div className={`size-16 ${metric.bg} rounded-[1.5rem] flex items-center justify-center ${metric.color} group-hover:scale-110 transition-transform duration-700 shadow-inner`}>
                        <metric.icon className="size-8" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                         {metric.trend === 'up' ? <ArrowUpRight className="size-6 text-emerald-500" /> : <Activity className="size-6 text-stone-200" />}
                         <Badge variant="ghost" className={`text-[12px] font-black uppercase tracking-widest h-7 px-3 border-none bg-stone-50 shadow-sm font-bold ${metric.color}`}>
                            {metric.delta}
                         </Badge>
                    </div>
                </div>
                <CardTitle className="text-xl font-black text-stone-900 uppercase tracking-tighter leading-tight line-clamp-1">{metric.label}</CardTitle>
                <CardDescription className="text-[12px] font-black text-stone-500 uppercase tracking-widest mt-2">{metric.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-0">
                <div className="flex items-baseline gap-2 mt-8">
                    <span className="text-5xl font-black text-stone-900 tracking-tighter transition-all duration-500 group-hover:scale-105 origin-left">{metric.value}</span>
                    <span className="text-[13px] font-black text-stone-300 uppercase tracking-[0.2em] group-hover:text-stone-900 transition-colors">Nodes</span>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
