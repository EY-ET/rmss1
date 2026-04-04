'use client';

import { DollarSign, TrendingUp, Users } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer, Cell
} from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 450 },
  { name: 'May', value: 600 },
  { name: 'Jun', value: 800 },
];

export default function AnalyticsPage() {
  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Analytics</h2>
          <p className="text-[13px] text-stone-400 mt-1">Performance metrics and revenue data</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'RevPAR', val: '$245', sub: '+12% from last month', icon: DollarSign, positive: true },
          { label: 'Occupancy', val: '88%', sub: 'Stable for Q2', icon: Users, positive: false },
          { label: 'Yield Index', val: '1.24', sub: '+4% efficiency gain', icon: TrendingUp, positive: true },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-stone-200 p-5 hover:border-stone-300 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[13px] text-stone-500">{stat.label}</span>
              <div className="size-8 bg-stone-50 rounded-lg flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-all">
                <stat.icon className="size-4" />
              </div>
            </div>
            <div className="text-[28px] font-semibold text-stone-900 tracking-[-0.02em] mb-1">{stat.val}</div>
            <div className="text-[12px] text-stone-400 flex items-center gap-1.5">
              <div className={`size-1.5 rounded-full ${stat.positive ? 'bg-emerald-500' : 'bg-stone-300'}`} />
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl border border-stone-200 p-5">
        <div className="mb-5">
          <h3 className="text-[15px] font-semibold text-stone-900">Monthly Revenue</h3>
          <p className="text-[12px] text-stone-400 mt-0.5">Performance by month</p>
        </div>
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a8a29e' }} dy={8} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a8a29e' }} />
              <RechartsTooltip
                cursor={{ fill: '#fafaf9' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e7e5e4', fontSize: '12px', padding: '8px 12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
              />
              <Bar dataKey="value" radius={[6, 6, 6, 6]} barSize={40}>
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#0f0f0f' : '#e7e5e4'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
