import React from 'react';
import { cn } from '../../lib/utils';
import { StatusBadge } from './StatusBadge';
import type { SafetyScoreDetails } from '../../types';
import { Shield, CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react';

interface SafetyScoreCardProps {
  score: number;
  details?: SafetyScoreDetails;
  className?: string;
  compact?: boolean;
}

export const SafetyScoreCard: React.FC<SafetyScoreCardProps> = ({
  score,
  details,
  className,
  compact = false,
}) => {
  const getStatus = (val: number) => {
    if (val >= 80) return 'safe';
    if (val >= 50) return 'caution';
    return 'danger';
  };

  const status = getStatus(score);

  const getScoreColor = () => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getProgressColor = () => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  if (compact) {
    return (
      <div className={cn('bg-white rounded-xl border border-slate-200 p-4 shadow-subtle', className)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-slate-500" />
            <span className="text-sm font-medium text-slate-600">Explainable Safety Index</span>
          </div>
          <StatusBadge status={status} size="sm" />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className={cn('text-3xl font-extrabold tracking-tight', getScoreColor())}>{score}</span>
          <span className="text-sm text-slate-400 font-medium">/ 100</span>
        </div>
        <div className="mt-2 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className={cn('h-full transition-all duration-500', getProgressColor())}
            style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={cn('bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-card space-y-4', className)}>
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-brand-50 rounded-xl text-brand-700">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-slate-900 text-sm">Explainable Safety Engine</h3>
              <span className="text-[9px] uppercase font-mono font-bold bg-slate-100 text-slate-600 px-1 py-0.2 rounded border border-slate-200">
                Rule-Based
              </span>
            </div>
            <p className="text-xs text-slate-500">Transparent factor deduction logic for faculty review</p>
          </div>
        </div>
        <StatusBadge status={status} size="md" pulse={status === 'danger'} />
      </div>

      <div className="py-2 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center shrink-0">
            {/* Circular Progress Gauge */}
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={score >= 80 ? 'text-emerald-500' : score >= 50 ? 'text-amber-500' : 'text-rose-500'}
                strokeDasharray={`${score}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={cn('text-2xl font-black', getScoreColor())}>{score}</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">/ 100</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-800 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>{score >= 80 ? 'Optimal Safety Index' : score >= 50 ? 'Moderate Risk Advisory' : 'Critical Incident State'}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Starts at base 100. Factors apply rule deductions for geo-fence breaches, peer mesh separation, and beacon flags.
            </p>
          </div>
        </div>

        {details && details.factors && (
          <div className="w-full sm:w-auto flex-1 space-y-2 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-5 text-xs">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Factor Breakdown ({details.factors.length})
            </p>
            <div className="space-y-1.5">
              {details.factors.map((factor, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {factor.impact === 'positive' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : factor.scoreDeduction <= -30 ? (
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    )}
                    <span className="font-semibold text-slate-800 truncate">{factor.category}</span>
                  </div>

                  <span className={`font-mono font-bold shrink-0 px-1.5 py-0.5 rounded text-[11px] ${
                    factor.scoreDeduction === 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : factor.scoreDeduction <= -30
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {factor.scoreDeduction === 0 ? '+0' : `${factor.scoreDeduction}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
        <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span>Prototype Explainable Safety Engine — Transparent Rule Deductions (No black-box prediction).</span>
      </div>
    </div>
  );
};
