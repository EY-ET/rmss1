'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, ChevronRight, FileText, Send, Sparkles } from 'lucide-react';

export function DepartmentBriefs() {
  const departments = [
    {
      id: 'hk',
      name: 'Housekeeping',
      objective: 'Prioritize villa-readiness surge',
      changes: [
        'Start villa cluster A 30m early',
        'Flex 2 attendants to family blocks',
        'Defer deep-cleans until 16:00'
      ],
      metric: '89% rooms ready by 3 PM',
      manual: [
        'Team assignment matrix v1.2',
        'Linen load priority: Block A',
        'Public area focus: Pool Deck'
      ]
    },
    {
      id: 'fo',
      name: 'Front Office',
      objective: 'Absorb high-ETA Saturday surge',
      changes: [
        'Activate overflow check-in desk',
        'One extra floater for valet peak',
        'Pre-assign high-value VIP arrivals'
      ],
      metric: 'Avg wait < 6 minutes at peak',
      manual: [
        'Bell desk coverage grid 14h-18h',
        'VIP pre-registration status list',
        'Express check-in station enabled'
      ]
    },
    {
      id: 'fb',
      name: 'Food & Beverage',
      objective: 'Protect breakfast and sunset flow',
      changes: [
        'Breakfast runner flex engagement',
        'Move meal prep by -45 minutes',
        'Pre-stage pool snack inventory'
      ],
      metric: 'Queue < 8m at breakfast peak',
      manual: [
        'Kitchen prep schedule Saturday',
        'Breakfast staffing grid v2',
        'Pool dining load distribution'
      ]
    },
    {
      id: 'maint',
      name: 'Maintenance',
      objective: 'Ensure guest-visible uptime',
      changes: [
        'Complete critical HVAC nodes',
        'Defer 4 non-visible backlog items',
        'Enforce quiet window 16h-20h'
      ],
      metric: 'Zero visible downtime in zones',
      manual: [
        'Critical path maintenance list',
        'Blocked work windows for events',
        'Engineering shift note: Saturday'
      ]
    },
    {
      id: 'pool',
      name: 'Leisure Ops',
      objective: 'Manage peak activity demand',
      changes: [
        'Extend towel station staffing',
        'Add one rapid response attendant',
        'Pre-position beverage supplies'
      ],
      metric: 'Response time under 4 minutes',
      manual: [
        'Activities schedule Saturday',
        'Towel refill frequency note',
        'Rapid response role assignment'
      ]
    }
  ];

  return (
    <div className="space-y-16 pt-24 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out fill-mode-both w-full">
      <div className="flex flex-wrap items-end justify-between border-b border-stone-100 pb-12 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="bg-stone-900 text-white p-2 rounded-lg shadow-xl">
               <Send className="size-4" />
             </div>
             <h2 className="text-3xl font-bold tracking-tighter text-stone-900 uppercase tracking-[0.3em]">Department Action Briefs</h2>
          </div>
          <p className="text-stone-400 text-sm font-bold uppercase tracking-widest leading-relaxed">
            Cross-department execution plans have been dispatched to all branch managers.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-stone-50 px-8 py-4 rounded-2xl border border-stone-100 shadow-sm">
           <CheckCircle2 className="size-5 text-stone-900" />
           <span className="text-[10px] font-bold text-stone-900 uppercase tracking-[0.4em]">Rollout Synchronized</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10">
        {departments.map((dept) => (
          <Card key={dept.id} className="shadow-none border-stone-100 bg-white overflow-hidden flex flex-col rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 group border-2 hover:border-stone-900">
            <CardHeader className="bg-stone-50/50 border-b border-stone-50 p-8">
              <div className="flex justify-between items-start mb-6">
                <CardTitle className="text-sm font-bold text-stone-900 uppercase tracking-[0.3em]">{dept.name}</CardTitle>
                <FileText className="size-4 text-stone-200 group-hover:text-stone-900 transition-colors" />
              </div>
              <CardDescription className="text-[10px] text-stone-400 mt-2 font-bold leading-relaxed uppercase tracking-widest min-h-[40px]">
                {dept.objective}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col">
              <Tabs defaultValue="recommended" className="flex-1 flex flex-col">
                <TabsList className="w-full justify-start rounded-none border-b border-stone-50 h-14 p-0 bg-transparent flex gap-0 px-4">
                  <TabsTrigger value="recommended" className="text-[9px] uppercase font-bold tracking-widest flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-stone-900 data-[state=active]:text-stone-900 text-stone-300">
                    Recommended 
                  </TabsTrigger>
                  <TabsTrigger value="manual" className="text-[9px] uppercase font-bold tracking-widest flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-stone-900 data-[state=active]:text-stone-900 text-stone-300">
                    Manual Detail
                  </TabsTrigger>
                </TabsList>
                
                <div className="p-8 flex-1 bg-white">
                  <TabsContent value="recommended" className="m-0 space-y-10 h-full flex flex-col pt-4">
                    <div className="flex-1">
                      <span className="block text-[9px] uppercase tracking-[.2em] text-stone-300 font-bold mb-6">AI Adjustments from Baseline</span>
                      <ul className="space-y-6">
                        {dept.changes.map((change, i) => (
                          <li key={i} className="text-xs text-stone-900 flex gap-4 leading-relaxed font-bold uppercase tracking-tight">
                            <span className="text-stone-200 select-none">•</span> {change}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-stone-50 border border-stone-50 rounded-2xl p-6 mt-auto shadow-inner">
                      <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-3">Key Success Metric</span>
                      <span className="text-[11px] font-bold text-stone-900 leading-tight block uppercase tracking-[0.2em]">{dept.metric}</span>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="manual" className="m-0 space-y-6 pt-4">
                    <div>
                      <span className="block text-[9px] uppercase tracking-[.2em] text-stone-300 font-bold mb-6">Roster & Operational Detail</span>
                      <ul className="space-y-5">
                        {dept.manual.map((item, i) => (
                          <li key={i} className="text-xs text-stone-500 flex items-center gap-4 font-bold uppercase tracking-widest leading-none">
                            <div className="size-3.5 border-2 border-stone-100 rounded-sm flex-shrink-0 bg-stone-50" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pb-12">
        {['Spa Operations', 'Water Park', 'Cultural Village', 'Resort Security'].map((branch, i) => (
          <div key={i} className="bg-white border border-stone-100 rounded-[1.5rem] p-8 flex justify-between items-center text-xs shadow-sm hover:border-stone-400 transition-colors group cursor-pointer">
            <span className="font-bold text-stone-900 uppercase tracking-[0.3em]">{branch}</span>
            <div className="flex items-center gap-4">
               <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest text-stone-400 bg-stone-50 rounded-full border-none shadow-none px-4 py-1">Synced</Badge>
               <ChevronRight className="size-4 text-stone-100 group-hover:text-stone-900 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
