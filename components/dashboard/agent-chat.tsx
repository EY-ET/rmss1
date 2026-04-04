'use client';

import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot, CheckCircle2, CalendarPlus, MessageSquare, Mail, Smartphone, Loader2, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

import { useChat } from '@ai-sdk/react';
import { useResort } from '@/components/resort-context';

const TOOL_META: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; tone: string }> = {
  execute_override_plan: { label: 'Override Engine', icon: Workflow, tone: 'text-indigo-700 bg-indigo-50 border-indigo-100' },
  create_google_calendar_event: { label: 'Google Calendar', icon: CalendarPlus, tone: 'text-blue-700 bg-blue-50 border-blue-100' },
  post_to_slack: { label: 'Slack Dispatch', icon: MessageSquare, tone: 'text-violet-700 bg-violet-50 border-violet-100' },
  send_operational_email: { label: 'Email Dispatch', icon: Mail, tone: 'text-amber-700 bg-amber-50 border-amber-100' },
  send_sms_alert: { label: 'SMS Alert', icon: Smartphone, tone: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
};

type ToolInvocationSnapshot = {
  toolCallId?: string;
  toolName: string;
  state: string;
  args?: unknown;
  output?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readRecordField(record: Record<string, unknown>, key: string) {
  return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

function getInvocationData(part: unknown): ToolInvocationSnapshot {
  const partRecord = isRecord(part) ? part : {};
  const toolInvocation = readRecordField(partRecord, 'toolInvocation');
  const base = isRecord(toolInvocation) ? toolInvocation : partRecord;

  const toolCallId = readRecordField(base, 'toolCallId') || readRecordField(partRecord, 'toolCallId') || readRecordField(partRecord, 'id');
  const toolName = readRecordField(base, 'toolName') || readRecordField(partRecord, 'toolName');
  const state = readRecordField(base, 'state') || readRecordField(partRecord, 'state');
  const args = readRecordField(base, 'args') || readRecordField(partRecord, 'args');
  const output = readRecordField(base, 'result') || readRecordField(partRecord, 'output');

  return {
    toolCallId: typeof toolCallId === 'string' ? toolCallId : undefined,
    toolName: typeof toolName === 'string' ? toolName : 'tool',
    state: typeof state === 'string' ? state : 'call',
    args,
    output,
  };
}

function renderPayload(payload: unknown) {
  if (!payload) return 'No payload';
  const text = JSON.stringify(payload, null, 2);
  return text.length > 1200 ? `${text.slice(0, 1200)}\n...` : text;
}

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
                  {messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col gap-1.5 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] text-stone-400">
                      {msg.role === 'assistant' ? 'Resort AI' : 'You'} · Just now
                    </span>
                    {msg.parts?.map((part, i) => {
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
                        const invocation = getInvocationData(part);
                        const meta = TOOL_META[invocation.toolName] || {
                          label: invocation.toolName,
                          icon: Workflow,
                          tone: 'text-stone-700 bg-stone-50 border-stone-200',
                        };
                        const ToolIcon = meta.icon;
                        const state = String(invocation.state || 'call');
                        const isDone = state === 'result' || state === 'call-executed' || state === 'output-available';
                        const outputRecord = isRecord(invocation.output) ? invocation.output : null;
                        const isFailed = state === 'error' || outputRecord?.status === 'failed';

                        return (
                          <div key={invocation.toolCallId || i} className={`max-w-[95%] px-3.5 py-3 rounded-xl border mt-2 flex flex-col gap-2 shadow-sm animate-in zoom-in-95 ${meta.tone}`}>
                            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wide uppercase">
                              {isDone ? (
                                <CheckCircle2 className="size-4" />
                              ) : (
                                <Loader2 className="size-4 animate-spin" />
                              )}
                              <ToolIcon className="size-4" />
                              <span>{meta.label}</span>
                              <span className="ml-auto text-[10px] opacity-70">
                                {isFailed ? 'failed' : isDone ? 'completed' : 'executing'}
                              </span>
                            </div>
                            <div className="bg-white rounded-md p-3 border border-current/10 shadow-sm whitespace-pre-wrap font-mono text-[10px] leading-relaxed break-words text-stone-700">
                              {isDone ? renderPayload(invocation.output) : renderPayload(invocation.args)}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })}
                    {(!msg.parts || msg.parts.length === 0) && typeof msg.content === 'string' && msg.content.trim() ? (
                      <div className={`max-w-[85%] px-4 py-3 text-[13px] leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-stone-900 text-white rounded-2xl rounded-br-md'
                          : 'bg-stone-50 text-stone-900 rounded-2xl rounded-bl-md border border-stone-100'
                      }`}>
                        {msg.content}
                      </div>
                    ) : null}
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
              {[
                'Execute staffing override and notify Slack, email, SMS',
                'Schedule 8am ops sync in Google Calendar',
                'Send critical SMS to front desk about VIP arrivals',
              ].map(s => (
                <button
                  key={s}
                  className="shrink-0 text-[11px] text-stone-500 px-3 py-1.5 rounded-full bg-stone-50 border border-stone-100 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all"
                  onClick={() => {
                    setLocalInput(s);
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
