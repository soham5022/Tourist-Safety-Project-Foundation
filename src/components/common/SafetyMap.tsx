import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Tourist, GroupCenter, GeoFence } from '../../types';
import { DEMO_RISK_ZONES } from '../../services/geofenceService';
import { 
  Compass, 
  Navigation, 
  Info
} from 'lucide-react';

interface SafetyMapProps {
  tourists: Tourist[];
  groupCenter?: GroupCenter;
  selectedTouristId?: string;
  onSelectTourist?: (touristId: string) => void;
  zones?: GeoFence[];
  height?: string;
  className?: string;
}

export const SafetyMap: React.FC<SafetyMapProps> = ({
  tourists,
  groupCenter = {
    latitude: 25.5788,
    longitude: 91.8933,
    placeName: 'Shillong Central Group Hub',
    radiusMeters: 500,
  },
  selectedTouristId,
  onSelectTourist,
  zones = DEMO_RISK_ZONES,
  height = 'h-96 sm:h-[460px]',
  className,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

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

      // Standard free OpenStreetMap tile layer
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

  // Update markers, circles, zones whenever state changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // 1. Draw Geo-Fenced Risk Zones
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

    // 2. Draw Group Center and Normal 500m Radius Circle
    if (groupCenter) {
      const centerCircle = L.circle([groupCenter.latitude, groupCenter.longitude], {
        radius: groupCenter.radiusMeters || 500,
        color: '#0284c7', // brand-500
        fillColor: '#0284c7',
        fillOpacity: 0.04,
        weight: 1.5,
        dashArray: '6, 6',
      });

      centerCircle.bindTooltip(
        `<div style="font-family: Inter, sans-serif; font-size: 11px; font-weight: 600;">
          <strong>Group Center Normal Perimeter</strong><br/>
          <span>Safe Radius: ${groupCenter.radiusMeters || 500}m</span>
        </div>`,
        { permanent: false, direction: 'bottom' }
      );

      centerCircle.addTo(layerGroup);

      // Group Center Marker Icon
      const centerIcon = L.divIcon({
        className: 'custom-center-marker',
        html: `
          <div style="
            width: 22px;
            height: 22px;
            background: #0284c7;
            border: 2px solid #ffffff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            color: #ffffff;
            font-size: 10px;
            font-weight: 800;
          ">
            +
          </div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });

      const centerMarker = L.marker([groupCenter.latitude, groupCenter.longitude], {
        icon: centerIcon,
      });

      centerMarker.bindPopup(`
        <div style="font-family: Inter, sans-serif; font-size: 12px; line-height: 1.4; padding: 2px;">
          <strong style="color: #0284c7;">GROUP CENTER</strong><br/>
          <span style="font-size: 11px; color: #475569;">${groupCenter.placeName}</span><br/>
          <span style="font-size: 10px; font-family: monospace; color: #64748b;">${groupCenter.latitude}° N, ${groupCenter.longitude}° E</span>
        </div>
      `);

      centerMarker.addTo(layerGroup);
    }

    // 3. Draw Tourist Markers with Status Colors
    tourists.forEach((tourist) => {
      const isSelected = selectedTouristId === tourist.id;
      const status = tourist.status;

      let markerBg = '#10b981'; // Green (Safe)
      let pulseRing = '';
      if (status === 'caution') {
        markerBg = '#f59e0b'; // Amber (Caution)
      } else if (status === 'danger') {
        markerBg = '#ef4444'; // Red (Danger)
        pulseRing = 'animation: pulse 1.5s infinite;';
      }

      if (isSelected) {
        markerBg = '#2563eb'; // Blue Selected
      }

      const touristIcon = L.divIcon({
        className: `custom-tourist-marker-${tourist.id}`,
        html: `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
            <div style="
              width: 32px;
              height: 32px;
              background: ${markerBg};
              border: 3px solid #ffffff;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 3px 8px rgba(0,0,0,0.35);
              color: #ffffff;
              font-size: 11px;
              font-weight: 800;
              font-family: Inter, sans-serif;
              ${pulseRing}
              ${isSelected ? 'outline: 3px solid #60a5fa;' : ''}
            ">
              ${tourist.id.replace('T-', '')}
            </div>
            <div style="
              background: rgba(15, 23, 42, 0.9);
              color: #ffffff;
              border: 1px solid #334155;
              padding: 1px 6px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: 700;
              font-family: Inter, sans-serif;
              margin-top: 2px;
              white-space: nowrap;
              box-shadow: 0 2px 4px rgba(0,0,0,0.25);
            ">
              ${tourist.name.split(' ')[0]} ${status === 'danger' ? '🔴' : status === 'caution' ? '🟡' : '🟢'}
            </div>
          </div>
        `,
        iconSize: [40, 48],
        iconAnchor: [20, 24],
        popupAnchor: [0, -20],
      });

      const marker = L.marker([tourist.lastKnownLocation.latitude, tourist.lastKnownLocation.longitude], {
        icon: touristIcon,
      });

      // Interactive popup card on click (Task 2 Specification)
      const popupHtml = `
        <div style="font-family: Inter, sans-serif; font-size: 12px; min-width: 190px; padding: 2px;">
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 6px;">
            <strong style="color: #0f172a; font-size: 13px;">${tourist.name}</strong>
            <span style="font-family: monospace; font-size: 10px; background: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-weight: 700;">${tourist.id}</span>
          </div>

          <div style="margin-bottom: 4px; display: flex; justify-content: space-between;">
            <span style="color: #64748b;">Safety Score:</span>
            <strong style="color: ${tourist.safetyScore >= 80 ? '#059669' : tourist.safetyScore >= 50 ? '#d97706' : '#dc2626'};">${tourist.safetyScore} / 100</strong>
          </div>

          <div style="margin-bottom: 4px; display: flex; justify-content: space-between;">
            <span style="color: #64748b;">Status:</span>
            <strong style="color: ${status === 'safe' ? '#059669' : status === 'caution' ? '#d97706' : '#dc2626'}; text-transform: uppercase;">${status === 'safe' ? '🟢 Safe' : status === 'caution' ? '🟡 Caution' : '🔴 Danger / SOS'}</strong>
          </div>

          <div style="margin-bottom: 4px; display: flex; justify-content: space-between;">
            <span style="color: #64748b;">Distance to Center:</span>
            <strong style="color: ${(tourist.distanceFromCenterMeters || 120) > 500 ? '#d97706' : '#0f172a'};">${tourist.distanceFromCenterMeters || 120}m ${(tourist.distanceFromCenterMeters || 120) > 500 ? '⚠️' : ''}</strong>
          </div>

          <div style="font-size: 10px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 4px; margin-top: 6px; display: flex; justify-content: space-between;">
            <span>Last Update:</span>
            <span>${tourist.lastUpdateText || 'Just now'}</span>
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
  }, [tourists, groupCenter, selectedTouristId, zones, onSelectTourist]);

  const handleCenterMap = () => {
    if (mapInstanceRef.current && groupCenter) {
      mapInstanceRef.current.flyTo([groupCenter.latitude, groupCenter.longitude], 14, { duration: 1 });
    }
  };

  return (
    <div className={`bg-slate-900 rounded-2xl border border-slate-800 text-white overflow-hidden shadow-card relative flex flex-col ${className}`}>
      {/* Top Map Action Bar */}
      <div className="p-3 sm:p-3.5 bg-slate-900/95 backdrop-blur-xs border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-brand-500/20 text-brand-400 rounded-lg">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-100 flex items-center gap-1.5">
              <span>Interactive Tourist Safety Map</span>
              <span className="text-[9px] uppercase font-mono font-bold bg-brand-900/80 text-brand-300 border border-brand-700/60 px-1.5 py-0.2 rounded">
                OpenStreetMap
              </span>
            </h4>
            <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
              <Navigation className="w-3 h-3 text-emerald-400" />
              Shillong, Meghalaya • Center: {groupCenter.latitude}° N, {groupCenter.longitude}° E
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCenterMap}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Navigation className="w-3.5 h-3.5 text-brand-400" />
            <span>Recenter Group</span>
          </button>
        </div>
      </div>

      {/* Leaflet Map Target Element */}
      <div className="relative w-full">
        <div ref={mapContainerRef} className={`w-full z-0 ${height}`} />

        {/* Floating Map Legend Overlay (Task 1 & 5 Specification) */}
        <div className="absolute bottom-3 left-3 bg-slate-900/95 backdrop-blur-sm border border-slate-800 rounded-xl p-2.5 text-[10px] text-slate-300 space-y-1.5 z-[1000] shadow-lg max-w-[240px]">
          <span className="font-bold text-slate-100 uppercase tracking-wider block text-[9px] border-b border-slate-800 pb-1">
            Map Legend & Demo Zones
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block shrink-0" />
            <span className="truncate">Safe Zone (Low Risk)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block shrink-0" />
            <span className="truncate">Caution Zone (Mist/Trails)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shrink-0" />
            <span className="truncate">High-Risk Zone (Ravine)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-900 inline-block shrink-0" />
            <span className="truncate">Restricted Zone (LAC Buffer)</span>
          </div>
          <div className="flex items-center gap-1.5 pt-1 border-t border-slate-800 text-[9px] text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full border border-sky-400 inline-block shrink-0" />
            <span>Group Radius: 500m Perimeter</span>
          </div>
        </div>

        {/* Prototype Transparency Tag */}
        <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-xs border border-slate-800 rounded-lg px-2 py-1 text-[10px] text-slate-400 flex items-center gap-1.5 z-[1000] shadow-md">
          <Info className="w-3 h-3 text-brand-400" />
          <span>Demo Map • Synthetic Locations</span>
        </div>
      </div>
    </div>
  );
};
