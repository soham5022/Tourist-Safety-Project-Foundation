import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import type { GeoFence, Group } from '../../types';
import { 
  Compass, 
  Layers, 
  MapPin, 
  AlertTriangle, 
  Maximize2, 
  Radio, 
  Navigation 
} from 'lucide-react';

interface MapContainerProps {
  title?: string;
  geoFences?: GeoFence[];
  groups?: Group[];
  centerLabel?: string;
  className?: string;
  height?: string;
}

export const MapContainer: React.FC<MapContainerProps> = ({
  title = 'Geographical Safety & Geo-Fence Radar',
  centerLabel = 'Cherrapunji / Khasi Hills Sector (NER)',
  className,
  height = 'h-80 sm:h-96',
}) => {
  const [mapMode, setMapMode] = useState<'topo' | 'satellite' | 'radar'>('radar');

  return (
    <div
      className={cn(
        'bg-slate-900 rounded-xl border border-slate-800 text-white overflow-hidden shadow-card relative flex flex-col',
        className
      )}
    >
      {/* Map Header Controls */}
      <div className="p-3.5 bg-slate-900/90 backdrop-blur-sm border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-brand-500/20 text-brand-400 rounded-lg">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-xs sm:text-sm text-slate-100">{title}</h4>
            <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
              <Navigation className="w-3 h-3 text-emerald-400" />
              {centerLabel} • 25.2754° N, 91.7323° E
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs">
            <button
              onClick={() => setMapMode('radar')}
              className={cn(
                'px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer',
                mapMode === 'radar' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200'
              )}
            >
              Safety Radar
            </button>
            <button
              onClick={() => setMapMode('topo')}
              className={cn(
                'px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer',
                mapMode === 'topo' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200'
              )}
            >
              Terrain
            </button>
            <button
              onClick={() => setMapMode('satellite')}
              className={cn(
                'px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer',
                mapMode === 'satellite' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200'
              )}
            >
              Satellite
            </button>
          </div>

          <div className="hidden sm:flex p-1.5 bg-slate-800 text-slate-400 rounded-lg border border-slate-700">
            <Maximize2 className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Map Visual Stage */}
      <div className={cn('relative w-full overflow-hidden flex items-center justify-center bg-slate-950', height)}>
        {/* Synthetic Map Background Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#0284c7 1px, #0f172a 1px)`,
            backgroundSize: '32px 32px',
            backgroundPosition: '0 0, 16px 16px',
          }}
        />

        {/* Contour lines simulation */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-sky-400/40" />
          <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full border border-emerald-400/40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-sky-400/30" />
        </div>

        {/* Safe Zone Geofence Circle Overlay */}
        <div className="relative flex items-center justify-center">
          <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border-2 border-dashed border-emerald-500/50 bg-emerald-500/5 flex items-center justify-center animate-pulse">
            <span className="absolute top-2 text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-400 bg-slate-900/80 px-2 py-0.5 rounded border border-emerald-500/30">
              Safe Zone Corridor (Radius: 4.5km)
            </span>
          </div>

          {/* Central Tourist Group Pin (NER-1024) */}
          <div className="absolute flex flex-col items-center">
            <div className="relative">
              <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-emerald-400 opacity-60" />
              <div className="relative w-7 h-7 rounded-full bg-emerald-500 border-2 border-white shadow-lg flex items-center justify-center text-white">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
              </div>
            </div>
            <div className="mt-1 bg-slate-900/90 text-white border border-slate-700 px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap shadow-md">
              NER-1024 • 3 Pax (Safe)
            </div>
          </div>

          {/* Nearby Group Pin (NER-1088) */}
          <div className="absolute -top-16 right-12 flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-amber-500 border-2 border-white shadow-md flex items-center justify-center text-slate-950">
              <MapPin className="w-3 h-3" />
            </div>
            <div className="mt-1 bg-slate-900/90 text-amber-300 border border-amber-500/40 px-1.5 py-0.5 rounded text-[9px] font-medium whitespace-nowrap">
              NER-1088 (Caution)
            </div>
          </div>

          {/* Alert Pin (NER-1033) */}
          <div className="absolute -bottom-16 -left-12 flex flex-col items-center">
            <div className="relative">
              <span className="animate-ping absolute inline-flex h-5 w-5 rounded-full bg-rose-500 opacity-75" />
              <div className="relative w-5 h-5 rounded-full bg-rose-600 border-2 border-white shadow-md flex items-center justify-center text-white">
                <AlertTriangle className="w-3 h-3" />
              </div>
            </div>
            <div className="mt-1 bg-slate-900/90 text-rose-300 border border-rose-500/40 px-1.5 py-0.5 rounded text-[9px] font-bold whitespace-nowrap">
              SOS: Kaziranga Corridor
            </div>
          </div>
        </div>

        {/* Map Legend Overlay */}
        <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-sm border border-slate-800 rounded-lg p-2 text-[10px] text-slate-300 space-y-1 z-10 shadow-lg">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span>Designated Safe Zone</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            <span>Caution / Weather Advisory</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
            <span>Restricted / SOS Zone</span>
          </div>
        </div>

        {/* Leaflet/OSM integration notice badge */}
        <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-sm border border-slate-800 rounded-lg px-2.5 py-1 text-[10px] text-slate-400 flex items-center gap-1.5 z-10">
          <Layers className="w-3 h-3 text-sky-400" />
          <span>OpenStreetMap & Leaflet Integration Ready</span>
        </div>
      </div>
    </div>
  );
};
