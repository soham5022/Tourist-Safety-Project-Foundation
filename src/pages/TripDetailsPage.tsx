import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  Compass, 
  Calendar, 
  Users, 
  PhoneCall, 
  Route 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const TripDetailsPage: React.FC = () => {
  const { currentTrip, currentGroup, groupMembers } = useApp();

  const checkpoints = [
    { name: 'Police Bazar Checkpoint (Shillong)', time: '08:00 AM', status: 'completed' },
    { name: 'Ward Lake Visitor Post', time: '10:30 AM', status: 'completed' },
    { name: 'Elephant Falls Ridge Trail', time: '01:30 PM', status: 'active' },
    { name: 'Shillong Peak High Point', time: '04:00 PM', status: 'upcoming' },
    { name: 'Cherrapunji Forest Return', time: '07:30 PM', status: 'upcoming' },
  ];

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-8">
      <PageHeader
        title={`Trip Itinerary & Checkpoints — ${currentTrip.name}`}
        subtitle="Complete travel itinerary, registered checkposts, safety checkpoints, and group parameters."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Tourist Portal', href: '/tourist' },
          { label: 'Trip Details' },
        ]}
        badge={<StatusBadge status="safe" label="TRIP ACTIVE" />}
        actions={
          <div className="flex items-center gap-2">
            <Link
              to="/group"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-brand-700 hover:bg-brand-600 text-xs font-bold text-white transition-colors shadow-xs"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Group Safety Mesh</span>
            </Link>
          </div>
        }
      />

      {/* Main Trip Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left Column (7 cols): Trip Parameters */}
        <div className="md:col-span-7 space-y-4">
          <div className="bg-white rounded border border-slate-300 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-slate-700" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{currentTrip.name}</h3>
                  <span className="text-xs text-slate-500">{currentTrip.destination} • {currentTrip.region}</span>
                </div>
              </div>
              <StatusBadge status="safe" label={currentTrip.status.toUpperCase()} size="sm" />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                  Trip Dates
                </span>
                <div className="flex items-center gap-1.5 font-bold text-slate-900 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-700" />
                  <span>{currentTrip.startDate} – {currentTrip.endDate}</span>
                </div>
              </div>

              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                  Group ID
                </span>
                <div className="flex items-center gap-1.5 font-bold font-mono text-brand-700 mt-0.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>{currentTrip.groupId}</span>
                </div>
              </div>

              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                  Registered Members
                </span>
                <span className="font-bold text-slate-900 text-xs block mt-0.5">
                  {groupMembers.length} / {currentTrip.maxMembers} Travelers
                </span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                  Trip Leader
                </span>
                <span className="font-bold text-slate-900 text-xs block mt-0.5">
                  {currentGroup.leaderName}
                </span>
              </div>
            </div>

            <div className="p-2.5 bg-emerald-50 rounded border border-emerald-300 text-xs flex items-center justify-between text-emerald-900 font-medium">
              <span>Geo-fenced safe route clearance verified by Shillong Tourism Post.</span>
              <span className="font-mono font-bold text-emerald-700">✓ AUTHORIZED</span>
            </div>
          </div>

          {/* Group Members List */}
          <div className="bg-white rounded border border-slate-300 p-4 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider font-mono">
                TRAVELERS ROSTER ({groupMembers.length})
              </h4>
              <span className="text-[10px] font-mono text-slate-400">10s telemetry active</span>
            </div>

            <div className="space-y-1.5">
              {groupMembers.map((m) => (
                <div
                  key={m.id}
                  className="p-2 bg-slate-50 rounded border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div>
                      <span className="font-bold text-slate-900">{m.name}</span>
                      <span className="font-mono text-[10px] text-slate-500 ml-1.5">({m.id})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-600">Score: {m.safetyScore}/100</span>
                    <StatusBadge status={m.status} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Waypoints & Checkpoints */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white rounded border border-slate-300 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <Route className="w-4 h-4 text-slate-700" />
                <h3 className="font-bold text-sm text-slate-900">ITINERARY WAYPOINTS</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500 font-bold">5 Checkpoints</span>
            </div>

            <div className="space-y-2 text-xs">
              {checkpoints.map((cp, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-500 text-[10px]">{idx + 1}.</span>
                    <div>
                      <span className="font-bold text-slate-900 block">{cp.name}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{cp.time}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                    cp.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : cp.status === 'active'
                      ? 'bg-brand-100 text-brand-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {cp.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded border border-slate-300 p-4 shadow-xs space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-slate-900 border-b border-slate-200 pb-2">
              <PhoneCall className="w-4 h-4 text-slate-700" />
              <span>Assigned Guide & Police Post</span>
            </div>
            <div className="space-y-1 text-slate-700">
              <div>Guide: <strong>Tenzing Bhutia</strong> (+91 98765 43210)</div>
              <div>Sector Post: <strong>Inspector Ananya Singh</strong> (Shillong HQ)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
