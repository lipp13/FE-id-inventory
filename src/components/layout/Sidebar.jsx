import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Laptop,
  PlusCircle,
  KeyRound,
  Users,
  History,
  LogOut,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui/Badge';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Precise route matching so nested/sibling routes never cause duplicate highlights
  const isDashboardActive =
    role === 'SUPERADMIN'
      ? location.pathname === '/superadmin' || location.pathname === '/superadmin/dashboard'
      : location.pathname === '/admin' || location.pathname === '/admin/dashboard';

  const isDevicesActive =
    location.pathname === '/admin/devices' ||
    location.pathname.startsWith('/admin/devices/edit');

  const isCreateDeviceActive = location.pathname === '/admin/devices/create';

  const isSpecialIdsActive = location.pathname.startsWith('/admin/special-ids');

  const isAdminsActive = location.pathname.startsWith('/superadmin/admins');

  const isActivityLogsActive = location.pathname.startsWith('/superadmin/activity-logs');

  const getNavItemClass = (isActive) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium transition-colors relative duration-150 ${
      isActive
        ? 'bg-[#f0f3f8] text-[#374774] font-semibold before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-1 before:bg-[#EAB630] before:rounded-r'
        : 'text-[#64748B] hover:text-[#202938] hover:bg-slate-100/80'
    }`;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#202938]/40 z-40 lg:hidden backdrop-blur-[1px]"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-60 bg-white border-r border-[#E2E8F0] flex flex-col transition-transform duration-150 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-15 px-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/pu.jpg"
              alt="Logo Kementerian PU"
              className="h-8 w-auto object-contain rounded-xs shrink-0"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase block truncate leading-tight">
                Kementerian PU
              </span>
              <span className="text-xs font-bold text-[#202938] tracking-tight block truncate leading-tight">
                Special ID System
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded text-[#64748B] hover:text-[#202938] cursor-pointer"
            aria-label="Tutup menu sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {/* Main Navigation */}
          <div>
            <p className="px-3 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5">
              Menu Utama
            </p>
            <nav className="space-y-0.5">
              <NavLink
                to={role === 'SUPERADMIN' ? '/superadmin' : '/admin'}
                className={() => getNavItemClass(isDashboardActive)}
                onClick={onClose}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/admin/devices"
                className={() => getNavItemClass(isDevicesActive)}
                onClick={onClose}
              >
                <Laptop className="w-4 h-4 shrink-0" />
                <span>Data Perangkat</span>
              </NavLink>

              <NavLink
                to="/admin/devices/create"
                className={() => getNavItemClass(isCreateDeviceActive)}
                onClick={onClose}
              >
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span>Tambah Perangkat</span>
              </NavLink>

              <NavLink
                to="/admin/special-ids"
                className={() => getNavItemClass(isSpecialIdsActive)}
                onClick={onClose}
              >
                <KeyRound className="w-4 h-4 shrink-0" />
                <span>Riwayat Special ID</span>
              </NavLink>
            </nav>
          </div>

          {/* Superadmin Menu Section */}
          {role === 'SUPERADMIN' && (
            <div>
              <div className="flex items-center justify-between px-3 mb-1.5">
                <p className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                  Superadmin
                </p>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
              </div>
              <nav className="space-y-0.5">
                <NavLink
                  to="/superadmin/admins"
                  className={() => getNavItemClass(isAdminsActive)}
                  onClick={onClose}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Manajemen Admin</span>
                </NavLink>

                <NavLink
                  to="/superadmin/activity-logs"
                  className={() => getNavItemClass(isActivityLogsActive)}
                  onClick={onClose}
                >
                  <History className="w-4 h-4 shrink-0" />
                  <span>Riwayat Aktivitas</span>
                </NavLink>
              </nav>
            </div>
          )}

          {/* External / Public Link */}
          <div>
            <p className="px-3 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5">
              Portal Publik
            </p>
            <NavLink
              to="/"
              target="_blank"
              className="flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium text-[#64748B] hover:text-[#202938] hover:bg-slate-100/80 transition-colors"
            >
              <span>Halaman Pencarian</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
            </NavLink>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5 p-2 rounded-md bg-white border border-[#E2E8F0]">
            <div className="w-7 h-7 rounded bg-[#374774] text-white flex items-center justify-center font-bold text-xs shrink-0">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#202938] truncate">{user?.name || 'User'}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Badge variant={role === 'SUPERADMIN' ? 'superadmin' : 'admin'}>
                  {role}
                </Badge>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full mt-2 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#DC4545] hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>
    </>
  );
};
