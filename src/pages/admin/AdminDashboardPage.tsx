import React from 'react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/common/SafetyMap';
import { GuardianSimulationBar } from '../../components/common/GuardianSimulationBar';
import { 
  ShieldAlert, 
  Building2, 
  FileCheck, 
  Radio, 
  AlertTriangle 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboardPage: React.FC = () => {
  const { 
    tourists, 
    alerts, 
    officers, 
    sectors, 
    groupGuardianIncident,
    currentGroup
  } = useApp();
  
  const activeAlerts = alerts.filter(a => a.status === 'active');
  const connectivityIncidents = alerts.filter(a => a.type === 'offline_timeout' || a.type === 'group_connectivity_loss' || a.type === 'group_connectivity_sos' || a.type === 'member_separated');
  const sosIncidents = alerts.filter(a => a.type === 'sos' || a.type === 'panic_offline' || a.type === 'group_emergency' || a.type === 'group_connectivity_sos');

  const isLossActive = groupGuardianIncident && groupGuardianIncident.status === 'MONITORING';
  const isSosEscalated = groupGuardianIncident && groupGuardianIncident.status === 'ESCALATED_SOS';

  const leadMember = tourists.find(t => t.id === currentGroup.leaderId || t.role === 'GROUP_LEAD') || tourists[0];
  const leadLocation = leadMember.lastSynchronizedLocation || leadMember.lastKnownLocation;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Admin Top Header Card */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base text-slate-900 tracking-tight">
              CENTRAL TOURIST SAFETY COMMAND
            </h1>
            <span className="text-slate-400">|</span>
            <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 border border-slate-300 px-2 py-0.5 rounded">
              SEOC REGIONAL HQ
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Region: <strong>North-East India</strong> • Multi-Sector Tourist Safety Grid (Meghalaya, Assam, Arunachal)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/audit"
            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <FileCheck className="w-3.5 h-3.5 text-slate-600" />
            <span>Audit Hash Chain</span>
          </Link>
          <Link
            to="/admin/officers"
            className="px-2.5 py-1.5 bg-brand-700 hover:bg-brand-600 text-white rounded text-xs font-bold transition-colors flex items-center gap-1 shadow-xs"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Area Officers ({officers.length})</span>
          </Link>
        </div>
      </div>

      {/* 5 Summary Regional KPI Statistics (Requirement 23) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        {/* 1. Active Groups */}
        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">ACTIVE GROUPS</span>
          <div className="text-2xl font-bold font-mono text-slate-900">12</div>
          <span className="text-[10px] text-slate-500">Across 4 sectors</span>
        </div>

        {/* 2. Registered Tourists */}
        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">REGISTERED TOURISTS</span>
          <div className="text-2xl font-bold font-mono text-slate-900">58</div>
          <span className="text-[10px] text-slate-500">10s heartbeat</span>
        </div>

        {/* 3. Active Incidents */}
        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-rose-700 block">ACTIVE INCIDENTS</span>
          <div className="text-2xl font-bold font-mono text-rose-700">{activeAlerts.length}</div>
          <span className="text-[10px] text-slate-500">Sector queues</span>
        </div>

        {/* 4. Connectivity Incidents */}
        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-amber-700 block">CONNECTIVITY INCIDENTS</span>
          <div className="text-2xl font-bold font-mono text-amber-700">{connectivityIncidents.length}</div>
          <span className="text-[10px] text-slate-500">Mesh & timeout alerts</span>
        </div>

        {/* 5. SOS Incidents */}
        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-rose-700 block">SOS INCIDENTS</span>
          <div className="text-2xl font-bold font-mono text-rose-700">{sosIncidents.length}</div>
          <span className="text-[10px] text-slate-500">Panic signals</span>
        </div>
      </div>

      {/* GROUP GUARDIAN CONNECTIVITY MONITOR */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-brand-700" />
            <h3 className="font-bold text-sm text-slate-900">GROUP GUARDIAN CONNECTIVITY MONITOR</h3>
          </div>
          <span className="font-mono text-[11px] text-slate-500">12 Active Groups Grid Telemetry</span>
        </div>

        {/* 4 Connectivity State Boxes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">NOMINAL (ALL ONLINE)</span>
            <div className="text-xl font-bold font-mono text-emerald-700">
              {isLossActive || isSosEscalated ? '11 Groups' : '12 Groups'}
            </div>
            <span className="text-[10px] text-slate-500">10s heartbeat OK</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">PARTIAL LOSS (1-4 OFFLINE)</span>
            <div className="text-xl font-bold font-mono text-amber-700">
              {groupGuardianIncident?.status === 'PARTIALLY_RESTORED' ? '1 Group' : '0 Groups'}
            </div>
            <span className="text-[10px] text-slate-500">Mesh relay active</span>
          </div>

          <div className={`p-3 border rounded space-y-1 ${
            isLossActive ? 'bg-rose-50 border-rose-300' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">TOTAL LOSS (5/5 OFFLINE)</span>
            <div className={`text-xl font-bold font-mono ${isLossActive ? 'text-rose-700' : 'text-slate-700'}`}>
              {isLossActive ? '1 Group (NER-1024)' : '0 Groups'}
            </div>
            <span className="text-[10px] text-slate-500">10-min recovery window</span>
          </div>

          <div className={`p-3 border rounded space-y-1 ${
            isSosEscalated ? 'bg-rose-100 border-rose-400' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">ESCALATED AUTO SOS</span>
            <div className={`text-xl font-bold font-mono ${isSosEscalated ? 'text-rose-700' : 'text-slate-700'}`}>
              {isSosEscalated ? '1 Group (NER-1024)' : '0 Groups'}
            </div>
            <span className="text-[10px] text-slate-500">Incident routed</span>
          </div>
        </div>

        {/* Group Guardian Incident Status Bar */}
        {groupGuardianIncident && (
          <div className="p-3.5 bg-slate-50 border border-slate-300 rounded text-xs space-y-2">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                GROUP CONNECTIVITY LOSS: GROUP {groupGuardianIncident.groupId}
              </span>
              <span className="font-mono text-[10px] font-bold text-rose-800 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                STATUS: {groupGuardianIncident.status}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div>
                <span className="text-slate-500 block">Travelers Affected:</span>
                <strong className="text-slate-900">5 / 5 Members Offline</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Last Sync Fix:</span>
                <strong className="font-mono text-slate-900">{leadLocation.latitude.toFixed(6)}, {leadLocation.longitude.toFixed(6)}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Nearest Help Desk:</span>
                <strong className="text-slate-900">{groupGuardianIncident.nearestResponseCenter?.name}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Recovery Window:</span>
                <strong className="font-mono text-amber-800">{formatTimer(groupGuardianIncident.remainingSeconds)} remaining</strong>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Regional Safety Grid Map (Dominant Centerpiece) */}
      <div className="bg-white border border-slate-300 rounded overflow-hidden shadow-xs">
        <SafetyMap
          tourists={tourists}
          height="h-96 sm:h-[440px]"
        />
      </div>

      {/* AREA STATUS TABLE (Requirement 23) */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-700" />
            <h3 className="font-bold text-sm text-slate-900">AREA STATUS OVERVIEW</h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">SEOC Regional Sector Grid</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-mono uppercase font-bold text-slate-600">
                <th className="py-2 px-3">Sector Area</th>
                <th className="py-2 px-3">Region / State</th>
                <th className="py-2 px-3">Active Groups</th>
                <th className="py-2 px-3">Tracked Tourists</th>
                <th className="py-2 px-3">Assigned Command Officer</th>
                <th className="py-2 px-3">Telemetry Health</th>
                <th className="py-2 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sectors.map((sec) => (
                <tr key={sec.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-3 font-bold text-slate-900">
                    {sec.name}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600">
                    {sec.region}
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-slate-900">
                    {sec.activeGroups}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-700">
                    {sec.activeTourists}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">
                    {sec.assignedOfficerName}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-emerald-700 font-semibold">
                    10s Heartbeat OK
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                      sec.status === 'safe'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : sec.status === 'caution'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}>
                      {sec.status === 'safe' ? 'NORMAL' : sec.status === 'caution' ? 'CAUTION' : 'CRITICAL'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PROTOTYPE DEMONSTRATION CONTROLS (Demo Mode - Isolated for Evaluators) */}
      <div id="demo-controls" className="bg-slate-900 border border-slate-800 rounded p-4 text-white space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="font-bold text-xs text-amber-400 font-mono flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            ⚠️ PROTOTYPE DEMONSTRATION CONTROLS (Central Admin & Evaluators Only)
          </span>
          <span className="text-[10px] text-slate-400 font-mono">SIH Demonstration Harness</span>
        </div>
        <GuardianSimulationBar />
      </div>
    </div>
  );
};
