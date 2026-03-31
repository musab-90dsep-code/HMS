/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import PatientDashboard from './pages/dashboards/PatientDashboard';
import DoctorDashboard from './pages/dashboards/DoctorDashboard';
import StaffDashboard from './pages/dashboards/StaffDashboard';

// A simple component to redirect users to their specific dashboard based on their role
const RootRedirect = () => {
  const { userInfo, loading } = useUser();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  switch (userInfo.role) {
    case 'PATIENT':
      return <Navigate to="/patient-dashboard" replace />;
    case 'DOCTOR':
      return <Navigate to="/doctor-dashboard" replace />;
    case 'STAFF':
      return <Navigate to="/staff-dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes based on Role */}
          <Route element={<ProtectedRoute allowedRoles={['PATIENT']} />}>
            <Route path="/patient-dashboard" element={<PatientDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['DOCTOR']} />}>
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['STAFF']} />}>
            <Route path="/staff-dashboard" element={<StaffDashboard />} />
          </Route>

          {/* Unauthorized access fallback */}
          <Route path="/unauthorized" element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
              <h1 className="text-4xl font-bold text-red-600 mb-4">403</h1>
              <p className="text-xl text-gray-700 mb-6">Unauthorized Access</p>
              <button 
                onClick={() => window.location.href = '/'}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Go Home
              </button>
            </div>
          } />

          {/* Root Route - Redirects based on auth state and role */}
          <Route path="/" element={<RootRedirect />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}
