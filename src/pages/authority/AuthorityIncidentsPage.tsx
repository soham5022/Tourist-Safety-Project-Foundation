import React, { useState } from 'react';
import { authorityService } from '../../services/authorityService';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Navigation, 
  Activity, 
  CheckCircle2, 
  Layers, 
  Search
} from 'lucide-react';
import type { IncidentTimelineItem } from '../../types';

export const AuthorityIncidentsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const timeline = authorityService.getTimeline();

  const filteredTimeline = timeline.filter((item) => {
    return (
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.touristName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.groupId || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getTimelineIcon = (iconType: IncidentTimelineItem['iconType']) => {
    switch (iconType) {
      case 'panic':
        return <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse" />;
      case 'high_risk':
      case 'caution_zone':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'separation':
        return <Navigation className="w-4 h-4 text-amber-400" />;
      case 'score_change':
        return <Activity className="w-4 h-4 text-sky-400" />;
      case 'synced':
        return <Layers className="w-4 h-4 text-emerald-400" />;
      case 'acknowledged':
      case 'responding':
      case 'resolved':
      default:
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              INCIDENT AUDIT TIMELINE
            </h1>
            <span className="text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">
              CHRONOLOGICAL LOG
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Sequential audit trail of safety score transitions, panic emergencies, and offline synchronization.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter timeline by Tourist (Kabir Shah), Group (NER-1024), Action (Panic, Sync, Score)..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
        />
      </div>

      {/* Chronological Timeline Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6">
        <div className="relative border-l-2 border-slate-800 ml-4 pl-6 space-y-6">
          {filteredTimeline.map((item) => {
            const isDanger = item.severity === 'danger';
            const isSuccess = item.severity === 'success';

            return (
              <div key={item.id} className="relative group">
                {/* Timeline node icon */}
                <div className={`absolute -left-[35px] top-0.5 w-8 h-8 rounded-xl flex items-center justify-center border ${
                  isDanger
                    ? 'bg-rose-950/80 border-rose-600 shadow-md shadow-rose-950'
                    : isSuccess
                    ? 'bg-emerald-950/80 border-emerald-500'
                    : 'bg-slate-850 border-slate-700'
                }`}>
                  {getTimelineIcon(item.iconType)}
                </div>

                {/* Content Card */}
                <div className={`p-4 rounded-xl border text-xs space-y-1.5 transition-all ${
                  isDanger
                    ? 'bg-rose-950/20 border-rose-800/80'
                    : isSuccess
                    ? 'bg-emerald-950/10 border-emerald-800/60'
                    : 'bg-slate-850 border-slate-800'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {item.timeString}
                      </span>
                      <h4 className="font-extrabold text-sm text-white">
                        {item.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                      <span>Group: <strong className="text-slate-200">{item.groupId || 'NER-1024'}</strong></span>
                      <span>•</span>
                      <span>Tourist: <strong className="text-slate-200">{item.touristName || 'Kabir Shah'}</strong></span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
