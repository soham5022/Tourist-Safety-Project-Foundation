import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { AuthoritySidebar } from './AuthoritySidebar';
import { 
  Menu, 
  ShieldAlert, 
  Bell
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AuthorityLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { alerts } = useApp();
  const activeAlerts = alerts.filter(a => a.status === 'active');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
      {/* Top Authority Header Bar */}
      <header className="sticky top-0 z-30 h-14 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-white tracking-tight">
                TOURIST SAFETY COMMAND CENTER
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">
                NER Police & SEOC Grid
              </span>
            </div>
          </div>
        </div>

        {/* Right side status indicators */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>GRID TELEMETRY ACTIVE</span>
          </div>

          <Link
            to="/authority/alerts"
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeAlerts.length > 0
                ? 'bg-rose-600/90 text-white animate-pulse'
                : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{activeAlerts.length} Active Alerts</span>
          </Link>

          <div className="flex items-center gap-1.5 text-xs text-slate-300 pl-2 border-l border-slate-800">
            <div className="w-6 h-6 rounded-full bg-rose-900 border border-rose-500/50 flex items-center justify-center text-[10px] font-bold text-rose-200">
              PB
            </div>
            <span className="hidden sm:inline font-bold">Officer P. Barua</span>
          </div>
        </div>
      </header>

      {/* Main Framework with Sidebar & Content */}
      <div className="flex-1 flex overflow-hidden">
        <AuthoritySidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900/60">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
