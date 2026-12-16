import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Topbar } from '../components/layout/Topbar';

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (pathname) => {
    if (pathname.includes('/devices/create')) return 'Tambah Data Perangkat';
    if (pathname.includes('/devices/edit')) return 'Edit Data Perangkat';
    if (pathname.includes('/devices')) return 'Data Perangkat';
    if (pathname.includes('/special-ids')) return 'Riwayat Special ID';
    if (pathname.includes('/superadmin/admins')) return 'Manajemen Admin';
    if (pathname.includes('/superadmin/activity-logs')) return 'Riwayat Aktivitas';
    if (pathname.includes('/superadmin')) return 'Dashboard Superadmin';
    if (pathname.includes('/admin')) return 'Dashboard Admin';
    return 'Dashboard';
  };

  const title = getPageTitle(location.pathname);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#202938] flex flex-col">
      <div className="flex-1 flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-60">
          <Topbar onToggleSidebar={() => setSidebarOpen(true)} title={title} />
          <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
