import React from 'react';
import { cn } from '../../lib/utils';
import { StatusBadge } from './StatusBadge';
import type { Tourist } from '../../types';
import { Battery, Phone, MapPin, Shield, Heart, QrCode } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TouristCardProps {
  tourist: Tourist;
  className?: string;
  isSelf?: boolean;
}

export const TouristCard: React.FC<TouristCardProps> = ({
  tourist,
  className,
  isSelf = false,
}) => {
  const getBatteryColor = (level?: number) => {
    if (!level) return 'text-slate-400';
    if (level > 50) return 'text-emerald-600';
    if (level > 20) return 'text-amber-500';
    return 'text-rose-600 animate-pulse';
  };

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 p-5 shadow-subtle hover:shadow-card transition-all',
        isSelf && 'border-sky-300 ring-1 ring-sky-100',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-sm">
            {tourist.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-slate-900 text-sm">{tourist.name}</h4>
              {tourist.isLeader && (
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-brand-50 text-brand-700 border border-brand-200 rounded">
                  Group Lead
                </span>
              )}
              {isSelf && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                  You
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{tourist.nationality} • {tourist.id}</p>
          </div>
        </div>

        <StatusBadge status={tourist.status} size="sm" pulse={tourist.status === 'danger'} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            Safety
          </span>
          <span className="font-bold text-slate-800">{tourist.safetyScore}/100</span>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Battery className={cn('w-3.5 h-3.5', getBatteryColor(tourist.batteryLevel))} />
            Battery
          </span>
          <span className="font-bold text-slate-800">{tourist.batteryLevel || 100}%</span>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 text-xs text-slate-600">
        {tourist.lastKnownLocation?.placeName && (
          <div className="flex items-center gap-1.5 text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{tourist.lastKnownLocation.placeName}</span>
          </div>
        )}

        <div className="flex items-center gap-1.5 text-slate-600">
          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>SOS Contact: {tourist.emergencyContact.name} ({tourist.emergencyContact.relation})</span>
        </div>

        {tourist.bloodGroup && (
          <div className="flex items-center gap-1.5 text-slate-500">
            <Heart className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span>Blood Group: <strong className="text-slate-700">{tourist.bloodGroup}</strong></span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <Link
          to="/id"
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>View Digital ID</span>
        </Link>
        <span className="text-[11px] text-slate-400">Mesh Sync: Active</span>
      </div>
    </div>
  );
};
