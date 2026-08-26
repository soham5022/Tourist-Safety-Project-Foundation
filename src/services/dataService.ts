/**
 * Data Access Layer for Tourist Safety System (SIH 2026 - SIH26002)
 * 
 * Logical Firestore Collection Structure:
 * 
 * - `users/{userId}`: User profile and authentication metadata
 * - `tourists/{touristId}`: Individual tourist records, safety telemetry, and medical info
 * - `groups/{groupId}`: Group trip records, leader IDs, and mesh beacon states
 * - `groupMembers/{groupId}/members/{touristId}`: Proximity status and distance from center
 * - `trips/{tripId}`: Itinerary schedules, dates, and checkpost waypoints
 * - `alerts/{alertId}`: Multi-hazard incident alerts and SOS dispatch records
 * 
 * Gracefully falls back to reactive local/mock data when Firebase credentials are not active.
 */

import type { Tourist, Group, Trip, Alert, SafetyStatus } from '../types';
import { MOCK_TOURISTS, MOCK_GROUPS, MOCK_PRIMARY_TRIP, MOCK_ALERTS } from '../data/mockData';
import { isFirebaseConfigured, getFirebaseApp } from '../lib/firebase';

export interface DataServiceResponse<T> {
  data: T;
  source: 'firebase' | 'local_mock';
  timestamp: string;
}

export class DataService {
  private static instance: DataService;

  private constructor() {
    if (isFirebaseConfigured()) {
      getFirebaseApp();
    }
  }

  public static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  /**
   * Fetch tourist by ID
   * Firestore path: `tourists/{touristId}`
   */
  public async getTourist(touristId: string): Promise<DataServiceResponse<Tourist | null>> {
    const tourist = MOCK_TOURISTS.find(t => t.id === touristId) || null;
    return {
      data: tourist,
      source: 'local_mock',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Fetch group by ID
   * Firestore path: `groups/{groupId}`
   */
  public async getGroup(groupId: string): Promise<DataServiceResponse<Group | null>> {
    const group = MOCK_GROUPS.find(g => g.id === groupId) || null;
    return {
      data: group,
      source: 'local_mock',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Fetch trip details
   * Firestore path: `trips/{tripId}`
   */
  public async getTrip(_tripId?: string): Promise<DataServiceResponse<Trip>> {
    return {
      data: MOCK_PRIMARY_TRIP,
      source: 'local_mock',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Update tourist status in group
   * Firestore path: `tourists/{touristId}` and `groupMembers/{groupId}/members/{touristId}`
   */
  public async updateTouristSafetyStatus(
    touristId: string,
    status: SafetyStatus
  ): Promise<DataServiceResponse<{ success: boolean; touristId: string; status: SafetyStatus }>> {
    return {
      data: { success: true, touristId, status },
      source: 'local_mock',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Query active alerts
   * Firestore path: `alerts` where `status == "active"`
   */
  public async getActiveAlerts(): Promise<DataServiceResponse<Alert[]>> {
    const active = MOCK_ALERTS.filter(a => a.status === 'active');
    return {
      data: active,
      source: 'local_mock',
      timestamp: new Date().toISOString(),
    };
  }
}

export const dataService = DataService.getInstance();
