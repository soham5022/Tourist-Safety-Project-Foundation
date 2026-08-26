import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authorityService } from '../../services/authorityService';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  Search, 
  QrCode, 
  Wifi
} from 'lucide-react';

export const AuthorityTouristsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const tourists = authorityService.getTourists();

  const filteredTourists = tourists.filter((t) => {
    return (
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.tripId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.nationality.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              TOURIST REGISTRY & DIGITAL ID DIRECTORY
            </h1>
            <span className="text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">
              48 REGISTERED TOURISTS
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Searchable registry of registered tourists with cryptographic Digital ID credentials.
          </p>
        </div>
      </div>

      {/* Search Input (Task 15: Search by Tourist ID, Name, Group ID) */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by Tourist ID (T-001, T-003), Name (Kabir Shah, Aarav), Group (NER-1024), Nationality..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
        />
      </div>

      {/* Tourists Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-850 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">Tourist ID</th>
              <th className="py-3 px-4">Tourist Name</th>
              <th className="py-3 px-4">Group Batch</th>
              <th className="py-3 px-4">Safety Score</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Network</th>
              <th className="py-3 px-4">Last Update</th>
              <th className="py-3 px-4 text-right">Digital ID Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium text-slate-300">
            {filteredTourists.map((tourist) => (
              <tr key={tourist.id} className="hover:bg-slate-850/50 transition-colors">
                <td className="py-3.5 px-4 font-mono font-bold text-white">
                  {tourist.id}
                </td>
                <td className="py-3.5 px-4">
                  <div className="font-bold text-white">{tourist.name}</div>
                  <div className="text-[10px] text-slate-400">{tourist.nationality}</div>
                </td>
                <td className="py-3.5 px-4 font-mono text-brand-400 font-bold">
                  {tourist.tripId}
                </td>
                <td className="py-3.5 px-4 font-mono font-extrabold text-sm">
                  <span className={
                    tourist.safetyScore >= 80 ? 'text-emerald-400' : tourist.safetyScore >= 60 ? 'text-amber-400' : 'text-rose-400'
                  }>
                    {tourist.safetyScore}/100
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <StatusBadge status={tourist.status} size="sm" pulse={tourist.status === 'danger'} />
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                    <Wifi className="w-3 h-3" />
                    <span>Online</span>
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                  {tourist.lastUpdateText || 'Just now'}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <Link
                    to={`/authority/tourists/${tourist.id}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5 text-brand-400" />
                    <span>Verify DID</span>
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
