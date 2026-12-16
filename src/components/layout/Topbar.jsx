import React from 'react';
import { Menu, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui/Badge';

export const Topbar = ({ onToggleSidebar, title = 'Dashboard' }) => {
  const { user, role } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:text-[#1E2B4C] hover:bg-slate-100 cursor-pointer"
          aria-label="Buka Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base sm:text-lg font-bold text-[#1E2B4C] leading-tight">
            {title}
          </h1>
          <p className="text-[11px] text-[#64748B] hidden sm:block">
            {user?.subdit || 'Kementerian Pekerjaan Umum'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* User Role Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E2E8F0] bg-slate-50 text-xs font-medium">
          <Shield className="w-3.5 h-3.5 text-[#374774]" />
          <Badge variant={role === 'SUPERADMIN' ? 'superadmin' : 'admin'}>
            {role === 'SUPERADMIN' ? 'Superadmin' : 'Administrator'}
          </Badge>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-[#E2E8F0]">
          <div className="w-8 h-8 rounded-full bg-[#1E2B4C] text-white flex items-center justify-center font-bold text-xs shadow-2xs">
            {user?.name?.charAt(0) || 'P'}
          </div>
          <div className="text-left hidden sm:block">
            <span className="text-xs font-bold text-[#1E2B4C] block leading-tight">
              {user?.name || 'Petugas'}
            </span>
            <span className="text-[11px] text-[#64748B] block leading-tight">
              {user?.email || 'admin@pu.go.id'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
