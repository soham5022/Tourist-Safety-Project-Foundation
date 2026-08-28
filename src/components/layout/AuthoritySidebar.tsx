import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';
import { 
  ShieldAlert, 
  Map as MapIcon, 
  Users, 
  UserCheck, 
  AlertTriangle, 
  Building2, 
  FileCheck, 
  Radio, 
  Info,
  Layers,
  type LucideIcon
} from 'lucide-react';

interface AuthoritySidebarProps {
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

export const AuthoritySidebar: React.FC<AuthoritySidebarProps> = ({ isOpen, onClose }) => {
  const { alerts, userRole, stats } = useApp();

  const activeAlertCount = alerts.filter(a => a.status === 'active').length;
  const isOfficer = userRole === 'area_officer';

  const officerNavSections: NavSection[] = [
    {
      title: 'AREA FIELD COMMAND',
      items: [
        { name: 'Area Command (Shillong)', href: '/officer', icon: ShieldAlert },
        { 
          name: 'Incident Queue', 
          href: '/alerts', 
          icon: AlertTriangle, 
          badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined,
          badgeColor: 'bg-rose-600 text-white',
          pulse: activeAlertCount > 0
        },
        { name: 'Tactical Radar Map', href: '/authority/map', icon: MapIcon },
        { name: 'Active Tour Groups', href: '/authority/groups', icon: Users, badge: `${stats.activeGroups}` },
        { name: 'Tracked Tourists', href: '/authority/tourists', icon: UserCheck, badge: `${stats.activeTourists}` },
      ],
    },
    {
      title: 'NAVIGATION',
      items: [
        { name: 'System Overview', href: '/overview', icon: Info },
        { name: 'Switch Role / Sign In', href: '/login', icon: Building2 },
      ],
    },
  ];

  const adminNavSections: NavSection[] = [
    {
      title: 'CENTRAL SEOC COMMAND',
      items: [
        { name: 'Central Command', href: '/admin', icon: Radio },
        { name: 'Regional Radar Grid', href: '/authority/map', icon: MapIcon },
        { name: 'Area Police Officers', href: '/admin/officers', icon: Building2, badge: '5 Posts' },
        { name: 'Group Registry', href: '/authority/groups', icon: Users, badge: `${stats.activeGroups}` },
        { name: 'Tourist Registry', href: '/authority/tourists', icon: UserCheck, badge: `${stats.activeTourists}` },
        { 
          name: 'Incident Queue', 
          href: '/alerts', 
          icon: AlertTriangle, 
          badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined,
          badgeColor: 'bg-rose-600 text-white' 
        },
        { name: 'Tamper-Proof Audit', href: '/admin/audit', icon: FileCheck },
        { name: 'Prototype Demo Mode', href: '/admin#demo-controls', icon: Layers },
      ],
    },
    {
      title: 'NAVIGATION',
      items: [
        { name: 'System Overview', href: '/overview', icon: Info },
        { name: 'Switch Role / Sign In', href: '/login', icon: Building2 },
      ],
    },
  ];

  const sections = isOfficer ? officerNavSections : adminNavSections;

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
          <div className="w-6 h-6 rounded bg-rose-700 text-white flex items-center justify-center font-black text-xs">
            A
          </div>
          <div>
            <span className="font-extrabold text-sm text-white tracking-tight">ASTRA COMMAND</span>
            <span className="text-[9px] font-mono text-slate-400 block -mt-0.5">
              {isOfficer ? 'SHILLONG SECTOR POST' : 'SEOC REGIONAL HQ'}
            </span>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <span className="px-2 text-[9px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                {section.title}
              </span>
              <nav className="space-y-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between px-2.5 py-1.5 rounded text-xs font-semibold transition-colors',
                        isActive
                          ? 'bg-slate-800 text-white font-bold border-l-2 border-rose-500 pl-2'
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
          <span>Command Grid: NER-SEOC</span>
          <span className="text-emerald-400 font-bold">● Active</span>
        </div>
      </aside>
    </>
  );
};
