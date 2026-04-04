'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Briefcase, UserCheck, ShieldCheck, Activity, ArrowRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function TeamPage() {
  const teams = [
    { name: 'Front Office', leadership: 'Sarah K.', checkIns: 12, status: 'Synced', icon: Briefcase },
    { name: 'Housekeeping', leadership: 'Amare T.', checkIns: 45, status: 'Active', icon: UserCheck },
    { name: 'Food & Beverage', leadership: 'Lensa M.', checkIns: 28, status: 'Synced', icon: Briefcase },
    { name: 'Maintenance', leadership: 'Yared G.', checkIns: 15, status: 'Active', icon: ShieldCheck },
  ];

  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <Users className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Resort Leadership Tree</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Staffing rosters and department leadership hierarchy synchronized with core node
          </p>
        </div>
        <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
            <Activity className="size-4 mr-2 text-emerald-500" />
            124 Members Online
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {teams.map((team, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3.5rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 cursor-pointer group border-2 hover:border-stone-900">
             <CardHeader className="p-12 border-b border-stone-100 group-hover:bg-stone-50/50 transition-colors duration-500 bg-stone-50/20">
                <div className="flex justify-between items-center mb-8">
                   <div className="flex items-center gap-5">
                      <div className="bg-stone-900 text-white p-3 rounded-2xl shadow-xl group-hover:scale-110 transition-transform duration-500 group-hover:shadow-premium">
                        <team.icon className="size-5" />
                      </div>
                      <span className="text-[12px] font-black text-stone-900 uppercase tracking-[0.2em]">{team.name}</span>
                   </div>
                   <Badge variant="outline" className="bg-white border-stone-100 text-stone-900 font-black text-[11px] uppercase tracking-widest px-6 h-8 shadow-sm rounded-full border-2">
                      {team.status}
                   </Badge>
                </div>
                <CardTitle className="text-3xl font-black text-stone-900 uppercase tracking-tighter leading-none">{team.leadership}</CardTitle>
                <div className="flex items-center gap-3 mt-4">
                    <CardDescription className="text-[12px] font-black text-stone-500 uppercase tracking-widest">{team.name} Director</CardDescription>
                    <div className="size-1.5 bg-stone-100 rounded-full" />
                    <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest leading-none">NODE: LEAD-0{i+1}</span>
                </div>
             </CardHeader>
             <CardContent className="p-12 space-y-10">
                <div className="flex items-center justify-between">
                   <div className="flex -space-x-5">
                      {[1, 2, 3, 4].map((n) => (
                        <Avatar key={n} className="size-14 border-4 border-white shadow-premium ring-4 ring-stone-50 transition-all hover:scale-110 cursor-pointer">
                           <AvatarFallback className="bg-stone-900 text-stone-100 text-[11px] font-black uppercase">UA</AvatarFallback>
                        </Avatar>
                      ))}
                      <div className="size-14 rounded-full bg-stone-100 border-4 border-white shadow-premium ring-4 ring-stone-50 flex items-center justify-center text-[12px] font-black text-stone-900 tracking-tight transition-all hover:bg-stone-900 hover:text-white cursor-pointer">
                         +{team.checkIns - 4}
                      </div>
                   </div>
                   <div className="text-right flex flex-col gap-2">
                      <span className="block text-[11px] font-black text-stone-400 uppercase tracking-[0.2em]">Personnel Load</span>
                      <span className="text-2xl font-black text-stone-900 tracking-tighter uppercase">{team.checkIns} Ready</span>
                   </div>
                </div>
                <div className="p-8 bg-stone-50 rounded-[2rem] border-2 border-stone-100/50 shadow-inner flex justify-between items-center group-hover:bg-white transition-colors duration-500">
                   <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-black text-stone-400 uppercase tracking-[0.3em]">Roster Sync Node 4.2</span>
                        <span className="text-[9px] font-black text-stone-200 uppercase tracking-[0.2em]">Validated by Kuriftu AI</span>
                   </div>
                   <Button variant="ghost" size="icon" className="size-12 rounded-xl text-stone-300 hover:text-stone-900 hover:bg-stone-100 transition-all">
                        <ArrowRight className="size-6" />
                   </Button>
                </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
