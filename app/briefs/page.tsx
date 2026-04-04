'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Archive, Clock, Search, Activity, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BriefsPage() {
  const briefs = [
    { id: 'b001', date: 'Tomorrow, Sat Apr 4', mode: 'Protect Guest Exp.', status: 'PUBLISHED', type: 'Active' },
    { id: 'b002', date: 'Fri Apr 3', mode: 'Balanced Throughput', status: 'ARCHIVED', type: 'Historical' },
    { id: 'b003', date: 'Thu Apr 2', mode: 'Recover Maint. Debt', status: 'ARCHIVED', type: 'Historical' },
    { id: 'b004', date: 'Wed Apr 1', mode: 'Balanced Throughput', status: 'ARCHIVED', type: 'Historical' },
  ];

  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <FileText className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Action Brief Library</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Historical and active AI-generated operational plans synchronized from the resort core node
          </p>
        </div>
        <div className="flex items-center gap-6">
           <Button variant="outline" className="h-12 px-8 gap-4 border-stone-100 text-[11px] uppercase font-black tracking-[0.2em] rounded-2xl hover:bg-stone-50 transition-all shadow-soft border-2 text-stone-500 font-bold">
              <Search className="size-4" />
              Filter Archives
           </Button>
           <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
              <Activity className="size-4 mr-2 text-emerald-500" />
              4 Brief Nodes
           </Badge>
        </div>
      </div>

      <div className="space-y-10">
        {briefs.map((brief, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3.5rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 cursor-pointer group border-2 hover:border-stone-900">
             <CardContent className="p-12 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex items-center gap-12">
                   <div className="bg-stone-50 size-24 rounded-[2rem] flex items-center justify-center text-stone-300 group-hover:bg-stone-900 group-hover:text-white transition-all duration-700 shadow-inner group-hover:shadow-premium group-hover:scale-110 border border-stone-100">
                      {brief.type === 'Active' ? <Zap className="size-10" /> : <Archive className="size-10" />}
                   </div>
                   <div className="space-y-4">
                      <div className="flex items-center gap-4">
                         <span className="text-[12px] font-black text-stone-900 uppercase tracking-[0.2em]">{brief.date}</span>
                         <Badge variant="outline" className={`h-6 px-4 rounded-full text-[10px] font-black uppercase tracking-widest border-none shadow-sm ${
                            brief.type === 'Active' ? 'bg-emerald-50 text-emerald-600 font-bold' : 'bg-stone-100 text-stone-400'
                         }`}>
                            {brief.type}
                         </Badge>
                      </div>
                      <h4 className="text-3xl font-black text-stone-900 uppercase tracking-tighter leading-none">{brief.mode}</h4>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-stone-300 uppercase tracking-[0.4em]">NODE ID: #{brief.id}</span>
                        <div className="size-1 bg-stone-100 rounded-full" />
                        <span className="text-[9px] font-black text-stone-200 uppercase tracking-widest">VERIFIED BY AI-CORE</span>
                      </div>
                   </div>
                </div>
                <div className="flex flex-col items-end gap-6 text-right">
                   <Badge className={`text-[11px] font-black uppercase tracking-[0.3em] px-8 py-3 rounded-2xl border-none shadow-premium ${
                      brief.status === 'PUBLISHED' ? 'bg-stone-900 text-white' : 'bg-stone-50 text-stone-300 shadow-none border-2 border-stone-100'
                   }`}>
                      {brief.status}
                   </Badge>
                   <Button variant="ghost" size="icon" className="size-12 rounded-xl text-stone-200 hover:text-stone-900 hover:bg-stone-50 transition-all border border-transparent hover:border-stone-100">
                        <ArrowRight className="size-8" />
                   </Button>
                </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
