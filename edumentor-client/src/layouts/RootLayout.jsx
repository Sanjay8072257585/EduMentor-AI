import React from 'react';
import { Outlet } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { NotificationProvider } from '../context/NotificationContext';
import { ToastContainer } from '../components/common/Toast';

export const RootLayout = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans antialiased relative selection:bg-blue-600 selection:text-white">
          <Outlet />
          <ToastContainer />
        </div>
      </NotificationProvider>
    </AuthProvider>
  );
};
