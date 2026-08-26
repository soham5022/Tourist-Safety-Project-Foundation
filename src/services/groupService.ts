import type { Tourist, SafetyStatus } from '../types';

export interface GroupSafetyEvaluation {
  groupScore: number;
  groupStatus: SafetyStatus;
  safeCount: number;
  cautionCount: number;
  dangerCount: number;
  totalMembers: number;
  statusLabel: string;
}

/**
 * Computes composite group safety score and overall status based on member scores.
 */
export function evaluateGroupSafety(members: Tourist[]): GroupSafetyEvaluation {
  if (!members || members.length === 0) {
    return {
      groupScore: 100,
      groupStatus: 'safe',
      safeCount: 0,
      cautionCount: 0,
      dangerCount: 0,
      totalMembers: 0,
      statusLabel: '🟢 SAFE',
    };
  }

  const safeCount = members.filter(m => m.status === 'safe').length;
  const cautionCount = members.filter(m => m.status === 'caution').length;
  const dangerCount = members.filter(m => m.status === 'danger').length;

  const totalScore = members.reduce((sum, m) => sum + (m.safetyScore || 90), 0);
  const averageScore = Math.round(totalScore / members.length);

  let groupStatus: SafetyStatus = 'safe';
  let statusLabel = '🟢 SAFE';

  if (dangerCount > 0 || averageScore < 50) {
    groupStatus = 'danger';
    statusLabel = '🔴 HIGH RISK';
  } else if (cautionCount > 0 || averageScore < 80) {
    groupStatus = 'caution';
    statusLabel = '🟡 CAUTION';
  }

  return {
    groupScore: averageScore,
    groupStatus,
    safeCount,
    cautionCount,
    dangerCount,
    totalMembers: members.length,
    statusLabel,
  };
}
