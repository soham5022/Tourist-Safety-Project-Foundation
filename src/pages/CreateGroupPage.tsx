import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Phone, 
  CheckCircle2, 
  Copy, 
  Share2, 
  ArrowRight, 
  PlusCircle, 
  Sparkles,
  ShieldCheck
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

  const handleShare = () => {
    if (navigator.share && createdGroupId) {
      navigator.share({
        title: `Join my Tourist Safety Group: ${createdGroupId}`,
        text: `Join our ${tripName} safety group using Group ID: ${createdGroupId}`,
        url: window.location.origin + '/group/join',
      }).catch(() => handleCopy());
    } else {
      handleCopy();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-4">
      <PageHeader
        title="Create Group Trip"
        subtitle="Establish a new peer-monitored tourist group with relative proximity radar and beacon synchronization."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Hub', href: '/group' },
          { label: 'Create Group' },
        ]}
      />

      {createdGroupId ? (
        /* Success Screen (Task 4 Requirement) */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-extrabold text-slate-900">
              Group created successfully!
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Your group trip has been registered on the North-East Region safety mesh. Share this Group ID with your co-travelers to connect.
            </p>
          </div>

          {/* Group ID Display Box */}
          <div className="p-6 bg-slate-900 text-white rounded-xl max-w-sm mx-auto shadow-md space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
              Assigned Group ID
            </span>
            <div className="text-3xl font-extrabold font-mono text-emerald-400 tracking-wider">
              {createdGroupId}
            </div>
            <span className="text-[11px] text-slate-400 block">{tripName} • {destination}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Copy className="w-3.5 h-3.5 text-brand-600" />
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Group ID'}</span>
            </button>

            <button
              onClick={handleShare}
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5 text-sky-600" />
              <span>Share Group ID</span>
            </button>

            <button
              onClick={() => navigate('/group')}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span>Go to Group Safety</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Create Group Form */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Trip Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={tripName}
                  onChange={(e) => setTripName(e.target.value)}
                  placeholder="e.g. Meghalaya Adventure"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                />
                <Sparkles className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Destination / Region
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Meghalaya (Shillong & Cherrapunji)"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                />
                <MapPin className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Start Date
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    placeholder="26 Aug 2026"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                  <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  End Date
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    placeholder="30 Aug 2026"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                  <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Maximum Members
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={2}
                    max={20}
                    value={maxMembers}
                    onChange={(e) => setMaxMembers(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                  <Users className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Emergency Contact
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="+91 98111 22334"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span className="text-[11px] leading-relaxed">
                Creating this group establishes a cryptographic leader node and enables offline peer beaconing for all connected members.
              </span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                to="/group"
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create & Register Group</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
