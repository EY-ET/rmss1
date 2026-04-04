'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  ChefHat, 
  Sparkles, 
  Wrench, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  MoreVertical, 
  User,
  ArrowRight,
  Zap,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function OperationsBoard() {
  const departments = [
    {
      name: 'Housekeeping',
      icon: Sparkles,
      status: '86% Tasked',
      color: 'text-emerald-500',
      shadow: 'bg-emerald-500/10',
      tasks: [
        { label: 'Suite Block A Priority-Clean', time: '08:00 AM', status: 'ready' },
        { label: 'VIP Amenity Sync (22 Units)', time: '10:30 AM', status: 'ready' },
      ]
    },
    {
      name: 'F&B Operations',
      icon: ChefHat,
      status: '9.2 Demand',
      color: 'text-amber-500',
      shadow: 'bg-amber-500/10',
      tasks: [
        { label: 'Early Breakfast Shift Activate', time: '05:45 AM', status: 'ready' },
        { label: 'Lakeside Grill Staffing +4', time: '12:00 PM', status: 'pending' },
      ]
    },
    {
      name: 'Maintenance',
      icon: Wrench,
      status: 'Deferral Active',
      color: 'text-stone-900',
      shadow: 'bg-stone-900/10',
      tasks: [
        { label: 'Room AC Filter Swap (Block C)', time: 'Deferred', status: 'deferred' },
        { label: 'Pool Filtration Emergency Node', time: 'Live', status: 'ready' },
      ]
    },
    {
      name: 'Security',
      icon: ShieldAlert,
      status: 'High Coverage',
      color: 'text-stone-900',
      shadow: 'bg-stone-900/10',
      tasks: [
        { label: 'Water Park Perimeter (09:00)', time: '09:00 AM', status: 'ready' },
        { label: 'Activity Center Night Watch', time: '21:00 PM', status: 'ready' },
      ]
    }
  ];

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      <div className="flex flex-col gap-6 px-4">
        <h3 className="text-sm font-black text-stone-900 uppercase tracking-[0.3em] flex items-center gap-4">
            <Building2 className="size-5" />
            Operational Board Node
        </h3>
        <p className="text-stone-500 font-bold text-[13px] uppercase tracking-widest leading-relaxed max-w-2xl">
            Real-time inter-departmental task synchronization based on the simulated Saturday posture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-10">
        {departments.map((dept, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 group border-2 hover:border-stone-900">
            <CardHeader className="p-10 pb-6 bg-stone-50/50 group-hover:bg-white transition-colors duration-500">
                <div className="flex justify-between items-start mb-8">
                    <div className={`size-16 ${dept.shadow} rounded-[1.5rem] flex items-center justify-center ${dept.color} group-hover:scale-110 transition-all duration-700 shadow-inner group-hover:bg-stone-900 group-hover:text-white group-hover:shadow-premium`}>
                        <dept.icon className="size-8" />
                    </div>
                    <Badge variant="outline" className={`h-8 px-4 rounded-full text-[11px] font-black uppercase tracking-widest border-none flex items-center gap-2 bg-white shadow-sm font-bold ${dept.color} ring-1 ring-stone-100`}>
                        <Activity className="size-3.5" />
                        {dept.status}
                    </Badge>
                </div>
                <CardTitle className="text-2xl font-black text-stone-900 uppercase tracking-tighter leading-tight">{dept.name}</CardTitle>
                <div className="flex items-center gap-3 mt-4">
                    <span className="text-[12px] font-black text-stone-400 uppercase tracking-[0.3em] leading-none">Dept ID: OP-0{i+1}</span>
                    <div className="size-1.5 bg-stone-100 rounded-full" />
                    <span className="text-[10px] font-black text-stone-200 uppercase tracking-widest leading-none">Sync: 12ms</span>
                </div>
            </CardHeader>
            <CardContent className="p-10 pt-8 space-y-8">
                <div className="space-y-6">
                    {dept.tasks.map((task, j) => (
                        <div key={j} className="flex gap-6 items-start group/task hover:translate-x-2 transition-transform cursor-pointer pb-6 border-b border-stone-50 last:border-none last:pb-0">
                            <div className={`mt-1.5 size-10 min-w-10 rounded-xl flex items-center justify-center shadow-soft ring-2 ring-white ${
                                task.status === 'ready' ? 'bg-emerald-50 text-emerald-500' : 
                                task.status === 'deferred' ? 'bg-stone-50 text-stone-300' : 'bg-amber-50 text-amber-500'
                            }`}>
                                {task.status === 'ready' ? <CheckCircle2 className="size-5" /> : <Clock className="size-5" />}
                            </div>
                            <div className="space-y-2">
                                <span className={`text-[13px] font-black block uppercase tracking-tight leading-tight ${
                                    task.status === 'deferred' ? 'text-stone-300' : 'text-stone-900'
                                }`}>{task.label}</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-black text-stone-400 uppercase tracking-widest leading-none font-bold">{task.time}</span>
                                    <div className="size-1 bg-stone-100 rounded-full" />
                                    <span className="text-[9px] font-black text-stone-200 uppercase tracking-[0.4em] leading-none">NODE-IDX</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <Button variant="outline" className="w-full h-14 rounded-[1.5rem] border-stone-100 text-[11px] font-black uppercase tracking-[0.3em] text-stone-400 font-bold hover:bg-stone-900 hover:text-white hover:border-none transition-all shadow-sm active:scale-95 group">
                    Dept Dashboard
                    <ArrowRight className="size-4 group-hover:translate-x-2 transition-transform" />
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
