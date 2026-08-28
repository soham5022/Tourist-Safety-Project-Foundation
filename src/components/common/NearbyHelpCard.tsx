import React, { useState } from 'react';
import type { NearbyService, ServiceCategory } from '../../types';
import { 
  getNearbyServicesWithDistance, 
  formatDistance, 
  NEARBY_SERVICES_CATEGORIES 
} from '../../data/nearbyServices';
import { 
  Building2, 
  Phone, 
  Navigation
} from 'lucide-react';

interface NearbyHelpCardProps {
  originLat: number;
  originLon: number;
  targetName?: string;
  onSelectService?: (service: NearbyService) => void;
  className?: string;
}

export const NearbyHelpCard: React.FC<NearbyHelpCardProps> = ({
  originLat,
  originLon,
  targetName,
  onSelectService,
  className = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<NearbyService | null>(null);

  const services = getNearbyServicesWithDistance(originLat, originLon, selectedCategory);

  // Get nearest single service per key category for the top quick-strip
  const keyCategories: ServiceCategory[] = ['police', 'hospital', 'fire_station', 'tourist_help', 'pharmacy', 'atm', 'fuel', 'railway_station'];
  const quickHighlights = keyCategories.map(cat => {
    const srv = getNearbyServicesWithDistance(originLat, originLon, cat)[0];
    return srv;
  }).filter(Boolean);

  const handleServiceClick = (srv: NearbyService) => {
    setSelectedService(srv);
    if (onSelectService) {
      onSelectService(srv);
    }
  };

  return (
    <div className={`bg-white rounded border border-slate-300 p-4 shadow-xs space-y-3 ${className}`}>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-slate-700" />
          <div>
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <span>{targetName ? `NEARBY HELP FOR ${targetName.toUpperCase()}` : 'NEARBY HELP & ESSENTIAL SERVICES'}</span>
              <span className="text-[10px] font-mono text-slate-500 font-normal">
                (Haversine calculations)
              </span>
            </h3>
          </div>
        </div>

        <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
          <Navigation className="w-3 h-3 text-slate-400" />
          <span>Origin: {originLat.toFixed(6)}, {originLon.toFixed(6)}</span>
        </div>
      </div>

      {/* Quick Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {quickHighlights.map((srv) => (
          <div
            key={srv.id}
            onClick={() => handleServiceClick(srv)}
            className="p-2 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer flex items-center justify-between"
          >
            <div className="truncate pr-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block truncate">
                {srv.categoryLabel}
              </span>
              <span className="text-xs font-bold text-slate-900 truncate block">
                {srv.name.split(' ')[0]}
              </span>
            </div>
            <span className="font-mono font-bold text-brand-700 text-xs shrink-0">
              {formatDistance(srv.distanceMeters)}
            </span>
          </div>
        ))}
      </div>

      {/* Category Filter Pills (Task 4 Requirement) */}
      <div className="space-y-1">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
          FILTER CATEGORY:
        </span>
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {NEARBY_SERVICES_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2 py-1 rounded text-xs font-semibold transition-colors shrink-0 flex items-center gap-1 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Services Table/List */}
      <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
        {services.map((srv) => (
          <div
            key={srv.id}
            onClick={() => handleServiceClick(srv)}
            className={`p-2.5 rounded border transition-colors cursor-pointer text-xs space-y-1 ${
              selectedService?.id === srv.id
                ? 'bg-slate-100 border-slate-400 font-medium'
                : 'bg-slate-50/80 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900">{srv.name}</h4>
                <span className="text-[10px] text-slate-500">
                  {srv.categoryLabel} • {srv.address}
                </span>
              </div>

              <div className="text-right">
                <span className="font-mono font-bold text-brand-700 text-xs block">
                  {formatDistance(srv.distanceMeters)}
                </span>
                <span className="text-[9px] font-mono text-slate-400">
                  Demo Location
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200 text-slate-600">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-400" />
                <strong className="font-mono text-slate-800">{srv.phone}</strong>
              </span>
              <span className="text-emerald-700 font-semibold">{srv.availability}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
