'use client';

import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, User, Database, Zap, FileText, CheckCircle2, ChevronRight, Wand2, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

import { useChat } from '@ai-sdk/react';
import { useResort } from '@/components/resort-context';

type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'data';
  content: string;
  sender?: string;
  time?: string;
  type?: 'global' | 'housekeeping' | 'f&b' | 'system';
};

export function AgentChat() {
  const { activeBranch, bookings } = useResort();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'global' | 'housekeeping' | 'f&b'>('global');
  
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: {
      resortContext: {
        activeBranch: activeBranch.name,
        branchCoords: activeBranch.center,
        totalBookings: bookings.length,
        occupancyRate: `${Math.round((bookings.filter(b => b.status === 'Checked-In').length / activeBranch.rooms.length) * 100)}%`,
        activeRooms: activeBranch.rooms.filter(r => r.status === 'Occupied').length,
        maintenanceBacklog: activeBranch.rooms.filter(r => r.status === 'Maintenance').length,
        currentEmployeeDensity: activeBranch.zones.map(z => ({ zone: z.label, workers: z.count, capacity: z.capacity }))
      }
    },
    initialMessages: [
      {
        id: 'welcome',
        role: 'assistant',
        content: `Good afternoon, GM Dawit. I’ve analyzed the ${activeBranch.name} profile. We have ${bookings.filter(b => b.status !== 'Checked-Out').length} active guest nodes. How can I assist with your planning?`,
      }
    ]
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
          viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages, isOpen]);

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(e);
  };

  return (
    <>
      {/* Floating Button - UX Pro Max Style */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-10 right-10 z-[60] size-16 rounded-[2rem] shadow-premium transition-all duration-700 flex items-center justify-center p-0 overflow-hidden ${
          isOpen ? 'bg-stone-900 border-none scale-110 rotate-90' : 'bg-stone-900 hover:translate-y-[-8px] hover:shadow-2xl border-none'
        }`}
      >
        {isOpen ? <X className="size-6 text-white" /> : (
            <div className="relative group">
                <Bot className="size-7 text-white animate-pulse" />
                <span className="absolute -top-1 -right-1 size-3 bg-emerald-500 rounded-full border-4 border-stone-900 shadow-lg" />
            </div>
        )}
      </Button>

      {/* Chat Interface - Glassmorphism & High-Density */}
      {isOpen && (
        <Card className="fixed bottom-32 right-10 z-50 w-[460px] h-[720px] shadow-premium border-white/20 bg-white/80 backdrop-blur-3xl rounded-[3.5rem] overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-500 border-2">
          
          {/* Header - Gradient & AI Identity */}
          <CardHeader className="p-10 bg-stone-900 text-white relative overflow-hidden shrink-0 border-b-none">
            <div className="absolute top-0 right-0 p-10 opacity-20 pointer-events-none">
                <Sparkles className="size-32 rotate-12 text-teal-400" />
            </div>
            
            <div className="flex items-center gap-5 relative z-10">
                <div className="size-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/10 shadow-xl group cursor-pointer hover:scale-110 transition-all duration-500">
                    <Wand2 className="size-6 text-teal-300 fill-teal-300/20 group-hover:animate-spin" />
                </div>
                <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                        <CardTitle className="text-sm font-black uppercase tracking-[0.3em]">AI Intelligence Node</CardTitle>
                        <Badge className="bg-teal-500/20 text-teal-300 border-teal-500/30 font-black tracking-widest text-[10px] h-5 rounded-full">Encrypted</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="size-2 bg-teal-400 rounded-full animate-pulse shadow-lg shadow-teal-500/50" />
                        <CardDescription className="text-white/60 text-[11px] font-black uppercase tracking-widest leading-none">Global Resort Knowledge Graph Latency: 22ms</CardDescription>
                    </div>
                </div>
            </div>
          </CardHeader>

          {/* Sub-Agent Selector Tabs - High Visibility */}
          <div className="flex p-4 bg-stone-50/30 border-b border-stone-100/50 shrink-0 gap-3">
                {[
                    { id: 'global', label: 'Global', icon: Bot, color: 'text-stone-900' },
                    { id: 'housekeeping', label: 'HK Dept', icon: FileText, color: 'text-emerald-500' },
                    { id: 'f&b', label: 'F&B Dept', icon: Database, color: 'text-amber-500' },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-4 rounded-3xl transition-all duration-300 ${
                            activeTab === tab.id 
                                ? 'bg-white shadow-premium border-2 border-stone-900 text-stone-900 scale-105 z-10' 
                                : 'text-stone-400 hover:text-stone-600 grayscale opacity-40 font-bold'
                        }`}
                    >
                        <tab.icon className={`size-4 ${activeTab === tab.id ? tab.color : 'text-stone-300'}`} />
                        <span className="text-[11px] font-black uppercase tracking-widest leading-none mt-1">{tab.label}</span>
                    </button>
                ))}
          </div>

          <CardContent className="flex-1 p-0 overflow-hidden bg-white/20">
            <ScrollArea className="h-full p-10" ref={scrollRef}>
              <div className="space-y-10">
                {messages.map((msg: any) => (
                  <div key={msg.id} className={`flex flex-col gap-4 ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
                    <div className="flex items-center gap-3">
                        {msg.role === 'assistant' && (
                            <div className="size-7 bg-stone-900 rounded-xl flex items-center justify-center ring-4 ring-white shadow-lg">
                                <Bot className="size-4 text-teal-400" />
                            </div>
                        )}
                        <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest">
                          {msg.role === 'assistant' ? 'Global Ops AI' : 'GM Dawit T.'} • Just now
                        </span>
                    </div>
                    <div className={`max-w-[85%] px-8 py-5 text-sm font-bold tracking-tight leading-relaxed shadow-premium ${
                        msg.role === 'user' 
                        ? 'bg-stone-900 text-white rounded-l-[2rem] rounded-tr-[2rem] rounded-br-[0.5rem]' 
                        : 'bg-white text-stone-900 rounded-r-[2rem] rounded-tl-[2rem] rounded-bl-[0.5rem] border border-stone-100'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isLoading && (
                   <div className="flex items-center gap-3 text-stone-300 animate-pulse">
                      <Zap className="size-4 animate-spin" />
                      <span className="text-[10px] font-black uppercase tracking-widest">AI Intelligence Stream Active...</span>
                   </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-10 bg-white/40 border-t border-stone-100/50 shrink-0">
            <div className="flex flex-col w-full gap-6">
                <div className="flex gap-2.5 overflow-x-auto whitespace-nowrap pb-1 scrollbar-hide">
                    {['Tomorrow Risk', 'Staff Forecast', 'Maintenance Gap', 'Peak Arrivals'].map((suggestion) => (
                        <Button 
                            key={suggestion}
                            variant="outline" 
                            size="sm" 
                            className="bg-white border-none text-[11px] font-black uppercase tracking-widest text-stone-500 px-5 h-10 rounded-full hover:bg-stone-900 hover:text-white transition-all shadow-sm active:scale-95"
                            onClick={() => {
                              const event = { target: { value: `Analyze ${suggestion}` } } as any;
                              handleInputChange(event);
                            }}
                        >
                            {suggestion}
                        </Button>
                    ))}
                </div>
                <div className="relative group">
                    <Input 
                        placeholder="Type operational query..." 
                        className="h-16 pl-8 pr-16 rounded-3xl border-none bg-white text-base font-bold tracking-tight shadow-premium focus-visible:ring-stone-900 transition-all placeholder:text-stone-300"
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={(e) => e.key === 'Enter' && handleCustomSend(e as any)}
                    />
                    <Button 
                        onClick={handleCustomSend as any}
                        size="icon" 
                        disabled={isLoading}
                        className="absolute right-2.5 top-2.5 size-11 rounded-2xl bg-stone-900 text-white transition-all hover:scale-105 active:scale-95 shadow-lg active:shadow-none shadow-stone-900/20"
                    >
                        <Send className="size-5" />
                    </Button>
                </div>
            </div>
          </CardFooter>
        </Card>
      )}
    </>
  );
}
