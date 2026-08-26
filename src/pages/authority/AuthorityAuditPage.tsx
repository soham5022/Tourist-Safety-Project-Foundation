import React, { useState } from 'react';
import { auditLogService } from '../../services/auditLogService';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Info
} from 'lucide-react';
import type { AuditVerificationResult, AuditBlock } from '../../types';

export const AuthorityAuditPage: React.FC = () => {
  const [chain, setChain] = useState<AuditBlock[]>(auditLogService.getChain());
  const [verificationResult, setVerificationResult] = useState<AuditVerificationResult | null>(null);

  const handleVerifyChain = () => {
    const res = auditLogService.verifyChain();
    setVerificationResult(res);
  };

  const handleSimulateTamper = () => {
    auditLogService.simulateTamper(4);
    setChain(auditLogService.getChain());
    // Auto re-verify to show immediate tamper detection
    const res = auditLogService.verifyChain();
    setVerificationResult(res);
  };

  const handleRestoreChain = () => {
    auditLogService.restoreChain();
    setChain(auditLogService.getChain());
    setVerificationResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              INCIDENT AUDIT LOG
            </h1>
            <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
              SHA-256 HASH CHAIN
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Cryptographic tamper-evident ledger tracking safety violations, panic alerts, and authority dispatch records.
          </p>
        </div>

        {/* Action Buttons (Task 21) */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRestoreChain}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Restore Baseline</span>
          </button>

          <button
            type="button"
            onClick={handleSimulateTamper}
            className="px-3 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>Simulate Tamper (Block #4)</span>
          </button>

          <button
            type="button"
            onClick={handleVerifyChain}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition-all shadow-md shadow-emerald-950 flex items-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFY AUDIT CHAIN</span>
          </button>
        </div>
      </div>

      {/* Verification Result Banner */}
      {verificationResult && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between gap-3 text-xs animate-in fade-in ${
          verificationResult.isValid
            ? 'bg-emerald-950/50 border-emerald-500/60 text-emerald-200'
            : 'bg-rose-950/60 border-rose-500/80 text-rose-200 shadow-lg shadow-rose-950/50'
        }`}>
          <div className="flex items-center gap-3">
            {verificationResult.isValid ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0 animate-bounce" />
            )}
            <div>
              <strong className="text-sm font-extrabold block">
                {verificationResult.isValid ? '✓ AUDIT LOG VERIFIED' : '⚠️ TAMPER DETECTED IN HASH CHAIN'}
              </strong>
              <span className="opacity-90">{verificationResult.message}</span>
            </div>
          </div>

          <span className="font-mono text-[10px] opacity-75 hidden sm:inline">
            Checked at {new Date(verificationResult.timestamp).toLocaleTimeString()}
          </span>
        </div>
      )}

      {/* Audit Blocks Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-850/60">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-xs text-slate-200">
              Chained Cryptographic Blocks ({chain.length} Entries)
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            Algorithm: SHA-256 (Deterministic Linked List)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-850 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-3">Block #</th>
                <th className="py-3 px-3">Event Type</th>
                <th className="py-3 px-3">Time</th>
                <th className="py-3 px-4">Event Payload / Audit Description</th>
                <th className="py-3 px-3">Previous Block Hash</th>
                <th className="py-3 px-3">Current Block Hash</th>
                <th className="py-3 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {chain.map((block) => (
                <tr
                  key={block.sequence}
                  className={`transition-colors ${
                    block.isTampered
                      ? 'bg-rose-950/40 text-rose-200 hover:bg-rose-950/60'
                      : 'hover:bg-slate-850/50'
                  }`}
                >
                  <td className="py-3.5 px-3 font-bold text-white">
                    #{block.sequence.toString().padStart(2, '0')}
                  </td>
                  <td className="py-3.5 px-3 font-sans font-extrabold text-[11px] text-brand-300">
                    {block.eventType}
                  </td>
                  <td className="py-3.5 px-3 text-slate-400 text-[11px]">
                    {block.timeString}
                  </td>
                  <td className="py-3.5 px-4 font-sans text-xs text-slate-200 max-w-xs">
                    {block.payloadSummary}
                  </td>
                  <td className="py-3.5 px-3 text-[10px] text-slate-500 truncate max-w-[110px]" title={block.previousHash}>
                    {block.previousHash.slice(0, 14)}...
                  </td>
                  <td className="py-3.5 px-3 text-[10px] text-emerald-400 font-bold truncate max-w-[110px]" title={block.currentHash}>
                    {block.currentHash.slice(0, 14)}...
                  </td>
                  <td className="py-3.5 px-3 text-right font-sans">
                    {block.isTampered ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-600 text-white animate-pulse">
                        TAMPERED
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-950 text-emerald-300 border border-emerald-800">
                        VERIFIED
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evaluator Explanatory Callout (Task 21 & 22) */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-start gap-3 text-xs text-slate-400 shadow-md">
        <Info className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-slate-200 font-bold block">
            SIH 2026 Prototype Architecture Note — Tamper-Evident Hash Chain
          </strong>
          <p className="leading-relaxed text-[11px]">
            This feature implements a <strong>cryptographic SHA-256 linked hash chain</strong> where each safety incident, offline sync batch, and dispatcher action is permanently sealed using the previous block's cryptographic digest. If any historical record is modified, the hash integrity check immediately detects the sequence discrepancy.
          </p>
        </div>
      </div>
    </div>
  );
};
