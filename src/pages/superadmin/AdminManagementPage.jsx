import React, { useState, useEffect } from 'react';
import {
  Search,
  PlusCircle,
  Edit2,
  UserCheck,
  UserX,
  RotateCcw,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { SUBDIT_OPTIONS } from '../../mocks/initialData';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { Card, CardBody } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatDateTime } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export const AdminManagementPage = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Add/Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'ADMIN',
    subdit: SUBDIT_OPTIONS[0],
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Toggle status dialog
  const [targetToggle, setTargetToggle] = useState(null);
  const [isToggling, setIsToggling] = useState(false);

  const fetchAdmins = async () => {
    setLoading(true);
    const res = await adminService.getAll({
      search,
      status: statusFilter,
    });
    if (res.success) {
      setAdmins(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdmins();
  }, [search, statusFilter]);

  const handleOpenAdd = () => {
    setEditingAdmin(null);
    setFormData({
      name: '',
      email: '',
      role: 'ADMIN',
      subdit: SUBDIT_OPTIONS[0],
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const handleOpenEdit = (adm) => {
    setEditingAdmin(adm);
    setFormData({
      name: adm.name,
      email: adm.email,
      role: adm.role,
      subdit: adm.subdit,
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Nama lengkap admin wajib diisi.';
    if (!formData.email.trim()) errs.email = 'Alamat email dinas wajib diisi.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Format email tidak valid.';
    if (!formData.subdit) errs.subdit = 'Subdit wajib dipilih.';

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Mohon lengkapi seluruh kolom formulir akun wajib.', 'Formulir Belum Lengkap');
      return;
    }

    setSubmitting(true);
    try {
      if (editingAdmin) {
        const res = await adminService.update(editingAdmin.id, formData, user);
        if (res.success) {
          toast.success(res.message, 'Data Admin Diperbarui');
          setModalOpen(false);
          fetchAdmins();
        } else {
          toast.error(res.error || 'Gagal memperbarui admin.', 'Pembaruan Gagal');
        }
      } else {
        const res = await adminService.create(formData, user);
        if (res.success) {
          toast.success(res.message, 'Akun Admin Dibuat');
          setModalOpen(false);
          fetchAdmins();
        } else {
          toast.error(res.error || 'Gagal menambahkan admin baru.', 'Pembuatan Gagal');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleConfirm = async () => {
    if (!targetToggle) return;
    setIsToggling(true);
    const res = await adminService.toggleStatus(targetToggle.id, user);
    if (res.success) {
      toast.success(res.message, 'Status Akun Diubah');
      setTargetToggle(null);
      fetchAdmins();
    } else {
      toast.error(res.error || 'Gagal mengubah status admin.', 'Perubahan Gagal');
    }
    setIsToggling(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <span className="text-[10px] font-bold text-purple-700 tracking-wider uppercase block">
            Pengelolaan Akun Pengguna
          </span>
          <h2 className="text-xl font-bold text-[#202938] tracking-tight mt-0.5">
            Manajemen Akun Administrator
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Kelola petugas pendataan perangkat, penugasan unit kerja, dan pengaturan hak akses.
          </p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={handleOpenAdd}>
          Tambah Admin
        </Button>
      </div>

      {/* Filter */}
      <Card>
        <CardBody className="p-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-8">
              <Input
                placeholder="Cari nama admin, email, atau unit kerja..."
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
                  { value: 'INACTIVE', label: 'Nonaktif (Inactive)' },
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

      {/* Admins Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-2.5 px-3.5 min-w-[160px]">Nama Lengkap</th>
                <th className="py-2.5 px-3.5 min-w-[180px]">Email Kedinasan</th>
                <th className="py-2.5 px-3.5">Peran</th>
                <th className="py-2.5 px-3.5 min-w-[180px]">Subdit / Penugasan</th>
                <th className="py-2.5 px-3.5">Status</th>
                <th className="py-2.5 px-3.5 min-w-[140px]">Terakhir Login</th>
                <th className="py-2.5 px-3.5 text-right min-w-[90px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-[#64748B]">
                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-purple-600 border-t-transparent mb-1.5" />
                    <p className="text-xs">Memuat daftar administrator...</p>
                  </td>
                </tr>
              ) : admins.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-6">
                    <EmptyState
                      title="Tidak ada akun admin ditemukan"
                      description="Sesuaikan kata kunci pencarian Anda."
                    />
                  </td>
                </tr>
              ) : (
                admins.map((adm) => {
                  const isActive = adm.status === 'ACTIVE';
                  const isSelf = user?.email === adm.email;

                  return (
                    <tr key={adm.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-3.5 font-semibold text-[#202938]">
                        {adm.name}
                        {isSelf && (
                          <span className="ml-1.5 text-[10px] bg-slate-100 text-[#64748B] px-1 py-0.2 rounded font-normal">
                            (Anda)
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3.5 text-slate-700 font-medium text-[11px]">
                        {adm.email}
                      </td>
                      <td className="py-3 px-3.5">
                        <Badge variant={adm.role === 'SUPERADMIN' ? 'superadmin' : 'admin'}>
                          {adm.role}
                        </Badge>
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B]">
                        {adm.subdit}
                      </td>
                      <td className="py-3 px-3.5">
                        <Badge>{adm.status}</Badge>
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B]">
                        {formatDateTime(adm.lastLogin)}
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleOpenEdit(adm)}
                            className="p-1.5 text-[#64748B] hover:text-[#374774] hover:bg-slate-100 rounded transition-colors cursor-pointer"
                            title="Edit Data Admin"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setTargetToggle(adm)}
                            disabled={adm.role === 'SUPERADMIN' && isActive}
                            className={`p-1.5 rounded transition-colors cursor-pointer ${
                              isActive
                                ? 'text-[#64748B] hover:text-[#DC4545] hover:bg-rose-50'
                                : 'text-[#64748B] hover:text-[#26966D] hover:bg-emerald-50'
                            } disabled:opacity-30 disabled:cursor-not-allowed`}
                            title={isActive ? 'Nonaktifkan Akun' : 'Aktifkan Akun'}
                          >
                            {isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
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
      </Card>

      {/* CREATE / EDIT MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingAdmin ? 'Edit Akun Administrator' : 'Tambah Akun Administrator'}
        subtitle="Lengkapi data kredensial petugas inventarisasi"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSubmitForm} className="space-y-3.5 text-xs">
          <Input
            label="Nama Lengkap"
            required
            placeholder="Contoh: Rahmat Hidayat, S.T."
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={formErrors.name}
          />

          <Input
            label="Email Dinas Kementerian PU"
            type="email"
            required
            placeholder="nama@pu.go.id"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={formErrors.email}
          />

          <Select
            label="Subdit / Penempatan Unit"
            required
            options={SUBDIT_OPTIONS}
            value={formData.subdit}
            onChange={(e) => setFormData({ ...formData, subdit: e.target.value })}
            error={formErrors.subdit}
          />

          <Select
            label="Peran Hak Akses"
            required
            options={[
              { value: 'ADMIN', label: 'Admin (Pengelola Perangkat)' },
              { value: 'SUPERADMIN', label: 'Superadmin (Akses Penuh)' },
            ]}
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setModalOpen(false)}
              disabled={submitting}
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={submitting}
            >
              {editingAdmin ? 'Simpan' : 'Buat Akun'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* TOGGLE STATUS DIALOG */}
      <ConfirmDialog
        isOpen={!!targetToggle}
        onClose={() => setTargetToggle(null)}
        onConfirm={handleToggleConfirm}
        isLoading={isToggling}
        title={
          targetToggle?.status === 'ACTIVE'
            ? 'Nonaktifkan Akun Admin?'
            : 'Aktifkan Kembali Akun Admin?'
        }
        message={
          targetToggle?.status === 'ACTIVE'
            ? `Akun "${targetToggle?.name}" (${targetToggle?.email}) akan dinonaktifkan dari akses login.`
            : `Akun "${targetToggle?.name}" (${targetToggle?.email}) akan diaktifkan kembali.`
        }
        confirmText={targetToggle?.status === 'ACTIVE' ? 'Nonaktifkan' : 'Aktifkan'}
        cancelText="Batal"
        variant={targetToggle?.status === 'ACTIVE' ? 'danger' : 'info'}
      />
    </div>
  );
};
