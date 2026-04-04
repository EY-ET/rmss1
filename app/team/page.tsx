'use client';

import { Users, Briefcase, UserCheck, ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function TeamPage() {
  const teams = [
    { name: 'Front Office', lead: 'Sarah K.', count: 12, status: 'Active', icon: Briefcase },
    { name: 'Housekeeping', lead: 'Amare T.', count: 45, status: 'Active', icon: UserCheck },
    { name: 'Food & Beverage', lead: 'Lensa M.', count: 28, status: 'Active', icon: Briefcase },
    { name: 'Maintenance', lead: 'Yared G.', count: 15, status: 'Active', icon: ShieldCheck },
  ];

  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Team</h2>
          <p className="text-[13px] text-stone-400 mt-1">Staff roster and department leads</p>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-stone-500 bg-stone-50 border border-stone-200 rounded-lg px-3 py-1.5">
          <Users className="size-3.5 text-stone-400" />
          124 members
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {teams.map((team, i) => (
          <div key={i} className="bg-white rounded-xl border border-stone-200 p-5 hover:border-stone-300 transition-colors group">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="size-9 bg-stone-900 text-white rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                  <team.icon className="size-4" />
                </div>
                <div>
                  <span className="text-[14px] font-semibold text-stone-900 block">{team.name}</span>
                  <span className="text-[12px] text-stone-400">{team.lead} · Director</span>
                </div>
              </div>
              <span className="text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">{team.status}</span>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((n) => (
                  <Avatar key={n} className="size-8 border-2 border-white">
                    <AvatarFallback className="bg-stone-100 text-stone-500 text-[10px] font-medium">U{n}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="size-8 rounded-full bg-stone-50 border-2 border-white flex items-center justify-center text-[10px] text-stone-500 font-medium">
                  +{team.count - 4}
                </div>
              </div>
              <span className="text-[13px] font-semibold text-stone-900">{team.count} staff</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
