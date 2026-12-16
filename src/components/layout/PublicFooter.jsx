import React from 'react';
import { Building, Phone, Mail, Globe, ShieldCheck, FileCheck } from 'lucide-react';

const CURRENT_YEAR = 2026;

export const PublicFooter = () => {
  return (
    <footer className="mt-auto border-t border-[#E2E8F0] bg-white text-xs text-[#64748B]">
      {/* Upper Footer - Official Contact & Directory */}
      <div className="bg-[#1E2B4C] text-slate-300 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Identity */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/pu.jpg"
                alt="Logo Kementerian PU"
                className="h-10 w-auto object-contain bg-white rounded p-0.5"
              />
              <div>
                <span className="text-[10px] font-bold text-[#EAB630] tracking-wider uppercase block leading-tight">
                  Kementerian Pekerjaan Umum
                </span>
                <span className="text-xs font-bold text-white block leading-tight">
                  Republik Indonesia
                </span>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Pusat Data dan Teknologi Informasi (PUSDATIN) bersama Biro Pengelolaan Barang Milik Negara (BMN) menyelenggarakan inventarisasi perangkat kerja secara akuntabel dan transparan.
            </p>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-700 pb-2">
              Layanan Inventaris BMN
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-300">
              <li>Pencarian & Validasi Special ID</li>
              <li>Pendataan Spesifikasi Hardware</li>
              <li>Pencatatan Mutasi Perangkat Dinas</li>
              <li>Verifikasi Nomor Registrasi BMN</li>
              <li>Integrasi SIMAN Kemenkeu RI</li>
            </ul>
          </div>

          {/* Col 3: Institutional Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-700 pb-2">
              Tautan Resmi Kementerian PU
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-300">
              <li>
                <a href="https://pu.go.id" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Globe className="w-3 h-3 text-[#EAB630]" />
                  <span>Portal Resmi Kementerian PU (pu.go.id)</span>
                </a>
              </li>
              <li>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-[#EAB630]" />
                  <span>Sistem Pengelolaan BMN (SIM-BMN)</span>
                </span>
              </li>
              <li>
                <span className="flex items-center gap-1.5">
                  <FileCheck className="w-3 h-3 text-[#EAB630]" />
                  <span>Layanan Pengadaan Secara Elektronik (LPSE)</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Headquarters & Helpdesk */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-700 pb-2">
              Kontak Layanan PUSDATIN
            </h4>
            <div className="space-y-2 text-[11px] text-slate-300">
              <div className="flex items-start gap-2">
                <Building className="w-3.5 h-3.5 text-[#EAB630] shrink-0 mt-0.5" />
                <span>Gedung Utama Kementerian PU Lantai 2, Jl. Pattimura No. 20, Kebayoran Baru, Jakarta Selatan 12110</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#EAB630] shrink-0" />
                <span>Call Center: 158 / (021) 7228441</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#EAB630] shrink-0" />
                <span>Email: pusdatin@pu.go.id</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Legal Disclaimer */}
      <div className="bg-[#162038] border-t border-[#233152] py-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 text-center sm:text-left">
          <p>
            Hak Cipta &copy; {CURRENT_YEAR} Kementerian Pekerjaan Umum Republik Indonesia. Seluruh hak cipta dilindungi undang-undang.
          </p>
          <p className="text-slate-400">
            Sistem Inventarisasi Special ID Perangkat v2.0 &bull; PUSDATIN Kemen PU
          </p>
        </div>
      </div>
    </footer>
  );
};
