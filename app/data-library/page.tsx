'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Database, FileText, Search, Plus, Folder, MoreVertical, ShieldCheck, Zap, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function DataLibraryPage() {
  const folders = [
    { name: 'Standard Operating Procedures', count: 24, lastUpdate: '2h ago', status: '86% Indexed', color: 'text-emerald-500' },
    { name: 'Staff Rosters (Q2)', count: 12, lastUpdate: '1d ago', status: 'Live Sync', color: 'text-stone-900' },
    { name: 'Maintenance Manuals', count: 8, lastUpdate: '3d ago', status: 'Archive', color: 'text-amber-500' },
    { name: 'Financial Reports', count: 15, lastUpdate: '4h ago', status: 'Verified', color: 'text-emerald-500' },
  ];

  return (
    <div className="w-full pb-64 animate-in fade-in duration-700">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <Database className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Operational Data Vault</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Central neural repository for resort intelligence, SOPs, and cross-departmental documentation
          </p>
        </div>
        <Button size="sm" className="h-12 px-10 gap-4 bg-stone-900 text-stone-100 text-[12px] uppercase font-black tracking-[0.25em] rounded-2xl shadow-premium hover:translate-y-[-2px] transition-all border-none">
            <Plus className="size-4" />
            Ingest Intelligence
        </Button>
      </div>

      <div className="flex items-center gap-6 mb-16">
          <div className="relative flex-1 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 size-5 text-stone-400 group-hover:text-stone-900 transition-colors" />
            <Input 
                placeholder="Query resort knowledge graph..." 
                className="h-16 pl-16 pr-8 rounded-[2rem] border-none bg-white text-base font-bold tracking-tight shadow-premium focus-visible:ring-stone-900 transition-all placeholder:text-stone-300" 
            />
          </div>
          <Button variant="outline" className="h-16 px-10 rounded-[2rem] border-stone-100 text-[11px] font-black uppercase tracking-[0.2em] text-stone-500 hover:bg-stone-50 transition-all border-2 font-bold shadow-sm">
             Filter Nodes
          </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {folders.map((folder, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 cursor-pointer group border-2 hover:border-stone-900 active:scale-95">
             <CardHeader className="p-10 pb-4">
                 <div className="flex justify-between items-start mb-8">
                    <div className="size-16 bg-stone-50 rounded-[1.5rem] flex items-center justify-center text-stone-300 group-hover:bg-stone-900 group-hover:text-white transition-all duration-700 shadow-inner group-hover:shadow-premium group-hover:scale-110">
                        <Folder className="size-8" />
                    </div>
                    <div className="flex flex-col items-end gap-3">
                        <Badge variant="outline" className={`h-8 px-5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] border-none shadow-sm ${folder.color} bg-white ring-1 ring-stone-100 font-bold`}>
                            {folder.status}
                        </Badge>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 font-bold">ID: VA-0{i+1}</span>
                    </div>
                 </div>
                 <CardTitle className="text-xl font-black text-stone-900 uppercase tracking-tighter leading-tight min-h-[3rem] line-clamp-2">{folder.name}</CardTitle>
                 <CardDescription className="text-[12px] font-black text-stone-500 uppercase tracking-widest mt-4">{folder.count} Operational Nodes</CardDescription>
             </CardHeader>
             <CardContent className="p-10 pt-0">
                 <div className="flex flex-col gap-5 mt-8 pt-8 border-t border-stone-50">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-stone-400 uppercase tracking-[0.3em]">Last Sync</span>
                        <span className="text-[11px] font-black text-stone-900 uppercase tracking-widest leading-none bg-stone-50 px-4 py-2 rounded-xl">{folder.lastUpdate}</span>
                    </div>
                    <div className="w-full h-1.5 bg-stone-50 rounded-full overflow-hidden">
                        <div className={`h-full bg-stone-900 transition-all duration-1000 ${i % 2 === 0 ? 'w-2/3' : 'w-full'}`} />
                    </div>
                 </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
