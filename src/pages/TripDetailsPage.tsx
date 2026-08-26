import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  Compass, 
  Calendar, 
  MapPin, 
  Users, 
  PhoneCall, 
  Route 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const TripDetailsPage: React.FC = () => {
  const { currentTrip, currentGroup, groupMembers } = useApp();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <PageHeader
        title={`Trip Details — ${currentTrip.name}`}
        subtitle="Complete travel itinerary, registered checkposts, safety checkpoints, and group trip emergency parameters."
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition-colors shadow-xs"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Group Safety Mesh</span>
            </Link>
          </div>
        }
      />

      {/* Main Trip Overview Grid (Task 10 Requirements) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Trip Parameters */}
        <div className="md:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900">{currentTrip.name}</h3>
                  <span className="text-xs text-slate-500">{currentTrip.destination} • {currentTrip.region}</span>
                </div>
              </div>
              <StatusBadge status="safe" label={currentTrip.status.toUpperCase()} size="sm" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-0.5">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                  Trip Dates
                </span>
                <div className="flex items-center gap-1.5 font-bold text-slate-900 mt-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-600" />
                  <span>{currentTrip.startDate} – {currentTrip.endDate}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-0.5">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                  Group ID
                </span>
                <div className="flex items-center gap-1.5 font-bold font-mono text-brand-600 mt-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>{currentTrip.groupId}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-0.5">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                  Registered Members
                </span>
                <span className="font-bold text-slate-900 text-sm block mt-1">
                  {groupMembers.length} / {currentTrip.maxMembers} Travelers
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-0.5">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                  Trip Leader
                </span>
                <span className="font-bold text-slate-900 text-sm block mt-1">
                  {currentGroup.leaderName}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs flex items-center justify-between text-emerald-900">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  <strong>Emergency Support: </strong>
                  {currentTrip.emergencyContact}
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase bg-emerald-200/80 px-2 py-0.5 rounded text-emerald-900">
                24/7 HELPLINE
              </span>
            </div>
          </div>

          {/* Group Members Preview List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle space-y-3">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-500" />
              <span>Registered Group Members ({groupMembers.length})</span>
            </h4>
            <div className="space-y-2">
              {groupMembers.map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs">
                      {m.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">{m.name}</span>
                      <span className="text-slate-400 text-[11px] block">{m.id} • {m.nationality}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={m.status} size="sm" />
                    <span className="font-bold text-slate-700">{m.safetyScore}% Score</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): 4-Day Itinerary Section (Task 10 Requirement) */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Route className="w-4 h-4 text-brand-600" />
                <h4 className="font-bold text-sm text-slate-900">4-Day Itinerary Schedule</h4>
              </div>
              <span className="text-xs text-slate-400">Day 2 Active</span>
            </div>

            <div className="space-y-4 relative pl-4 border-l-2 border-slate-200 text-xs">
              {currentTrip.itinerary.map((item) => (
                <div key={item.day} className="relative space-y-1">
                  <div
                    className={`absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
                      item.status === 'completed'
                        ? 'bg-emerald-500'
                        : item.status === 'in_progress'
                        ? 'bg-brand-600 animate-ping'
                        : 'bg-slate-300'
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">
                      Day {item.day}: {item.title}
                    </span>
                    <span
                      className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        item.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'in_progress'
                          ? 'bg-brand-100 text-brand-800 font-bold'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {item.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-brand-600 font-medium">
                    <MapPin className="w-3 h-3 text-brand-500" />
                    <span>{item.location}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
