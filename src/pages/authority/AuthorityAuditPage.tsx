import React, { useState } from 'react';
import { auditLogService } from '../../services/auditLogService';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw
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
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Header */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base text-slate-900 tracking-tight">
              INCIDENT AUDIT LOG & CRYPTOGRAPHIC HASH CHAIN
            </h1>
            <span className="text-slate-400">|</span>
            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              SHA-256 LEDGER
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Tamper-evident hash ledger tracking safety violations, panic alerts, and authority dispatch records.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRestoreChain}
            className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore Baseline</span>
          </button>

          <button
            type="button"
            onClick={handleSimulateTamper}
            className="px-3 py-1.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>Simulate Tamper (Block #4)</span>
          </button>

          <button
            type="button"
            onClick={handleVerifyChain}
            className="px-4 py-1.5 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFY AUDIT CHAIN</span>
          </button>
        </div>
      </div>

      {/* Verification Result Banner */}
      {verificationResult && (
        <div className={`p-3.5 rounded border flex items-center justify-between gap-3 text-xs ${
          verificationResult.isValid
            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
            : 'bg-rose-50 border-rose-400 text-rose-950 shadow-xs'
        }`}>
          <div className="flex items-center gap-3">
            {verificationResult.isValid ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <div>
              <strong className="text-sm font-bold block">
                {verificationResult.isValid ? 'AUDIT CHAIN INTEGRITY VERIFIED (0 TAMPERING DETECTED)' : 'TAMPER DETECTED IN HASH CHAIN'}
              </strong>
              <span className="text-[11px]">
                {verificationResult.message}
              </span>
            </div>
          </div>

          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-300">
            {verificationResult.isValid ? '100% SECURE' : 'COMPROMISED'}
          </span>
        </div>
      )}

      {/* Audit Blocks Table */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 uppercase font-mono text-[10px] font-bold tracking-wider border-b border-slate-200">
                <th className="py-2.5 px-3">Block #</th>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Event Type</th>
                <th className="py-2.5 px-3">Summary</th>
                <th className="py-2.5 px-3">Current Hash</th>
                <th className="py-2.5 px-3">Previous Hash</th>
                <th className="py-2.5 px-3 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {chain.map((block) => (
                <tr key={block.sequence} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-brand-700">
                    #{block.sequence}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500 text-[11px]">
                    {new Date(block.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] font-mono font-bold uppercase text-slate-800">
                      {block.eventType.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-800 text-[11px] max-w-xs truncate">
                    {block.payloadSummary}
                  </td>
                  <td className="py-3 px-3 font-mono text-[10px] text-slate-600">
                    {block.currentHash.slice(0, 12)}...
                  </td>
                  <td className="py-3 px-3 font-mono text-[10px] text-slate-400">
                    {block.previousHash.slice(0, 12)}...
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-emerald-700 font-bold text-[11px]">
                    {block.isTampered ? <span className="text-rose-700 font-bold">⚠️ TAMPERED</span> : '✓ Linked'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
