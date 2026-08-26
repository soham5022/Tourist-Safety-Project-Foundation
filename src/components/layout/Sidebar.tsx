import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';
import { 
  Shield, 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  AlertTriangle, 
  QrCode, 
  Home, 
  Radio, 
  FileText,
  ShieldAlert,
  type LucideIcon
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  badgeColor?: string;
  pulse?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { alerts, isSosActive, currentGroup, isOffline, userRole, currentUser } = useApp();

  const activeAlertCount = alerts.filter(a => a.status === 'active').length;

  const touristNavItems: NavItem[] = [
    { name: 'Dashboard', href: '/tourist', icon: UserCheck },
    { name: 'My Digital ID', href: '/id', icon: QrCode },
    { name: 'My Group', href: '/group', icon: Users, badge: currentGroup.id },
    { name: 'Trip Details', href: '/trip', icon: FileText },
    { 
      name: 'Alerts', 
      href: '/alerts', 
      icon: AlertTriangle, 
      badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined,
      badgeColor: activeAlertCount > 0 ? 'bg-rose-500 text-white' : undefined,
      pulse: isSosActive || activeAlertCount > 0
    },
    { 
      name: 'Emergency SOS', 
      href: '/emergency', 
      icon: ShieldAlert,
      badge: isSosActive ? 'ACTIVE' : undefined,
      badgeColor: 'bg-rose-600 text-white',
      pulse: isSosActive
    },
  ];

  const groupLeadNavItems: NavItem[] = [
    { name: 'Group Control Center', href: '/group-lead', icon: LayoutDashboard },
    { name: 'Group Safety Radar', href: '/group', icon: Users, badge: currentGroup.id },
    { name: 'Trip Itinerary', href: '/trip', icon: FileText },
    { 
      name: 'Group Alerts', 
      href: '/alerts', 
      icon: AlertTriangle, 
      badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined,
      badgeColor: activeAlertCount > 0 ? 'bg-rose-500 text-white' : undefined,
      pulse: isSosActive || activeAlertCount > 0
    },
    { 
      name: 'Emergency SOS', 
      href: '/emergency', 
      icon: ShieldAlert,
      badge: isSosActive ? 'ACTIVE' : undefined,
      badgeColor: 'bg-rose-600 text-white',
      pulse: isSosActive
    },
  ];

  const currentRoleItems = userRole === 'group_lead' ? groupLeadNavItems : touristNavItems;

  const navigationSections: NavSection[] = [
    {
      title: userRole === 'group_lead' ? 'Group Lead Application' : 'Tourist Application',
      items: currentRoleItems,
    },
    {
      title: 'Command Grid / Navigation',
      items: [
        { name: 'Overview / Home', href: '/', icon: Home },
        { name: 'Switch Role / Login', href: '/login', icon: UserCheck },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-200 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand / Logo Header */}
        <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 border border-brand-400/30 flex items-center justify-center text-white shadow-md">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-100 text-sm tracking-tight flex items-center gap-1.5">
                <span>ASTRA</span>
                <span className="text-[9px] font-mono font-bold bg-brand-900/80 text-brand-300 border border-brand-700/50 px-1 py-0.2 rounded">
                  NER
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                {userRole === 'group_lead' ? 'Group Lead Portal' : 'Tourist Safety System'}
              </p>
            </div>
          </div>
        </div>

        {/* User Persona Strip */}
        <div className="mx-3 my-3 p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs">
          <div className="flex items-center justify-between text-slate-400 text-[10px] font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1 text-sky-400 font-bold">
              {userRole === 'group_lead' ? '🧑✈️ Group Lead' : '👤 Tourist'}
            </span>
            <span className="text-emerald-400 font-mono font-bold">Group: {currentGroup.id}</span>
          </div>
          <p className="text-[11px] text-slate-200 mt-1 font-bold truncate">
            {currentUser.name} ({currentUser.id})
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 px-3 py-2 space-y-5 overflow-y-auto">
          {navigationSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {section.title}
              </p>
              <div className="space-y-0.5 mt-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group',
                          isActive
                            ? 'bg-brand-600 text-white font-semibold shadow-xs'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className={cn(
                                'w-4 h-4 transition-colors',
                                isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                              )}
                            />
                            <span>{item.name}</span>
                          </div>

                          {item.badge && (
                            <span
                              className={cn(
                                'text-[10px] font-bold px-1.5 py-0.5 rounded-full font-mono',
                                item.badgeColor || (isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'),
                                item.pulse && 'animate-pulse'
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Quick SOS Trigger in Sidebar */}
          <div className="pt-2 px-1">
            <NavLink
              to="/emergency"
              onClick={onClose}
              className="w-full py-2.5 px-3 bg-rose-600/90 hover:bg-rose-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>EMERGENCY SOS</span>
            </NavLink>
          </div>
        </div>

        {/* Active Node Telemetry Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/60">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="font-medium text-slate-300">
                {isOffline ? 'Offline Mesh Hub' : 'BLE Mesh Hub'}
              </span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/60">
              Ch-04 OK
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>Group Score: {currentGroup.safetyScore}%</span>
            <span>Status: {currentGroup.status.toUpperCase()}</span>
          </div>
        </div>
      </aside>
    </>
  );
};
