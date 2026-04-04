'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart3, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Cell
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
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <BarChart3 className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Resort Analytics Node</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            Performance metrics and yield optimization data synchronized from resort core node
          </p>
        </div>
        <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
            <Activity className="size-4 mr-2 text-emerald-500" />
            Live Data Sync Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
        {[
          { label: 'RevPAR Net', val: '$245', sub: '+12% from last month', icon: DollarSign, color: 'text-emerald-500' },
          { label: 'Occupancy Target', val: '88%', sub: 'Trending stable for Q2', icon: Users, color: 'text-stone-900' },
          { label: 'Yield Node Index', val: '1.24', sub: '+4% efficiency gain', icon: TrendingUp, color: 'text-emerald-500' },
        ].map((stat, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3rem] p-10 shadow-soft hover:shadow-premium transition-all duration-500 group border-2 hover:border-stone-900">
             <div className="flex justify-between items-start mb-8">
                <span className="text-[11px] font-black text-stone-400 uppercase tracking-[0.3em] group-hover:text-stone-900 transition-colors">{stat.label}</span>
                <div className="size-10 bg-stone-50 rounded-xl flex items-center justify-center text-stone-200 group-hover:bg-stone-900 group-hover:text-white group-hover:shadow-premium transition-all">
                    <stat.icon className="size-5" />
                </div>
             </div>
             <div className="text-5xl font-black text-stone-900 mb-4 tracking-tighter group-hover:scale-110 origin-left transition-transform duration-500">{stat.val}</div>
             <div className="text-[11px] font-black text-stone-400 uppercase tracking-widest font-bold flex items-center gap-2">
                <div className={`size-1.5 rounded-full ${stat.color === 'text-emerald-500' ? 'bg-emerald-500' : 'bg-stone-300'}`} />
                {stat.sub}
             </div>
          </Card>
        ))}
      </div>

      <Card className="shadow-none border-stone-100 bg-white rounded-[3.5rem] overflow-hidden shadow-soft border-2 hover:border-stone-900 transition-all duration-500">
        <CardHeader className="p-12 border-b border-stone-50 bg-stone-50/20">
           <CardTitle className="text-xl font-black text-stone-900 uppercase tracking-[0.2em] leading-none">Monthly Growth Optimization</CardTitle>
           <CardDescription className="text-[12px] font-black text-stone-500 uppercase tracking-widest mt-4">Revenue performance by historical node sequence</CardDescription>
        </CardHeader>
        <CardContent className="p-12 h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#171717', fontWeight: 900, textAnchor: 'middle' }} 
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#171717', fontWeight: 900 }}
              />
              <RechartsTooltip 
                cursor={{fill: '#f9fafb'}}
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '2px solid #171717', 
                  borderRadius: '24px',
                  fontSize: '12px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  padding: '20px',
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
                }}
              />
              <Bar dataKey="value" radius={[12, 12, 12, 12]} barSize={60}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 5 ? '#171717' : '#e5e5e5'} className="hover:fill-emerald-500 transition-colors duration-500" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
