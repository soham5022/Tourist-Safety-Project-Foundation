import React from 'react';
import { cn, formatTimeAgo } from '../../lib/utils';
import { StatusBadge } from './StatusBadge';
import type { Group } from '../../types';
import { Users, MapPin, Radio, Shield, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface GroupCardProps {
  group: Group;
  className?: string;
  isCurrentGroup?: boolean;
}

export const GroupCard: React.FC<GroupCardProps> = ({
  group,
  className,
  isCurrentGroup = false,
}) => {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 p-5 shadow-subtle hover:shadow-card transition-all',
        isCurrentGroup && 'border-brand-400 ring-1 ring-brand-100',
        group.status === 'danger' && 'border-rose-300 bg-rose-50/20',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-100">
              {group.id}
            </span>
            {isCurrentGroup && (
              <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                Your Trip
              </span>
            )}
          </div>
          <h4 className="font-semibold text-slate-900 text-base mt-1">{group.name}</h4>
        </div>
        <StatusBadge status={group.status} size="sm" pulse={group.status === 'danger'} />
      </div>

      <div className="mt-3 space-y-2 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="font-medium text-slate-800">{group.destination}</span>
          <span className="text-slate-400">({group.region})</span>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>Leader: <strong className="text-slate-700">{group.leaderName}</strong></span>
          </div>
          <span className="font-semibold text-slate-700">{group.memberIds.length} Members</span>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-100">
          <div className="flex items-center gap-1 text-slate-500">
            <Radio className="w-3.5 h-3.5 text-brand-500 animate-pulse" />
            <span className="capitalize text-[11px]">Mesh: {group.beaconStatus?.replace('_', ' ') || 'Active'}</span>
          </div>
          <div className="flex items-center gap-1 font-semibold text-slate-800">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>Safety: {group.safetyScore}%</span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">
          Synced {formatTimeAgo(group.lastSyncTimestamp)}
        </span>
        <Link
          to="/group"
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 hover:translate-x-0.5 transition-all"
        >
          <span>Trip Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
