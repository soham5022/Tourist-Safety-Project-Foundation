import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  Lock, 
  User
} from 'lucide-react';
import type { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('tourist');
  const [username, setUsername] = useState('aarav.sharma');
  const [password, setPassword] = useState('••••••••••••');
  const { switchRole } = useApp();
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'tourist') {
      setUsername('aarav.sharma');
    } else if (role === 'group_lead') {
      setUsername('aarav.lead');
    } else if (role === 'area_officer') {
      setUsername('ananya.singh');
    } else if (role === 'central_admin') {
      setUsername('sysadmin');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    switchRole(selectedRole);
    redirectToDashboard(selectedRole);
  };

  const handleUseDemoAccount = () => {
    switchRole(selectedRole);
    redirectToDashboard(selectedRole);
  };

  const redirectToDashboard = (role: UserRole) => {
    if (role === 'tourist') navigate('/tourist');
    else if (role === 'group_lead') navigate('/group-lead');
    else if (role === 'area_officer') navigate('/officer');
    else if (role === 'central_admin') navigate('/admin');
  };

  const roleLabels: Record<UserRole, { label: string; org: string; account: string }> = {
    tourist: {
      label: 'Tourist (Individual Traveler)',
      org: 'Group NER-1024 • Meghalaya Adventure',
      account: 'Aarav Sharma (ID #T-001)',
    },
    group_lead: {
      label: 'Group Lead (Tour Organizer)',
      org: 'NER-1024 • Meghalaya Adventure (5 Members)',
      account: 'Aarav Sharma (Group Leader)',
    },
    area_officer: {
      label: 'Area Police / Field Safety Officer',
      org: 'Shillong Sector Police Post • Meghalaya Police',
      account: 'Inspector Ananya Singh (Badge #NER-POL-772)',
    },
    central_admin: {
      label: 'Central Administrator (SEOC Regional HQ)',
      org: 'State Emergency Operations Centre • North-East India',
      account: 'System Administrator (SEOC HQ)',
    },
    authority: {
      label: 'General Authority',
      org: 'Tourism Safety Bureau',
      account: 'Officer on Duty',
    },
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-10 px-4 sm:px-6 max-w-md mx-auto">
      {/* Portal Header */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-sm overflow-hidden">
        {/* Institutional Top Bar */}
        <div className="bg-slate-900 text-white p-5 text-center border-b border-slate-800 space-y-1">
          <div className="w-10 h-10 rounded bg-brand-700 mx-auto flex items-center justify-center font-black text-base border border-brand-500/40">
            A
          </div>
          <h1 className="text-base font-bold tracking-tight text-white mt-2">
            ASTRA TOURIST SAFETY SYSTEM
          </h1>
          <p className="text-[11px] text-slate-400 font-mono">
            State Tourism Safety Grid • North-East Operations
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-sm font-bold text-slate-900">Sign In to Safety Grid</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select your assigned operational role to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            {/* Role Dropdown */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                Operational Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => handleRoleSelect(e.target.value as UserRole)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs font-semibold text-slate-900 focus:outline-none focus:border-brand-600 cursor-pointer"
              >
                <option value="tourist">Tourist (Aarav Sharma - T-001)</option>
                <option value="group_lead">Group Lead (Aarav Sharma - NER-1024)</option>
                <option value="area_officer">Area Police Officer (Insp. Ananya Singh - Shillong)</option>
                <option value="central_admin">Central Administrator (SEOC HQ)</option>
              </select>
            </div>

            {/* Selected Account Hint */}
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] space-y-0.5">
              <div className="text-slate-500">Account: <strong className="text-slate-800">{roleLabels[selectedRole]?.account}</strong></div>
              <div className="text-slate-500">Sector: <strong className="text-slate-800">{roleLabels[selectedRole]?.org}</strong></div>
            </div>

            {/* User ID */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                User ID / Identifier
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600 font-mono"
                  placeholder="e.g. aarav.sharma"
                />
                <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                Password / Access Key
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-brand-600 font-mono"
                />
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full py-2.5 bg-brand-700 hover:bg-brand-600 text-white rounded font-bold text-xs transition-colors shadow-xs cursor-pointer mt-2"
            >
              Sign In
            </button>

            {/* Demo Quick Access */}
            <div className="pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={handleUseDemoAccount}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded font-semibold text-xs transition-colors cursor-pointer"
              >
                Use Demo Account ({roleLabels[selectedRole]?.label.split(' ')[0]})
              </button>
            </div>
          </form>
        </div>

        {/* Security Notice Footer */}
        <div className="bg-slate-50 p-3 border-t border-slate-200 text-[10px] text-slate-500 text-center flex items-center justify-center gap-1.5 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
          <span>Official State Tourism & Emergency Coordination Network</span>
        </div>
      </div>
    </div>
  );
};
