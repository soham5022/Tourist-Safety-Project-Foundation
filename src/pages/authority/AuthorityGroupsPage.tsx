import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authorityService } from '../../services/authorityService';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  Search, 
  ExternalLink, 
  MapPin
} from 'lucide-react';

export const AuthorityGroupsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const groups = authorityService.getGroups();

  const filteredGroups = groups.filter((g) => {
    const matchesSearch = 
      g.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'ALL') return matchesSearch;
    if (statusFilter === 'DANGER') return matchesSearch && g.status === 'danger';
    if (statusFilter === 'CAUTION') return matchesSearch && g.status === 'caution';
    if (statusFilter === 'SAFE') return matchesSearch && g.status === 'safe';
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              GROUP MONITORING DIRECTORY
            </h1>
            <span className="text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">
              12 ACTIVE BATCHES
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time telemetry and safety scores for registered tourist groups in North-East Region.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold">
          {['ALL', 'DANGER', 'CAUTION', 'SAFE'].map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                statusFilter === f
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {f === 'DANGER' ? '🔴 High Risk' : f === 'CAUTION' ? '🟡 Caution' : f === 'SAFE' ? '🟢 Safe' : 'All Groups'}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by Group ID (NER-1024), Trip Name, Destination (Shillong, Kaziranga, Tawang)..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
        />
      </div>

      {/* Groups Grid / Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-850 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">Group ID</th>
              <th className="py-3 px-4">Trip Name & Region</th>
              <th className="py-3 px-4">Group Leader</th>
              <th className="py-3 px-4">Members</th>
              <th className="py-3 px-4">Safety Score</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Last Telemetry</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium text-slate-300">
            {filteredGroups.map((group) => (
              <tr key={group.id} className="hover:bg-slate-850/50 transition-colors">
                <td className="py-3.5 px-4 font-mono font-bold text-white">
                  {group.id}
                </td>
                <td className="py-3.5 px-4">
                  <div className="font-bold text-slate-200">{group.tripName}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span>{group.destination} ({group.region})</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-slate-300">
                  {group.leaderName}
                </td>
                <td className="py-3.5 px-4 font-mono">
                  {group.memberIds.length} Tourists
                </td>
                <td className="py-3.5 px-4 font-mono font-extrabold text-sm">
                  <span className={
                    group.safetyScore >= 80 ? 'text-emerald-400' : group.safetyScore >= 60 ? 'text-amber-400' : 'text-rose-400'
                  }>
                    {group.safetyScore}/100
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <StatusBadge status={group.status} size="sm" pulse={group.status === 'danger'} />
                </td>
                <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                  {group.lastUpdateText || 'Just now'}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <Link
                    to={`/authority/groups/${group.id}`}
                    className="px-3 py-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
