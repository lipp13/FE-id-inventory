import React, { useState, useEffect } from 'react';
import {
  Search,
  Eye,
  EyeOff,
  ShieldAlert,
  Copy,
  Check,
  RotateCcw,
  Download,
} from 'lucide-react';
import { specialIdService } from '../../services/specialIdService';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { Card, CardBody } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { copyToClipboard, formatDateTime, maskSpecialId } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export const SpecialIdsPage = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [specialIds, setSpecialIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [maskedView, setMaskedView] = useState(false);
  const [copiedId, setCopiedId] = useState('');

  // Revoke state
  const [targetToRevoke, setTargetToRevoke] = useState(null);
  const [revokeReason, setRevokeReason] = useState('Mutasi pegawai / Penonaktifan unit');
  const [isProcessing, setIsProcessing] = useState(false);

  // Reactivate state
  const [targetToReactivate, setTargetToReactivate] = useState(null);

  const fetchSpecialIds = async () => {
    setLoading(true);
    const res = await specialIdService.getAll({
      search,
      status: statusFilter,
    });
    if (res.success) {
      setSpecialIds(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSpecialIds();
  }, [search, statusFilter]);

  const handleCopy = async (idText) => {
    const ok = await copyToClipboard(idText);
    if (ok) {
      setCopiedId(idText);
      toast.success(`Special ID ${idText} berhasil disalin ke clipboard.`, 'Tersalin');
      setTimeout(() => setCopiedId(''), 2000);
    }
  };

  const handleExportCsv = () => {
    if (specialIds.length === 0) return;
    const headers = 'Special ID,Nama Pengguna,Subdit,Jenis Perangkat,Status,Tanggal Dibuat\n';
    const rows = specialIds
      .map(
        (i) =>
          `"${i.specialId}","${i.namaPengguna}","${i.subdit}","${i.jenis}","${i.status}","${i.createdAt}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `daftar-special-id-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Daftar Special ID berhasil diekspor ke file CSV.', 'Ekspor Selesai');
  };

  const handleRevokeConfirm = async () => {
    if (!targetToRevoke) return;
    setIsProcessing(true);
    const res = await specialIdService.revoke(targetToRevoke.specialId, revokeReason, user);
    if (res.success) {
      toast.success(res.message, 'Special ID Dicabut');
      setTargetToRevoke(null);
      fetchSpecialIds();
    } else {
      toast.error(res.error || 'Gagal mencabut status Special ID.', 'Pencabutan Gagal');
    }
    setIsProcessing(false);
  };

  const handleReactivateConfirm = async () => {
    if (!targetToReactivate) return;
    setIsProcessing(true);
    const res = await specialIdService.reactivate(targetToReactivate.specialId, user);
    if (res.success) {
      toast.success(res.message, 'Special ID Diaktifkan');
      setTargetToReactivate(null);
      fetchSpecialIds();
    } else {
      toast.error(res.error || 'Gagal mengaktifkan kembali Special ID.', 'Aktivasi Gagal');
    }
    setIsProcessing(false);
  };

  const activeCount = specialIds.filter((s) => s.status === 'ACTIVE').length;
  const revokedCount = specialIds.filter((s) => s.status === 'REVOKED').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase block">
            Pengawasan Identifikasi
          </span>
          <h2 className="text-xl font-bold text-[#202938] tracking-tight mt-0.5">
            Riwayat & Status Special ID
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Daftar kode Special ID yang diterbitkan beserta status keabsahannya dalam verifikasi publik.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            icon={Download}
          >
            Export CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMaskedView(!maskedView)}
            icon={maskedView ? Eye : EyeOff}
          >
            {maskedView ? 'Buka Masking ID' : 'Masking Kode ID'}
          </Button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-white p-3 rounded-md border border-[#E2E8F0] flex items-center justify-between">
          <span className="text-[#64748B]">Total Special ID Diterbitkan</span>
          <span className="font-bold text-[#1E2B4C] text-sm">{specialIds.length}</span>
        </div>
        <div className="bg-white p-3 rounded-md border border-[#E2E8F0] flex items-center justify-between">
          <span className="text-[#64748B]">Status Aktif (Valid)</span>
          <span className="font-bold text-[#26966D] text-sm">{activeCount}</span>
        </div>
        <div className="bg-white p-3 rounded-md border border-[#E2E8F0] flex items-center justify-between">
          <span className="text-[#64748B]">Status Dicabut (Revoked)</span>
          <span className="font-bold text-[#DC4545] text-sm">{revokedCount}</span>
        </div>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardBody className="p-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-8">
              <Input
                placeholder="Cari kode Special ID, nama pengguna, atau subdit..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                icon={Search}
              />
            </div>
            <div className="sm:col-span-3">
              <Select
                placeholder="Semua Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { value: 'ACTIVE', label: 'Aktif (Active)' },
                  { value: 'REVOKED', label: 'Dicabut (Revoked)' },
                ]}
              />
            </div>
            <div className="sm:col-span-1">
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('');
                }}
                className="w-full h-9 p-0"
                title="Reset Filter"
              >
                <RotateCcw className="w-4 h-4 text-[#64748B]" />
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Special ID Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-2.5 px-3.5 min-w-[140px]">Kode Special ID</th>
                <th className="py-2.5 px-3.5 min-w-[160px]">Nama Pengguna</th>
                <th className="py-2.5 px-3.5 min-w-[180px]">Subdit</th>
                <th className="py-2.5 px-3.5 min-w-[140px]">Jenis Perangkat</th>
                <th className="py-2.5 px-3.5">Status ID</th>
                <th className="py-2.5 px-3.5 min-w-[140px]">Tanggal Dibuat</th>
                <th className="py-2.5 px-3.5 text-right min-w-[140px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-[#64748B]">
                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-[#374774] border-t-transparent mb-1.5" />
                    <p className="text-xs">Memuat status Special ID...</p>
                  </td>
                </tr>
              ) : specialIds.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-6">
                    <EmptyState
                      title="Tidak ada Special ID ditemukan"
                      description="Sesuaikan filter pencarian atau status di atas."
                    />
                  </td>
                </tr>
              ) : (
                specialIds.map((item) => {
                  const displayId = maskSpecialId(item.specialId, maskedView);
                  const isRevoked = item.status === 'REVOKED';

                  return (
                    <tr key={item.specialId} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-3.5 font-bold text-[#1E2B4C] tracking-wide">
                        <div className="flex items-center gap-1.5">
                          <span>{displayId}</span>
                          <button
                            onClick={() => handleCopy(item.specialId)}
                            className="text-[#94A3B8] hover:text-[#374774] p-0.5 rounded transition-colors"
                            title="Salin Special ID Asli"
                          >
                            {copiedId === item.specialId ? (
                              <Check className="w-3.5 h-3.5 text-[#26966D]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-3.5 font-semibold text-[#202938]">
                        {item.namaPengguna}
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B]">
                        {item.subdit}
                      </td>
                      <td className="py-3 px-3.5 font-medium text-[#202938]">
                        {item.jenis}
                      </td>
                      <td className="py-3 px-3.5">
                        <Badge>{item.status}</Badge>
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B]">
                        {formatDateTime(item.createdAt)}
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {isRevoked ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setTargetToReactivate(item)}
                              className="h-7 px-2.5 text-xs text-[#26966D] border-emerald-200 hover:bg-emerald-50"
                            >
                              Aktifkan
                            </Button>
                          ) : (
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() => setTargetToRevoke(item)}
                              className="h-7 px-2.5 text-xs"
                            >
                              Cabut ID
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* REVOKE DIALOG */}
      <Modal
        isOpen={!!targetToRevoke}
        onClose={() => setTargetToRevoke(null)}
        title="Pencabutan Special ID"
        subtitle={`Special ID: ${targetToRevoke?.specialId}`}
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs">
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-md text-[#DC4545] flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-[#DC4545] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Special ID yang dicabut (Revoked) tidak lagi dapat digunakan oleh pengguna pada portal pencarian publik.
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#202938] mb-1.5">
              Alasan Pencabutan ID
            </label>
            <input
              type="text"
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              className="w-full bg-white text-[#202938] border border-[#E2E8F0] rounded-md p-2 text-xs focus:outline-none focus:border-[#DC4545] focus:ring-1 focus:ring-[#DC4545]"
              placeholder="Contoh: Perangkat mutasi / pergantian unit"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8F0]">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTargetToRevoke(null)}
              disabled={isProcessing}
            >
              Batal
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleRevokeConfirm}
              isLoading={isProcessing}
            >
              Ya, Cabut ID
            </Button>
          </div>
        </div>
      </Modal>

      {/* REACTIVATE CONFIRM DIALOG */}
      <ConfirmDialog
        isOpen={!!targetToReactivate}
        onClose={() => setTargetToReactivate(null)}
        onConfirm={handleReactivateConfirm}
        isLoading={isProcessing}
        title="Aktifkan Kembali Special ID?"
        message={`Apakah Anda yakin ingin mengembalikan status Special ID "${targetToReactivate?.specialId}" menjadi ACTIVE sehingga dapat diverifikasi kembali oleh publik?`}
        confirmText="Ya, Aktifkan"
        cancelText="Batal"
        variant="info"
      />
    </div>
  );
};
