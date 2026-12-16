import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layouts
import { PublicLayout } from '../layouts/PublicLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';

// Pages
import { LookupPage } from '../pages/public/LookupPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { DashboardPage as AdminDashboardPage } from '../pages/admin/DashboardPage';
import { DevicesPage } from '../pages/admin/DevicesPage';
import { DeviceFormPage } from '../pages/admin/DeviceFormPage';
import { SpecialIdsPage } from '../pages/admin/SpecialIdsPage';
import { SuperadminDashboardPage } from '../pages/superadmin/SuperadminDashboardPage';
import { AdminManagementPage } from '../pages/superadmin/AdminManagementPage';
import { ActivityLogsPage } from '../pages/superadmin/ActivityLogsPage';

// Protected Route Guard (UI-level simulation)
const ProtectedRoute = ({ allowedRoles = ['ADMIN', 'SUPERADMIN'], children }) => {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    // If Admin attempts to access Superadmin-only route, redirect to admin dashboard
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LookupPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected Admin & Superadmin Workspace */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'SUPERADMIN']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Admin Shared Routes */}
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/devices" element={<DevicesPage />} />
        <Route path="/admin/devices/create" element={<DeviceFormPage />} />
        <Route path="/admin/devices/edit/:id" element={<DeviceFormPage />} />
        <Route path="/admin/special-ids" element={<SpecialIdsPage />} />

        {/* Superadmin Dedicated Routes */}
        <Route
          path="/superadmin"
          element={
            <ProtectedRoute allowedRoles={['SUPERADMIN']}>
              <SuperadminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/superadmin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['SUPERADMIN']}>
              <SuperadminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/superadmin/admins"
          element={
            <ProtectedRoute allowedRoles={['SUPERADMIN']}>
              <AdminManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/superadmin/activity-logs"
          element={
            <ProtectedRoute allowedRoles={['SUPERADMIN']}>
              <ActivityLogsPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

