// @ts-nocheck
'use client';

import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

import { useChat } from '@ai-sdk/react';
import { useResort } from '@/components/resort-context';

export function AgentChat() {
  const { activeBranch, bookings } = useResort();
  const [isOpen, setIsOpen] = useState(false);
  const [localInput, setLocalInput] = useState('');

  const { messages, sendMessage, status } = useChat({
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
        content: `Good afternoon, GM Dawit. I've analyzed the ${activeBranch.name} profile. We have ${bookings.filter(b => b.status !== 'Checked-Out').length} active guests. How can I help with your planning?`,
      }
    ]
  });

  const isLoading = status !== 'ready' && status !== 'error';
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) viewport.scrollTop = viewport.scrollHeight;
    }
  }, [messages, isOpen]);

  return (
    <>
      {/* Floating Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-[60] size-12 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center p-0 ${
          isOpen ? 'bg-stone-900 rotate-0' : 'bg-stone-900 hover:-translate-y-1 hover:shadow-xl'
        }`}
      >
        {isOpen ? <X className="size-5 text-white" /> : (
          <div className="relative">
            <Bot className="size-5 text-white" />
            <span className="absolute -top-0.5 -right-0.5 size-2 bg-emerald-400 rounded-full" />
          </div>
        )}
      </Button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 z-50 w-[400px] h-[560px] bg-white rounded-2xl border border-stone-200 shadow-2xl flex flex-col animate-in slide-in-from-bottom-4 fade-in duration-300 overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-stone-900 text-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="size-9 bg-white/10 rounded-lg flex items-center justify-center">
                <Sparkles className="size-4 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-[13px] font-semibold">Resort AI</h3>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 bg-emerald-400 rounded-full" />
                  <span className="text-[11px] text-white/50">Online · {activeBranch.name}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg: any) => (
                  <div key={msg.id} className={`flex flex-col gap-1.5 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] text-stone-400">
                      {msg.role === 'assistant' ? 'Resort AI' : 'You'} · Just now
                    </span>
                    {msg.parts?.map((part: any, i: number) => {
                      if (part.type === 'text') {
                        return (
                          <div key={i} className={`max-w-[85%] px-4 py-3 text-[13px] leading-relaxed ${
                            msg.role === 'user'
                              ? 'bg-stone-900 text-white rounded-2xl rounded-br-md'
                              : 'bg-stone-50 text-stone-900 rounded-2xl rounded-bl-md border border-stone-100'
                          }`}>
                            {part.text}
                          </div>
                        );
                      }
                      if (part.type === 'tool-invocation') {
                        return (
                          <div key={part.toolCallId} className="max-w-[90%] px-4 py-3 text-[12px] bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 mt-2 flex flex-col gap-2 shadow-sm animate-in zoom-in-95">
                            <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[11px] text-emerald-600">
                              <CheckCircle2 className="size-4" />
                              <span>Executive Dispatch Executed</span>
                            </div>
                            <div className="bg-white rounded-md p-3 border border-emerald-100/50 shadow-sm whitespace-pre-wrap font-mono text-[10px] leading-relaxed break-words">
                              {part.state === 'call-executed'
                                ? (part.output?.dispatchedEmailContent || "Operational directive completed.")
                                : "Executing secure operational directive..."}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-center gap-2 text-stone-400">
                    <div className="flex gap-1">
                      <span className="size-1.5 bg-stone-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="size-1.5 bg-stone-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="size-1.5 bg-stone-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-[11px]">Thinking...</span>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-stone-100 shrink-0">
            <div className="flex gap-2 mb-3 overflow-x-auto">
              {['Risk Analysis', 'Staff Forecast', 'Peak Arrivals'].map(s => (
                <button
                  key={s}
                  className="shrink-0 text-[11px] text-stone-500 px-3 py-1.5 rounded-full bg-stone-50 border border-stone-100 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all"
                  onClick={() => {
                    setLocalInput(`Analyze ${s}`);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (localInput.trim()) {
                sendMessage({ text: localInput });
                setLocalInput('');
              }
            }} className="relative">
              <Input
                placeholder="Ask about operations..."
                className="h-10 pl-4 pr-12 rounded-xl border-stone-200 text-[13px] focus-visible:ring-stone-900 placeholder:text-stone-300"
                value={localInput}
                onChange={(e) => setLocalInput(e.target.value)}
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="absolute right-1 top-1 size-8 rounded-lg bg-stone-900 text-white hover:bg-stone-800 p-0"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
