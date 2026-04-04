'use client';

import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { 
  Building2,
  ChefHat, 
  Sparkles, 
  Wrench, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Activity,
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
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Building2 className="size-4 text-stone-400" />
          <h3 className="text-[15px] font-semibold text-stone-900">Department board</h3>
        </div>
        <span className="text-[12px] text-stone-400">{departments.length} departments</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {departments.map((dept, i) => (
          <div key={i} className="bg-white border border-stone-200 rounded-xl p-5">
            <div className="flex flex-col gap-1 mb-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className={`size-8 rounded-lg ${dept.shadow} flex items-center justify-center ${dept.color}`}>
                    <dept.icon className="size-4.5" />
                  </div>
                  <h2 className="text-[15px] font-semibold text-stone-900 tracking-[-0.01em]">
                    {dept.name}
                  </h2>
                </div>
                <Badge variant="outline" className={`h-6 px-2.5 rounded-full text-[10px] font-medium border-stone-200 bg-white ${dept.color}`}>
                  <Activity className="size-3 mr-1" />
                  {dept.status}
                </Badge>
              </div>
              <div className="mt-2 text-[11px] text-stone-400">Dept ID OP-0{i + 1} · Sync 12ms</div>
            </div>
            
            <div className="space-y-3">
              {dept.tasks.map((task, j) => (
                <div key={j} className="flex items-start justify-between gap-3 rounded-lg border border-stone-100 bg-stone-50/50 px-3 py-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className={`mt-0.5 ${task.status === 'ready' ? 'text-emerald-500' : task.status === 'deferred' ? 'text-stone-400' : 'text-amber-500'}`}>
                      {task.status === 'ready' ? <CheckCircle2 className="size-4" /> : <Clock className="size-4" />}
                    </div>
                    <span className={`text-[12px] leading-5 ${task.status === 'deferred' ? 'text-stone-400' : 'text-stone-700'}`}>
                      {task.label}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] text-stone-400">{task.time}</span>
                </div>
              ))}
              <Button variant="outline" className="w-full h-9 rounded-lg border-stone-200 text-[12px] text-stone-600 hover:text-stone-900 mt-2">
                Open dashboard
                <ArrowRight className="size-3.5 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
