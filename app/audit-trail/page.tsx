'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, User, ShieldCheck, Zap, AlertCircle, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AuditTrailPage() {
  const logs = [
    { id: 'l001', time: '12:44:11', user: 'GM Dawit T.', action: 'APPROVE_TOMORROW_PLAN', detail: 'Mode: Protect Guest Experience', icon: ShieldCheck, color: 'bg-emerald-600', shadow: 'shadow-emerald-900/20' },
    { id: 'l002', time: '12:43:55', user: 'System (AI)', action: 'SIMULATION_OPTIMIZED', detail: 'Target: Success Score 94%', icon: Zap, color: 'bg-stone-900', shadow: 'shadow-stone-900/20' },
    { id: 'l003', time: '12:42:10', user: 'GM Dawit T.', action: 'MANUAL_OVERRIDE', detail: 'Front Office Staffing +1', icon: User, color: 'bg-amber-600', shadow: 'shadow-amber-900/20' },
    { id: 'l004', time: '12:40:05', user: 'System (AI)', action: 'ALERT_GENERATED', detail: 'Breakfast Pressure High', icon: AlertCircle, color: 'bg-stone-900', shadow: 'shadow-stone-900/20' },
    { id: 'l005', time: '11:30:00', user: 'EAM Sarah', action: 'DATA_SYNC', detail: 'Staffing Rosters Updated', icon: History, color: 'bg-stone-400', shadow: 'shadow-stone-900/10' },
  ];

  return (
    <div className="w-full pb-64 animate-in fade-in duration-700">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <History className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Operational Audit Ledger</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Cryptographically signed sequence of resort decisions and agent overrides
          </p>
        </div>
        <div className="flex gap-6">
            <Button variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 text-[11px] font-black uppercase tracking-[0.2em] text-stone-500 font-bold hover:bg-stone-50 transition-all border-2">
                Export Transcript
            </Button>
            <Badge className="h-12 px-10 rounded-2xl border-none bg-stone-900 text-stone-100 font-black uppercase tracking-[0.3em] text-[11px] shadow-premium animate-pulse">
                Ledger Sync Active
            </Badge>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[59px] top-0 bottom-0 w-1 bg-stone-100 rounded-full" />

        <div className="space-y-20 relative z-10">
          {logs.map((log, i) => (
            <div key={i} className="flex gap-12 items-start group">
                <div className={`mt-2 size-30 min-w-30 rounded-[2.5rem] flex items-center justify-center text-white transition-all duration-700 group-hover:scale-110 shadow-premium ${log.color} ${log.shadow}`}>
                   <log.icon className="size-10" />
                </div>
                <div className="flex-1 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                           <span className="text-[12px] font-black text-stone-900 uppercase tracking-[0.3em] bg-white px-8 py-3 rounded-2xl border-2 border-stone-100 shadow-soft">{log.time}</span>
                           <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest leading-none">Logged by {log.user}</span>
                        </div>
                        <span className="text-[10px] font-black text-stone-300 uppercase tracking-[0.4em]">NODE ID: {log.id}</span>
                    </div>
                    <Card className="shadow-none border-stone-100 bg-white rounded-[3rem] overflow-hidden group-hover:border-stone-900 transition-all duration-500 border-2 shadow-soft group-hover:shadow-premium">
                       <CardContent className="p-10 flex items-center justify-between">
                          <div className="space-y-4">
                             <div className="text-2xl font-black text-stone-900 uppercase tracking-tighter leading-none">{log.action.replace(/_/g, ' ')}</div>
                             <div className="text-[12px] font-black text-stone-500 uppercase tracking-widest leading-none bg-stone-50/50 px-5 py-2.5 rounded-xl border border-stone-100 w-fit">{log.detail}</div>
                          </div>
                          <div className="flex items-center gap-4">
                              <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 font-black tracking-widest text-[10px] h-8 px-6 rounded-full">Secure Node</Badge>
                              <Button variant="ghost" size="icon" className="size-12 rounded-xl text-stone-300 hover:text-stone-900 hover:bg-stone-50 transition-colors">
                                  <ArrowRight className="size-6" />
                              </Button>
                          </div>
                       </CardContent>
                    </Card>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
