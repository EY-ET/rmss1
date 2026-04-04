'use client';

import { BookingTerminal } from '@/components/dashboard/booking-terminal';
import { Activity } from 'lucide-react';

export default function FrontDeskPage() {
  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Front Desk</h2>
          <p className="text-[13px] text-stone-400 mt-1">Guest registration and room management</p>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-1.5">
          <Activity className="size-3.5" />
          Online
        </div>
      </div>
      <BookingTerminal />
    </div>
  );
}
