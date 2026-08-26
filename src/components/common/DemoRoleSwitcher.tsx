import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import type { UserRole } from '../../types';

export const DemoRoleSwitcher: React.FC = () => {
  const { userRole, switchRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show on login page if already on role selection
  if (location.pathname === '/login') return null;

  const handleSwitch = (role: UserRole) => {
    switchRole(role);
    if (role === 'tourist') navigate('/tourist');
    else if (role === 'group_lead') navigate('/group-lead');
    else if (role === 'area_officer') navigate('/officer');
    else if (role === 'central_admin') navigate('/admin');
  };

  const ROLES: { id: UserRole; label: string; icon: string; name: string }[] = [
    { id: 'tourist', label: 'Tourist', icon: '👤', name: 'Aarav (T-001)' },
    { id: 'group_lead', label: 'Group Lead', icon: '🧑✈️', name: 'Rohan (GL-001)' },
    { id: 'area_officer', label: 'Area Officer', icon: '🛡️', name: 'Insp. Ananya (Shillong)' },
    { id: 'central_admin', label: 'Central Admin', icon: '👨💼', name: 'Admin (HQ)' },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5">
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl px-3.5 py-2 shadow-2xl flex items-center gap-2 text-white">
        <div className="flex items-center gap-1.5 pr-2 border-r border-slate-700/80 shrink-0">
          <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
          <span className="text-[10px] font-mono font-extrabold uppercase text-slate-300 hidden sm:inline">
            DEMO ROLE:
          </span>
        </div>

        <div className="flex items-center gap-1">
          {ROLES.map((r) => {
            const isActive = userRole === r.id;

            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSwitch(r.id)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-900 scale-105'
                    : 'bg-slate-800/80 hover:bg-slate-750 text-slate-300'
                }`}
                title={`Switch to ${r.label} (${r.name})`}
              >
                <span>{r.icon}</span>
                <span className="hidden md:inline">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
