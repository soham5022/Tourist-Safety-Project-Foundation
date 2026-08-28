import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { 
  CheckCircle2, 
  Copy
} from 'lucide-react';

export const CreateGroupPage: React.FC = () => {
  const { createGroupTrip } = useApp();
  const navigate = useNavigate();

  const [tripName, setTripName] = useState('Meghalaya Adventure');
  const [destination, setDestination] = useState('Meghalaya');
  const [startDate, setStartDate] = useState('26 Aug 2026');
  const [endDate, setEndDate] = useState('30 Aug 2026');
  const [maxMembers, setMaxMembers] = useState(6);
  const [emergencyContact, setEmergencyContact] = useState('+91 98111 22334');

  const [createdGroupId, setCreatedGroupId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = createGroupTrip({
      tripName,
      destination,
      startDate,
      endDate,
      maxMembers,
      emergencyContact,
    });
    setCreatedGroupId(result.group.id);
  };

  const handleCopy = () => {
    if (createdGroupId) {
      navigator.clipboard.writeText(createdGroupId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4 py-2 pb-8">
      <PageHeader
        title="Register Travel Group"
        subtitle="Establish a new peer-monitored tourist group with proximity radar and offline beacon synchronization."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Hub', href: '/group' },
          { label: 'Create Group' },
        ]}
      />

      {createdGroupId ? (
        <div className="bg-white rounded border border-slate-300 p-6 shadow-xs text-center space-y-4">
          <div className="w-12 h-12 rounded bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">
              Group Registered Successfully
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Your group trip has been registered in the North-East Region Safety Grid. Share this Group ID with your co-travelers to connect.
            </p>
          </div>

          <div className="p-4 bg-slate-900 text-white rounded max-w-xs mx-auto space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">
              Assigned Group ID
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {createdGroupId}
            </div>
          </div>

          <div className="flex justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? 'Copied' : 'Copy ID'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/group')}
              className="px-4 py-2 bg-brand-700 hover:bg-brand-600 text-white rounded text-xs font-bold transition-colors cursor-pointer"
            >
              Open Group Radar
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded border border-slate-300 p-5 shadow-xs space-y-4 text-xs">
          <div className="border-b border-slate-200 pb-2">
            <h3 className="font-bold text-sm text-slate-900">Group Registration Parameters</h3>
            <p className="text-xs text-slate-500">Provide trip itinerary parameters for local police post clearance</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Trip Name</label>
              <input
                type="text"
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Destination</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Max Travelers</label>
                <input
                  type="number"
                  min="2"
                  max="50"
                  value={maxMembers}
                  onChange={(e) => setMaxMembers(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Start Date</label>
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">End Date</label>
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Emergency Contact Number</label>
              <input
                type="text"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600 font-mono"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
            <Link
              to="/group"
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="px-4 py-2 bg-brand-700 hover:bg-brand-600 text-white rounded text-xs font-bold transition-colors shadow-xs cursor-pointer"
            >
              Register & Create Group
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
