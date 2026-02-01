import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';
import StudentCertificationSearch from './pages/StudentCertificationSearch';
import StudentCertificationDisplay from './pages/StudentCertificationDisplay';
import UploadStudentData from './pages/UploadStudentData';
import Settings from './pages/Settings';
import { AuthProvider, useAuth } from './auth/AuthContext';
import Sidebar from './components/Sidebar';
import Certificates from './pages/Certificates';
import Students from './pages/Students';
import UserManagement from './pages/UserManagement';
import AuditLogs from './pages/AuditLogs';

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login' || location.pathname === '/';
  const { user } = useAuth();

  return (
    <AuthProvider>
      <div className="h-screen w-screen flex bg-slate-900">
        {!isLoginPage && user?.role === 'Administrator' && <Sidebar />}
        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<RequireRole role="Administrator"><AdminDashboard /></RequireRole>} />
            <Route path="/search" element={<StudentCertificationSearch />} />
            <Route path="/display" element={<StudentCertificationDisplay />} />
            <Route path="/upload" element={<UploadStudentData />} />
            <Route path="/settings" element={<RequireRole role="Administrator"><Settings /></RequireRole>} />
            <Route path="/certificates" element={<RequireRole role="Administrator"><Certificates /></RequireRole>} />
            <Route path="/students" element={<RequireRole role="Administrator"><Students /></RequireRole>} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="/audit-logs" element={<AuditLogs />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

function RequireRole({ role, children }) {
  const { user } = useAuth();
  console.log('RequireRole invoked. User:', user, 'Expected role:', role);

  if (!user) {
    console.log('No user found. Redirecting to login.');
    return <Navigate to="/" replace />;
  }

  if (user.role !== role) {
    console.log('Role mismatch. User role:', user.role);
    if (user.role === 'Student') {
      console.log('Redirecting to /search.');
      return <Navigate to="/search" replace />;
    } else if (user.role === 'Administrator') {
      console.log('Redirecting to /admin-dashboard.');
      return <Navigate to="/admin-dashboard" replac