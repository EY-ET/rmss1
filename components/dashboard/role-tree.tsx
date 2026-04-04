'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Network, ChevronRight, UserCircle, Briefcase, Layers } from 'lucide-react';

interface RoleTreeProps {
  isApproved: boolean;
}

export function RoleTree({ isApproved }: RoleTreeProps) {
  const branches = [
    { name: 'Front Office', pressure: 'High', ready: true, subs: ['Front Office Manager', 'Receptionist', 'Valet', 'Bell Desk'] },
    { name: 'Housekeeping', pressure: 'High', ready: true, subs: ['Executive Housekeeper', 'Room Attendant', 'Laundry Supervisor', 'Public Area Cleaner'] },
    { name: 'Food & Beverage', pressure: 'High', ready: true, subs: ['F&B Director', 'Executive Chef', 'Restaurant Manager', 'Banquet Manager'] },
    { 
      name: 'Resort Amenities', 
      pressure: 'Elevated', 
      ready: true, 
      readyCount: 3,
      subs: ['Spa Operations Manager', 'Water Park Director', 'Cultural Village Manager'] 
    },
    { 
      name: 'Support Operations', 
      pressure: 'Elevated', 
      ready: true, 
      readyCount: 4,
      subs: ['Chief Engineer', 'HR Manager', 'Financial Controller', 'Security Manager'] 
    }
  ];

  return (
    <div className="w-full xl:max-w-none space-y-12 pb-24">
      <Card className="border-stone-100 shadow-sm bg-white rounded-[2.5rem] overflow-hidden border-2 hover:border-stone-400 transition-colors duration-700">
        <CardHeader className="pb-10 p-12 lg:p-16 border-b border-stone-50 bg-stone-50/20">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                 <div className="bg-stone-900 text-white p-2 rounded-lg shadow-xl">
                   <Network className="size-4" />
                 </div>
                 <h2 className="text-3xl font-bold tracking-tighter text-stone-900 uppercase tracking-[0.3em]">Organizational Impact Coverage</h2>
              </div>
              <p className="text-stone-400 text-sm font-bold uppercase tracking-widest leading-relaxed">
                Visualizing how tomorrow's operating mode propagates across Kuriftu's leadership nodes.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-stone-100 shadow-sm">
               <Layers className="size-4 text-stone-900" />
               <span className="text-[10px] font-bold text-stone-900 uppercase tracking-[0.4em]">Node Hierarchy Validated</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-12 lg:p-16">
          
          <div className="flex items-start">
            {/* GM ROOT NODE */}
            <div className="flex flex-col items-center mr-16 lg:mr-24 sticky top-40 h-fit">
              <div className="bg-stone-900 text-stone-100 flex flex-col items-center justify-center size-24 rounded-[1.5rem] shrink-0 font-bold text-xs shadow-2xl uppercase tracking-[0.3em] border-4 border-white ring-1 ring-stone-900/5 group hover:scale-105 transition-transform duration-500 cursor-pointer">
                <UserCircle className="size-6 mb-2" />
                GM
              </div>
              <div className="w-px h-full min-h-[500px] bg-stone-100 mt-2 relative before:absolute before:inset-0 before:w-px before:h-full before:bg-gradient-to-b before:from-stone-900/20 before:to-transparent" />
            </div>
            
            <div className="flex-1 space-y-12 pb-12">
              {branches.map((branch, i) => (
                <div key={i} className="flex flex-col relative before:absolute before:left-[-4rem] lg:before:left-[-6rem] before:top-10 before:w-16 lg:before:w-24 before:h-px before:bg-stone-100 group">
                  <div className={`bg-white border-2 rounded-[2rem] p-10 flex flex-col xl:flex-row xl:items-center justify-between gap-10 shadow-sm relative z-10 transition-all duration-500 overflow-hidden ${
                    isApproved ? 'border-stone-900 bg-stone-50/30' : 'border-stone-100 hover:border-stone-400'
                  }`}>
                    
                    <div className="absolute top-0 left-0 w-2 h-full bg-stone-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="flex flex-col lg:flex-row lg:items-center gap-10">
                      <div className="space-y-3 min-w-[240px]">
                        <span className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.4em]">Branch Unit</span>
                        <h4 className="font-bold text-stone-900 text-xl tracking-tighter uppercase">{branch.name}</h4>
                      </div>
                      
                      <div className="flex items-center gap-4">
                         <Badge variant="outline" className={`text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 border-none shadow-none ring-1 transition-all ${
                           branch.pressure === 'High' ? 'ring-stone-900 bg-white text-stone-900' : 'ring-stone-200 bg-transparent text-stone-400'
                         }`}>
                           {branch.pressure} PRESSURE MODE
                         </Badge>
                      </div>
                    </div>
                    
                    <div className="flex flex-col xl:items-end gap-6 flex-1">
                      <div className="flex flex-wrap gap-x-8 gap-y-3 justify-end items-center opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 group-hover:translate-x-0">
                         {branch.subs.map((sub, idx) => (
                           <div key={idx} className="flex items-center gap-2 text-[10px] text-stone-400 font-bold uppercase tracking-widest whitespace-nowrap">
                              <Briefcase className="size-3 text-stone-200" />
                              {sub}
                           </div>
                         ))}
                      </div>
                      <Badge variant="secondary" className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all px-8 py-3 rounded-full border-none shadow-xl hover:-translate-y-0.5 cursor-pointer flex items-center gap-3 ${isApproved ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'}`}>
                        {isApproved ? (
                          <>
                            Brief Ready for Node {i+1}
                            <ChevronRight className="size-4" />
                          </>
                        ) : (
                          branch.readyCount ? `${branch.readyCount} leadership briefs prep'd` : 'Prepared for Sync'
                        )}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
