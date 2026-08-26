import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { AuthorityLayout } from './components/layout/AuthorityLayout';
import { DemoRoleSwitcher } from './components/common/DemoRoleSwitcher';

// Tourist Page Imports (Phases 1 - 6)
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { TouristDashboardPage } from './pages/TouristDashboardPage';
import { DigitalIdPage } from './pages/DigitalIdPage';
import { GroupTripPage } from './pages/GroupTripPage';
import { CreateGroupPage } from './pages/CreateGroupPage';
import { JoinGroupPage } from './pages/JoinGroupPage';
import { TripDetailsPage } from './pages/TripDetailsPage';
import { AlertsPage } from './pages/AlertsPage';
import { EmergencyPage } from './pages/EmergencyPage';

// Multi-Role New Pages
import { GroupLeadDashboardPage } from './pages/grouplead/GroupLeadDashboardPage';
import { OfficerDashboardPage } from './pages/officer/OfficerDashboardPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOfficersPage } from './pages/admin/AdminOfficersPage';

// Authority Page Imports (Phases 5 - 6)
import { AuthorityLoginPage } from './pages/authority/AuthorityLoginPage';
import { AuthorityDashboardPage } from './pages/authority/AuthorityDashboardPage';
import { AuthorityLiveMapPage } from './pages/authority/AuthorityLiveMapPage';
import { AuthorityGroupsPage } from './pages/authority/AuthorityGroupsPage';
import { AuthorityGroupDetailPage } from './pages/authority/AuthorityGroupDetailPage';
import { AuthorityTouristsPage } from './pages/authority/AuthorityTouristsPage';
import { AuthorityTouristDetailPage } from './pages/authority/AuthorityTouristDetailPage';
import { AuthorityAlertsPage } from './pages/authority/AuthorityAlertsPage';
import { AuthorityAlertDetailPage } from './pages/authority/AuthorityAlertDetailPage';
import { AuthorityIncidentsPage } from './pages/authority/AuthorityIncidentsPage';
import { AuthorityAuditPage } from './pages/authority/AuthorityAuditPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        {/* Floating Multi-Role Switcher for Faculty & Judges */}
        <DemoRoleSwitcher />

        <Routes>
          {/* Authority Standalone Login */}
          <Route path="/authority/login" element={<AuthorityLoginPage />} />

          {/* Area Police Officer Shell */}
          <Route element={<AuthorityLayout />}>
            <Route path="/officer" element={<OfficerDashboardPage />} />
          </Route>

          {/* Central Admin Shell */}
          <Route element={<AuthorityLayout />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/officers" element={<AdminOfficersPage />} />
            <Route path="/admin/audit" element={<AuthorityAuditPage />} />
          </Route>

          {/* General Authority Command Center Shell (Phases 5-6 backwards compatibility) */}
          <Route path="/authority" element={<AuthorityLayout />}>
            <Route index element={<AuthorityDashboardPage />} />
            <Route path="map" element={<AuthorityLiveMapPage />} />
            <Route path="groups" element={<AuthorityGroupsPage />} />
            <Route path="groups/:groupId" element={<AuthorityGroupDetailPage />} />
            <Route path="tourists" element={<AuthorityTouristsPage />} />
            <Route path="tourists/:touristId" element={<AuthorityTouristDetailPage />} />
            <Route path="alerts" element={<AuthorityAlertsPage />} />
            <Route path="alerts/:alertId" element={<AuthorityAlertDetailPage />} />
            <Route path="incidents" element={<AuthorityIncidentsPage />} />
            <Route path="audit" element={<AuthorityAuditPage />} />
          </Route>

          {/* Tourist & Group Lead Application Shell */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/tourist" element={<TouristDashboardPage />} />
            <Route path="/group-lead" element={<GroupLeadDashboardPage />} />
            <Route path="/dashboard" element={<Navigate to="/authority" replace />} />
            <Route path="/id" element={<DigitalIdPage />} />
            <Route path="/group" element={<GroupTripPage />} />
            <Route path="/group/create" element={<CreateGroupPage />} />
            <Route path="/group/join" element={<JoinGroupPage />} />
            <Route path="/trip" element={<TripDetailsPage />} />
            <Route path="/alerts" element={<AlertsPage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;
