import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { authorityService } from '../../services/authorityService';
import { SafetyMap } from '../../components/common/SafetyMap';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  Users, 
  MapPin, 
  ArrowLeft, 
  UserCheck, 
  ExternalLink
} from 'lucide-react';

export const AuthorityGroupDetailPage: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const { tourists } = useApp();

  const group = authorityService.getGroupById(groupId || 'NER-1024') || authorityService.getGroups()[0];
  const members = tourists.filter(t => group.memberIds.includes(t.id));

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb / Back Navigation */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/authority/groups" className="hover:text-white flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Groups</span>
        </Link>
        <span>/</span>
        <span className="text-slate-200 font-mono font-bold">{group.id}</span>
      </div>

      {/* Group Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white shadow-lg ${
            group.status === 'danger' ? 'bg-rose-600 shadow-rose-950' : 'bg-slate-800'
          }`}>
            <Users className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-brand-300 border border-slate-700">
                {group.id}
              </span>
              <StatusBadge status={group.status} size="md" pulse={group.status === 'danger'} />
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              {group.tripName}
            </h1>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>Destination: {group.destination} ({group.region})</span>
            </p>
          </div>
        </div>

        {/* Group Score Metrics */}
        <div className="p-4 bg-slate-850 rounded-xl border border-slate-800 text-center space-y-1 self-start sm:self-auto min-w-40">
          <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">
            Group Safety Score
          </span>
          <div className={`text-3xl font-extrabold font-mono ${
            group.safetyScore >= 80 ? 'text-emerald-400' : group.safetyScore >= 60 ? 'text-amber-400' : 'text-rose-500'
          }`}>
            {group.safetyScore}<span className="text-xs text-slate-400 font-semibold">/100</span>
          </div>
          <span className="text-[10px] text-slate-400 block">{members.length} Active Members</span>
        </div>
      </div>

      {/* Grid: Map + Members Roster (Task 8) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left (7 cols): Map */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-extrabold text-sm text-white">GROUP RADAR & HAZARD ZONES</h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">500m Safe Radius</span>
          </div>

          <SafetyMap
            tourists={members}
            height="h-96"
          />
        </div>

        {/* Right (5 cols): GROUP MEMBERS (Task 8) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-brand-400" />
              <span>GROUP MEMBERS ({members.length})</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">Leader: {group.leaderName}</span>
          </div>

          <div className="space-y-3">
            {members.map((member) => (
              <div
                key={member.id}
                className="p-3.5 bg-slate-850 border border-slate-800 rounded-xl space-y-2 text-xs hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-white bg-slate-800 px-1.5 py-0.5 rounded text-[11px]">
                      {member.id}
                    </span>
                    <span className="font-bold text-slate-100">{member.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-rose-400">{member.safetyScore}/100</span>
                    <StatusBadge status={member.status} size="sm" pulse={member.status === 'danger'} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                  <div>
                    <span className="text-slate-500 block">Distance to Center:</span>
                    <span className={`font-bold ${
                      (member.distanceFromCenterMeters || 120) > 1000 ? 'text-rose-400' : 'text-slate-300'
                    }`}>
                      {member.distanceFromCenterMeters || 120}m {(member.distanceFromCenterMeters || 120) > 1000 ? '(Separated)' : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Last Known Location:</span>
                    <span className="font-medium text-slate-300 truncate block">
                      {member.lastKnownLocation.placeName || 'Shillong Trail'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="text-slate-500">Updated: {member.lastUpdateText || 'Just now'}</span>
                  <Link
                    to={`/authority/tourists/${member.id}`}
                    className="text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1"
                  >
                    <span>View Profile & DID</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
