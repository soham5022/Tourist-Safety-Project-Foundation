import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import type { Tourist, GroupCenter, GeoFence, ResponseCenter, ServiceCategory, NearbyService } from '../../types';
import { DEMO_RISK_ZONES } from '../../services/geofenceService';
import { 
  MOCK_NEARBY_SERVICES, 
  NEARBY_SERVICES_CATEGORIES, 
  formatDistance 
} from '../../data/nearbyServices';
import { calculateDistanceMeters } from '../../services/locationService';
import { 
  Compass, 
  Navigation, 
  Layers, 
  MapPin, 
  Filter,
  Eye,
  EyeOff
} from 'lucide-react';

interface SafetyMapProps {
  tourists: Tourist[];
  groupCenter?: GroupCenter;
  selectedTouristId?: string;
  onSelectTourist?: (touristId: string) => void;
  zones?: GeoFence[];
  responseCenters?: ResponseCenter[];
  height?: string;
  className?: string;
  focusService?: NearbyService | null;
}

export const SafetyMap: React.FC<SafetyMapProps> = ({
  tourists,
  groupCenter = {
    latitude: 25.578812,
    longitude: 91.893341,
    placeName: 'Shillong Central Group Hub',
    radiusMeters: 500,
  },
  selectedTouristId,
  onSelectTourist,
  zones = DEMO_RISK_ZONES,
  height = 'h-96 sm:h-[440px]',
  className = '',
  focusService,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Map Layer Toggles (Task 9 Requirement)
  const [showGroupLayer, setShowGroupLayer] = useState(true);
  const [showRiskZonesLayer, setShowRiskZonesLayer] = useState(true);
  const [showNearbyHelpLayer, setShowNearbyHelpLayer] = useState(true);

  // Nearby Service Filter (Task 4 Requirement)
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<ServiceCategory>('all');

  // Identify active reference tourist for distance calculations
  const activeTourist = tourists.find(t => t.id === selectedTouristId) || tourists[0];
  const originLat = activeTourist ? activeTourist.lastKnownLocation.latitude : groupCenter.latitude;
  const originLon = activeTourist ? activeTourist.lastKnownLocation.longitude : groupCenter.longitude;

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [groupCenter.latitude, groupCenter.longitude],
        zoom: 14,
        zoomControl: true,
        attributionControl: false,
      });

      // OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      }).addTo(map);

      const layerGroup = L.layerGroup().addTo(map);
      layerGroupRef.current = layerGroup;
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Fly to focused service when clicked from outside card
  useEffect(() => {
    if (focusService && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([focusService.latitude, focusService.longitude], 16, {
        duration: 1,
      });
    }
  }, [focusService]);

  // Update map contents when layers or filters change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // 1. Draw Geo-Fenced Risk Zones Layer (if toggled)
    if (showRiskZonesLayer) {
      zones.forEach((zone) => {
        const circle = L.circle([zone.centerLatitude, zone.centerLongitude], {
          radius: zone.radiusMeters,
          color: zone.borderColor,
          fillColor: zone.fillColor,
          fillOpacity: zone.type === 'safe_zone' ? 0.08 : zone.type === 'caution_zone' ? 0.15 : zone.type === 'high_risk_zone' ? 0.22 : 0.3,
          weight: zone.type === 'safe_zone' ? 1.5 : 2,
          dashArray: zone.type === 'safe_zone' ? '4, 4' : undefined,
        });

        circle.bindTooltip(
          `<div style="font-family: Inter, sans-serif; font-size: 11px; font-weight: 600;">
            <strong>${zone.name}</strong><br/>
            <span style="font-size: 10px; color: ${zone.borderColor};">Risk: ${zone.riskLevel} • Radius: ${zone.radiusMeters}m</span>
          </div>`,
          { permanent: false, direction: 'top', opacity: 0.95 }
        );

        circle.addTo(layerGroup);
      });
    }

    // 2. Draw Group Centroid Perimeter (if toggled)
    if (showGroupLayer && groupCenter) {
      const centerCircle = L.circle([groupCenter.latitude, groupCenter.longitude], {
        radius: groupCenter.radiusMeters || 500,
        color: '#0369a1', // brand-700
        fillColor: '#0369a1',
        fillOpacity: 0.05,
        weight: 1.5,
        dashArray: '6, 6',
      });

      centerCircle.bindTooltip(
        `<div style="font-family: Inter, sans-serif; font-size: 11px; font-weight: 600;">
          <strong>Group Center Safe Perimeter</strong><br/>
          <span>Radius: ${groupCenter.radiusMeters || 500}m</span>
        </div>`,
        { permanent: false, direction: 'bottom' }
      );

      centerCircle.addTo(layerGroup);

      // Group Center Marker
      const centerIcon = L.divIcon({
        className: 'custom-center-marker',
        html: `
          <div style="
            width: 20px;
            height: 20px;
            background: #0369a1;
            border: 2px solid #ffffff;
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 1px 4px rgba(0,0,0,0.3);
            color: #ffffff;
            font-size: 11px;
            font-weight: 900;
          ">
            +
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      const centerMarker = L.marker([groupCenter.latitude, groupCenter.longitude], {
        icon: centerIcon,
      });

      centerMarker.bindPopup(`
        <div style="font-family: Inter, sans-serif; font-size: 12px; line-height: 1.4; padding: 2px;">
          <strong style="color: #0369a1;">GROUP HUB CENTER</strong><br/>
          <span style="font-size: 11px; color: #334155;">${groupCenter.placeName}</span><br/>
          <span style="font-size: 10px; font-family: monospace; color: #64748b;">${groupCenter.latitude.toFixed(6)}° N, ${groupCenter.longitude.toFixed(6)}° E</span>
        </div>
      `);

      centerMarker.addTo(layerGroup);
    }

    // 3. Draw Nearby Help & Essential Services Markers (Task 3, 4, 7)
    if (showNearbyHelpLayer) {
      let filteredServices = MOCK_NEARBY_SERVICES;
      if (selectedServiceCategory !== 'all') {
        filteredServices = filteredServices.filter(s => s.category === selectedServiceCategory);
      }

      filteredServices.forEach((srv) => {
        const distMeters = calculateDistanceMeters(originLat, originLon, srv.latitude, srv.longitude);
        const distLabel = formatDistance(distMeters);

        const categoryBgColors: Record<string, string> = {
          police: '#1e3a8a',
          hospital: '#dc2626',
          fire_station: '#ea580c',
          railway_station: '#4f46e5',
          medical_center: '#e11d48',
          tourist_help: '#0284c7',
          pharmacy: '#059669',
          hotel: '#7c3aed',
          atm: '#0d9488',
          fuel: '#b45309',
        };

        const markerBorder = categoryBgColors[srv.category] || '#0f172a';

        const serviceIcon = L.divIcon({
          className: `custom-service-marker-${srv.id}`,
          html: `
            <div style="
              background: #0f172a;
              border: 1.5px solid ${markerBorder};
              border-radius: 4px;
              padding: 2px 6px;
              display: flex;
              align-items: center;
              gap: 4px;
              color: #ffffff;
              font-size: 10px;
              font-weight: 700;
              white-space: nowrap;
              box-shadow: 0 2px 5px rgba(0,0,0,0.3);
              cursor: pointer;
            ">
              <span>${srv.name.split(' ')[0]}</span>
              <span style="font-size: 9px; opacity: 0.85; font-family: monospace;">(${distLabel})</span>
            </div>
          `,
          iconSize: [95, 22],
          iconAnchor: [47, 11],
          popupAnchor: [0, -12],
        });

        const srvMarker = L.marker([srv.latitude, srv.longitude], {
          icon: serviceIcon,
        });

        srvMarker.bindPopup(`
          <div style="font-family: Inter, sans-serif; font-size: 12px; min-width: 240px; padding: 2px;">
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 4px;">
              <div style="font-weight: 800; color: #0f172a; font-size: 13px;">
                ${srv.name}
              </div>
              <span style="font-size: 9px; font-weight: 700; background: #e2e8f0; color: #475569; padding: 1px 4px; border-radius: 2px;">
                Demo Location
              </span>
            </div>
            
            <div style="font-size: 11px; color: #475569; margin-bottom: 2px;">
              Type: <strong>${srv.categoryLabel}</strong>
            </div>

            <div style="font-size: 11px; color: #0369a1; font-weight: 700; margin-bottom: 2px;">
              Distance from you: <strong>${distLabel}</strong>
            </div>

            <div style="font-size: 10px; font-family: monospace; color: #64748b; margin-bottom: 3px; background: #f8fafc; padding: 2px 4px; border-radius: 2px; border: 1px solid #e2e8f0;">
              Coordinates: ${srv.latitude.toFixed(6)}, ${srv.longitude.toFixed(6)}
            </div>

            <div style="font-size: 11px; color: #334155; margin-bottom: 2px;">
              Address: ${srv.address}
            </div>

            <div style="font-size: 11px; color: #16a34a; font-weight: 600; margin-bottom: 4px;">
              Status: ${srv.availability}
            </div>

            <div style="font-size: 11px; color: #0f172a; font-weight: 700; border-top: 1px solid #f1f5f9; padding-top: 4px; display: flex; justify-content: space-between; align-items: center;">
              <span>Phone: ${srv.phone}</span>
              <span style="background: #0f172a; color: #ffffff; padding: 2px 6px; border-radius: 2px; font-size: 10px;">GET DIRECTIONS</span>
            </div>
          </div>
        `);

        srvMarker.addTo(layerGroup);
      });
    }

    // 4. Draw Individual Tourist Markers Layer (if toggled)
    if (showGroupLayer) {
      tourists.forEach((tourist) => {
        const isSelected = selectedTouristId === tourist.id;
        const status = tourist.status;
        const isLead = tourist.role === 'GROUP_LEAD' || tourist.isLeader;
        const isOnline = tourist.networkStatus !== 'offline';

        let markerBg = '#16a34a'; // green
        if (status === 'caution') {
          markerBg = '#d97706'; // amber
        } else if (status === 'danger') {
          markerBg = '#dc2626'; // red
        }

        if (isSelected) {
          markerBg = '#1d4ed8'; // blue
        }

        const touristIcon = L.divIcon({
          className: `custom-tourist-marker-${tourist.id}`,
          html: `
            <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
              <div style="
                width: 26px;
                height: 26px;
                background: ${markerBg};
                border: 2px solid ${isLead ? '#f59e0b' : '#ffffff'};
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                color: #ffffff;
                font-size: 9px;
                font-weight: 900;
                font-family: Inter, sans-serif;
                ${isSelected ? 'outline: 2px solid #60a5fa;' : ''}
              ">
                ${isLead ? 'LEAD' : tourist.id.replace('T-', '')}
              </div>
              <div style="
                background: #0f172a;
                color: #ffffff;
                border: 1px solid #334155;
                padding: 1px 4px;
                border-radius: 2px;
                font-size: 9px;
                font-weight: 700;
                font-family: Inter, sans-serif;
                margin-top: 1px;
                white-space: nowrap;
              ">
                ${tourist.name.split(' ')[0]} ${isOnline ? '●' : '○'}
              </div>
            </div>
          `,
          iconSize: [36, 44],
          iconAnchor: [18, 22],
          popupAnchor: [0, -18],
        });

        const marker = L.marker([tourist.lastKnownLocation.latitude, tourist.lastKnownLocation.longitude], {
          icon: touristIcon,
        });

        const loc = tourist.lastKnownLocation;
        const syncLoc = tourist.lastSynchronizedLocation || loc;

        const popupHtml = `
          <div style="font-family: Inter, sans-serif; font-size: 12px; min-width: 230px; padding: 2px;">
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 4px;">
              <div>
                <strong style="color: #0f172a; font-size: 13px;">${tourist.name}</strong>
                <span style="display: block; font-size: 10px; font-weight: 700; color: #0369a1;">
                  ${isLead ? 'GROUP LEAD' : 'GROUP MEMBER'}
                </span>
              </div>
              <span style="font-family: monospace; font-size: 10px; background: #f1f5f9; padding: 1px 4px; border-radius: 2px; font-weight: 700;">${tourist.id}</span>
            </div>

            <div style="margin-bottom: 3px; display: flex; justify-content: space-between;">
              <span style="color: #64748b;">Connection State:</span>
              <strong style="color: ${isOnline ? '#16a34a' : '#dc2626'};">${isOnline ? 'ONLINE (LIVE)' : 'OFFLINE'}</strong>
            </div>

            <div style="margin-bottom: 3px; display: flex; justify-content: space-between;">
              <span style="color: #64748b;">Location Mode:</span>
              <strong style="color: #0f172a;">${loc.source === 'GPS' ? 'REAL GPS' : 'SIMULATED'}</strong>
            </div>

            <div style="margin-bottom: 4px; padding: 3px 5px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px;">
              <span style="font-size: 10px; font-weight: 700; color: #475569; display: block; margin-bottom: 1px;">
                ${isOnline ? 'LIVE COORDINATES:' : 'LAST SYNCHRONIZED FIX:'}
              </span>
              <div style="font-family: monospace; font-size: 11px; font-weight: 700; color: #0f172a;">
                ${syncLoc.latitude.toFixed(6)}, ${syncLoc.longitude.toFixed(6)}
              </div>
              <div style="font-size: 10px; color: #64748b; margin-top: 1px;">
                Accuracy: <strong>${loc.accuracyMeters ? `${loc.accuracyMeters} m` : '6m'}</strong>
              </div>
            </div>

            <div style="margin-bottom: 3px; display: flex; justify-content: space-between;">
              <span style="color: #64748b;">Safety Score:</span>
              <strong style="color: ${tourist.safetyScore >= 80 ? '#16a34a' : tourist.safetyScore >= 50 ? '#d97706' : '#dc2626'};">${tourist.safetyScore} / 100</strong>
            </div>

            <div style="margin-bottom: 3px; display: flex; justify-content: space-between;">
              <span style="color: #64748b;">Distance to Center:</span>
              <strong style="color: ${(tourist.distanceFromCenterMeters || 120) > 500 ? '#d97706' : '#0f172a'};">${tourist.distanceFromCenterMeters || 120}m</strong>
            </div>

            <div style="font-size: 10px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 3px; margin-top: 4px; display: flex; justify-content: space-between;">
              <span>Telemetry Fix:</span>
              <span>${tourist.lastUpdateText || '10s ago'}</span>
            </div>
          </div>
        `;

        marker.bindPopup(popupHtml);

        marker.on('click', () => {
          if (onSelectTourist) {
            onSelectTourist(tourist.id);
          }
        });

        marker.addTo(layerGroup);
      });
    }
  }, [
    tourists, 
    groupCenter, 
    selectedTouristId, 
    zones, 
    showGroupLayer, 
    showRiskZonesLayer, 
    showNearbyHelpLayer, 
    selectedServiceCategory, 
    originLat, 
    originLon, 
    onSelectTourist
  ]);

  const handleCenterMap = () => {
    if (mapInstanceRef.current && groupCenter) {
      mapInstanceRef.current.flyTo([groupCenter.latitude, groupCenter.longitude], 14, { duration: 1 });
    }
  };

  const handleCenterOnTourist = () => {
    if (mapInstanceRef.current && activeTourist) {
      mapInstanceRef.current.flyTo(
        [activeTourist.lastKnownLocation.latitude, activeTourist.lastKnownLocation.longitude],
        16,
        { duration: 1 }
      );
    }
  };

  return (
    <div className={`bg-white border border-slate-300 rounded overflow-hidden text-slate-900 shadow-xs relative flex flex-col ${className}`}>
      {/* Top Map Action & Layer Controls Bar (Task 9) */}
      <div className="p-3 bg-slate-900 text-white border-b border-slate-800 space-y-2.5 z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-slate-300" />
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-100 flex items-center gap-1.5">
                <span>Tactical Safety Radar Map</span>
                <span className="text-[9px] uppercase font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 px-1.5 py-0.2 rounded">
                  OpenStreetMap
                </span>
              </h4>
              <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                <Navigation className="w-3 h-3 text-slate-400" />
                Shillong Sector • Hub Center: {groupCenter.latitude.toFixed(6)}, {groupCenter.longitude.toFixed(6)}
              </span>
            </div>
          </div>

          {/* Recenter Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCenterOnTourist}
              className="px-2.5 py-1 bg-brand-700 hover:bg-brand-600 text-white rounded text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-xs"
            >
              <MapPin className="w-3 h-3" />
              <span>Center on Me</span>
            </button>

            <button
              type="button"
              onClick={handleCenterMap}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Navigation className="w-3 h-3" />
              <span>Recenter Group</span>
            </button>
          </div>
        </div>

        {/* MAP LAYER TOGGLES (Task 9: MY GROUP / RISK ZONES / NEARBY HELP) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Layers className="w-3 h-3 text-slate-400" />
              LAYERS:
            </span>

            {/* My Group Toggle */}
            <button
              type="button"
              onClick={() => setShowGroupLayer(!showGroupLayer)}
              className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer border ${
                showGroupLayer
                  ? 'bg-sky-700 text-white border-sky-600'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {showGroupLayer ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              <span>My Group</span>
            </button>

            {/* Risk Zones Toggle */}
            <button
              type="button"
              onClick={() => setShowRiskZonesLayer(!showRiskZonesLayer)}
              className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer border ${
                showRiskZonesLayer
                  ? 'bg-amber-700 text-white border-amber-600'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {showRiskZonesLayer ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              <span>Risk Zones</span>
            </button>

            {/* Nearby Help Toggle */}
            <button
              type="button"
              onClick={() => setShowNearbyHelpLayer(!showNearbyHelpLayer)}
              className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer border ${
                showNearbyHelpLayer
                  ? 'bg-emerald-700 text-white border-emerald-600'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {showNearbyHelpLayer ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              <span>Nearby Help</span>
            </button>
          </div>

          {/* Quick Layer Status */}
          <span className="text-[10px] text-slate-400 font-mono">
            {showNearbyHelpLayer ? `${MOCK_NEARBY_SERVICES.length} Help Posts active` : 'Nearby hidden'}
          </span>
        </div>

        {/* MAP NEARBY CATEGORY FILTER PILLS (Task 4) */}
        {showNearbyHelpLayer && (
          <div className="flex items-center gap-1 overflow-x-auto pb-1 pt-1 border-t border-slate-800">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-400" />
              NEARBY:
            </span>
            {NEARBY_SERVICES_CATEGORIES.map((cat) => {
              const isSelected = selectedServiceCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedServiceCategory(cat.id)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors shrink-0 flex items-center gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-700 text-white font-bold'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Leaflet Map Target Element */}
      <div className="relative w-full">
        <div ref={mapContainerRef} className={`w-full z-0 ${height}`} />

        {/* Floating Map Legend Overlay */}
        <div className="absolute bottom-2 left-2 bg-slate-900/90 border border-slate-700 rounded p-2.5 text-[10px] text-slate-200 space-y-1 z-[1000] shadow-md max-w-[260px]">
          <span className="font-bold text-slate-100 uppercase tracking-wider block text-[9px] border-b border-slate-700 pb-1">
            Map Grid Legend
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block shrink-0" />
            <span className="truncate">Safe Member (Score &gt;= 80)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block shrink-0" />
            <span className="truncate">Caution Zone / Lagging</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block shrink-0" />
            <span className="truncate">Danger / Ravine Terrain</span>
          </div>
          <div className="flex items-center gap-1.5 pt-0.5 border-t border-slate-700 text-[9px] text-slate-300">
            <span>Perimeter: 500m Group Safe Radius</span>
          </div>
        </div>

        {/* Floating "YOU ARE HERE" Banner (Task 6 Requirement) */}
        {activeTourist && (
          <div className="absolute top-2 right-2 bg-slate-900/90 border border-slate-700 rounded p-2 text-xs text-white z-[1000] shadow-md space-y-0.5 max-w-[200px]">
            <div className="flex items-center justify-between border-b border-slate-700 pb-1">
              <span className="font-bold text-emerald-400 text-[10px] uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400" />
                YOU ARE HERE
              </span>
              <span className={`text-[9px] font-mono font-bold px-1 py-0.2 rounded ${
                activeTourist.lastKnownLocation.source === 'GPS'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'bg-slate-800 text-slate-300 border border-slate-700'
              }`}>
                {activeTourist.lastKnownLocation.source === 'GPS' ? 'GPS' : 'SIM'}
              </span>
            </div>
            <div className="font-mono font-bold text-[11px] text-slate-200">
              {activeTourist.lastKnownLocation.latitude.toFixed(6)}, {activeTourist.lastKnownLocation.longitude.toFixed(6)}
            </div>
            <div className="flex items-center justify-between text-[9px] text-slate-400 pt-0.5">
              <span>Acc: {activeTourist.lastKnownLocation.accuracyMeters || 6}m</span>
              <span>10s Rate</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
