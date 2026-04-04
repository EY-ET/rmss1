'use client';

import { useState } from 'react';
import { useResort } from '@/components/resort-context';
import { MoreHorizontal, TrendingUp, Calendar, Link2, Sparkles, ChevronUp, Users, BedDouble, Utensils, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ResortHeatmap } from '@/components/dashboard/resort-heatmap';

const occupancyData = [
  { week: 'W1', rate: 65, checkins: 42 },
  { week: 'W2', rate: 72, checkins: 55 },
  { week: 'W3', rate: 68, checkins: 48 },
  { week: 'W4', rate: 78, checkins: 62 },
  { week: 'W5', rate: 85, checkins: 72 },
  { week: 'W6', rate: 89, checkins: 85 },
  { week: 'W7', rate: 86, checkins: 78 },
  { week: 'W8', rate: 92, checkins: 91 },
];

const satisfactionData = [
  { month: 'Jan', score: 78 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 76 },
  { month: 'Apr', score: 85 },
  { month: 'May', score: 88 },
  { month: 'Jun', score: 92 },
];

export default function Home() {
  const { activeBranch, bookings } = useResort();
  const [activeTab, setActiveTab] = useState('occupancy');

  const totalStaff = activeBranch.zones.reduce((a, z) => a + z.count, 0);
  const totalCapacity = activeBranch.zones.reduce((a, z) => a + z.capacity, 0);
  const readyRooms = activeBranch.rooms.filter(r => r.status === 'Ready' || r.status === 'Available').length;
  const occupiedRooms = activeBranch.rooms.filter(r => r.status === 'Occupied').length;

  const tabs = [
    { id: 'checkins', label: 'Check-ins', value: '248' },
    { id: 'checkouts', label: 'Check-outs', value: '235' },
    { id: 'occupancy', label: 'Occupancy Rate', value: '92%' },
    { id: 'maintenance', label: 'Maintenance', value: String(activeBranch.rooms.filter(r => r.status === 'Maintenance').length) },
    { id: 'ready', label: 'Ready Rooms', value: String(readyRooms) },
  ];

  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2.5">
          <h1 className="text-[28px] font-normal text-stone-900 tracking-[-0.02em]">Overview</h1>
          <Link2 className="size-4 text-stone-300 mt-0.5" />
        </div>
        <div className="flex items-center gap-2.5">
          <button className="flex items-center gap-2 h-8 px-3.5 rounded-lg border border-stone-200 bg-white text-[12px] text-stone-500 hover:border-stone-300 transition-colors">
            <Calendar className="size-3.5" />
            <span>Jan 01 – Jul 31</span>
          </button>
          <span className="text-[12px] text-stone-300">compared to</span>
          <button className="flex items-center gap-2 h-8 px-3.5 rounded-lg border border-stone-200 bg-white text-[12px] text-stone-500 hover:border-stone-300 transition-colors">
            <Calendar className="size-3.5" />
            <span>Aug 01 – Dec 31</span>
          </button>
          <button className="h-8 px-3.5 rounded-lg border border-stone-200 bg-white text-[12px] text-stone-500 hover:border-stone-300 transition-colors">
            Daily
          </button>
        </div>
      </div>

      {/* Top Row: Occupancy Chart + Revenue */}
      <div className="grid grid-cols-12 gap-4 mb-4">
        {/* Occupancy Chart */}
        <div className="col-span-8 bg-white rounded-xl border border-stone-200 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-semibold text-stone-900">Occupancy</h2>
            <button className="size-7 rounded-md flex items-center justify-center text-stone-300 hover:text-stone-500 hover:bg-stone-50 transition-colors">
              <MoreHorizontal className="size-4" />
            </button>
          </div>

          {/* Metric Tabs */}
          <div className="flex items-center gap-6 mb-6 border-b border-stone-100 pb-3">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col gap-0.5 transition-opacity ${
                  activeTab === tab.id ? 'opacity-100' : 'opacity-35 hover:opacity-60'
                }`}
              >
                <span className="text-[11px] text-stone-400">{tab.label}</span>
                <span className={`text-[16px] tracking-[-0.01em] ${
                  activeTab === tab.id ? 'font-semibold text-stone-900' : 'font-medium text-stone-600'
                }`}>{tab.value}</span>
              </button>
            ))}
          </div>

          {/* Chart */}
          <div className="h-[200px] -mx-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={occupancyData}>
                <defs>
                  <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f7df3" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#4f7df3" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#a8a29e' }} dy={6} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#a8a29e' }} dx={-6} tickFormatter={v => `${v}%`} />
                <Tooltip
                  contentStyle={{ borderRadius: '10px', border: '1px solid #e7e5e4', boxShadow: '0 4px 12px rgba(0,0,0,0.06)', fontSize: '12px', padding: '8px 12px' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#4f7df3" strokeWidth={2} fill="url(#occGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Info bar */}
          <div className="flex items-center gap-2 mt-3 px-3 py-2 bg-stone-50 rounded-lg text-[11px] text-stone-400">
            <span className="font-medium text-stone-700">92% occupancy</span>
            <span>·</span>
            <span>Conversion: 89%</span>
            <span>·</span>
            <span>Drop-off: -11%</span>
          </div>

          {/* AI Prompt */}
          <div className="mt-3 border-t border-stone-100 pt-3">
            <div className="flex items-center gap-2 text-[12px] text-stone-400 mb-2">
              <Sparkles className="size-3.5" />
              <span>What would you like to explore next?</span>
              <ChevronUp className="size-3.5 ml-auto" />
            </div>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-stone-50 rounded-lg border border-stone-100">
              <span className="text-[12px] text-stone-400">I want to know the occupancy trend for</span>
              <span className="px-2 py-0.5 bg-stone-900 text-white text-[11px] rounded font-medium">/this weekend</span>
            </div>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="col-span-4 bg-white rounded-xl border border-stone-200 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-semibold text-stone-900">Gross Revenue</h2>
            <button className="size-7 rounded-md flex items-center justify-center text-stone-300 hover:text-stone-500 hover:bg-stone-50 transition-colors">
              <MoreHorizontal className="size-4" />
            </button>
          </div>

          <div className="flex items-baseline gap-2.5 mb-6">
            <span className="text-[32px] font-semibold text-stone-900 tracking-[-0.03em]">$41,540</span>
            <span className="text-[12px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
              <TrendingUp className="size-3" />15%
            </span>
          </div>

          <div className="space-y-5">
            {[
              { label: 'Room Revenue', amount: '$26,800', pct: 72, color: '#22c55e' },
              { label: 'F&B Revenue', amount: '$10,400', pct: 48, color: '#4f7df3' },
              { label: 'Activities', amount: '$4,340', pct: 28, color: '#f59e0b' },
            ].map(item => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-stone-500">{item.label}</span>
                  <span className="text-[13px] font-semibold text-stone-900">{item.amount}</span>
                </div>
                <div className="h-[6px] rounded-full bg-stone-100 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Satisfaction + Bookings/Staff + Tactical Map */}
      <div className="grid grid-cols-12 gap-4">
        {/* Guest Satisfaction */}
        <div className="col-span-3 bg-white rounded-xl border border-stone-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-stone-900">Satisfaction</h2>
            <button className="size-7 rounded-md flex items-center justify-center text-stone-300 hover:text-stone-500 hover:bg-stone-50 transition-colors">
              <MoreHorizontal className="size-4" />
            </button>
          </div>
          <span className="text-[26px] font-semibold text-stone-900 tracking-[-0.02em] block mb-4">92%</span>
          <div className="h-[180px] -mx-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={satisfactionData}>
                <defs>
                  <linearGradient id="satGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity={0.12} />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#a8a29e' }} dy={6} />
                <YAxis hide />
                <Area type="monotone" dataKey="score" stroke="#ec4899" strokeWidth={2} fill="url(#satGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bookings + Staff */}
        <div className="col-span-5 grid grid-rows-2 gap-4">
          {/* Bookings */}
          <div className="bg-white rounded-xl border border-stone-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-semibold text-stone-900">Bookings</h2>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-stone-400 border border-stone-100 rounded-full px-2.5 py-0.5">Peak: <span className="font-medium text-stone-700">Sat</span></span>
                <button className="size-7 rounded-md flex items-center justify-center text-stone-300 hover:text-stone-500 hover:bg-stone-50 transition-colors">
                  <MoreHorizontal className="size-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-[28px] font-semibold text-stone-900 tracking-[-0.02em]">{bookings.length > 0 ? 248 : 0}</span>
                <DotGrid seed={1} />
              </div>
              <div className="text-right">
                <span className="text-[11px] text-stone-400 block">vs last period</span>
                <span className="text-[14px] font-semibold text-stone-900">+34,002</span>
              </div>
            </div>
          </div>

          {/* Staff On Duty */}
          <div className="bg-white rounded-xl border border-stone-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-semibold text-stone-900">Staff On Duty</h2>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-stone-400 border border-stone-100 rounded-full px-2.5 py-0.5">Highest: <span className="font-medium text-stone-700">Thu</span></span>
                <button className="size-7 rounded-md flex items-center justify-center text-stone-300 hover:text-stone-500 hover:bg-stone-50 transition-colors">
                  <MoreHorizontal className="size-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-[28px] font-semibold text-stone-900 tracking-[-0.02em]">{totalStaff}</span>
                <DotGrid seed={2} />
              </div>
              <div className="text-right">
                <span className="text-[11px] text-stone-400 block">vs capacity</span>
                <span className="text-[14px] font-semibold text-stone-900">+{totalCapacity - totalStaff}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tactical Map / Insights */}
        <div className="col-span-4 rounded-xl overflow-hidden relative bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500">
          <div className="p-5 h-full flex flex-col justify-between text-white relative z-10">
            <div className="flex items-center gap-2">
              <Sparkles className="size-3.5" />
              <span className="text-[12px] font-medium bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-sm">Insights</span>
            </div>
            <div>
              <p className="text-[48px] font-bold tracking-[-0.04em] leading-none mb-2">{Math.round((totalStaff / totalCapacity) * 100)}%</p>
              <p className="text-[14px] font-semibold leading-snug mb-1.5">
                Staff utilization increased by 4% compared to last week.
              </p>
              <p className="text-[12px] opacity-75 leading-relaxed">
                This improvement reduced service wait times by 12% and is projected to improve guest satisfaction scores this quarter.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
        </div>
      </div>

      {/* Tactical Map Section */}
      <div className="mt-8">
        <ResortHeatmap isMini />
      </div>
    </div>
  );
}

function DotGrid({ seed }: { seed: number }) {
  const dots = Array.from({ length: 35 }, (_, i) => {
    const val = Math.sin(i * seed * 0.7 + seed) * 0.5 + 0.5;
    return val;
  });
  return (
    <div className="grid grid-cols-7 gap-[3px]">
      {dots.map((val, i) => (
        <div
          key={i}
          className="size-[6px] rounded-[1.5px]"
          style={{
            backgroundColor: val > 0.7 ? '#4f7df3' : val > 0.4 ? '#93b5f7' : '#dce8fd',
          }}
        />
      ))}
    </div>
  );
}
