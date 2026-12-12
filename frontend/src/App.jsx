import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import RoleRoute from './components/RoleRoute';
import ScrollToTop from './components/ScrollToTop';
import StaffLayout from './layouts/StaffLayout';
import AdminLayout from './layouts/AdminLayout';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import DepartmentsPage from './pages/DepartmentsPage';
import AcademicPage from './pages/AcademicPage';
import WellbeingPage from './pages/WellbeingPage';
import FinancialAidPage from './pages/FinancialAidPage';
import AccessibilityPage from './pages/AccessibilityPage';
import AccommodationPage from './pages/AccommodationPage';
import GeneralServicesPage from './pages/GeneralServicesPage';
import SubmitRequestPage from './pages/SubmitRequestPage';
import TrackRequestPage from './pages/TrackRequestPage';
import ProfilePage from './pages/ProfilePage';

import StaffDashboardPage from './pages/staff/StaffDashboardPage';
import StaffRequestsPage from './pages/staff/StaffRequestsPage';
import StaffRequestDetailPage from './pages/staff/StaffRequestDetailPage';
import StaffProfilePage from './pages/staff/StaffProfilePage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminRequestsPage from './pages/admin/AdminRequestsPage';
import AdminRequestDetailPage from './pages/admin/AdminRequestDetailPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/departments/academic" element={<AcademicPage />} />
          <Route path="/departments/wellbeing" element={<WellbeingPage />} />
          <Route path="/departments/financial" element={<FinancialAidPage />} />
          <Route path="/departments/accessibility" element={<AccessibilityPage />} />
          <Route path="/departments/accommodation" element={<AccommodationPage />} />
          <Route path="/departments/general" element={<GeneralServicesPage />} />

          <Route path="/dashboard" element={<RoleRoute roles={['STUDENT']}><DashboardPage /></RoleRoute>} />
          <Route path="/submit-request" element={<RoleRoute roles={['STUDENT']}><SubmitRequestPage /></RoleRoute>} />
          <Route path="/track-request" element={<RoleRoute roles={['STUDENT']}><TrackRequestPage /></RoleRoute>} />
          <Route path="/profile" element={<RoleRoute roles={['STUDENT']}><ProfilePage /></RoleRoute>} />

          <Route path="/staff" element={<Navigate to="/staff/dashboard" replace />} />
          <Route
            element={(
              <RoleRoute roles={['STAFF']}>
                <StaffLayout />
              </RoleRoute>
            )}
          >
            <Route path="/staff/dashboard" element={<StaffDashboardPage />} />
            <Route path="/staff/requests" element={<StaffRequestsPage />} />
            <Route path="/staff/requests/:id" element={<StaffRequestDetailPage />} />
            <Route path="/staff/profile" element={<StaffProfilePage />} />
          </Route>

          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route
            element={(
              <RoleRoute roles={['ADMIN']}>
                <AdminLayout />
              </RoleRoute>
            )}
          >
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
            <Route path="/admin/requests" element={<AdminRequestsPage />} />
            <Route path="/admin/requests/:id" element={<AdminRequestDetailPage />} />
            <Route path="/admin/profile" element={<AdminProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
