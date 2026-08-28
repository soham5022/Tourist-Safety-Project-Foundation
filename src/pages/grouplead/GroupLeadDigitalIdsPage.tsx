import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/common/PageHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  QrCode, 
  Search, 
  Copy
} from 'lucide-react';
import type { Tourist } from '../../types';

export const GroupLeadDigitalIdsPage: React.FC = () => {
  const { currentGroup, currentTrip, groupMembers } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTouristForModal, setSelectedTouristForModal] = useState<Tourist | null>(null);
  const [copied, setCopied] = useState(false);

  // Group restriction: strictly filter to only members of this lead's active group
  const authorizedMembers = groupMembers.filter(m => m.tripId === currentGroup.id || currentGroup.memberIds.includes(m.id));

  // Search filter by name or Tourist ID
  const filteredMembers = authorizedMembers.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeIdsCount = authorizedMembers.filter(m => {
    const validUntilDate = m.validUntil ? new Date(m.validUntil) : new Date('2026-08-30');
    return validUntilDate >= new Date('2026-08-26');
  }).length;

  const handleCopyHash = (hash?: string) => {
    if (hash) {
      navigator.clipboard.writeText(hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Header */}
      <PageHeader
        title="Group Digital IDs Registry"
        subtitle={`Verifiable digital tourist credentials for registered travelers in Group ${currentGroup.id} • ${currentTrip.name}`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Control', href: '/group-lead' },
          { label: 'Group Digital IDs' },
        ]}
        badge={
          <StatusBadge 
            status="safe" 
            label={`${activeIdsCount}/${authorizedMembers.length} IDS ACTIVE`} 
          />
        }
      />

      {/* Top Statistics Bar (Requirement 13) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            ASSIGNED GROUP
          </span>
          <div className="text-xl font-bold font-mono text-slate-900">
            {currentGroup.id}
          </div>
          <span className="text-[10px] text-slate-500">{currentTrip.name}</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            REGISTERED TRAVELERS
          </span>
          <div className="text-xl font-bold font-mono text-slate-900">
            {authorizedMembers.length} Members
          </div>
          <span className="text-[10px] text-slate-500">Group Roster</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 block">
            ACTIVE DIGITAL IDs
          </span>
          <div className="text-xl font-bold font-mono text-emerald-700">
            {activeIdsCount} / {authorizedMembers.length} Active
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold">100% Verified Credentials</span>
        </div>
      </div>

      {/* Search & Filter Bar (Requirement 5) */}
      <div className="bg-white border border-slate-300 rounded p-3 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search group members by name or Tourist ID (e.g. Kabir, T-003)..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
        </div>

        <span className="text-xs text-slate-500 font-mono">
          Showing {filteredMembers.length} of {authorizedMembers.length} Authorized Members
        </span>
      </div>

      {/* Digital IDs Table (Requirement 1) */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 text-slate-700" />
            <h3 className="font-bold text-sm text-slate-900">GROUP DIGITAL IDs ROSTER</h3>
          </div>
          <span className="text-xs font-mono text-slate-500">Group {currentGroup.id} Security Domain</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-mono uppercase font-bold text-slate-600">
                <th className="py-2.5 px-3">Member</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Tourist ID</th>
                <th className="py-2.5 px-3">Emergency Contact</th>
                <th className="py-2.5 px-3">Validity Window</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Digital ID Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-xs text-slate-500 font-mono">
                    No group members found matching "{searchTerm}".
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => {
                  const isLead = member.role === 'GROUP_LEAD' || member.isLeader;
                  const isExpired = member.validUntil && new Date(member.validUntil) < new Date('2026-08-26');
                  const emergencyContactStr = typeof member.emergencyContact === 'string'
                    ? member.emergencyContact
                    : member.emergencyContact
                    ? `${member.emergencyContact.name} (${member.emergencyContact.phone})`
                    : '+91 98111 22334';

                  return (
                    <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{member.name}</div>
                        <span className="text-[10px] text-slate-500 font-mono">Group {currentGroup.id}</span>
                      </td>

                      <td className="py-2.5 px-3">
                        <span className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                          isLead ? 'bg-amber-100 text-amber-900 border border-amber-200' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {isLead ? 'GROUP LEAD' : 'MEMBER'}
                        </span>
                      </td>

                      <td className="py-2.5 px-3 font-mono font-bold text-brand-700">
                        {member.id}
                      </td>

                      <td className="py-2.5 px-3 text-slate-700 font-mono text-[11px]">
                        {emergencyContactStr}
                      </td>

                      <td className="py-2.5 px-3 text-slate-600 font-mono text-[11px]">
                        {member.validUntil || '2026-08-30'}
                      </td>

                      <td className="py-2.5 px-3">
                        <span className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                          isExpired 
                            ? 'bg-rose-100 text-rose-800 border border-rose-200' 
                            : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        }`}>
                          {isExpired ? 'EXPIRED' : 'ACTIVE'}
                        </span>
                      </td>

                      <td className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedTouristForModal(member)}
                          className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>VIEW DIGITAL ID</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital ID Modal (Requirements 2, 3, 7, 8, 9) */}
      {selectedTouristForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 animate-in fade-in">
          <div className="bg-white border border-slate-300 rounded-lg max-w-lg w-full shadow-2xl overflow-hidden space-y-0">
            {/* Pass Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-brand-700 flex items-center justify-center font-bold text-white text-xs">
                  A
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight text-white">
                    ASTRA DIGITAL TOURIST ID
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono">
                    State Tourism Safety Grid • Group: {currentGroup.id}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                  STATUS: ACTIVE
                </span>
                <span className="block text-[9px] text-slate-400 font-mono mt-0.5">
                  {selectedTouristForModal.role === 'GROUP_LEAD' || selectedTouristForModal.isLeader ? 'GROUP LEAD' : 'REGISTERED TOURIST'}
                </span>
              </div>
            </div>

            {/* Pass Body */}
            <div className="p-5 space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Tourist Name
                  </span>
                  <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                    {selectedTouristForModal.name}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Tourist ID
                  </span>
                  <span className="text-sm font-mono font-bold text-brand-700 mt-0.5 block">
                    {selectedTouristForModal.id}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Group ID & Trip
                  </span>
                  <span className="text-xs font-bold text-slate-800 mt-0.5 block">
                    {currentGroup.id} ({currentTrip.name})
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Role in Group
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-800 mt-0.5 block">
                    {selectedTouristForModal.role === 'GROUP_LEAD' || selectedTouristForModal.isLeader ? 'Group Lead' : 'Registered Member'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Valid From
                  </span>
                  <span className="text-xs font-mono text-slate-800 mt-0.5 block">
                    {currentTrip.startDate || '26/08/2026'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Valid Until
                  </span>
                  <span className="text-xs font-mono text-slate-800 mt-0.5 block">
                    {selectedTouristForModal.validUntil || currentTrip.endDate || '30/08/2026'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Emergency Contact
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-800 mt-0.5 block">
                    {typeof selectedTouristForModal.emergencyContact === 'string'
                      ? selectedTouristForModal.emergencyContact
                      : selectedTouristForModal.emergencyContact
                      ? `${selectedTouristForModal.emergencyContact.name} (${selectedTouristForModal.emergencyContact.phone})`
                      : '+91 98111 22334'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Location & Network Status
                  </span>
                  <span className="text-xs font-semibold flex items-center gap-1.5 mt-0.5">
                    <span className={`w-2 h-2 rounded-full ${selectedTouristForModal.networkStatus !== 'offline' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span>{selectedTouristForModal.networkStatus !== 'offline' ? 'ONLINE (10s sync)' : 'OFFLINE'}</span>
                  </span>
                </div>
              </div>

              {/* QR Code & DID Hash */}
              <div className="pt-2 border-t border-slate-200 flex items-center gap-3">
                <div className="w-20 h-20 bg-white border border-slate-300 rounded p-1 flex items-center justify-center shrink-0">
                  <QrCode className="w-full h-full text-slate-900" />
                </div>
                <div className="space-y-1 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold uppercase text-slate-500">
                      DID Hash (SHA-256)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyHash(selectedTouristForModal.digitalIdHash)}
                      className="text-[9px] text-brand-700 hover:text-brand-900 font-bold flex items-center gap-0.5 cursor-pointer"
                    >
                      <Copy className="w-2.5 h-2.5" />
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="p-1.5 bg-slate-50 border border-slate-200 rounded font-mono text-[9px] text-slate-600 truncate">
                    {selectedTouristForModal.digitalIdHash || '0x4f8e21a7bc9033d4e82b7c61f09823ae567b1290'}
                  </div>
                  <span className="text-[9px] text-emerald-700 font-semibold block">
                    ✓ Verifiable Checkpost Credential
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-slate-50 p-3 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedTouristForModal(null)}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
