import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';
import StudentCertificationSearch from './pages/StudentCertificationSearch';
import StudentCertificationDisplay from './pages/StudentCertificationDisplay';
import UploadStudentData from './pages/UploadStudentData';
import Settings from './pages/Settings';
import Sidebar from './components/Sidebar';
import Certificates from './pages/Certificates';
import Students from './pages/Students';
import UserManagement from './pages/UserManagement';
import AuditLogs from './pages/AuditLogs';

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login' || location.pathname === '/';

  console.log('App rendered. Location:', location.pathname);

  return (
    <div className="h-screen w-screen flex bg-slate-900">
      {!isLoginPage && location.pathname.startsWith('/admin') ? (
        <Sidebar /> /* Sidebar remains visible throughout the admin session */
      ) : null}
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/search" element={<StudentCertificationSearch />} />
          <Route path="/display" element={<StudentCertificationDisplay />} />
          <Route path="/upload" element={<UploadStudentData />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/students" element={<Students />} />
          <Route path="/user-management" element={<UserManagement />} />
          <Route path="/audit-logs" element={<AuditLogs />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}