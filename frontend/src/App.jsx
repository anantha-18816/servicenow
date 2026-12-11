import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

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

          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/submit-request" element={<ProtectedRoute><SubmitRequestPage /></ProtectedRoute>} />
          <Route path="/track-request" element={<ProtectedRoute><TrackRequestPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
