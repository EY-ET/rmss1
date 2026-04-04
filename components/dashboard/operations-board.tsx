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
  ArrowRight,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function OperationsBoard() {
  const departments = [
    {
      name: 'Housekeeping',
      icon: Sparkles,
      status: '86% tasked',
      color: 'text-emerald-500',
      shadow: 'bg-emerald-50 text-emerald-600',
      tasks: [
        { label: 'Suite block A priority clean', time: '08:00 AM', status: 'ready' },
        { label: 'VIP amenity sync', time: '10:30 AM', status: 'ready' },
      ]
    },
    {
      name: 'F&B Operations',
      icon: ChefHat,
      status: 'High demand',
      color: 'text-amber-500',
      shadow: 'bg-amber-50 text-amber-600',
      tasks: [
        { label: 'Early breakfast shift activate', time: '05:45 AM', status: 'ready' },
        { label: 'Lakeside grill staffing +4', time: '12:00 PM', status: 'pending' },
      ]
    },
    {
      name: 'Maintenance',
      icon: Wrench,
      status: 'Deferral active',
      color: 'text-stone-900',
      shadow: 'bg-stone-100 text-stone-600',
      tasks: [
        { label: 'Room AC filter swap', time: 'Deferred', status: 'deferred' },
        { label: 'Pool filtration emergency', time: 'Live', status: 'ready' },
      ]
    },
    {
      name: 'Security',
      icon: ShieldAlert,
      status: 'High coverage',
      color: 'text-stone-900',
      shadow: 'bg-stone-100 text-stone-600',
      tasks: [
        { label: 'Water park perimeter', time: '09:00 AM', status: 'ready' },
        { label: 'Activity center night watch', time: '21:00 PM', status: 'ready' },
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
      {departments.map((dept, i) => (
        <Card key={i} className="shadow-none border-stone-200 rounded-xl overflow-hidden hover:border-stone-300 transition-colors">
          <CardHeader className="p-5 pb-4 bg-stone-50/50 border-b border-stone-100">
              <div className="flex justify-between items-start mb-4">
                  <div className={`size-10 rounded-lg flex items-center justify-center ${dept.shadow}`}>
                      <dept.icon className="size-5" />
                  </div>
                  <Badge variant="secondary" className="font-normal text-[12px] bg-white border border-stone-200">
                      {dept.status}
                  </Badge>
              </div>
              <CardTitle className="text-base font-semibold text-stone-900">{dept.name}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                  <span className="text-[12px] text-stone-500">Department</span>
                  <div className="size-1 bg-stone-200 rounded-full" />
                  <span className="text-[12px] text-stone-400">Live sync</span>
              </div>
          </CardHeader>
          <CardContent className="p-5 space-y-5">
              <div className="space-y-4">
                  {dept.tasks.map((task, j) => (
                      <div key={j} className="flex gap-4 items-start group pb-4 border-b border-stone-100 last:border-none last:pb-0">
                          <div className={`mt-0.5 size-7 shrink-0 rounded-lg flex items-center justify-center ${
                              task.status === 'ready' ? 'bg-emerald-50 text-emerald-500' : 
                              task.status === 'deferred' ? 'bg-stone-50 text-stone-400' : 'bg-amber-50 text-amber-500'
                          }`}>
                              {task.status === 'ready' ? <CheckCircle2 className="size-4" /> : <Clock className="size-4" />}
                          </div>
                          <div>
                              <span className={`text-[13px] block leading-snug ${
                                  task.status === 'deferred' ? 'text-stone-400 line-through' : 'text-stone-900'
                              }`}>{task.label}</span>
                              <div className="flex items-center gap-2 mt-1">
                                  <span className="text-[11px] text-stone-500">{task.time}</span>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
              <Button variant="outline" className="w-full text-[13px] font-medium text-stone-700 bg-stone-50/50 hover:bg-stone-100/80 hover:text-stone-900 border-stone-200 transition-colors shadow-none rounded-lg h-9">
                  View department
              </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
