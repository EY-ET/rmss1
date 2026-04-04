'use client';

import * as React from 'react';
import {
  Activity,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Loader2,
  CircleAlert,
  CalendarPlus,
  MessageSquare,
  Mail,
  Smartphone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type RiskLevel = 'High' | 'Medium' | 'Stable';

type Assumption = {
  id: string;
  label: string;
  risk: RiskLevel;
  confidence: number;
};

type BroadcastChannel = 'google-calendar' | 'slack' | 'email' | 'sms';

type BroadcastStep = {
  channel: BroadcastChannel;
  status: 'pending' | 'completed' | 'failed';
  summary: string;
  reference?: string;
};

type BroadcastStreamEvent =
  | { type: 'thinking'; message: string }
  | { type: 'tool-call-start'; channel: BroadcastChannel; message: string }
  | {
      type: 'tool-call-result';
      channel: BroadcastChannel;
      accepted: boolean;
      status: string;
      reference: string;
      summary: string;
    }
  | { type: 'done'; publishedAt: string }
  | { type: 'error'; message: string };

type TraceEntry = {
  id: string;
  kind: 'thinking' | 'tool-call' | 'tool-result' | 'done' | 'error';
  message: string;
  failed?: boolean;
};

const BASE_ASSUMPTIONS: Assumption[] = [
  { id: 'arrival-surge', label: 'Leisure Arrival Surge', risk: 'High', confidence: 92 },
  { id: 'breakfast-efficiency', label: 'Breakfast Efficiency', risk: 'Stable', confidence: 92 },
  { id: 'staff-energy', label: 'Staff Energy Index', risk: 'Medium', confidence: 92 },
];

const CHANNEL_META: Record<BroadcastChannel, { label: string; Icon: React.ComponentType<{ className?: string }> }> = {
  'google-calendar': { label: 'Google Calendar', Icon: CalendarPlus },
  slack: { label: 'Slack', Icon: MessageSquare },
  email: { label: 'Email', Icon: Mail },
  sms: { label: 'SMS', Icon: Smartphone },
};

const INITIAL_BROADCAST_STEPS: BroadcastStep[] = [
  { channel: 'google-calendar', status: 'pending', summary: 'Scheduling operations sync...' },
  { channel: 'slack', status: 'pending', summary: 'Posting to ops bridge...' },
  { channel: 'email', status: 'pending', summary: 'Sending department brief...' },
  { channel: 'sms', status: 'pending', summary: 'Dispatching frontline SMS...' },
];

function riskStyles(risk: RiskLevel) {
  if (risk === 'High') {
    return {
      color: 'text-amber-600',
      bg: 'bg-amber-50 border-amber-100',
    };
  }

  if (risk === 'Medium') {
    return {
      color: 'text-stone-600',
      bg: 'bg-stone-50 border-stone-100',
    };
  }

  return {
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 border-emerald-100',
  };
}

function computeSuccessScore(items: Assumption[]) {
  const weightedRiskPenalty = items.reduce((acc, item) => {
    if (item.risk === 'High') return acc + 2.8;
    if (item.risk === 'Medium') return acc + 1.2;
    return acc + 0.2;
  }, 0);

  const confidenceBoost = items.reduce((acc, item) => acc + (item.confidence - 90) * 0.18, 0);
  const rawScore = 96 - weightedRiskPenalty + confidenceBoost;
  return Math.max(84, Math.min(99.6, rawScore));
}

export function RightRail() {
  const [assumptions, setAssumptions] = React.useState<Assumption[]>(BASE_ASSUMPTIONS);
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [isBroadcasting, setIsBroadcasting] = React.useState(false);
  const [lastVerifiedAt, setLastVerifiedAt] = React.useState<string | null>(null);
  const [broadcastedAt, setBroadcastedAt] = React.useState<string | null>(null);
  const [broadcastError, setBroadcastError] = React.useState<string | null>(null);
  const [broadcastSteps, setBroadcastSteps] = React.useState<BroadcastStep[]>([]);
  const [traceEntries, setTraceEntries] = React.useState<TraceEntry[]>([]);

  const score = React.useMemo(() => computeSuccessScore(assumptions), [assumptions]);
  const highRiskCount = assumptions.filter((item) => item.risk === 'High').length;
  const hasHighRisk = highRiskCount > 0;
  const canBroadcast = !isVerifying && !hasHighRisk;

  const pushTrace = React.useCallback((entry: Omit<TraceEntry, 'id'>) => {
    setTraceEntries((current) => [
      ...current,
      {
        id: `${Date.now()}-${current.length}`,
        ...entry,
      },
    ]);
  }, []);

  const verifyWithAI = () => {
    if (isVerifying) return;

    setIsVerifying(true);
    setBroadcastedAt(null);

    window.setTimeout(() => {
      setAssumptions((current) =>
        current.map((item) => {
          if (item.id === 'arrival-surge') {
            return {
              ...item,
              risk: 'Medium',
              confidence: Math.min(99, item.confidence + 3),
            };
          }

          if (item.id === 'staff-energy') {
            return {
              ...item,
              risk: 'Stable',
              confidence: Math.min(99, item.confidence + 2),
            };
          }

          return {
            ...item,
            risk: 'Stable',
            confidence: Math.min(99, item.confidence + 1),
          };
        })
      );

      setLastVerifiedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setIsVerifying(false);
    }, 1200);
  };

  const broadcastPlan = async () => {
    if (!canBroadcast || isBroadcasting) return;

    setBroadcastError(null);
    setBroadcastSteps(INITIAL_BROADCAST_STEPS);
    setTraceEntries([]);
    setIsBroadcasting(true);
    pushTrace({ kind: 'thinking', message: 'Initializing execution graph...' });

    try {
      const response = await fetch('/api/broadcast/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          branchName: 'Kuriftu Lakeside',
          score,
          assumptions,
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error('Broadcast stream unavailable');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        while (true) {
          const newlineIndex = buffer.indexOf('\n');
          if (newlineIndex === -1) break;

          const line = buffer.slice(0, newlineIndex).trim();
          buffer = buffer.slice(newlineIndex + 1);

          if (!line) continue;

          const event = JSON.parse(line) as BroadcastStreamEvent;

          if (event.type === 'thinking') {
            pushTrace({ kind: 'thinking', message: event.message });
            continue;
          }

          if (event.type === 'tool-call-start') {
            pushTrace({ kind: 'tool-call', message: event.message });
            setBroadcastSteps((current) =>
              current.map((step) =>
                step.channel === event.channel
                  ? {
                      ...step,
                      status: 'pending',
                      summary: event.message,
                    }
                  : step
              )
            );
            continue;
          }

          if (event.type === 'tool-call-result') {
            const succeeded = event.accepted;
            pushTrace({
              kind: 'tool-result',
              message: `${CHANNEL_META[event.channel].label}: ${event.summary}`,
              failed: !succeeded,
            });

            setBroadcastSteps((current) =>
              current.map((step) =>
                step.channel === event.channel
                  ? {
                      ...step,
                      status: succeeded ? 'completed' : 'failed',
                      summary: event.summary,
                      reference: event.reference,
                    }
                  : step
              )
            );
            continue;
          }

          if (event.type === 'done') {
            const publishedAt = new Date(event.publishedAt);
            setBroadcastedAt(publishedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
            pushTrace({ kind: 'done', message: 'All channel tool calls completed.' });
            continue;
          }

          if (event.type === 'error') {
            throw new Error(event.message);
          }
        }
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unable to publish plan';
      setBroadcastError(message);
      pushTrace({ kind: 'error', message, failed: true });
      setBroadcastSteps((current) =>
        current.map((step) => ({
          ...step,
          status: 'failed',
          summary: `${step.summary} (failed)`,
        }))
      );
    } finally {
      setIsBroadcasting(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-6 p-5 animate-in slide-in-from-right-4 fade-in duration-500">
      {/* Score Card */}
      <div className="bg-stone-900 rounded-xl p-5 text-white">
        <div className="flex justify-between items-start mb-6">
          <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded">Optimized</span>
          <span className="text-[10px] text-white/40">v2.4</span>
        </div>
        <div className="space-y-1.5">
          <div className="text-[32px] font-semibold tracking-[-0.03em] leading-none">{score.toFixed(1)}%</div>
          <div className="text-[11px] text-emerald-400">Predicted Success Score</div>
        </div>
        <div className="flex items-center gap-2 pt-4 mt-4 border-t border-white/10">
          <Activity className="size-3.5 text-amber-400" />
          <span className="text-[11px] text-white/50">
            {isVerifying ? 'Recomputing assumptions...' : hasHighRisk ? 'Risk mitigation active' : 'Risk profile stabilized'}
          </span>
        </div>
      </div>

      {/* Operating Assumptions */}
      <div className="bg-white rounded-xl border border-stone-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[14px] font-semibold text-stone-900">Assumptions</h3>
            <p className="text-[11px] text-stone-400 mt-0.5">Saturday forecast</p>
          </div>
          <ShieldCheck className="size-4 text-stone-300" />
        </div>

        <div className="space-y-2.5">
          {assumptions.map((item) => (
            <div key={item.id} className={`flex items-center justify-between p-3 rounded-lg border ${riskStyles(item.risk).bg}`}>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] font-medium text-stone-900">{item.label}</span>
                <span className="text-[10px] text-stone-400">Confidence: {item.confidence}%</span>
              </div>
              <span className={`text-[11px] font-medium ${riskStyles(item.risk).color}`}>{item.risk}</span>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          onClick={verifyWithAI}
          disabled={isVerifying || isBroadcasting}
          className="w-full h-9 rounded-lg border-stone-200 text-[12px] text-stone-500 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all gap-2 mt-4"
        >
          {isVerifying ? 'Verifying assumptions...' : 'Verify with AI'}
          {isVerifying ? <Loader2 className="size-3.5 animate-spin" /> : <ArrowRight className="size-3.5" />}
        </Button>

        {lastVerifiedAt && (
          <p className="text-[10px] text-stone-400 mt-2">Last verified at {lastVerifiedAt}</p>
        )}
      </div>

      {/* Decision Terminal */}
      <div className="bg-emerald-50 rounded-xl border border-emerald-100 p-5">
        <div className="flex items-center gap-3 mb-3">
          {canBroadcast ? (
            <CheckCircle2 className="size-4 text-emerald-600" />
          ) : (
            <CircleAlert className="size-4 text-amber-600" />
          )}
          <div>
            <span className="text-[13px] font-semibold text-stone-900 block leading-none">Decision Terminal</span>
            <span className="text-[11px] text-stone-400 mt-0.5 block">
              {canBroadcast ? 'Ready for publishing' : `Awaiting mitigation (${highRiskCount} high risk)`}
            </span>
          </div>
        </div>
        <p className="text-[12px] text-stone-500 leading-relaxed mb-4">
          {canBroadcast
            ? 'The current operational posture is ready to be published to all departments.'
            : 'Run verification to reduce high-risk assumptions before publishing this operational plan.'}
        </p>
        <Button
          onClick={broadcastPlan}
          disabled={!canBroadcast || isBroadcasting}
          className="w-full h-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[12px] font-medium disabled:bg-stone-300 disabled:text-stone-600"
        >
          {isBroadcasting ? 'Executing Tool Calls...' : broadcastedAt ? `Broadcasted at ${broadcastedAt}` : 'Broadcast Plan'}
        </Button>

        {traceEntries.length > 0 && (
          <div className="mt-4 rounded-lg border border-emerald-100 bg-white/70 p-3">
            <div className="text-[10px] uppercase tracking-[0.08em] text-stone-500 font-medium mb-2">Agent Trace</div>
            <div className="space-y-1.5 max-h-28 overflow-auto pr-1">
              {traceEntries.map((entry) => (
                <div key={entry.id} className="flex items-start gap-2 text-[10px] text-stone-600">
                  {entry.kind === 'thinking' || entry.kind === 'tool-call' ? (
                    <Loader2 className="size-3 text-emerald-600 animate-spin mt-0.5" />
                  ) : entry.failed || entry.kind === 'error' ? (
                    <CircleAlert className="size-3 text-rose-600 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="size-3 text-emerald-600 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{entry.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(broadcastSteps.length > 0 || broadcastError) && (
          <div className="mt-4 space-y-2.5">
            <div className="text-[10px] uppercase tracking-[0.08em] text-stone-500 font-medium">Execution Feed</div>
            {broadcastSteps.map((step) => {
              const meta = CHANNEL_META[step.channel];
              const Icon = meta.Icon;
              const done = step.status === 'completed';
              const failed = step.status === 'failed';

              return (
                <div key={step.channel} className="rounded-lg border border-emerald-100 bg-white/70 px-3 py-2">
                  <div className="flex items-center gap-2">
                    {done ? (
                      <CheckCircle2 className="size-3.5 text-emerald-600" />
                    ) : failed ? (
                      <CircleAlert className="size-3.5 text-rose-600" />
                    ) : (
                      <Loader2 className="size-3.5 text-emerald-600 animate-spin" />
                    )}
                    <Icon className="size-3.5 text-stone-600" />
                    <span className="text-[11px] font-medium text-stone-800">{meta.label}</span>
                    <span className="ml-auto text-[10px] text-stone-400">
                        {failed ? 'failed' : done ? 'done' : 'pending'}
                    </span>
                  </div>
                  <div className="mt-1 text-[10px] text-stone-500 leading-relaxed">{step.summary}</div>
                  {step.reference && <div className="mt-1 text-[10px] text-stone-400">Ref: {step.reference}</div>}
                </div>
              );
            })}
            {broadcastError && <p className="text-[10px] text-rose-600">{broadcastError}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
