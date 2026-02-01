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

  console.log('App rendered. User:', user, 'Location:', location.pathname);

  return (
    <AuthProvider>
      <div className="h-screen w-screen flex bg-slate-900">
        {!isLoginPage && user && user.role === 'admin' ? (
          <Sidebar /> /* Sidebar remains visible throughout the admin session */
        ) : null}
        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
            <Route path="/search" element={<RequireRole role="Student"><StudentCertificationSearch /></RequireRole>} />
            <Route path="/display" element={<RequireRole role="Student"><StudentCertificationDisplay /></RequireRole>} />
            <Route path="/upload" element={<UploadStudentData />} />
            <Route path="/settings" element={<RequireRole role="admin"><Settings /></RequireRole>} />
            <Route path="/certificates" element={<RequireRole role="admin"><Certificates /></RequireRole>} />
            <Route path="/students" element={<RequireRole role="admin"><Students /></RequireRole>} />
            <Route path="/user-management" element={<RequireRole role="admin"><UserManagement /></RequireRole>} />
            <Route path="/audit-logs" element={<RequireRole role="admin"><AuditLogs /></RequireRole>} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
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

  // Normalize roles to lowercase for comparison
  const normalizedUserRole = user.role.toLowerCase();
  const normalizedExpectedRole = role.toLowerCase();

  console.log('Normalized User Role:', normalizedUserRole, 'Normalized Expected Role:', normalizedExpectedRole);

  if (normalizedUserRole !== normalizedExpectedRole) {
    console.log('Role mismatch. Redirecting user based on their role.');
    if (normalizedUserRole === 'admin') {
      return <Navigate to="/admin" replace />;
    } else if (normalizedUserRole === 'student') {
      return <Navigate to="/search" replace />;
    }
  }

  return children;
}