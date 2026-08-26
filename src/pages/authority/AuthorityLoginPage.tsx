import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  ShieldAlert, 
  Lock, 
  User, 
  ArrowRight, 
  Radio, 
  ShieldCheck 
} from 'lucide-react';

export const AuthorityLoginPage: React.FC = () => {
  const [badgeId, setBadgeId] = useState('NER-POL-772');
  const [password, setPassword] = useState('••••••••••••');
  const { switchRole } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    switchRole('area_officer');
    navigate('/officer');
  };

  const handleDemoOfficerLogin = () => {
    switchRole('area_officer');
    navigate('/officer');
  };

  const handleDemoAdminLogin = () => {
    switchRole('central_admin');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-600/20 text-rose-500 border border-rose-500/30 mb-2 shadow-lg shadow-rose-950/50">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-rose-400 block">
            SMART TOURIST SAFETY
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Authority Command Center
          </h1>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            State Emergency Operations Centre (SEOC) & Tourism Police Command Console
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">Officer Badge / Username</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={badgeId}
                  onChange={(e) => setBadgeId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                  placeholder="e.g. NER-POL-772"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">Security Key / PIN</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500 focus:ring-1 focus:ring-rose-500 font-mono"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-rose-900/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Authenticate Officer Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-800 w-full" />
            <span className="bg-slate-900 px-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
              Prototype Quick Access
            </span>
          </div>

          {/* Demo Authority Login Action Buttons */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleDemoOfficerLogin}
              className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-750 text-slate-100 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-rose-400" />
              <span>Demo Area Officer (Insp. Ananya - Shillong)</span>
            </button>

            <button
              type="button"
              onClick={handleDemoAdminLogin}
              className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-750 text-slate-100 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-brand-400" />
              <span>Demo Central Admin (SEOC Regional HQ)</span>
            </button>
          </div>
        </div>

        {/* Bottom Switch Link */}
        <div className="text-center pt-2">
          <Link
            to="/tourist"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <Radio className="w-3.5 h-3.5 text-brand-400" />
            <span>Looking for Tourist Client? Open Tourist App →</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
