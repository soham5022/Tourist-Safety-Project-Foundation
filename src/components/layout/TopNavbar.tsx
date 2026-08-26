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
  CheckCircle2,
  Users,
  Building2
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
    dismissSOS 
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

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200/90 px-4 sm:px-6 flex items-center justify-between shadow-xs">
      {/* Left side: Hamburger & Title context */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-semibold text-slate-800">State Tourism Safety Grid</span>
          <span className="text-slate-300">•</span>
          <span>NER Operations Cell</span>
        </div>
      </div>

      {/* Center/Right controls: Offline Switcher, SOS Quick Button, Notifications, Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Offline Indicator & Toggle */}
        <OfflineIndicator showToggle={true} compact={true} />

        {/* SOS Emergency Button */}
        <button
          onClick={handleSosClick}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer ${
            isSosActive
              ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse ring-2 ring-rose-400'
              : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 hover:border-rose-300'
          }`}
          title={isSosActive ? 'Click to Cancel Active SOS' : 'Click to Trigger Emergency SOS'}
        >
          <ShieldAlert className="w-4 h-4 text-rose-600" />
          <span className="hidden sm:inline">{isSosActive ? 'SOS ACTIVE (CANCEL)' : 'QUICK SOS'}</span>
          <span className="sm:hidden">{isSosActive ? 'SOS!' : 'SOS'}</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200/80 transition-colors cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-xs animate-pulse">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-elevated border border-slate-200 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-semibold text-xs text-slate-900 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-slate-500" />
                  Live Incident Notifications ({unreadAlerts.length})
                </span>
                <Link
                  to="/alerts"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-brand-600 hover:underline font-medium"
                >
                  View All
                </Link>
              </div>

              <div className="mt-2 space-y-2 max-h-72 overflow-y-auto">
                {unreadAlerts.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">No active incidents</p>
                ) : (
                  unreadAlerts.slice(0, 3).map((alert) => (
                    <div
                      key={alert.id}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800 uppercase text-[10px] text-rose-600">
                          {alert.type}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-slate-700 line-clamp-2">{alert.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Role Selector */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 p-1.5 pl-2 rounded-lg hover:bg-slate-100 border border-slate-200/80 transition-colors cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-brand-700 text-white flex items-center justify-center text-xs font-bold shadow-xs">
              {currentUser.role === 'tourist' ? 'AS' : currentUser.role === 'group_lead' ? 'RM' : currentUser.role === 'area_officer' ? 'POL' : 'ADM'}
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-800 line-clamp-1">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-slate-500 capitalize">
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-elevated border border-slate-200 p-2 z-50 text-xs animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="font-bold text-slate-900 truncate">
                  {currentUser.name}
                </p>
                <p className="text-slate-500 text-[11px] font-mono">
                  {currentUser.id} • {currentUser.assignedArea || currentUser.groupId || 'NER Grid'}
                </p>
              </div>

              <div className="py-1">
                <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Switch Demo Role
                </p>
                
                <button
                  onClick={() => handleRoleChange('tourist')}
                  className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                    userRole === 'tourist' ? 'bg-brand-50 text-brand-700 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    <span>Tourist (Aarav)</span>
                  </div>
                  {userRole === 'tourist' && <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />}
                </button>

                <button
                  onClick={() => handleRoleChange('group_lead')}
                  className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                    userRole === 'group_lead' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5" />
                    <span>Group Lead (Rohan)</span>
                  </div>
                  {userRole === 'group_lead' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </button>

                <button
                  onClick={() => handleRoleChange('area_officer')}
                  className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                    userRole === 'area_officer' ? 'bg-rose-50 text-rose-700 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Area Officer (Shillong)</span>
                  </div>
                  {userRole === 'area_officer' && <CheckCircle2 className="w-3.5 h-3.5 text-rose-600" />}
                </button>

                <button
                  onClick={() => handleRoleChange('central_admin')}
                  className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                    userRole === 'central_admin' ? 'bg-slate-100 text-slate-900 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Central Admin (SEOC)</span>
                  </div>
                  {userRole === 'central_admin' && <CheckCircle2 className="w-3.5 h-3.5 text-slate-900" />}
                </button>
              </div>

              <div className="pt-1 border-t border-slate-100">
                <Link
                  to="/login"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
                >
                  <LogOut className="w-4 h-4 text-slate-400" />
                  <span>Switch User / Login Screen</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
