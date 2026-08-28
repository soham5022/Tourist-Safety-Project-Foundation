import type { NearbyService, ServiceCategory } from '../types';
import { calculateDistanceMeters } from '../services/locationService';

export const NEARBY_SERVICES_CATEGORIES: { id: ServiceCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Services', icon: '🌐' },
  { id: 'police', label: 'Police', icon: '👮' },
  { id: 'hospital', label: 'Hospital', icon: '🏥' },
  { id: 'fire_station', label: 'Fire Station', icon: '🚒' },
  { id: 'railway_station', label: 'Railway', icon: '🚉' },
  { id: 'medical_center', label: 'Medical/Trauma', icon: '🚑' },
  { id: 'tourist_help', label: 'Tourist Help', icon: 'ℹ️' },
  { id: 'pharmacy', label: 'Pharmacy', icon: '💊' },
  { id: 'hotel', label: 'Hotels', icon: '🏨' },
  { id: 'atm', label: 'ATM', icon: '🏧' },
  { id: 'fuel', label: 'Fuel Station', icon: '⛽' },
];

export const MOCK_NEARBY_SERVICES: NearbyService[] = [
  // 1. Police Stations
  {
    id: 'SRV-POL-01',
    name: 'Sadar Police Station (Shillong Central)',
    category: 'police',
    categoryLabel: 'Police Station',
    icon: '👮',
    latitude: 25.574210,
    longitude: 91.889100,
    phone: '+91 364 222 2222',
    address: 'Police Bazaar, Shillong, Meghalaya 793001',
    availability: '24/7 Active Police Dispatch',
    isSynthetic: true,
  },
  {
    id: 'SRV-POL-02',
    name: 'Laitumkhrah Police Post',
    category: 'police',
    categoryLabel: 'Police Post',
    icon: '👮',
    latitude: 25.569420,
    longitude: 91.898510,
    phone: '+91 364 222 3411',
    address: 'Laitumkhrah Main Road, Shillong 793003',
    availability: '24/7 Patrol Post',
    isSynthetic: true,
  },

  // 2. Hospitals
  {
    id: 'SRV-HOS-01',
    name: 'Shillong Civil Hospital',
    category: 'hospital',
    categoryLabel: 'Hospital',
    icon: '🏥',
    latitude: 25.571100,
    longitude: 91.884500,
    phone: '+91 364 222 4242',
    address: 'Civil Hospital Road, Laban, Shillong 793004',
    availability: '24/7 Emergency & ICU',
    isSynthetic: true,
  },
  {
    id: 'SRV-HOS-02',
    name: 'Nazareth Hospital',
    category: 'hospital',
    categoryLabel: 'Hospital',
    icon: '🏥',
    latitude: 25.566810,
    longitude: 91.892300,
    phone: '+91 364 222 4052',
    address: 'Arbuthnot Road, Laitumkhrah, Shillong 793003',
    availability: '24/7 Trauma Care',
    isSynthetic: true,
  },

  // 3. Fire Stations
  {
    id: 'SRV-FIR-01',
    name: 'Shillong Fire & Emergency Station',
    category: 'fire_station',
    categoryLabel: 'Fire Station',
    icon: '🚒',
    latitude: 25.577120,
    longitude: 91.886400,
    phone: '+91 364 222 2000',
    address: 'Near State Central Library, Police Bazaar, Shillong',
    availability: '24/7 Emergency Rescue & Fire Control',
    isSynthetic: true,
  },

  // 4. Railway Stations
  {
    id: 'SRV-RLW-01',
    name: 'Guwahati Railway Transit Hub & Checkpost',
    category: 'railway_station',
    categoryLabel: 'Railway Transit Hub',
    icon: '🚉',
    latitude: 25.586200,
    longitude: 91.897400,
    phone: '+91 361 254 0142',
    address: 'NER Tourist Transit Terminal (Paltan Bazaar Relay)',
    availability: '05:00 - 23:30 Daily',
    isSynthetic: true,
  },

  // 5. Emergency / Medical Centers
  {
    id: 'SRV-MED-01',
    name: 'NEIGRIHMS Emergency Trauma Centre',
    category: 'medical_center',
    categoryLabel: 'Emergency/Medical Center',
    icon: '🚑',
    latitude: 25.583500,
    longitude: 91.905200,
    phone: '+91 364 253 8011',
    address: 'Mawdiangdiang, Shillong 793018',
    availability: '24/7 Critical Trauma Care & Air Ambulance',
    isSynthetic: true,
  },
  {
    id: 'SRV-MED-02',
    name: 'Woodland Emergency Care Clinic',
    category: 'medical_center',
    categoryLabel: 'Medical Center',
    icon: '🚑',
    latitude: 25.573900,
    longitude: 91.896100,
    phone: '+91 364 222 5234',
    address: 'Dhift Road, Shillong 793003',
    availability: '24/7 First Aid & Ambulance',
    isSynthetic: true,
  },

  // 6. Tourist Help Centers
  {
    id: 'SRV-TRH-01',
    name: 'Meghalaya Tourism Information Centre',
    category: 'tourist_help',
    categoryLabel: 'Tourist Help Center',
    icon: 'ℹ️',
    latitude: 25.576890,
    longitude: 91.891230,
    phone: '+91 364 222 4933',
    address: 'Ward Lake North Entry, Police Bazaar, Shillong 793001',
    availability: '08:00 - 20:00 Daily • 24/7 Hotline',
    isSynthetic: true,
  },
  {
    id: 'SRV-TRH-02',
    name: 'Shillong Peak Eco-Tourism Assistance Post',
    category: 'tourist_help',
    categoryLabel: 'Tourist Help Center',
    icon: 'ℹ️',
    latitude: 25.562100,
    longitude: 91.878900,
    phone: '+91 364 222 1070',
    address: 'Upper Shillong Peak Base Camp, Shillong',
    availability: '07:00 - 18:00 Trail Guidance & Escorts',
    isSynthetic: true,
  },

  // 7. Pharmacies
  {
    id: 'SRV-PHA-01',
    name: 'MedPlus 24/7 Pharmacy',
    category: 'pharmacy',
    categoryLabel: 'Pharmacy',
    icon: '💊',
    latitude: 25.577900,
    longitude: 91.888700,
    phone: '+91 364 222 7788',
    address: 'G.S. Road, Police Bazaar, Shillong',
    availability: '24/7 Open Medicines & First-Aid',
    isSynthetic: true,
  },
  {
    id: 'SRV-PHA-02',
    name: 'Apollo Pharmacy Laitumkhrah',
    category: 'pharmacy',
    categoryLabel: 'Pharmacy',
    icon: '💊',
    latitude: 25.570100,
    longitude: 91.896800,
    phone: '+91 364 222 9900',
    address: 'Laitumkhrah Point, Shillong 793003',
    availability: '07:00 - 23:00 Daily',
    isSynthetic: true,
  },

  // 8. Hotels
  {
    id: 'SRV-HOT-01',
    name: 'Hotel Polo Towers Shillong',
    category: 'hotel',
    categoryLabel: 'Hotel',
    icon: '🏨',
    latitude: 25.581500,
    longitude: 91.889400,
    phone: '+91 364 222 2341',
    address: 'Polo Grounds, Oakland Road, Shillong 793001',
    availability: '24/7 Front Desk & Safe Haven Partner',
    isSynthetic: true,
  },
  {
    id: 'SRV-HOT-02',
    name: 'The Heritage Club - Tripura Castle',
    category: 'hotel',
    categoryLabel: 'Hotel',
    icon: '🏨',
    latitude: 25.565400,
    longitude: 91.895100,
    phone: '+91 364 250 1201',
    address: 'Cleve Colony, Shillong 793003',
    availability: '24/7 Concierge',
    isSynthetic: true,
  },

  // 9. ATMs
  {
    id: 'SRV-ATM-01',
    name: 'State Bank of India 24/7 ATM',
    category: 'atm',
    categoryLabel: 'ATM',
    icon: '🏧',
    latitude: 25.578100,
    longitude: 91.891900,
    phone: '+91 1800 11 2211',
    address: 'Police Bazaar Circle, Shillong',
    availability: '24/7 Cash Withdrawal & Micro-ATM',
    isSynthetic: true,
  },
  {
    id: 'SRV-ATM-02',
    name: 'HDFC Bank ATM Ward Lake',
    category: 'atm',
    categoryLabel: 'ATM',
    icon: '🏧',
    latitude: 25.576100,
    longitude: 91.893800,
    phone: '+91 1800 202 6161',
    address: 'Near Ward Lake Gate #2, Shillong',
    availability: '24/7 Active',
    isSynthetic: true,
  },

  // 10. Fuel Stations
  {
    id: 'SRV-FUL-01',
    name: 'Indian Oil Fuel & EV Charging Hub',
    category: 'fuel',
    categoryLabel: 'Fuel Station',
    icon: '⛽',
    latitude: 25.584100,
    longitude: 91.887200,
    phone: '+91 364 222 6655',
    address: 'G.S. National Highway 6, Shillong',
    availability: '24/7 Petrol, Diesel & Fast EV Charging',
    isSynthetic: true,
  },
  {
    id: 'SRV-FUL-02',
    name: 'Bharat Petroleum Station (Laban Link)',
    category: 'fuel',
    categoryLabel: 'Fuel Station',
    icon: '⛽',
    latitude: 25.568900,
    longitude: 91.881400,
    phone: '+91 364 222 8844',
    address: 'Laban Cantonment Road, Shillong 793004',
    availability: '06:00 - 22:00 Daily',
    isSynthetic: true,
  },
];

/**
 * Calculates distances to all nearby services relative to a given origin latitude and longitude,
 * and returns sorted list from closest to farthest.
 */
export function getNearbyServicesWithDistance(
  originLat: number,
  originLon: number,
  categoryFilter: ServiceCategory = 'all'
): NearbyService[] {
  let list = MOCK_NEARBY_SERVICES;
  if (categoryFilter !== 'all') {
    list = list.filter(s => s.category === categoryFilter);
  }

  const withDistance = list.map(srv => {
    const dist = calculateDistanceMeters(originLat, originLon, srv.latitude, srv.longitude);
    return {
      ...srv,
      distanceMeters: dist,
    };
  });

  return withDistance.sort((a, b) => (a.distanceMeters || 0) - (b.distanceMeters || 0));
}

/**
 * Formats meter distance to human readable string (e.g. "420 m" or "1.4 km").
 */
export function formatDistance(meters?: number): string {
  if (meters === undefined || isNaN(meters)) return 'Nearby';
  if (meters < 1000) {
    return `${meters} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}
