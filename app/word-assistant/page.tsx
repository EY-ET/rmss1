'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileCode, Save, Share2, Sparkles, Wand2, Type, Bold, Italic, List, CheckCircle2, Zap, Send, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function WordAssistantPage() {
  return (
    <div className="w-full pb-64 animate-in fade-in duration-700">
      <div className="flex items-center justify-between py-12 mb-12 border-b border-stone-100">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
               <FileCode className="size-6" />
             </div>
             <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Operational Note Workspace</h2>
          </div>
          <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed font-bold">
            Draft, refine, and broadcast operational directives with AI-assisted tone and impact scoring
          </p>
        </div>
        <div className="flex items-center gap-6">
           <Button variant="outline" className="h-12 px-8 gap-4 border-stone-100 text-[11px] uppercase font-black tracking-[0.2em] rounded-2xl hover:bg-stone-50 transition-all shadow-soft border-2 text-stone-500 font-bold">
              <Save className="size-4" />
              Save Node
           </Button>
           <Button size="sm" className="h-12 px-10 gap-4 bg-stone-900 text-stone-100 text-[12px] uppercase font-black tracking-[0.25em] rounded-2xl shadow-premium hover:translate-y-[-2px] transition-all border-none">
               <Send className="size-4" />
               Broadcast Directives
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3 space-y-10">
            <Card className="shadow-none border-stone-100 bg-white rounded-[3.5rem] overflow-hidden shadow-soft min-h-[700px] flex flex-col border-2 group hover:border-stone-400 transition-all duration-500">
                <CardHeader className="p-12 pb-8 border-b border-stone-50 bg-stone-50/20 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Button variant="ghost" size="icon" className="size-12 rounded-[1.25rem] text-stone-400 hover:text-stone-900 hover:bg-white shadow-sm border border-transparent hover:border-stone-100 transition-all duration-300 active:scale-90"><Bold className="size-5" /></Button>
                        <Button variant="ghost" size="icon" className="size-12 rounded-[1.25rem] text-stone-400 hover:text-stone-900 hover:bg-white shadow-sm border border-transparent hover:border-stone-100 transition-all duration-300 active:scale-90"><Italic className="size-5" /></Button>
                        <Button variant="ghost" size="icon" className="size-12 rounded-[1.25rem] text-stone-400 hover:text-stone-900 hover:bg-white shadow-sm border border-transparent hover:border-stone-100 transition-all duration-300 active:scale-90"><List className="size-5" /></Button>
                        <div className="h-10 w-1 bg-stone-100 rounded-full" />
                        <Button variant="ghost" size="icon" className="size-12 rounded-[1.25rem] text-stone-400 hover:text-stone-900 hover:bg-white shadow-sm border border-transparent hover:border-stone-100 transition-all duration-300 active:scale-90"><Type className="size-5" /></Button>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-600 flex items-center gap-2">
                           <div className="size-2 bg-emerald-500 rounded-full animate-pulse" />
                           Cloud Sync Active
                        </span>
                    </div>
                </CardHeader>
                <CardContent className="p-14 flex-1 flex flex-col">
                    <Textarea 
                        placeholder="Start typing operational directive..." 
                        className="flex-1 w-full text-xl font-black tracking-tight border-none focus-visible:ring-0 resize-none leading-[1.8] text-stone-900 placeholder:text-stone-100 p-0 font-bold"
                        defaultValue={`SUBJECT: Tomorrow's Operational Posture (Sat Apr 4)

Team,

Based on tomorrow's 86% occupancy forecast and high arrival pressure, we are activating the "Protect Guest Experience" mode. 

Key focus areas for all Department Heads:
1. FRONT OFFICE: +1 floater for 2PM-5PM surge window. Priority for VIP block check-ins.
2. HOUSEKEEPING: Block A suites prioritized for early check-in.
3. F&B: Breakfast prep starts 45 mins earlier to handle leisure surge.

Please confirm acknowledgment of these nodes by 18:00 PM today.`}
                    />
                </CardContent>
            </Card>
        </div>

        <div className="space-y-10">
            <Card className="shadow-none border-stone-100 bg-stone-900 rounded-[3.5rem] overflow-hidden text-white p-10 space-y-10 shadow-premium transition-all duration-500 hover:translate-y-[-8px]">
                <div className="flex items-center gap-4">
                    <Sparkles className="size-6 text-teal-400" />
                    <span className="text-[12px] font-black uppercase tracking-[0.3em] text-teal-400">AI Intelligence Node</span>
                </div>
                <div className="space-y-6">
                    <p className="text-xl font-black tracking-tight text-white leading-relaxed uppercase tracking-tighter">
                        Draft Enhancement Available
                    </p>
                    <p className="text-[11px] font-black text-white/40 uppercase tracking-widest leading-none">
                        Current Impact Score: 84/100
                    </p>
                </div>
                <div className="space-y-4">
                    <Button className="w-full justify-start gap-4 h-16 rounded-[1.5rem] bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-black uppercase tracking-[0.2em] text-white transition-all shadow-xl group">
                        <Wand2 className="size-5 text-emerald-400 group-hover:animate-spin" />
                        Professional Polish
                    </Button>
                    <Button className="w-full justify-start gap-4 h-16 rounded-[1.5rem] bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-black uppercase tracking-[0.2em] text-white transition-all shadow-xl group">
                        <Zap className="size-5 text-amber-400 group-hover:scale-125 transition-transform" />
                        Summarize Directives
                    </Button>
                </div>
            </Card>

            <Card className="shadow-none border-stone-100 bg-white rounded-[3rem] p-10 space-y-10 shadow-soft border-2">
                <span className="text-[11px] font-black text-stone-400 uppercase tracking-[0.3em] font-bold">Metadata Library</span>
                <div className="space-y-4">
                    <div className="flex justify-between items-center bg-stone-50/50 p-6 rounded-2xl border border-stone-100 transition-all hover:bg-white hover:border-stone-900 cursor-default">
                        <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest leading-none">Word Count</span>
                        <span className="text-xl font-black text-stone-900 leading-none">124</span>
                    </div>
                    <div className="flex justify-between items-center bg-stone-50/50 p-6 rounded-2xl border border-stone-100 transition-all hover:bg-white hover:border-stone-900 cursor-default">
                        <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest leading-none">Read Time</span>
                        <span className="text-xl font-black text-stone-900 leading-none">1m 12s</span>
                    </div>
                    <div className="flex justify-between items-center bg-stone-50/50 p-6 rounded-2xl border border-stone-100 transition-all hover:bg-white hover:border-stone-900 cursor-default">
                        <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest leading-none">AI Verified</span>
                        <CheckCircle2 className="size-6 text-emerald-500" />
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}
