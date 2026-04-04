'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FolderOpen, Wrench, Building, Rocket, Activity, ArrowRight, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectsPage() {
  const projects = [
    { title: 'Villa Cluster A Refurbishment', status: 'Active', progress: 65, type: 'Maintenance' },
    { title: 'Pool Filtration Upgrade', status: 'Planning', progress: 12, type: 'Infrastructure' },
    { title: 'New Cultural Village Hub', status: 'Active', progress: 42, type: 'Development' },
    { title: 'Solar Array Integration', status: 'Review', progress: 98, type: 'Sustainability' },
  ];

  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <FolderOpen className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Capital Project Nodes</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Tracking major maintenance, development, and infrastructure projects across all clusters
          </p>
        </div>
        <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
            <Activity className="size-4 mr-2 text-emerald-500" />
            4 Active Projects
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3.5rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 cursor-pointer group border-2 hover:border-stone-900">
             <CardHeader className="p-12 pb-8 border-b border-stone-100 space-y-6 group-hover:bg-stone-50/50 transition-colors duration-500 bg-stone-50/20">
                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-4">
                        <div className="size-10 bg-white rounded-xl flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-all shadow-sm">
                            {project.type === 'Maintenance' && <Wrench className="size-5" />}
                            {project.type === 'Infrastructure' && <Building className="size-5" />}
                            {project.type === 'Development' && <Rocket className="size-5" />}
                            {project.type === 'Sustainability' && <Building className="size-5" />}
                        </div>
                        <span className="text-[12px] font-black text-stone-900 uppercase tracking-[0.2em]">{project.type}</span>
                   </div>
                   <Badge variant="outline" className={`h-8 px-5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] border-none shadow-sm ${
                      project.status === 'Active' ? 'bg-emerald-50 text-emerald-600 font-bold' : 'bg-stone-100 text-stone-500'
                   }`}>
                      {project.status}
                   </Badge>
                </div>
                <CardTitle className="text-3xl font-black text-stone-900 tracking-tighter uppercase leading-tight min-h-[4rem]">{project.title}</CardTitle>
                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest leading-none">PRJ-IDX: 00{i+1}</span>
                    <div className="size-1.5 bg-stone-100 rounded-full" />
                    <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest leading-none">Priority: High</span>
                </div>
             </CardHeader>
             <CardContent className="p-12 space-y-10">
                <div className="space-y-6">
                   <div className="flex justify-between items-end">
                      <span className="text-[12px] font-black text-stone-400 uppercase tracking-[0.25em]">Global Progress Node</span>
                      <span className="text-2xl font-black text-stone-900 tracking-tighter">{project.progress}%</span>
                   </div>
                   <div className="w-full bg-stone-50 h-3 rounded-full overflow-hidden border-2 border-stone-100 shadow-inner p-0.5">
                      <div className="bg-stone-900 h-full transition-all duration-1000 ease-out rounded-full shadow-premium" style={{ width: `${project.progress}%` }} />
                   </div>
                </div>
                <div className="p-8 bg-stone-50 rounded-[2.5rem] border-2 border-stone-100/50 shadow-inner flex justify-between items-center group-hover:bg-white transition-colors duration-500">
                   <div className="flex items-center gap-6">
                        <div className="size-12 bg-white rounded-2xl flex items-center justify-center text-stone-900 shadow-sm border border-stone-100">
                            <Target className="size-6" />
                        </div>
                        <div className="space-y-1">
                            <span className="block text-[11px] font-black text-stone-400 uppercase tracking-[0.3em]">Next Milestone</span>
                            <span className="text-[12px] font-black text-stone-900 uppercase tracking-widest">Material Sync Node 4</span>
                        </div>
                   </div>
                   <div className="text-right flex flex-col items-end gap-1">
                        <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest font-bold">Due May 22</span>
                        <Button variant="ghost" size="icon" className="size-10 rounded-xl text-stone-300 hover:text-stone-900 hover:bg-stone-100 transition-all">
                            <ArrowRight className="size-5" />
                        </Button>
                   </div>
                </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
