import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { useApp } from '../../context/AppContext';
import { AlertOctagon, WifiOff, X } from 'lucide-react';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isOffline, isSosActive, dismissSOS } = useApp();

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Reusable Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Layout Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Global Emergency Banner if SOS is Active */}
        {isSosActive && (
          <div className="bg-rose-600 text-white px-4 py-2.5 text-xs font-semibold flex items-center justify-between shadow-md animate-pulse">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 shrink-0" />
              <span>
                CRITICAL ALERT: Emergency SOS Beacon is currently broadcasting. First responders & group members notified.
              </span>
            </div>
            <button
              onClick={dismissSOS}
              className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded text-xs transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>Cancel Alert</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Global Offline Mode Indicator Banner (when offline simulation is active) */}
        {isOffline && (
          <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-xs font-bold flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <WifiOff className="w-3.5 h-3.5 shrink-0" />
              <span>OFFLINE MESH SIMULATION ACTIVE — All safety telemetry buffered in local storage mesh.</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded font-mono">
              Offline-First Mode
            </span>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
            <span>
              SIH 2026 Prototype • Problem Statement SIH26002: Smart Tourist Safety Monitoring & Incident Response System
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              North-East Region (NER) Safety Grid v0.1
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
