import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  WifiOff, 
  Radio, 
  ArrowRight
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      {/* Institutional Portal Header */}
      <div className="bg-white border border-slate-300 rounded-lg p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-brand-700 text-white flex items-center justify-center font-black text-lg border border-brand-500/40">
              A
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                ASTRA TOURIST SAFETY SYSTEM
              </h1>
              <p className="text-xs text-slate-500 font-mono">
                State Tourism Safety Grid • North-East Regional Operations (SIH26002)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-4 py-2 bg-brand-700 hover:bg-brand-600 text-white rounded text-xs font-bold transition-colors shadow-xs"
            >
              Sign In to Safety Grid
            </Link>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
          Unified tourist safety monitoring, group-first proximity tracking, and emergency incident coordination platform deployed for North-East India. Continues recording during cellular outages and automatically routes emergency distress to area police posts and regional response centers.
        </p>

        {/* Operational Portals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <Link
            to="/tourist"
            className="p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-xs space-y-1.5 transition-colors block"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                1. Tourist Portal
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Personal safety status, digital ID pass, 10-category nearby help, and emergency panic.
            </p>
          </Link>

          <Link
            to="/group-lead"
            className="p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-xs space-y-1.5 transition-colors block"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                2. Group Lead Console
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Group mesh radar, 5-member roster table, member separation alerts, and group emergency.
            </p>
          </Link>

          <Link
            to="/officer"
            className="p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-xs space-y-1.5 transition-colors block"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                3. Area Police Command
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Shillong Sector field dispatch, priority incidents table, and 4-stage operational workflow.
            </p>
          </Link>

          <Link
            to="/admin"
            className="p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-xs space-y-1.5 transition-colors block"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-700" />
                4. Central SEOC Admin
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Multi-sector regional grid, group connectivity monitoring, and SHA-256 audit chain.
            </p>
          </Link>
        </div>
      </div>

      {/* Core Operational Architecture Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-white border border-slate-300 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Users className="w-4 h-4 text-brand-600" />
            <span>Group-First Tourist Safety</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Every registered member has independent 6-decimal GPS tracking. Centroid monitoring detects separation beyond 500m thresholds automatically.
          </p>
        </div>

        <div className="bg-white border border-slate-300 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <WifiOff className="w-4 h-4 text-amber-600" />
            <span>Offline-Resilient Monitoring</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Local device event queue records emergency panic and telemetry without cellular connectivity, synchronizing automatically upon network recovery.
          </p>
        </div>

        <div className="bg-white border border-slate-300 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Radio className="w-4 h-4 text-rose-600" />
            <span>Group Guardian Protocol</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            When all 5 group members lose connectivity, system freezes last known positions, routes to nearest help desk, and initiates a 10-minute recovery window.
          </p>
        </div>
      </div>

      {/* Institutional Metadata Strip */}
      <div className="p-3 bg-slate-100 border border-slate-300 rounded text-[11px] text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono">
        <span>ASTRA NER Grid Prototype • Deployment Target: Meghalaya & North-East Tourism Corridors</span>
        <span>Version: 1.0.4-PROD</span>
      </div>
    </div>
  );
};
