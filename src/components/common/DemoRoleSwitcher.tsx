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

  const ROLES: { id: UserRole; label: string; name: string }[] = [
    { id: 'tourist', label: 'Tourist', name: 'Aarav (T-001)' },
    { id: 'group_lead', label: 'Group Lead', name: 'Aarav (NER-1024)' },
    { id: 'area_officer', label: 'Area Police', name: 'Insp. Ananya (Shillong)' },
    { id: 'central_admin', label: 'Central Admin', name: 'SEOC HQ' },
  ];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-md px-3 py-1.5 shadow-lg flex items-center gap-2 text-white text-xs">
        <div className="flex items-center gap-1.5 pr-2 border-r border-slate-700 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 hidden sm:inline">
            ROLE:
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
                className={`px-2 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-brand-700 text-white font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
                title={`Switch view to ${r.label} (${r.name})`}
              >
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
