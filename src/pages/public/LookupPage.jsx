import React, { useState } from 'react';
import {
  Search,
  Check,
  Copy,
  AlertCircle,
  AlertTriangle,
  RotateCcw,
  ShieldAlert,
  Printer,
  ShieldCheck,
  Cpu,
  Table as TableIcon,
  X,
  User,
  Building2,
  Laptop,
  HardDrive,
  Layers,
  FileText,
  Calendar,
  CheckCircle2,
  Shield,
  FileCheck,
  BookOpen,
  HelpCircle,
  HardHat,
  Monitor,
} from 'lucide-react';
import { specialIdService } from '../../services/specialIdService';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { copyToClipboard } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

export const LookupPage = () => {
  const [specialId, setSpecialId] = useState('');
  const [state, setState] = useState('initial'); // 'initial' | 'loading' | 'success' | 'not_found' | 'revoked' | 'error'
  const [resultData, setResultData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'detail'
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const toast = useToast();

  const executeLookup = async (idToSearch) => {
    const cleanId = idToSearch.trim();
    if (!cleanId) {
      toast.error('Silakan masukkan Special ID terlebih dahulu.', 'Input Diperlukan');
      return;
    }

    setState('loading');
    setResultData(null);
    setErrorMessage('');

    try {
      const res = await specialIdService.lookup(cleanId);
      if (res.status === 'SUCCESS') {
        setResultData(res.data);
        setState('success');
      } else if (res.status === 'REVOKED') {
        setResultData(res.data);
        setErrorMessage(res.message);
        setState('revoked');
      } else if (res.status === 'NOT_FOUND') {
        setErrorMessage(res.message);
        setState('not_found');
      } else {
        setErrorMessage(res.error || 'Terjadi kesalahan sistem saat mencari data.');
        setState('error');
      }
    } catch {
      setErrorMessage('Gagal menghubungi pangkalan data inventaris perangkat.');
      setState('error');
    }
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    executeLookup(specialId);
  };

  const handleCopyId = async (idText) => {
    const ok = await copyToClipboard(idText);
    if (ok) {
      setCopied(true);
      toast.success(`Special ID ${idText} berhasil disalin ke clipboard.`, 'Tersalin');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopySummary = async () => {
    if (!resultData) return;
    const summary = `[LEMBAR VERIFIKASI RESMI INVENTARIS BMN KEMENTERIAN PU]
Nomor Registrasi : BMN-${resultData.specialId || specialId}-PU
Special ID       : ${resultData.specialId || specialId}
Status Keabsahan : ${resultData.specialIdStatus === 'REVOKED' ? 'NONAKTIF / TELAH DICABUT (REVOKED)' : 'SAH & TERDAFTAR RESMI (AKTIF)'}
Nama Pemegang    : ${resultData.namaPengguna || '-'}
Subdirektorat    : ${resultData.subdit || '-'}
Jenis Perangkat  : ${resultData.jenis || '-'}
Processor (CPU)  : ${resultData.spesifikasi?.cpu || '-'}
Memori (RAM)     : ${resultData.spesifikasi?.ram || '-'}
Penyimpanan      : ${resultData.spesifikasi?.storage || '-'}
Keterangan       : ${resultData.alasanPencabutan || resultData.keterangan || '-'}
Pangkalan Data   : SIM-BMN Pusat Data dan TI (PUSDATIN) Kementerian PU`;

    const ok = await copyToClipboard(summary);
    if (ok) {
      toast.success('Ringkasan verifikasi resmi berhasil disalin ke clipboard.', 'Tersalin');
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full">
      {/* =========================================================================
          HERO ARCHITECTURAL BANNER (Deep Navy with Monumental Authority)
         ========================================================================= */}
      <section className="bg-[#1E2B4C] text-white pt-10 pb-16 px-4 sm:px-6 relative overflow-hidden border-b-4 border-[#EAB630]">
        {/* Subtle Architectural Blueprint / Engineering Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Institutional Badge */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 backdrop-blur-xs border border-white/15 text-[11px] font-semibold text-slate-200 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EAB630]"></span>
              PUSDATIN KEMENTERIAN PEKERJAAN UMUM
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Pangkalan Data SIM-BMN Terhubung
            </span>
          </div>

          {/* Headline & Description */}
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
            Pencarian & Verifikasi Data Perangkat Kerja
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Sistem terpadu validasi inventarisasi perangkat kerja pegawai (PC & Laptop) serta keabsahan Special ID Barang Milik Negara di seluruh unit kerja Kementerian Pekerjaan Umum.
          </p>

          {/* Command Search Bar Container */}
          <div className="mt-8 bg-white rounded-xl p-3 sm:p-4 shadow-xl border border-slate-200 text-[#202938]">
            <form onSubmit={handleSearch} className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="special-id-input"
                    className="text-xs font-bold text-[#1E2B4C] uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <Search className="w-3.5 h-3.5 text-[#EAB630]" />
                    <span>Masukkan Special ID Perangkat</span>
                  </label>
                  <span className="text-[11px] text-[#64748B] hidden sm:inline">
                    Format: <code className="bg-slate-100 text-slate-700 px-1 py-0.5 rounded font-semibold">SP-YYYY-XXX</code>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                      <Search className="w-4 h-4 text-[#374774]" />
                    </div>
                    <input
                      id="special-id-input"
                      type="text"
                      value={specialId}
                      onChange={(e) => setSpecialId(e.target.value)}
                      placeholder="Ketik kode Special ID (contoh: SP-2024-001)"
                      className="w-full bg-slate-50 hover:bg-white text-[#202938] border border-[#CBD5E1] rounded-lg pl-10 pr-9 py-2.5 text-sm font-semibold tracking-wide placeholder:text-[#94A3B8] placeholder:font-normal focus:outline-none focus:bg-white focus:border-[#374774] focus:ring-2 focus:ring-[#374774]/20 transition-all shadow-2xs"
                      autoFocus
                    />
                    {specialId && (
                      <button
                        type="button"
                        onClick={() => setSpecialId('')}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#94A3B8] hover:text-[#202938] cursor-pointer"
                        aria-label="Bersihkan input"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={state === 'loading'}
                    icon={Search}
                    className="sm:w-auto w-full h-10 px-7 text-sm font-semibold bg-[#1E2B4C] hover:bg-[#162038] text-white shadow-xs"
                  >
                    Cari Data
                  </Button>
                </div>
              </div>

              {/* Search Info Footer */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-[11px] text-[#64748B]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#26966D]" />
                <span>Pencarian terhubung langsung ke Pangkalan Data Barang Milik Negara (SIM-BMN) Kementerian PU.</span>
              </div>
            </form>
          </div>

          {/* Operational Metrics Strip */}
          <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-slate-300">
            <div className="flex items-center gap-2.5">
              <Monitor className="w-4 h-4 text-[#EAB630] shrink-0" />
              <div>
                <span className="text-xs font-bold text-white block">540+ Perangkat</span>
                <span className="text-[10px] text-slate-400 block">Tercatat di SIM-BMN</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#EAB630] shrink-0" />
              <div>
                <span className="text-xs font-bold text-white block">12 Subdirektorat</span>
                <span className="text-[10px] text-slate-400 block">Unit Kerja Terdata</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <FileCheck className="w-4 h-4 text-[#EAB630] shrink-0" />
              <div>
                <span className="text-xs font-bold text-white block">Standar BMN</span>
                <span className="text-[10px] text-slate-400 block">PMK No. 181/PMK.06</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#EAB630] shrink-0" />
              <div>
                <span className="text-xs font-bold text-white block">PUSDATIN Terverifikasi</span>
                <span className="text-[10px] text-slate-400 block">Server Aktif 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BODY AREA: RESULTS OR DETAILED INSTITUTIONAL DIRECTORY
         ========================================================================= */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 w-full flex-1">
        {/* STATE: LOADING */}
        {state === 'loading' && (
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-12 text-center shadow-xs">
            <div className="inline-block animate-spin rounded-full h-9 w-9 border-3 border-[#1E2B4C] border-t-transparent mb-3.5" />
            <h4 className="text-base font-bold text-[#1E2B4C]">
              Memeriksa Pangkalan Data BMN...
            </h4>
            <p className="text-xs text-[#64748B] mt-1 max-w-md mx-auto">
              Menghubungi endpoint verifikasi SIM-BMN Kementerian PU untuk Special ID <span className="font-semibold text-[#1E2B4C]">{specialId}</span>
            </p>
          </div>
        )}

        {/* STATE: SUCCESS (OFFICIAL INSTITUTIONAL VERIFICATION DOCUMENT) */}
        {state === 'success' && resultData && (
          <div className="bg-white rounded-xl border-2 border-slate-300 shadow-md overflow-hidden animate-in fade-in duration-200">
            {/* Top Identity Band: PU Construction Gold Accent */}
            <div className="h-1.5 w-full bg-[#EAB630]" />

            {/* Verification Header */}
            <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-[#E2E8F0] p-5 sm:p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                {/* Left: Ministry Insignia & Document Status */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1E2B4C] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <ShieldCheck className="w-7 h-7 text-[#EAB630]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded border border-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        Sah & Terverifikasi Aktif
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs text-[#64748B] font-medium">
                        Pusat Data dan TI (PUSDATIN)
                      </span>
                    </div>

                    <div className="flex items-baseline gap-3 flex-wrap">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E2B4C] tracking-tight">
                        {resultData.specialId}
                      </h2>
                      <span className="text-xs text-[#64748B] font-medium">
                        No. Registrasi: <span className="text-slate-800 font-bold">BMN-{resultData.specialId.replace(/[^a-zA-Z0-9]/g, '')}-PU</span>
                      </span>
                    </div>

                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      Perangkat terdaftar secara sah dalam pangkalan data Barang Milik Negara (BMN) Kementerian Pekerjaan Umum.
                    </p>
                  </div>
                </div>

                {/* Right: Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 lg:self-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyId(resultData.specialId)}
                    icon={copied ? Check : Copy}
                    className="text-xs bg-white hover:bg-slate-50 border-slate-300"
                  >
                    {copied ? 'Tersalin' : 'Salin ID'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopySummary}
                    icon={FileText}
                    className="text-xs bg-white hover:bg-slate-50 border-slate-300 hidden sm:inline-flex"
                  >
                    Salin Format Teks
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setPrintModalOpen(true)}
                    icon={Printer}
                    className="text-xs font-semibold bg-[#1E2B4C] hover:bg-[#162038]"
                  >
                    Cetak Lembar Resmi
                  </Button>
                </div>
              </div>

              {/* View Switcher: Table View vs Detail Specification View */}
              <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
                      viewMode === 'table'
                        ? 'bg-white text-[#1E2B4C] font-bold shadow-xs'
                        : 'text-[#64748B] hover:text-[#1E2B4C]'
                    }`}
                  >
                    <TableIcon className="w-3.5 h-3.5" />
                    <span>Tabel Format PRD (6 Kolom)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('detail')}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
                      viewMode === 'detail'
                        ? 'bg-white text-[#1E2B4C] font-bold shadow-xs'
                        : 'text-[#64748B] hover:text-[#1E2B4C]'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Rincian Spesifikasi</span>
                  </button>
                </div>

                <div className="text-[11px] text-[#64748B] hidden md:flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Diverifikasi Terakhir: {new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date())}</span>
                </div>
              </div>
            </div>

            {/* VIEW MODE 1: TABEL FORMAT RESMI PRD 6.1 (DEFAULT) */}
            {viewMode === 'table' && (
              <div className="p-4 sm:p-6 animate-in fade-in duration-150">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E2B4C]">
                    Tabel Verifikasi Inventaris Sesuai PRD Seksi 6.1
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    Status: <strong className="text-emerald-700">Aktif & Sah</strong>
                  </span>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[#CBD5E1]">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#1E2B4C] text-white text-[11px] font-bold uppercase tracking-wider">
                        <th className="py-3 px-3 w-12 text-center border-r border-[#2d3a5f]">No</th>
                        <th className="py-3 px-4 w-[20%] border-r border-[#2d3a5f]">Subdit</th>
                        <th className="py-3 px-4 w-[18%] border-r border-[#2d3a5f]">Nama Pengguna</th>
                        <th className="py-3 px-4 w-[30%] border-r border-[#2d3a5f]">Spesifikasi PC/Laptop</th>
                        <th className="py-3 px-4 w-[16%] border-r border-[#2d3a5f]">Jenis</th>
                        <th className="py-3 px-4 w-[16%]">Keterangan Tambahan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-[#202938]">
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-3 text-center font-bold text-[#64748B] bg-slate-50/50">
                          1
                        </td>
                        <td className="py-4 px-4 font-semibold text-[#1E2B4C] leading-snug">
                          {resultData.subdit}
                        </td>
                        <td className="py-4 px-4 font-medium text-[#202938]">
                          {resultData.namaPengguna}
                        </td>
                        <td className="py-4 px-4">
                          <div className="space-y-1">
                            <div className="font-bold text-[#1E2B4C] leading-tight">
                              {resultData.spesifikasi.cpu}
                            </div>
                            <div className="text-[11px] text-[#64748B] flex items-center gap-2 flex-wrap">
                              <span>RAM: <strong className="text-slate-800">{resultData.spesifikasi.ram}</strong></span>
                              <span>&bull;</span>
                              <span>Storage: <strong className="text-slate-800">{resultData.spesifikasi.storage}</strong></span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-semibold text-[#374774]">
                          {resultData.jenis}
                        </td>
                        <td className="py-4 px-4 text-[#64748B] leading-relaxed">
                          {resultData.keterangan || '-'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* VIEW MODE 2: RINCIAN SPESIFIKASI LENGKAP */}
            {viewMode === 'detail' && (
              <div className="p-5 sm:p-7 space-y-6 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Panel 1: Pemegang & Penempatan Unit */}
                  <div className="bg-[#F8FAFC] rounded-xl border border-[#CBD5E1] p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#1E2B4C]" />
                        <h3 className="text-xs font-bold text-[#1E2B4C] uppercase tracking-wider">
                          Informasi Pemegang & Penempatan
                        </h3>
                      </div>
                      <span className="text-[11px] font-semibold text-[#1E2B4C] bg-[#eef2f8] px-2 py-0.5 rounded border border-slate-200">
                        Unit Kerja Aktif
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div>
                        <span className="text-[11px] font-medium text-[#64748B] block mb-0.5">
                          Nama Pengguna / Pemegang
                        </span>
                        <div className="text-sm font-bold text-[#1E2B4C]">
                          {resultData.namaPengguna}
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] font-medium text-[#64748B] block mb-0.5">
                          Subdirektorat (Subdit)
                        </span>
                        <div className="text-sm font-semibold text-[#202938] flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                          <span>{resultData.subdit}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] font-medium text-[#64748B] block mb-0.5">
                          Jenis Perangkat
                        </span>
                        <div className="text-sm font-semibold text-[#374774] flex items-center gap-1.5">
                          <Laptop className="w-4 h-4 text-[#374774] shrink-0" />
                          <span>{resultData.jenis}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Panel 2: Spesifikasi Hardware */}
                  <div className="bg-[#F8FAFC] rounded-xl border border-[#CBD5E1] p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#1E2B4C]" />
                        <h3 className="text-xs font-bold text-[#1E2B4C] uppercase tracking-wider">
                          Spesifikasi Teknis Hardware
                        </h3>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                        Lolos Standar BMN
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div>
                        <span className="text-[11px] font-medium text-[#64748B] block mb-0.5">
                          CPU / Processor
                        </span>
                        <div className="text-sm font-bold text-[#1E2B4C] flex items-center gap-1.5">
                          <Cpu className="w-4 h-4 text-slate-500 shrink-0" />
                          <span>{resultData.spesifikasi.cpu}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
                          <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block mb-1 flex items-center gap-1">
                            <Layers className="w-3.5 h-3.5 text-[#1E2B4C]" />
                            Kapasitas RAM
                          </span>
                          <span className="text-sm font-bold text-[#1E2B4C] block">
                            {resultData.spesifikasi.ram}
                          </span>
                        </div>

                        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
                          <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block mb-1 flex items-center gap-1">
                            <HardDrive className="w-3.5 h-3.5 text-[#1E2B4C]" />
                            Media Storage
                          </span>
                          <span className="text-sm font-bold text-[#1E2B4C] block truncate" title={resultData.spesifikasi.storage}>
                            {resultData.spesifikasi.storage}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel 3: Keterangan Operasional (Full Width, Never Clipped) */}
                <div className="bg-slate-50 rounded-xl border border-[#CBD5E1] p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#1E2B4C] shrink-0 mt-0.5 shadow-2xs">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-0.5">
                      Keterangan Tambahan & Status Operasional
                    </span>
                    <p className="text-sm text-[#202938] leading-relaxed">
                      {resultData.keterangan || 'Tidak ada catatan atau instruksi khusus untuk perangkat ini.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STATE: NOT FOUND */}
        {state === 'not_found' && (
          <div className="bg-white rounded-xl border-2 border-slate-300 p-8 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-[#64748B] mx-auto mb-3">
              <AlertCircle className="w-6 h-6 text-[#64748B]" />
            </div>
            <h4 className="text-base font-bold text-[#1E2B4C]">
              Special ID Tidak Ditemukan
            </h4>
            <p className="text-xs text-[#64748B] mt-1.5 max-w-md mx-auto leading-relaxed">
              {errorMessage || 'Kode Special ID yang Anda masukkan tidak tercatat dalam pangkalan data inventaris perangkat Kementerian Pekerjaan Umum.'}
            </p>
            <div className="mt-5 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSpecialId('');
                  setState('initial');
                }}
              >
                Coba ID Lain
              </Button>
            </div>
          </div>
        )}

        {/* STATE: REVOKED (COMPREHENSIVE OFFICIAL NOTICE) */}
        {state === 'revoked' && (
          <div className="bg-white rounded-xl border-2 border-rose-300 shadow-md overflow-hidden animate-in fade-in duration-200">
            {/* Top Warning Strip */}
            <div className="h-1.5 w-full bg-[#DC4545]" />

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-100 pb-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-100 text-[#DC4545] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded border border-rose-200">
                        STATUS: NONAKTIF / TELAH DICABUT (REVOKED)
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E2B4C] tracking-tight">
                      Special ID {resultData?.specialId || specialId} Tidak Aktif
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">
                      Nomor Special ID ini telah dicabut dari status operasional aktif dalam Pangkalan Data SIM-BMN.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSpecialId('');
                      setState('initial');
                    }}
                    className="text-xs border-slate-300"
                  >
                    Cari ID Lain
                  </Button>
                </div>
              </div>

              {/* Alasan Resmi Pencabutan */}
              <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4 sm:p-5">
                <span className="text-[11px] font-bold text-rose-800 uppercase tracking-wider block mb-1">
                  Alasan Resmi Pencabutan Status:
                </span>
                <p className="text-sm font-semibold text-rose-950 leading-relaxed">
                  "{resultData?.alasanPencabutan || resultData?.keterangan || errorMessage || 'Perangkat ditarik karena mutasi pegawai atau pergantian unit dinas.'}"
                </p>
              </div>

              {/* Riwayat Metadata Terakhir Perangkat */}
              {resultData?.namaPengguna && (
                <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-bold text-[#1E2B4C] uppercase tracking-wider border-b border-slate-200 pb-2">
                    Catatan Riwayat Terakhir Perangkat Sebelum Dicabut
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[11px] text-[#64748B] block">Pemegang Terakhir:</span>
                      <span className="font-bold text-[#202938] text-sm">{resultData.namaPengguna}</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#64748B] block">Unit Kerja / Subdit:</span>
                      <span className="font-semibold text-[#202938]">{resultData.subdit}</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#64748B] block">Tipe Perangkat:</span>
                      <span className="font-semibold text-[#374774]">{resultData.jenis}</span>
                    </div>
                  </div>
                  {resultData.spesifikasi && (
                    <div className="pt-2 border-t border-slate-200 text-[11px] text-[#64748B] flex items-center gap-2 flex-wrap">
                      <span>CPU: <strong>{resultData.spesifikasi.cpu}</strong></span>
                      <span>&bull;</span>
                      <span>RAM: <strong>{resultData.spesifikasi.ram}</strong></span>
                      <span>&bull;</span>
                      <span>Storage: <strong>{resultData.spesifikasi.storage}</strong></span>
                    </div>
                  )}
                </div>
              )}

              {/* Instruksi Tindak Lanjut */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-[#64748B] space-y-1">
                <span className="font-bold text-[#1E2B4C] block">Petunjuk Tindak Lanjut untuk Pegawai / Pengelola:</span>
                <p className="leading-relaxed text-[11px]">
                  Perangkat fisik dengan ID yang telah dicabut tidak diperkenankan untuk digunakan kembali tanpa proses registrasi ulang. Jika perangkat ini masih berada di unit kerja Anda, harap segera hubungi Bagian Pengelolaan Aset BMN di Gedung Utama Kementerian PU Lantai 2.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STATE: ERROR */}
        {state === 'error' && (
          <div className="bg-white rounded-xl border-2 border-amber-300 p-8 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-[#B45309] mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-[#B45309]" />
            </div>
            <h4 className="text-base font-bold text-[#1E2B4C]">
              Terjadi Kesalahan Teknis
            </h4>
            <p className="text-xs text-[#64748B] mt-1.5 max-w-md mx-auto leading-relaxed">
              {errorMessage || 'Terjadi kendala saat memproses pencarian data perangkat.'}
            </p>
            <div className="mt-5">
              <Button
                variant="primary"
                size="sm"
                icon={RotateCcw}
                onClick={() => executeLookup(specialId)}
              >
                Coba Ulangi
              </Button>
            </div>
          </div>
        )}

        {/* =========================================================================
            STATE: INITIAL (INSTITUTIONAL DIRECTORY & COMPLIANCE GUIDANCE)
            NO GENERIC AI 1-2-3 CARDS!
           ========================================================================= */}
        {state === 'initial' && (
          <div className="space-y-10 animate-in fade-in duration-200">
            {/* SECTION 1: DIREKTORI UNIT KERJA TERDAFTAR SIM-BMN */}
            <section id="subdirektorat" className="space-y-4">
              <div className="flex items-center justify-between border-b-2 border-[#1E2B4C] pb-2.5">
                <div>
                  <h3 className="text-base font-bold text-[#1E2B4C] flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#EAB630]" />
                    <span>Direktori Unit Kerja Terdaftar SIM-BMN</span>
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Daftar Direktorat Jenderal dan Unit Kerja di lingkungan Kementerian PU yang telah terintegrasi dengan Pangkalan Data Inventaris TI.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  4 Direktorat Terintegrasi
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Unit 1: Ditjen Bina Marga */}
                <div className="bg-white rounded-xl border border-[#CBD5E1] p-4.5 hover:border-[#1E2B4C] transition-all flex flex-col justify-between shadow-2xs group">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#374774] bg-[#f0f3f8] px-2 py-0.5 rounded">
                        Ditjen Bina Marga
                      </span>
                      <HardHat className="w-4 h-4 text-slate-400 group-hover:text-[#EAB630] transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#1E2B4C] leading-snug">
                        Subdit Infrastruktur & Jaringan
                      </h4>
                      <p className="text-[11px] text-[#64748B] leading-relaxed mt-1">
                        Pengelolaan perangkat operasional infrastruktur jalan & jembatan nasional.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B]">Status Layanan:</span>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Terintegrasi
                    </span>
                  </div>
                </div>

                {/* Unit 2: Ditjen Cipta Karya */}
                <div className="bg-white rounded-xl border border-[#CBD5E1] p-4.5 hover:border-[#1E2B4C] transition-all flex flex-col justify-between shadow-2xs group">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#374774] bg-[#f0f3f8] px-2 py-0.5 rounded">
                        Ditjen Cipta Karya
                      </span>
                      <Building2 className="w-4 h-4 text-slate-400 group-hover:text-[#EAB630] transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#1E2B4C] leading-snug">
                        Subdit Bangunan Gedung
                      </h4>
                      <p className="text-[11px] text-[#64748B] leading-relaxed mt-1">
                        Inventarisasi workstation rancang bangun & tata ruang permukiman.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B]">Status Layanan:</span>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Terintegrasi
                    </span>
                  </div>
                </div>

                {/* Unit 3: Ditjen Sumber Daya Air */}
                <div className="bg-white rounded-xl border border-[#CBD5E1] p-4.5 hover:border-[#1E2B4C] transition-all flex flex-col justify-between shadow-2xs group">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#374774] bg-[#f0f3f8] px-2 py-0.5 rounded">
                        Ditjen SDA
                      </span>
                      <Shield className="w-4 h-4 text-slate-400 group-hover:text-[#EAB630] transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#1E2B4C] leading-snug">
                        Subdit Pengelolaan SDA
                      </h4>
                      <p className="text-[11px] text-[#64748B] leading-relaxed mt-1">
                        Komputasi pemodelan hidrologi dan sistem kendali irigasi & bendungan.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B]">Status Layanan:</span>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Terintegrasi
                    </span>
                  </div>
                </div>

                {/* Unit 4: PUSDATIN */}
                <div className="bg-white rounded-xl border border-[#CBD5E1] p-4.5 hover:border-[#1E2B4C] transition-all flex flex-col justify-between shadow-2xs group">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#374774] bg-[#f0f3f8] px-2 py-0.5 rounded">
                        Sekretariat Jenderal
                      </span>
                      <ShieldCheck className="w-4 h-4 text-slate-400 group-hover:text-[#EAB630] transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#1E2B4C] leading-snug">
                        PUSDATIN & Biro BMN
                      </h4>
                      <p className="text-[11px] text-[#64748B] leading-relaxed mt-1">
                        Pusat kendali registrasi, verifikasi, dan audit data inventaris nasional.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B]">Status Layanan:</span>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Terintegrasi
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: PANDUAN STANDAR PENDATAAN & REGULASI BMN */}
            <section id="panduan" className="bg-white rounded-xl border border-[#CBD5E1] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#1E2B4C]" />
                <div>
                  <h3 className="text-sm font-bold text-[#1E2B4C] uppercase tracking-wider">
                    Ketentuan Inventarisasi Barang Milik Negara (BMN)
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Standar Operasional Prosedur Pengelolaan Perangkat TI di Lingkungan Kementerian PU
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-[#202938]">
                {/* Column 1: Format Penomoran */}
                <div className="space-y-2 border-l-2 border-[#EAB630] pl-3.5">
                  <h4 className="font-bold text-[#1E2B4C] text-xs">
                    1. Struktur Penomoran Special ID
                  </h4>
                  <p className="text-[#64748B] leading-relaxed text-[11px]">
                    Setiap perangkat operasional dinas wajib memiliki Special ID unik dengan struktur baku <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-bold">SP-YYYY-XXX</code> yang diterbitkan secara resmi oleh PUSDATIN.
                  </p>
                </div>

                {/* Column 2: Mutasi & Penempatan */}
                <div className="space-y-2 border-l-2 border-[#374774] pl-3.5">
                  <h4 className="font-bold text-[#1E2B4C] text-xs">
                    2. Mutasi & Peminjaman Dinas
                  </h4>
                  <p className="text-[#64748B] leading-relaxed text-[11px]">
                    Perpindahan perangkat antarpegawai atau antarsubdirektorat harus dilaporkan ke Petugas TI unit kerja untuk pemutakhiran data penempatan dalam SIM-BMN.
                  </p>
                </div>

                {/* Column 3: Pemeliharaan & Status Revoked */}
                <div className="space-y-2 border-l-2 border-emerald-600 pl-3.5">
                  <h4 className="font-bold text-[#1E2B4C] text-xs">
                    3. Pemutakhiran Spesifikasi & Revokasi
                  </h4>
                  <p className="text-[#64748B] leading-relaxed text-[11px]">
                    Penggantian komponen hardware (CPU, RAM, SSD) wajib dicatat. Perangkat yang rusak total atau ditarik dari peredaran akan berstatus <strong className="text-rose-600">REVOKED</strong>.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* =========================================================================
          PRINT VERIFICATION CERTIFICATE MODAL
         ========================================================================= */}
      <Modal
        isOpen={printModalOpen}
        onClose={() => setPrintModalOpen(false)}
        title="Lembar Bukti Verifikasi BMN Resmi"
        subtitle="Dokumen digital verifikasi inventaris perangkat Kementerian PU"
        maxWidth="max-w-xl"
      >
        {printModalOpen && resultData && (
          <div className="space-y-4 text-xs text-[#202938]">
            <div className="border border-slate-300 p-5 rounded-lg bg-white space-y-4 print:border-none print:p-0">
              {/* Header Letterhead */}
              <div className="flex items-center gap-3 border-b-2 border-slate-800 pb-3">
                <img src="/pu.jpg" alt="Logo PU" className="h-10 w-auto object-contain" />
                <div>
                  <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase block">
                    Kementerian Pekerjaan Umum Republik Indonesia
                  </span>
                  <span className="text-xs font-bold text-[#1E2B4C] block">
                    Pusat Data dan Teknologi Informasi (PUSDATIN)
                  </span>
                  <span className="text-[9px] text-[#64748B] block">
                    Sistem Inventarisasi Barang Milik Negara (SIM-BMN TI)
                  </span>
                </div>
              </div>

              {/* Title & Hash */}
              <div className="text-center py-1">
                <h3 className="font-bold text-sm tracking-tight uppercase text-[#1E2B4C]">
                  Bukti Verifikasi Perangkat TI
                </h3>
                <span className="text-[10px] font-semibold text-[#64748B]">
                  No. Bukti: BMN-{resultData?.specialId || specialId}-PU
                </span>
              </div>

              {/* Data Table Slip */}
              <div className="border border-slate-200 rounded-md divide-y divide-slate-200 text-[11px]">
                <div className="flex p-2.5 bg-slate-50 font-medium">
                  <span className="w-36 text-[#64748B]">Special ID</span>
                  <span className="font-bold text-[#1E2B4C]">{resultData?.specialId || specialId}</span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">Nama Pemegang</span>
                  <span className="font-semibold text-[#202938]">{resultData?.namaPengguna || '-'}</span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">Subdit / Penempatan</span>
                  <span>{resultData?.subdit || '-'}</span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">Jenis Perangkat</span>
                  <span className="font-medium text-[#374774]">{resultData?.jenis || '-'}</span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">Spesifikasi CPU</span>
                  <span>{resultData?.spesifikasi?.cpu || '-'}</span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">RAM & Storage</span>
                  <span>{resultData?.spesifikasi?.ram || '-'} &bull; {resultData?.spesifikasi?.storage || '-'}</span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">Status Keabsahan</span>
                  <span className={resultData?.specialIdStatus === 'REVOKED' ? 'text-[#DC4545] font-bold' : 'text-[#26966D] font-bold'}>
                    {resultData?.specialIdStatus === 'REVOKED' ? 'NONAKTIF / TELAH DICABUT (REVOKED)' : 'VALID & TERDAFTAR RESMI (AKTIF)'}
                  </span>
                </div>
                <div className="flex p-2.5">
                  <span className="w-36 text-[#64748B]">Keterangan</span>
                  <span className="text-[#64748B]">{resultData?.alasanPencabutan || resultData?.keterangan || '-'}</span>
                </div>
              </div>

              <div className="pt-2 text-[10px] text-[#64748B] flex items-center justify-between border-t border-slate-100">
                <span>Dokumen Resmi SIM-BMN Terverifikasi</span>
                <span>Pusat Data dan TI (PUSDATIN)</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8F0]">
              <Button variant="outline" size="sm" onClick={() => setPrintModalOpen(false)}>
                Tutup
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={Printer}
                onClick={() => window.print()}
              >
                Cetak Dokumen
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
