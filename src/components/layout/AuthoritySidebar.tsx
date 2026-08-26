import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { 
  ShieldAlert, 
  Map as MapIcon, 
  Users, 
  UserCheck, 
  AlertOctagon, 
  Clock, 
  LogOut, 
  X, 
  Lock,
  Building2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AuthoritySidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthoritySidebar: React.FC<AuthoritySidebarProps> = ({
  isOpen,
  onClose,
}) => {
  const { alerts, userRole, currentUser } = useApp();
  const activeAlertsCount = alerts.filter(a => a.status === 'active').length;

  const isOfficer = userRole === 'area_officer';
  const isAdmin = userRole === 'central_admin';

  const officerNavItems = [
    { to: '/officer', icon: ShieldAlert, label: 'Area Command (Shillong)' },
    { to: '/authority/map', icon: MapIcon, label: 'Area Tactical Map' },
    { to: '/authority/alerts', icon: AlertOctagon, label: 'Priority Alerts', badge: activeAlertsCount > 0 ? activeAlertsCount : undefined },
    { to: '/authority/groups', icon: Users, label: 'Nearby Groups' },
    { to: '/authority/tourists', icon: UserCheck, label: 'Nearby Tourists' },
    { to: '/authority/incidents', icon: Clock, label: 'Incident Timeline' },
  ];

  const adminNavItems = [
    { to: '/admin', icon: ShieldAlert, label: 'Central Command HQ' },
    { to: '/authority/map', icon: MapIcon, label: 'Regional Map Grid' },
    { to: '/admin/officers', icon: Building2, label: 'Area Officers' },
    { to: '/authority/groups', icon: Users, label: 'Regional Groups' },
    { to: '/authority/tourists', icon: UserCheck, label: 'Tourist Registry' },
    { to: '/authority/alerts', icon: AlertOctagon, label: 'Priority Alerts', badge: activeAlertsCount > 0 ? activeAlertsCount : undefined },
    { to: '/authority/incidents', icon: Clock, label: 'Incident Timeline' },
    { to: '/admin/audit', icon: Lock, label: 'Audit Hash Chain' },
  ];

  const defaultNavItems = [
    { to: '/authority', icon: ShieldAlert, label: 'Command Center' },
    { to: '/authority/map', icon: MapIcon, label: 'Live Tourist Map' },
    { to: '/authority/groups', icon: Users, label: 'Group Monitoring' },
    { to: '/authority/tourists', icon: UserCheck, label: 'Tourist Directory' },
    { to: '/authority/alerts', icon: AlertOctagon, label: 'Priority Alerts', badge: activeAlertsCount > 0 ? activeAlertsCount : undefined },
    { to: '/authority/incidents', icon: Clock, label: 'Incident Timeline' },
    { to: '/authority/audit', icon: Lock, label: 'Audit Hash Chain' },
  ];

  const currentNavItems = isOfficer ? officerNavItems : isAdmin ? adminNavItems : defaultNavItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden animate-in fade-in"
        />
      )}

      {/* Authority Sidebar */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-100 flex flex-col transition-transform duration-300 ease-in-out border-r border-slate-800 shadow-xl lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header / Logo */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <Link to={isAdmin ? '/admin' : isOfficer ? '/officer' : '/authority'} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-md shadow-rose-900/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-tight text-white block">
                {isAdmin ? 'CENTRAL SEOC' : 'AREA POLICE'}
              </span>
              <span className="text-[10px] text-slate-400 font-mono block">
                {isAdmin ? 'NORTH-EAST HQ GRID' : 'SHILLONG SECTOR'}
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dispatcher Station Info */}
        <div className="px-4 py-3 bg-slate-850 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-200 truncate">
              {currentUser.name}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
            {currentUser.badgeNumber || '#NER-POL-772'} • {currentUser.assignedArea || 'Shillong Sector'}
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {currentNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/authority' || item.to === '/officer' || item.to === '/admin'}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all',
                  isActive
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                )
              }
            >
              <div className="flex items-center gap-2.5">
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white animate-pulse">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Switch to Tourist Mode Button */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          <Link
            to="/login"
            className="w-full py-2 px-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-rose-400 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Role / Sign Out</span>
          </Link>
        </div>
      </aside>
    </>
  );
};
