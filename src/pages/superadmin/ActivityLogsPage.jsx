import React, { useState, useEffect } from 'react';
import {
  Search,
  RotateCcw,
} from 'lucide-react';
import { activityLogService } from '../../services/activityLogService';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { Card, CardBody } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatDateTime } from '../../utils/helpers';

export const ActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [actionType, setActionType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchLogs = async () => {
    setLoading(true);
    const res = await activityLogService.getAll({
      search,
      actionType,
      startDate,
      endDate,
    });
    if (res.success) {
      setLogs(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, [search, actionType, startDate, endDate]);

  const handleResetFilters = () => {
    setSearch('');
    setActionType('');
    setStartDate('');
    setEndDate('');
  };

  const getActionBadge = (type) => {
    if (type?.includes('DELETE') || type?.includes('REVOKE')) {
      return <Badge variant="revoked">{type}</Badge>;
    }
    if (type?.includes('CREATE')) {
      return <Badge variant="active">{type}</Badge>;
    }
    if (type?.includes('UPDATE') || type?.includes('TOGGLE')) {
      return <Badge variant="warning">{type}</Badge>;
    }
    return <Badge variant="neutral">{type}</Badge>;
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-[10px] font-bold text-purple-700 tracking-wider uppercase block">
          Pencatatan Audit Trail
        </span>
        <h2 className="text-xl font-bold text-[#202938] tracking-tight mt-0.5">
          Riwayat Log Aktivitas
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Catatan kronologis seluruh tindakan modifikasi data perangkat, login, dan perubahan status Special ID.
        </p>
      </div>

      {/* Filter Card */}
      <Card>
        <CardBody className="p-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-4">
              <Input
                placeholder="Cari aktor atau deskripsi aktivitas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                icon={Search}
              />
            </div>
            <div className="sm:col-span-3">
              <Select
                placeholder="Semua Jenis Aksi"
                value={actionType}
                onChange={(e) => setActionType(e.target.value)}
                options={[
                  { value: 'LOGIN', label: 'LOGIN (Masuk Sesi)' },
                  { value: 'CREATE_DEVICE', label: 'CREATE_DEVICE (Tambah Perangkat)' },
                  { value: 'UPDATE_DEVICE', label: 'UPDATE_DEVICE (Edit Perangkat)' },
                  { value: 'DELETE_DEVICE', label: 'DELETE_DEVICE (Hapus Perangkat)' },
                  { value: 'REVOKE_SPECIAL_ID', label: 'REVOKE_SPECIAL_ID (Cabut ID)' },
                  { value: 'REACTIVATE_SPECIAL_ID', label: 'REACTIVATE_SPECIAL_ID (Aktifkan ID)' },
                  { value: 'CREATE_ADMIN', label: 'CREATE_ADMIN (Buat Akun)' },
                  { value: 'TOGGLE_ADMIN_STATUS', label: 'TOGGLE_ADMIN_STATUS (Ubah Status)' },
                ]}
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                type="date"
                label="Mulai Tanggal"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                type="date"
                label="Sampai Tanggal"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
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

      {/* Logs Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-2.5 px-3.5 w-40">Waktu (WIB)</th>
                <th className="py-2.5 px-3.5 min-w-[160px]">Aktor Pengguna</th>
                <th className="py-2.5 px-3.5">Peran</th>
                <th className="py-2.5 px-3.5 min-w-[150px]">Aksi</th>
                <th className="py-2.5 px-3.5 min-w-[260px]">Rincian Aktivitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-10 text-center text-[#64748B]">
                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-[#374774] border-t-transparent mb-1.5" />
                    <p className="text-xs">Memuat rekaman log aktivitas...</p>
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-6">
                    <EmptyState
                      title="Tidak ada catatan aktivitas ditemukan"
                      description="Coba sesuaikan kata kunci atau rentang tanggal pencarian."
                      actionLabel="Reset Filter"
                      onAction={handleResetFilters}
                    />
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-3.5 text-[11px] font-medium text-slate-600 whitespace-nowrap">
                      {formatDateTime(log.timestamp)}
                    </td>
                    <td className="py-3 px-3.5 font-semibold text-[#202938]">
                      <p>{log.actorName}</p>
                      <p className="text-[10px] text-[#64748B] font-normal">{log.actorEmail}</p>
                    </td>
                    <td className="py-3 px-3.5">
                      <Badge variant={log.role === 'SUPERADMIN' ? 'superadmin' : 'admin'}>
                        {log.role}
                      </Badge>
                    </td>
                    <td className="py-3 px-3.5">
                      {getActionBadge(log.actionType)}
                    </td>
                    <td className="py-3 px-3.5 text-[#202938] leading-relaxed">
                      {log.description}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
