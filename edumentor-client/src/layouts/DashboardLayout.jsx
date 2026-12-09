import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/common/Sidebar';
import { SearchBar } from '../components/common/SearchBar';
import { NotificationBell } from '../components/common/NotificationBell';
import { ProfileDropdown } from '../components/common/ProfileDropdown';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#0F172A] relative overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 left-1/3 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Portal Header */}
        <header className="sticky top-0 z-20 glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4 backdrop-blur-xl">
          <SearchBar />
          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="w-px h-6 bg-white/10" />
            <ProfileDropdown />
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 p-6 relative z-10 overflow-y-auto">
          <Breadcrumbs />
          <Outlet />
        </main>
      </div>
    </div>
  );
};
