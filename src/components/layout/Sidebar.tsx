import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';
import { 
  UserCheck, 
  Users, 
  AlertTriangle, 
  QrCode, 
  FileText, 
  ShieldAlert, 
  Compass, 
  Building2,
  Info,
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
  const { alerts, isSosActive, currentGroup, userRole } = useApp();

  const activeAlertCount = alerts.filter(a => a.status === 'active').length;

  const touristNavItems: NavItem[] = [
    { name: 'Dashboard', href: '/tourist', icon: UserCheck },
    { name: 'Digital ID Pass', href: '/id', icon: QrCode },
    { name: 'My Group', href: '/group', icon: Users, badge: currentGroup.id },
    { name: 'Trip Itinerary', href: '/trip', icon: FileText },
    { 
      name: 'Alerts Queue', 
      href: '/alerts', 
      icon: AlertTriangle, 
      badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined,
      badgeColor: activeAlertCount > 0 ? 'bg-rose-600 text-white' : undefined,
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
    { name: 'Group Control', href: '/group-lead', icon: Compass },
    { name: 'Group Map & Roster', href: '/group', icon: Users, badge: currentGroup.id },
    { name: 'Digital IDs', href: '/group-lead/ids', icon: QrCode, badge: '5 IDs' },
    { name: 'Trip Details', href: '/trip', icon: FileText },
    { 
      name: 'Group Alerts', 
      href: '/alerts', 
      icon: AlertTriangle, 
      badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined,
      badgeColor: activeAlertCount > 0 ? 'bg-rose-600 text-white' : undefined,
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
      title: userRole === 'group_lead' ? 'GROUP LEAD' : 'TOURIST APPLICATION',
      items: currentRoleItems,
    },
    {
      title: 'SYSTEM NAVIGATION',
      items: [
        { name: 'System Overview', href: '/overview', icon: Info },
        { name: 'Sign In / Switch Role', href: '/login', icon: Building2 },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/70 lg:hidden"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-50 w-60 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col transition-transform duration-200 ease-in-out lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Header */}
        <div className="h-14 px-4 flex items-center gap-2.5 border-b border-slate-800 bg-slate-950/60">
          <div className="w-6 h-6 rounded bg-brand-700 text-white flex items-center justify-center font-black text-xs">
            A
          </div>
          <div>
            <span className="font-extrabold text-sm text-white tracking-tight">ASTRA SAFETY</span>
            <span className="text-[9px] font-mono text-slate-400 block -mt-0.5">NORTH-EAST REGION</span>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
          {navigationSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <span className="px-2 text-[9px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                {section.title}
              </span>
              <nav className="space-y-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between px-2.5 py-1.5 rounded text-xs font-semibold transition-colors',
                        isActive
                          ? 'bg-slate-800 text-white font-bold border-l-2 border-brand-500 pl-2'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      )
                    }
                  >
                    <div className="flex items-center gap-2 truncate">
                      <item.icon className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={cn(
                          'font-mono text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0',
                          item.badgeColor || 'bg-slate-800 text-slate-300 border border-slate-700',
                          item.pulse && 'animate-pulse'
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Footer State Strip */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/40 text-[10px] text-slate-400 font-mono flex items-center justify-between">
          <span>Active Grid: NER-01</span>
          <span className="text-emerald-400 font-bold">● Operational</span>
        </div>
      </aside>
    </>
  );
};
