import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogIn, LayoutDashboard, Shield, HelpCircle, PhoneCall } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export const PublicNavbar = () => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E2E8F0] shadow-xs">
      {/* Top National Ribbon */}
      <div className="bg-[#162038] text-white px-4 sm:px-6 py-1.5 text-[11px] border-b border-[#233152]">
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#EAB630] shrink-0"></span>
            <span className="font-semibold tracking-wider text-slate-200 uppercase text-[10px] sm:text-[11px]">
              Republik Indonesia &bull; Kementerian Pekerjaan Umum
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-slate-300 text-[11px]">
            <span className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-[#EAB630]" />
              <span>Pusat Data dan Teknologi Informasi (PUSDATIN)</span>
            </span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1 text-slate-300">
              <PhoneCall className="w-3 h-3 text-slate-400" />
              <span>Call Center: 158</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Ministry Brand */}
        <Link to="/" className="flex items-center gap-3.5 group">
          <img
            src="/pu.jpg"
            alt="Logo Resmi Kementerian Pekerjaan Umum"
            className="h-10 w-auto object-contain rounded-xs shadow-2xs"
          />
          <div className="h-7 w-[2px] bg-[#EAB630] hidden sm:block opacity-80" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase leading-tight">
              Kementerian Pekerjaan Umum
            </span>
            <span className="text-sm sm:text-base font-bold text-[#1E2B4C] tracking-tight leading-tight group-hover:text-[#374774] transition-colors">
              Special ID Device Inventory
            </span>
          </div>
        </Link>

        {/* Center / Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-[#64748B]">
          <Link
            to="/"
            className={`transition-colors py-1 ${
              location.pathname === '/' ? 'text-[#1E2B4C] font-bold border-b-2 border-[#EAB630]' : 'hover:text-[#1E2B4C]'
            }`}
          >
            Pencarian Data
          </Link>
          <a
            href="#panduan"
            className="hover:text-[#1E2B4C] transition-colors py-1"
          >
            Panduan Inventaris BMN
          </a>
          <a
            href="#subdirektorat"
            className="hover:text-[#1E2B4C] transition-colors py-1"
          >
            Direktori Unit Kerja
          </a>
        </nav>

        {/* Right: Auth Action */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link to={role === 'SUPERADMIN' ? '/superadmin' : '/admin'}>
              <Button size="sm" variant="primary" icon={LayoutDashboard} className="text-xs font-medium">
                Masuk Dashboard
              </Button>
            </Link>
          ) : (
            <Link to="/login">
              <Button size="sm" variant="outline" icon={LogIn} className="text-xs font-medium border-[#CBD5E1] text-[#1E2B4C] hover:bg-slate-50">
                Login Petugas TI
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
