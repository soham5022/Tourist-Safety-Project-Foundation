import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  User, 
  Info,
  CheckCircle2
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
      setUsername('rohan.mehta');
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

  const handleDemoLogin = (role: UserRole) => {
    switchRole(role);
    redirectToDashboard(role);
  };

  const redirectToDashboard = (role: UserRole) => {
    if (role === 'tourist') navigate('/tourist');
    else if (role === 'group_lead') navigate('/group-lead');
    else if (role === 'area_officer') navigate('/officer');
    else if (role === 'central_admin') navigate('/admin');
  };

  const ROLES_INFO = [
    {
      id: 'tourist' as UserRole,
      title: 'Tourist',
      icon: '👤',
      color: 'border-brand-500 bg-brand-50/50',
      badge: 'Personal Safety',
      demoName: 'Aarav Sharma',
      demoId: 'T-001 (NER-1024)',
      desc: 'View personal digital ID, receive geo-fence alerts, check group relative status, and trigger offline SOS.',
      path: '/tourist',
    },
    {
      id: 'group_lead' as UserRole,
      title: 'Group Lead',
      icon: '🧑✈️',
      color: 'border-emerald-500 bg-emerald-50/50',
      badge: 'Group Control',
      demoName: 'Rohan Mehta',
      demoId: 'GL-001 (NER-1024)',
      desc: 'Monitor all group members, receive separation alerts, trigger group emergency, and manage itineraries.',
      path: '/group-lead',
    },
    {
      id: 'area_officer' as UserRole,
      title: 'Area Police / Officer',
      icon: '🛡️',
      color: 'border-rose-500 bg-rose-50/50',
      badge: 'Shillong Sector',
      demoName: 'Inspector Ananya Singh',
      demoId: 'OFF-001 (#NER-POL-772)',
      desc: 'Tactical responder for assigned area. Live tactical map, priority incidents, and 4-stage dispatch resolution.',
      path: '/officer',
    },
    {
      id: 'central_admin' as UserRole,
      title: 'Central Admin',
      icon: '👨💼',
      color: 'border-slate-800 bg-slate-900 text-white',
      badge: 'Regional Command',
      demoName: 'System Administrator',
      demoId: 'ADM-001 (SEOC HQ)',
      desc: 'Regional oversight across all North-East sectors, area officers monitoring, and SHA-256 tamper audit logs.',
      path: '/admin',
    },
  ];

  return (
    <div className="min-h-[85vh] flex flex-col justify-center py-8 px-4 sm:px-6 max-w-4xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-brand-600" />
          <span>Multi-Role Incident Response Ecosystem</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          SMART TOURIST SAFETY
        </h1>
        <p className="text-sm sm:text-base text-slate-600 font-medium max-w-md mx-auto">
          "Secure travel. Connected response."
        </p>
      </div>

      {/* Role Selection Grid (Task 2 & 3 Requirements) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
            SELECT YOUR ROLE TO ENTER DEMO:
          </h2>
          <span className="text-[11px] text-brand-600 font-semibold">1-Click Prototype Authentication</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ROLES_INFO.map((r) => {
            const isSelected = selectedRole === r.id;

            return (
              <div
                key={r.id}
                onClick={() => handleRoleSelect(r.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-3 relative ${
                  isSelected
                    ? 'border-brand-600 bg-white shadow-md ring-2 ring-brand-500/20 scale-[1.02]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-subtle'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{r.icon}</span>
                    <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {r.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                      <span>{r.title}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />}
                    </h3>
                    <span className="text-[11px] font-bold text-brand-600 block mt-0.5">
                      {r.demoName}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 block">
                      {r.demoId}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-snug">
                    {r.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDemoLogin(r.id);
                  }}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-extrabold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-brand-600 hover:bg-brand-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>Demo {r.title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Role Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-subtle max-w-lg mx-auto w-full space-y-5">
        <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900">
              Sign In as {ROLES_INFO.find(r => r.id === selectedRole)?.title}
            </h3>
            <p className="text-xs text-slate-500">
              Persona: <strong>{ROLES_INFO.find(r => r.id === selectedRole)?.demoName}</strong>
            </p>
          </div>
          <span className="text-xl">{ROLES_INFO.find(r => r.id === selectedRole)?.icon}</span>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 block">Username / ID</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:outline-hidden focus:border-brand-500"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 block">Password / Security Key</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:outline-hidden focus:border-brand-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-extrabold rounded-xl text-xs transition-all shadow-md shadow-brand-900/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>AUTHENTICATE & ENTER DASHBOARD</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 text-[11px] text-slate-500">
          <Info className="w-4 h-4 text-brand-600 shrink-0" />
          <span>Demo authentication pre-filled for college faculty presentation.</span>
        </div>
      </div>
    </div>
  );
};
