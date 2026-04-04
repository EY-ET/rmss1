'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Settings, HelpCircle, Search, MoreHorizontal, Shield, Bell, User, Laptop, Activity, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GenericPlaceholder({ title, icon: Icon }: { title: string, icon: any }) {
  return (
    <div className="w-full pb-64 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <Icon className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">{title}</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
            System configuration and operational support node for Kuriftu Management System
          </p>
        </div>
        <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
            <Activity className="size-4 mr-2 text-emerald-500" />
            System Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {[
          { label: 'Profile Intelligence', sub: 'Manage your GM identity and biometric node access', icon: User },
          { label: 'Alert Thresholds', sub: 'Configure notification sensitivity and broadcast nodes', icon: Bell },
          { label: 'Security Protocol', sub: 'Permissions, cryptographic signing, and audit access', icon: Shield },
          { label: 'System Integrations', sub: 'Connect PMS, ERP, and IoT hardware sync layers', icon: Laptop },
        ].map((item, i) => (
          <Card key={i} className="shadow-none border-stone-100 bg-white rounded-[3rem] overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 cursor-pointer group border-2 hover:border-stone-900">
             <CardHeader className="p-10">
                 <div className="flex justify-between items-start mb-8">
                    <div className="size-16 bg-stone-50 rounded-[1.5rem] flex items-center justify-center text-stone-300 group-hover:bg-stone-900 group-hover:text-white transition-all duration-700 shadow-inner group-hover:shadow-premium group-hover:scale-110">
                        <item.icon className="size-8" />
                    </div>
                    <Button variant="ghost" size="icon" className="size-10 rounded-xl text-stone-200 group-hover:text-stone-400 group-hover:bg-stone-50 transition-all">
                        <ArrowRight className="size-5" />
                    </Button>
                 </div>
                 <div className="space-y-4">
                    <CardTitle className="text-2xl font-black text-stone-900 uppercase tracking-tighter leading-none">{item.label}</CardTitle>
                    <CardDescription className="text-[12px] font-black text-stone-500 uppercase tracking-widest leading-relaxed mt-2">{item.sub}</CardDescription>
                 </div>
                 <div className="pt-8 flex items-center gap-4">
                    <span className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em]">NODE STATE: ONLINE</span>
                    <div className="size-1.5 bg-stone-100 rounded-full" />
                    <span className="text-[10px] font-black text-stone-200 uppercase tracking-widest">v2.4.0</span>
                 </div>
             </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Sub-components as separate files in a real app, but here for speed
export function SettingsPage() { return <GenericPlaceholder title="System Settings" icon={Settings} />; }
export function HelpPage() { return <GenericPlaceholder title="Support Center" icon={HelpCircle} />; }
export function SearchPage() { return <GenericPlaceholder title="Global Search" icon={Search} />; }
export function MorePage() { return <GenericPlaceholder title="More Options" icon={MoreHorizontal} />; }
