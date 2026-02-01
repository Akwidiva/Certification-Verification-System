import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export function checkUserRole(requiredRole, children) {
  const { user } = useAuth();

  if (!user || user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}