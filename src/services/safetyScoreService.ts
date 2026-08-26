import type { Tourist, SafetyScoreDetails, SafetyScoreFactor, SafetyStatus } from '../types';
import { checkTouristGeofence } from './geofenceService';

/**
 * Explainable Safety Engine (SIH 2026 - SIH26002)
 * 
 * Transparent rule-based safety scoring starting from 100 base points.
 * Explicit deductions:
 * - Inside Safe Zone: 0
 * - Inside Caution Zone: -15
 * - Inside High-Risk Zone: -30
 * - Inside Restricted Zone: -40
 * - Group separation > 500m: -15
 * - Group separation > 1000m: -25
 * - Needs assistance: -20
 * - Emergency: -40
 */
export function calculateTouristSafetyScore(
  tourist: Tourist,
  distanceFromGroupCenterMeters: number,
  manualStatus?: SafetyStatus
): SafetyScoreDetails {
  let score = 100;
  const factors: SafetyScoreFactor[] = [];

  // 1. Geo-fence Zone Evaluation
  const geofenceResult = checkTouristGeofence(tourist.lastKnownLocation);

  if (geofenceResult.insideZone && geofenceResult.zone) {
    switch (geofenceResult.riskLevel) {
      case 'CRITICAL':
        score -= 40;
        factors.push({
          category: 'Restricted Zone Breach',
          scoreDeduction: -40,
          impact: 'negative',
          badge: '🔴 Critical Zone (-40)',
          description: `Located in ${geofenceResult.zone.name}. Turnaround advised.`,
        });
        break;
      case 'HIGH':
        score -= 30;
        factors.push({
          category: 'High-Risk Zone Proximity',
          scoreDeduction: -30,
          impact: 'negative',
          badge: '🔴 High-Risk Zone (-30)',
          description: `Entered ${geofenceResult.zone.name}. Steep terrain & zero cellular.`,
        });
        break;
      case 'MEDIUM':
        score -= 15;
        factors.push({
          category: 'Caution Zone Advisory',
          scoreDeduction: -15,
          impact: 'neutral',
          badge: '🟡 Caution Zone (-15)',
          description: `Traveling inside ${geofenceResult.zone.name}. High mist/fog.`,
        });
        break;
      case 'LOW':
      default:
        factors.push({
          category: 'Safe Corridor Compliance',
          scoreDeduction: 0,
          impact: 'positive',
          badge: '🟢 Safe Corridor (+0)',
          description: 'Within designated municipal tourist safe corridor.',
        });
        break;
    }
  } else {
    factors.push({
      category: 'General Terrain Patrol',
      scoreDeduction: 0,
      impact: 'positive',
      badge: '🟢 Normal Terrain (+0)',
      description: 'Navigating unflagged open regional pathway.',
    });
  }

  // 2. Group Separation Evaluation
  if (distanceFromGroupCenterMeters > 1000) {
    score -= 25;
    factors.push({
      category: 'Group Member Separation',
      scoreDeduction: -25,
      impact: 'negative',
      badge: '🟡 Critical Separation (-25)',
      description: `Separated by ${(distanceFromGroupCenterMeters / 1000).toFixed(1)}km from group center (Threshold: 500m).`,
    });
  } else if (distanceFromGroupCenterMeters > 500) {
    score -= 15;
    factors.push({
      category: 'Group Proximity Warning',
      scoreDeduction: -15,
      impact: 'neutral',
      badge: '🟡 Moderate Separation (-15)',
      description: `Distance is ${distanceFromGroupCenterMeters}m from group center (Safe radius: 500m).`,
    });
  } else {
    factors.push({
      category: 'Group Cohesion',
      scoreDeduction: 0,
      impact: 'positive',
      badge: '🟢 Group Cohesion (+0)',
      description: `Within tight mesh proximity (${distanceFromGroupCenterMeters}m from center).`,
    });
  }

  // 3. User Requested Assistance / Emergency
  const effectiveStatus = manualStatus || tourist.status;
  if (effectiveStatus === 'danger') {
    score -= 40;
    factors.push({
      category: 'Active SOS Broadcast',
      scoreDeduction: -40,
      impact: 'negative',
      badge: '🔴 SOS Emergency (-40)',
      description: 'Emergency assistance beacon actively triggered by user.',
    });
  } else if (effectiveStatus === 'caution') {
    score -= 20;
    factors.push({
      category: 'Assistance Flag',
      scoreDeduction: -20,
      impact: 'neutral',
      badge: '🟡 Assistance Requested (-20)',
      description: 'Tourist flagged "Need Assistance" status in group mesh.',
    });
  }

  // Clamp score strictly between 0 and 100
  const finalScore = Math.max(0, Math.min(100, score));

  // Determine composite safety status
  let status: SafetyStatus = 'safe';
  if (effectiveStatus === 'danger' || finalScore < 50) {
    status = 'danger';
  } else if (effectiveStatus === 'caution' || finalScore < 80) {
    status = 'caution';
  }

  return {
    overallScore: finalScore,
    status,
    factors,
    lastCalculated: new Date().toISOString(),
    calculationSummary: `Explainable Safety Engine: ${finalScore}/100 based on terrain risk, peer mesh distance (${distanceFromGroupCenterMeters}m), and active beacons.`,
  };
}
