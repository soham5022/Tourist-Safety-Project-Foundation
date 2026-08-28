import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { OfflineIndicator } from '../common/OfflineIndicator';
import { 
  Menu, 
  Bell, 
  ShieldAlert, 
  User, 
  Shield, 
  LogOut, 
  ChevronDown, 
  AlertCircle,
  Building2,
  Users
} from 'lucide-react';
import type { UserRole } from '../../types';

interface TopNavbarProps {
  onToggleSidebar: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onToggleSidebar }) => {
  const { 
    currentUser,
    userRole, 
    switchRole, 
    alerts, 
    isSosActive, 
    triggerSOS, 
    dismissSOS,
    currentGroup
  } = useApp();
  
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const unreadAlerts = alerts.filter(a => a.status === 'active');

  const handleSosClick = () => {
    if (isSosActive) {
      dismissSOS();
    } else {
      triggerSOS('EMERGENCY SOS: Help requested by tourist immediately!');
      navigate('/alerts');
    }
  };

  const handleRoleChange = (role: UserRole) => {
    switchRole(role);
    setShowProfileMenu(false);
    if (role === 'tourist') navigate('/tourist');
    else if (role === 'group_lead') navigate('/group-lead');
    else if (role === 'area_officer') navigate('/officer');
    else if (role === 'central_admin') navigate('/admin');
  };

  const roleLabelMap: Record<UserRole, { title: string; badge: string }> = {
    tourist: { title: 'Tourist Portal', badge: 'TOURIST' },
    group_lead: { title: 'Group Lead Console', badge: 'GROUP LEAD' },
    area_officer: { title: 'Area Police Command', badge: 'AREA OFFICER' },
    central_admin: { title: 'Central SEOC Command', badge: 'ADMIN' },
    authority: { title: 'Authority Command', badge: 'AUTHORITY' },
  };

  const currentRoleInfo = roleLabelMap[userRole] || { title: 'Safety Portal', badge: 'USER' };

  return (
    <header className="sticky top-0 z-30 h-14 bg-slate-900 border-b border-slate-800 px-3 sm:px-5 flex items-center justify-between text-slate-100 shadow-sm">
      {/* Left side: Hamburger & Institutional Brand Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded-md text-slate-300 hover:bg-slate-800 lg:hidden cursor-pointer"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-brand-700 text-white flex items-center justify-center font-black text-xs tracking-wider border border-brand-500/40">
            A
          </div>
          <div>
            <div className="flex items-center gap-1.5 leading-tight">
              <span className="font-extrabold text-sm tracking-tight text-white">ASTRA</span>
              <span className="text-slate-500 font-normal text-xs">|</span>
              <span className="text-xs font-semibold text-slate-300">{currentRoleInfo.title}</span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
              State Tourism Safety Grid • NER Operations Cell
            </p>
          </div>
        </div>
      </div>

      {/* Right controls: Network State, Emergency Button, Alerts, Active User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Offline Indicator & Toggle */}
        <OfflineIndicator showToggle={true} compact={true} />

        {/* Emergency SOS Button */}
        <button
          type="button"
          onClick={handleSosClick}
          className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            isSosActive
              ? 'bg-rose-600 text-white animate-pulse'
              : 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
          }`}
          title={isSosActive ? 'Click to Cancel Active SOS' : 'Click to Trigger Emergency SOS'}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>{isSosActive ? 'SOS ACTIVE (CANCEL)' : 'EMERGENCY SOS'}</span>
        </button>

        {/* Live Alerts Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="relative p-1.5 rounded text-slate-300 hover:bg-slate-800 border border-slate-700 transition-colors cursor-pointer"
            aria-label="View incidents"
          >
            <Bell className="w-4 h-4" />
            {unreadAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-3 z-50 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-xs text-white flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
                  Live Incident Queue ({unreadAlerts.length})
                </span>
                <Link
                  to="/alerts"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-brand-400 hover:underline font-semibold"
                >
                  View All
                </Link>
              </div>

              <div className="mt-2 space-y-1.5 max-h-72 overflow-y-auto">
                {unreadAlerts.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No active incidents in queue</p>
                ) : (
                  unreadAlerts.slice(0, 4).map((alert) => (
                    <div
                      key={alert.id}
                      className="p-2.5 rounded bg-slate-800/80 border border-slate-700/80 text-xs space-y-1 hover:border-slate-600 transition-colors cursor-pointer"
                      onClick={() => {
                        setShowNotifications(false);
                        navigate('/alerts');
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold uppercase ${
                          alert.severity === 'danger' ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-amber-950 text-amber-300 border border-amber-800'
                        }`}>
                          {alert.type.replace(/_/g, ' ')}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-slate-200 text-[11px] font-medium line-clamp-1">{alert.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Identity & Role Switcher */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 p-1.5 rounded hover:bg-slate-800 border border-slate-700 transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded bg-slate-700 text-slate-200 flex items-center justify-center font-bold text-xs">
              <User className="w-3.5 h-3.5" />
            </div>
            <div className="text-left hidden md:block leading-tight">
              <div className="font-bold text-xs text-white truncate max-w-[120px]">{currentUser.name}</div>
              <div className="text-[9px] font-mono text-slate-400">{currentRoleInfo.badge}</div>
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-2 z-50 animate-in fade-in">
              <div className="p-2 border-b border-slate-800 mb-1.5">
                <div className="font-bold text-xs text-white">{currentUser.name}</div>
                <div className="text-[10px] font-mono text-slate-400">ID: {currentUser.id} • Group: {currentGroup.id}</div>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 px-2 block">
                  Switch Operational Role:
                </span>
                
                <button
                  type="button"
                  onClick={() => handleRoleChange('tourist')}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between ${
                    userRole === 'tourist' ? 'bg-brand-900 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Tourist (Aarav Sharma)</span>
                  </span>
                  {userRole === 'tourist' && <span className="text-[9px] bg-brand-700 px-1 rounded">Active</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleChange('group_lead')}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between ${
                    userRole === 'group_lead' ? 'bg-brand-900 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>Group Lead (NER-1024)</span>
                  </span>
                  {userRole === 'group_lead' && <span className="text-[9px] bg-brand-700 px-1 rounded">Active</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleChange('area_officer')}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between ${
                    userRole === 'area_officer' ? 'bg-brand-900 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Area Police (Shillong)</span>
                  </span>
                  {userRole === 'area_officer' && <span className="text-[9px] bg-brand-700 px-1 rounded">Active</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleChange('central_admin')}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between ${
                    userRole === 'central_admin' ? 'bg-brand-900 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Central Admin (SEOC)</span>
                  </span>
                  {userRole === 'central_admin' && <span className="text-[9px] bg-brand-700 px-1 rounded">Active</span>}
                </button>
              </div>

              <div className="pt-1.5 mt-1.5 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate('/login');
                  }}
                  className="w-full text-left px-2 py-1.5 rounded text-xs text-rose-400 hover:bg-rose-950/50 flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out / Return to Portal</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
