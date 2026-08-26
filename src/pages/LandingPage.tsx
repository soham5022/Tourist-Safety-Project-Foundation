import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  WifiOff, 
  ShieldCheck, 
  ArrowRight, 
  Compass,
  Info
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-4 sm:pt-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold shadow-2xs animate-in fade-in">
          <ShieldCheck className="w-4 h-4 text-brand-600" />
          <span>SIH 2026 Problem Statement SIH26002 • North-East Region Prototype</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-tight">
            SMART TOURIST SAFETY
          </h1>
          <p className="text-base sm:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Group-first, offline-resilient tourist safety for North-East India.
          </p>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            Monitor tourist groups, detect safety risks, continue recording during connectivity loss, and provide authorities with a unified incident view.
          </p>
        </div>

        {/* Multi-Role Quick Access Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/tourist"
            className="px-5 py-3 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs shadow-md shadow-brand-900/20 transition-all flex items-center justify-center gap-2 hover:scale-105"
          >
            <span>👤 TOURIST APP</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            to="/group-lead"
            className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-900/20 transition-all flex items-center justify-center gap-2 hover:scale-105"
          >
            <span>🧑✈️ GROUP LEAD</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            to="/officer"
            className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow-md shadow-rose-900/20 transition-all flex items-center justify-center gap-2 hover:scale-105"
          >
            <span>🛡️ AREA OFFICER</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            to="/admin"
            className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-md shadow-slate-950/20 transition-all flex items-center justify-center gap-2 hover:scale-105"
          >
            <span>👨💼 CENTRAL ADMIN</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* MULTI-ROLE HIERARCHY SECTION (Task 22 Requirements) */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-mono font-bold uppercase text-brand-600 tracking-wider">
            Connected Incident Response Architecture
          </span>
          <h2 className="text-2xl font-black text-slate-900">
            How the Multi-Role Safety Ecosystem Works
          </h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto">
            A seamless response hierarchy connecting travelers, trip organizers, local police posts, and regional disaster headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">👤</span>
              <h3 className="font-extrabold text-sm text-slate-900">1. Tourist</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reports and receives personal safety information, verifies digital ID, and stores emergency panic offline during signal loss.
            </p>
          </div>

          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🧑✈️</span>
              <h3 className="font-extrabold text-sm text-emerald-950">2. Group Lead</h3>
            </div>
            <p className="text-xs text-emerald-900 leading-relaxed">
              Monitors travelling group members in real-time, receives separation alerts, and can declare group-wide emergency dispatch.
            </p>
          </div>

          <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🛡️</span>
              <h3 className="font-extrabold text-sm text-rose-950">3. Area Officer</h3>
            </div>
            <p className="text-xs text-rose-900 leading-relaxed">
              Responds to incidents in assigned geographical sector (e.g. Shillong Sector) with a 4-stage operational dispatch workflow.
            </p>
          </div>

          <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">👨💼</span>
              <h3 className="font-extrabold text-sm text-white">4. Central Admin</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Monitors wider regional multi-sector grids, tracks deployed area officers, and verifies cryptographic tamper-evident audit logs.
            </p>
          </div>
        </div>
      </section>

      {/* THREE MAIN PILLARS */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <span className="text-xs font-mono font-bold uppercase text-brand-600 tracking-wider">
            Core Technological Innovations
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Three Pillars of Autonomous Tourist Protection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: GROUP SAFETY */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4 hover:border-brand-300 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">👥 GROUP SAFETY</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Relative proximity mesh monitoring. Evaluates group centroid and triggers automated separation warnings when any member strays beyond 500m.
              </p>
            </div>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-3 border-t border-slate-100 font-medium">
              <li className="flex items-center gap-1.5">✓ Dynamic group centroid calculation</li>
              <li className="flex items-center gap-1.5">✓ Separation threshold evaluation (500m/1km)</li>
              <li className="flex items-center gap-1.5">✓ Group composite safety scoring</li>
            </ul>
          </div>

          {/* Pillar 2: GEO-FENCING */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4 hover:border-brand-300 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">🗺️ GEO-FENCING</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Autonomous on-device hazard assessment. Predefined risk corridors (Safe, Caution, High-Risk Ravine, Restricted LAC) with explainable safety deductions.
              </p>
            </div>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-3 border-t border-slate-100 font-medium">
              <li className="flex items-center gap-1.5">✓ Real-time point-in-polygon detection</li>
              <li className="flex items-center gap-1.5">✓ Transparent Explainable Safety Engine (Base 100)</li>
              <li className="flex items-center gap-1.5">✓ Interactive OpenStreetMap canvas</li>
            </ul>
          </div>

          {/* Pillar 3: OFFLINE PROTECTION */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4 hover:border-brand-300 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <WifiOff className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">📶 OFFLINE PROTECTION</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Zero-connectivity local event queue. Safety intelligence continues executing offline on-device and automatically synchronizes when network recovers.
              </p>
            </div>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-3 border-t border-slate-100 font-medium">
              <li className="flex items-center gap-1.5">✓ Local event queue with duplicate prevention</li>
              <li className="flex items-center gap-1.5">✓ Offline panic queuing & emergency fix</li>
              <li className="flex items-center gap-1.5">✓ Automatic batch sync engine with visual progress</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Core SIH Paradigm Summary Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-4">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase text-brand-400 bg-brand-950 border border-brand-800 px-2.5 py-0.5 rounded">
              SIH 2026 Key Value Proposition
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            Why Group-First & Offline-First Changes Tourist Safety
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
            Traditional safety platforms rely on continuous cloud connectivity and isolated individual tracking. In remote North-East corridors like Cherrapunji and Sela Pass, cellular signals frequently drop. Our system runs local relative mesh algorithms on-device, queues critical events safely during blackouts, and delivers an integrated command dashboard to state authorities.
          </p>
        </div>
      </section>

      {/* Prototype Disclaimer Banner (Task 29) */}
      <section className="p-4 bg-slate-100 border border-slate-200 rounded-2xl flex items-center gap-3 text-xs text-slate-600">
        <Info className="w-4 h-4 text-brand-600 shrink-0" />
        <p>
          <strong>Prototype Disclaimer:</strong> Prototype for SIH 2026 internal demonstration. Uses synthetic tourist data, simulated locations, demo risk zones, rule-based safety scoring, and simulated emergency workflows.
        </p>
      </section>
    </div>
  );
};
