import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { useAuth } from '../contexts/AuthContext';

import { Login } from '../pages/Login';
import { Dashboard } from '../pages/Dashboard';
import {
  PatientList, PatientRegistration, PatientDetail, NewBill, BillDetail,
  Worklist, ResultEntry, ReviewQueue, ReportView, DoctorPortal,
  Analytics, UserManagement, TestCatalog, ActivityLog
} from '../pages/Stubs';

const ProtectedRoute = ({ children, requiredAction }: { children: React.ReactNode, requiredAction?: string }) => {
  const { currentUser, hasPermission, isLoading } = useAuth();
  
  if (isLoading) return <div>Loading...</div>;
  if (!currentUser) return <Navigate to="/login" replace />;
  if (requiredAction && !hasPermission(requiredAction)) return <Navigate to="/" replace />;
  
  return <>{children}</>;
};

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<AppLayout />}>
          <Route index element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          
          <Route path="patients">
            <Route index element={<ProtectedRoute><PatientList /></ProtectedRoute>} />
            <Route path="new" element={<ProtectedRoute requiredAction="patients.register"><PatientRegistration /></ProtectedRoute>} />
            <Route path=":id" element={<ProtectedRoute><PatientDetail /></ProtectedRoute>} />
          </Route>

          <Route path="billing">
            <Route path="new" element={<ProtectedRoute requiredAction="bills.create"><NewBill /></ProtectedRoute>} />
            <Route path=":id" element={<ProtectedRoute><BillDetail /></ProtectedRoute>} />
          </Route>

          <Route path="worklist">
            <Route index element={<ProtectedRoute requiredAction="worklist.view"><Worklist /></ProtectedRoute>} />
            <Route path=":reportId" element={<ProtectedRoute requiredAction="results.enter"><ResultEntry /></ProtectedRoute>} />
          </Route>

          <Route path="reports">
            <Route path="review" element={<ProtectedRoute requiredAction="reports.approve"><ReviewQueue /></ProtectedRoute>} />
            <Route path=":reportId" element={<ProtectedRoute><ReportView /></ProtectedRoute>} />
          </Route>

          <Route path="doctor-portal" element={<ProtectedRoute requiredAction="doctor.view"><DoctorPortal /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="analytics" element={<ProtectedRoute requiredAction="admin.access"><Analytics /></ProtectedRoute>} />
          <Route path="admin/users" element={<ProtectedRoute requiredAction="admin.access"><UserManagement /></ProtectedRoute>} />
          <Route path="admin/tests" element={<ProtectedRoute requiredAction="admin.access"><TestCatalog /></ProtectedRoute>} />
          <Route path="admin/activity" element={<ProtectedRoute requiredAction="admin.access"><ActivityLog /></ProtectedRoute>} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
