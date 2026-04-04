'use client';

import * as React from 'react';
import { Activity, ShieldCheck, CheckCircle2, ArrowRight, Loader2, CircleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

type RiskLevel = 'High' | 'Medium' | 'Stable';

type Assumption = {
  id: string;
  label: string;
  risk: RiskLevel;
  confidence: number;
};

const BASE_ASSUMPTIONS: Assumption[] = [
  { id: 'arrival-surge', label: 'Leisure Arrival Surge', risk: 'High', confidence: 92 },
  { id: 'breakfast-efficiency', label: 'Breakfast Efficiency', risk: 'Stable', confidence: 92 },
  { id: 'staff-energy', label: 'Staff Energy Index', risk: 'Medium', confidence: 92 },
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

  const score = React.useMemo(() => computeSuccessScore(assumptions), [assumptions]);
  const highRiskCount = assumptions.filter((item) => item.risk === 'High').length;
  const hasHighRisk = highRiskCount > 0;
  const canBroadcast = !isVerifying && !hasHighRisk;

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

  const broadcastPlan = () => {
    if (!canBroadcast || isBroadcasting) return;

    setIsBroadcasting(true);
    window.setTimeout(() => {
      setBroadcastedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setIsBroadcasting(false);
    }, 1100);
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
          {isBroadcasting ? 'Broadcasting...' : broadcastedAt ? `Broadcasted at ${broadcastedAt}` : 'Broadcast Plan'}
        </Button>
      </div>
    </div>
  );
}
