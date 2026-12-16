import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  PlusCircle,
  Edit2,
  Trash2,
  Eye,
  Copy,
  Check,
  RotateCcw,
  Download,
} from 'lucide-react';
import { deviceService } from '../../services/deviceService';
import { SUBDIT_OPTIONS, DEVICE_TYPE_OPTIONS } from '../../mocks/initialData';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { Card, CardBody } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Pagination } from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/EmptyState';
import { copyToClipboard, formatDateTime } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export const DevicesPage = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [devices, setDevices] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [subdit, setSubdit] = useState('');
  const [jenis, setJenis] = useState('');

  // Modals
  const [detailDevice, setDetailDevice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState('');

  const fetchDevices = async (page = 1) => {
    setLoading(true);
    const res = await deviceService.getAll({
      search,
      subdit,
      jenis,
      page,
      limit: 8,
    });
    if (res.success) {
      setDevices(res.data);
      setMeta(res.meta);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDevices(1);
  }, [search, subdit, jenis]);

  const handleCopy = async (idText) => {
    const ok = await copyToClipboard(idText);
    if (ok) {
      setCopiedId(idText);
      toast.success(`Special ID ${idText} berhasil disalin ke clipboard.`, 'Tersalin');
      setTimeout(() => setCopiedId(''), 2000);
    }
  };

  const handleExportCsv = () => {
    if (devices.length === 0) return;
    const headers = 'Special ID,Subdit,Nama Pengguna,Jenis,CPU,RAM,Storage,Status\n';
    const rows = devices
      .map(
        (d) =>
          `"${d.specialId}","${d.subdit}","${d.namaPengguna}","${d.jenis}","${d.cpu}","${d.ram}","${d.storage}","${d.specialIdStatus}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `daftar-inventaris-perangkat-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Daftar perangkat berhasil diekspor ke file CSV.', 'Ekspor Selesai');
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const res = await deviceService.delete(deleteTarget.id, user);
    if (res.success) {
      toast.success(res.message, 'Perangkat Dihapus');
      setDeleteTarget(null);
      fetchDevices(meta.page);
    } else {
      toast.error(res.error || 'Gagal menghapus perangkat.', 'Penghapusan Gagal');
    }
    setIsDeleting(false);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSubdit('');
    setJenis('');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase block">
            Pengelolaan Inventaris
          </span>
          <h2 className="text-xl font-bold text-[#202938] tracking-tight mt-0.5">
            Data Perangkat PC & Laptop
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Kelola spesifikasi teknis dan cetak label stiker barcode/QR Special ID untuk seluruh perangkat instansi.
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
          <Link to="/admin/devices/create">
            <Button variant="primary" icon={PlusCircle} size="sm">
              Tambah Perangkat
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card>
        <CardBody className="p-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-5">
              <Input
                placeholder="Cari nama pengguna, Special ID, atau Subdit..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                icon={Search}
              />
            </div>
            <div className="sm:col-span-3">
              <Select
                placeholder="Semua Subdit"
                value={subdit}
                onChange={(e) => setSubdit(e.target.value)}
                options={SUBDIT_OPTIONS}
              />
            </div>
            <div className="sm:col-span-3">
              <Select
                placeholder="Semua Jenis Perangkat"
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
                options={DEVICE_TYPE_OPTIONS}
              />
            </div>
            <div className="sm:col-span-1">
              <Button
                variant="outline"
                size="md"
                onClick={handleResetFilters}
                className="w-full h-9 p-0"
                title="Reset Filter"
              >
                <RotateCcw className="w-4 h-4 text-[#64748B]" />
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Main Devices Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-2.5 px-3.5 w-12 text-center">No</th>
                <th className="py-2.5 px-3.5 min-w-[130px]">Special ID</th>
                <th className="py-2.5 px-3.5 min-w-[160px]">Nama Pengguna</th>
                <th className="py-2.5 px-3.5 min-w-[180px]">Subdit</th>
                <th className="py-2.5 px-3.5 min-w-[140px]">Jenis</th>
                <th className="py-2.5 px-3.5 min-w-[220px]">Spesifikasi</th>
                <th className="py-2.5 px-3.5">Status</th>
                <th className="py-2.5 px-3.5 text-right min-w-[130px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-10 text-center text-[#64748B]">
                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-[#374774] border-t-transparent mb-1.5" />
                    <p className="text-xs">Memuat data inventaris...</p>
                  </td>
                </tr>
              ) : devices.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-6">
                    <EmptyState
                      title="Tidak ada perangkat ditemukan"
                      description="Tidak ada data yang sesuai dengan kriteria pencarian dan filter Anda."
                      actionLabel="Reset Filter"
                      onAction={handleResetFilters}
                    />
                  </td>
                </tr>
              ) : (
                devices.map((device, index) => {
                  const rowNumber = (meta.page - 1) * meta.limit + index + 1;
                  return (
                    <tr key={device.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-3.5 text-center font-medium text-[#64748B]">
                        {rowNumber}
                      </td>
                      <td className="py-3 px-3.5 font-bold text-[#1E2B4C] tracking-wide">
                        <div className="flex items-center gap-1.5">
                          <span>{device.specialId}</span>
                          <button
                            onClick={() => handleCopy(device.specialId)}
                            className="text-[#94A3B8] hover:text-[#374774] p-0.5 rounded transition-colors"
                            title="Salin Special ID"
                          >
                            {copiedId === device.specialId ? (
                              <Check className="w-3.5 h-3.5 text-[#26966D]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-3.5 font-semibold text-[#202938]">
                        {device.namaPengguna}
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B]">
                        {device.subdit}
                      </td>
                      <td className="py-3 px-3.5 font-medium text-[#202938]">
                        {device.jenis}
                      </td>
                      <td className="py-3 px-3.5 text-[#202938]">
                        <p className="font-medium text-[#202938] truncate max-w-xs">{device.cpu}</p>
                        <p className="text-[11px] text-[#64748B]">{device.ram} • {device.storage}</p>
                      </td>
                      <td className="py-3 px-3.5">
                        <Badge>{device.specialIdStatus}</Badge>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setDetailDevice(device)}
                            className="p-1.5 text-[#64748B] hover:text-[#374774] hover:bg-slate-100 rounded transition-colors cursor-pointer"
                            title="Detail Lengkap"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <Link to={`/admin/devices/edit/${device.id}`}>
                            <button
                              className="p-1.5 text-[#64748B] hover:text-[#374774] hover:bg-slate-100 rounded transition-colors cursor-pointer"
                              title="Edit Perangkat"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </Link>
                          <button
                            onClick={() => setDeleteTarget(device)}
                            className="p-1.5 text-[#64748B] hover:text-[#DC4545] hover:bg-rose-50 rounded transition-colors cursor-pointer"
                            title="Hapus Perangkat"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {meta.total > 0 && (
          <div className="px-4 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              total={meta.total}
              limit={meta.limit}
              onPageChange={(p) => fetchDevices(p)}
            />
          </div>
        )}
      </Card>

      {/* DETAIL MODAL */}
      <Modal
        isOpen={!!detailDevice}
        onClose={() => setDetailDevice(null)}
        title="Detail Spesifikasi Perangkat"
        subtitle="Informasi lengkap inventaris unit kerja"
        maxWidth="max-w-lg"
      >
        {detailDevice && (
          <div className="space-y-4 text-xs">
            {/* Header Special ID Box */}
            <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#64748B] tracking-wider block">
                  Special ID Terdaftar
                </span>
                <span className="text-lg font-bold text-[#1E2B4C] tracking-wide">
                  {detailDevice.specialId}
                </span>
              </div>
              <Badge>{detailDevice.specialIdStatus}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <span className="text-[#64748B] block text-[11px]">Nama Pengguna</span>
                <span className="font-semibold text-[#202938] text-sm">{detailDevice.namaPengguna}</span>
              </div>
              <div>
                <span className="text-[#64748B] block text-[11px]">Subdit / Unit Kerja</span>
                <span className="font-medium text-[#202938]">{detailDevice.subdit}</span>
              </div>
            </div>

            <div className="p-3 bg-white rounded-md border border-[#E2E8F0] space-y-1.5">
              <span className="font-bold text-[#202938] block text-[11px] uppercase tracking-wider text-[#64748B]">
                Spesifikasi Teknis
              </span>
              <div className="grid grid-cols-1 gap-1 text-[#202938]">
                <div><span className="text-[#64748B]">Jenis Perangkat:</span> <span className="font-medium">{detailDevice.jenis}</span></div>
                <div><span className="text-[#64748B]">Processor (CPU):</span> <span className="font-medium">{detailDevice.cpu}</span></div>
                <div><span className="text-[#64748B]">RAM:</span> <span className="font-medium">{detailDevice.ram}</span></div>
                <div><span className="text-[#64748B]">Media Penyimpanan:</span> <span className="font-medium">{detailDevice.storage}</span></div>
              </div>
            </div>

            <div>
              <span className="text-[#64748B] block text-[11px] mb-1">Keterangan Tambahan</span>
              <p className="text-[#202938] bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0] leading-relaxed">
                {detailDevice.keterangan || 'Tidak ada keterangan tambahan.'}
              </p>
            </div>

            <div className="pt-2 flex justify-between items-center text-[10px] text-[#94A3B8] border-t border-[#E2E8F0]">
              <span>Tercatat: {formatDateTime(detailDevice.createdAt)}</span>
              <span>Pembaruan: {formatDateTime(detailDevice.updatedAt)}</span>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Link to={`/admin/devices/edit/${detailDevice.id}`}>
                <Button size="sm" variant="primary">
                  Edit Data
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Modal>

      {/* DELETE CONFIRM DIALOG */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Hapus Data Perangkat?"
        message={`Apakah Anda yakin ingin menghapus data perangkat "${deleteTarget?.namaPengguna}" dengan Special ID ${deleteTarget?.specialId}? Tindakan ini bersifat permanen.`}
        confirmText="Ya, Hapus Data"
        cancelText="Batal"
      />
    </div>
  );
};
