import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  KeyRound,
  Copy,
  Check,
  Info,
  AlertCircle,
  Lock,
  Sparkles,
} from 'lucide-react';
import { deviceService } from '../../services/deviceService';
import { specialIdService } from '../../services/specialIdService';
import { SUBDIT_OPTIONS, DEVICE_TYPE_OPTIONS } from '../../mocks/initialData';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { copyToClipboard } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export const DeviceFormPage = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    subdit: '',
    namaPengguna: '',
    cpu: '',
    ram: '',
    storage: '',
    jenis: '',
    keterangan: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);

  // Special ID state
  const [specialId, setSpecialId] = useState('');
  const [isGeneratingId, setIsGeneratingId] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      setLoading(true);
      deviceService.getById(id).then((res) => {
        if (res.success && res.data) {
          setFormData({
            subdit: res.data.subdit || '',
            namaPengguna: res.data.namaPengguna || '',
            cpu: res.data.cpu || '',
            ram: res.data.ram || '',
            storage: res.data.storage || '',
            jenis: res.data.jenis || '',
            keterangan: res.data.keterangan || '',
          });
          setSpecialId(res.data.specialId || '');
        } else {
          toast.error('Perangkat tidak ditemukan dalam sistem.', 'Data Tidak Ditemukan');
          navigate('/admin/devices');
        }
        setLoading(false);
      });
    }
  }, [id, isEditMode, navigate, toast]);

  // Check whether all required specification fields are filled
  const isFormComplete = Boolean(
    formData.subdit.trim() &&
    formData.namaPengguna.trim() &&
    formData.jenis.trim() &&
    formData.cpu.trim() &&
    formData.ram.trim() &&
    formData.storage.trim()
  );

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.subdit.trim()) newErrors.subdit = 'Subdit / Unit Kerja wajib dipilih.';
    if (!formData.namaPengguna.trim()) newErrors.namaPengguna = 'Nama pengguna perangkat wajib diisi.';
    if (!formData.jenis.trim()) newErrors.jenis = 'Jenis PC/Laptop wajib dipilih.';
    if (!formData.cpu.trim()) newErrors.cpu = 'CPU / Processor wajib diisi.';
    if (!formData.ram.trim()) newErrors.ram = 'Kapasitas RAM wajib diisi.';
    if (!formData.storage.trim()) newErrors.storage = 'Media penyimpanan (Storage) wajib diisi.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Enforce requirement: Specifications must be completed before generating Special ID!
  const handleGenerateId = async () => {
    const isValid = validate();
    if (!isValid) {
      toast.error(
        'Harap lengkapi seluruh rincian unit & spesifikasi hardware terlebih dahulu sebelum membuat Special ID.',
        'Spesifikasi Belum Lengkap'
      );
      // Smoothly scroll to the first unfilled error input
      setTimeout(() => {
        const firstErrorField = document.querySelector('select[class*="border-\\[\\#DC4545\\]"], input[class*="border-\\[\\#DC4545\\]"]');
        if (firstErrorField) {
          firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstErrorField.focus?.();
        }
      }, 50);
      return;
    }

    setIsGeneratingId(true);
    try {
      const res = await specialIdService.generateSimulation({
        subdit: formData.subdit,
        namaPengguna: formData.namaPengguna,
      });
      if (res.success) {
        setSpecialId(res.specialId);
        setIsDirty(true);
        toast.success(`Special ID ${res.specialId} resmi berhasil diterbitkan.`, 'Special ID Diterbitkan');
      }
    } catch {
      toast.error('Gagal menerbitkan Special ID dari sistem BMN.', 'Kendala Sistem');
    } finally {
      setIsGeneratingId(false);
    }
  };

  const handleCopyId = async () => {
    if (!specialId) return;
    const ok = await copyToClipboard(specialId);
    if (ok) {
      setCopied(true);
      toast.success('Special ID berhasil disalin ke clipboard.', 'Tersalin');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validate required fields
    if (!validate()) {
      toast.error(
        'Mohon lengkapi seluruh kolom formulir wajib bertanda bintang (*) sebelum menyimpan.',
        'Formulir Belum Lengkap'
      );
      setTimeout(() => {
        const firstErrorField = document.querySelector('select[class*="border-\\[\\#DC4545\\]"], input[class*="border-\\[\\#DC4545\\]"]');
        if (firstErrorField) {
          firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstErrorField.focus?.();
        }
      }, 50);
      return;
    }

    // 2. Validate Special ID must exist before final saving
    if (!isEditMode && !specialId) {
      toast.error(
        'Special ID perangkat belum diterbitkan. Klik tombol "Generate Special ID" di bawah terlebih dahulu.',
        'Special ID Diperlukan'
      );
      const specialIdCard = document.getElementById('special-id-section');
      if (specialIdCard) {
        specialIdCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setSubmitting(true);
    try {
      if (isEditMode) {
        const res = await deviceService.update(id, formData, user);
        if (res.success) {
          toast.success(res.message, 'Perubahan Disimpan');
          setIsDirty(false);
          navigate('/admin/devices');
        } else {
          toast.error(res.error || 'Gagal memperbarui data.', 'Penyimpanan Gagal');
        }
      } else {
        const payload = {
          ...formData,
          specialId: specialId || undefined,
        };
        const res = await deviceService.create(payload, user);
        if (res.success) {
          toast.success(res.message, 'Perangkat Disimpan');
          setIsDirty(false);
          navigate('/admin/devices');
        } else {
          toast.error(res.error || 'Gagal menyimpan perangkat baru.', 'Penyimpanan Gagal');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      setShowLeaveConfirm(true);
    } else {
      navigate('/admin/devices');
    }
  };

  if (loading) {
    return (
      <div className="py-12 text-center text-[#64748B]">
        <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-[#374774] border-t-transparent mb-2" />
        <p className="text-xs font-medium">Memuat formulir perangkat...</p>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6 w-full">
      {/* Header with Breadcrumb and Back Button */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={handleCancel}
            className="p-2 rounded-lg text-[#64748B] hover:text-[#202938] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Kembali ke Data Perangkat"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase block truncate">
              Formulir Pendataan BMN
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#202938] tracking-tight mt-0.5 truncate">
              {isEditMode ? 'Edit Data Perangkat' : 'Tambah Perangkat Baru'}
            </h2>
            <p className="text-xs text-[#64748B] truncate">
              {isEditMode
                ? `Memperbarui rincian spesifikasi untuk ${formData.namaPengguna || 'perangkat'}`
                : 'Lengkapi spesifikasi perangkat kerja Kementerian Pekerjaan Umum'}
            </p>
          </div>
        </div>
      </div>

      {/* Modern Institutional Validation Alert (Crisp Crimson & Deep Navy - No Classic Yellow!) */}
      {hasErrors && (
        <div
          role="alert"
          className="bg-white border-2 border-rose-400 rounded-xl p-4 sm:p-4.5 flex items-start gap-3.5 shadow-md shadow-rose-900/5 animate-in fade-in duration-150 relative overflow-hidden"
        >
          <div className="w-1.5 absolute left-0 top-0 bottom-0 bg-[#DC4545]" />
          <div className="w-9 h-9 rounded-lg bg-rose-50 text-[#DC4545] border border-rose-200 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-rose-950 uppercase tracking-wider">
              Data Belum Lengkap ({Object.keys(errors).length} Kolom Wajib Masih Kosong)
            </h4>
            <p className="text-xs text-rose-800 mt-1 leading-relaxed">
              Seluruh kolom spesifikasi yang bertanda bintang (<span className="text-[#DC4545] font-bold">*</span>) wajib diisi sebelum nomor Special ID dapat diterbitkan atau disimpan ke dalam pangkalan data SIM-BMN.
            </p>
          </div>
        </div>
      )}

      {/* Main Form: Centered Single Column with Responsive Fields */}
      <form onSubmit={handleSubmit} className="space-y-6 w-full">
        {/* STEP 1: UNIT & HARDWARE SPECIFICATIONS (FILLED FIRST) */}
        <Card className="shadow-xs border border-[#E2E8F0]">
          <CardHeader
            title="1. Rincian Unit & Spesifikasi Hardware"
            subtitle="Lengkapi data penempatan dan rincian perangkat kerja sebelum menerbitkan ID"
          />
          <CardBody className="p-4 sm:p-6 space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <Select
                label="Subdit / Unit Penempatan"
                required
                options={SUBDIT_OPTIONS}
                value={formData.subdit}
                onChange={(e) => handleChange('subdit', e.target.value)}
                error={errors.subdit}
                placeholder="-- Pilih Subdit --"
              />

              <Input
                label="Nama Pengguna"
                required
                placeholder="Contoh: Budi Santoso, S.Kom."
                value={formData.namaPengguna}
                onChange={(e) => handleChange('namaPengguna', e.target.value)}
                error={errors.namaPengguna}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <Select
                label="Jenis PC/Laptop"
                required
                options={DEVICE_TYPE_OPTIONS}
                value={formData.jenis}
                onChange={(e) => handleChange('jenis', e.target.value)}
                error={errors.jenis}
                placeholder="-- Pilih Jenis Perangkat --"
              />

              <Input
                label="CPU / Processor"
                required
                placeholder="Contoh: Intel Core i7-13700 / AMD Ryzen 7"
                value={formData.cpu}
                onChange={(e) => handleChange('cpu', e.target.value)}
                error={errors.cpu}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <Input
                label="Kapasitas RAM"
                required
                placeholder="Contoh: 16 GB DDR5 / 32 GB LPDDR5"
                value={formData.ram}
                onChange={(e) => handleChange('ram', e.target.value)}
                error={errors.ram}
              />

              <Input
                label="Media Penyimpanan (Storage)"
                required
                placeholder="Contoh: 512 GB NVMe SSD / 1 TB SSD"
                value={formData.storage}
                onChange={(e) => handleChange('storage', e.target.value)}
                error={errors.storage}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                Keterangan Tambahan
              </label>
              <textarea
                rows={3}
                className="w-full bg-white text-[#202938] border border-[#CBD5E1] rounded-lg p-3 text-sm focus:outline-none focus:border-[#374774] focus:ring-2 focus:ring-[#374774]/20 placeholder:text-[#94A3B8] transition-all"
                placeholder="Nomor register BMN, lokasi ruangan, atau catatan pemeliharaan..."
                value={formData.keterangan}
                onChange={(e) => handleChange('keterangan', e.target.value)}
              />
            </div>
          </CardBody>
        </Card>

        {/* STEP 2: PENERBITAN SPECIAL ID PERANGKAT (SIM-BMN) */}
        <div id="special-id-section">
          <Card className={`shadow-xs border transition-all ${
            !isEditMode && !isFormComplete && !specialId
              ? 'border-slate-300'
              : 'border-[#E2E8F0]'
          }`}>
            <CardHeader
              title="2. Penerbitan Special ID Perangkat"
              subtitle="Nomor registrasi unik SIM-BMN yang diterbitkan oleh PUSDATIN"
            />
            <CardBody className="p-4 sm:p-5 space-y-4">
              {isEditMode ? (
                /* EDIT MODE: FIXED SPECIAL ID */
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
                  <div>
                    <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                      Special ID Terdaftar (Terkunci Permanen)
                    </span>
                    <span className="text-lg sm:text-xl font-bold text-[#1E2B4C] tracking-wide mt-0.5 block">
                      {specialId}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCopyId}
                    icon={copied ? Check : Copy}
                    className="sm:self-center self-start"
                  >
                    {copied ? 'Tersalin' : 'Salin ID'}
                  </Button>
                </div>
              ) : (
                /* CREATE MODE: WORKFLOW ENFORCED */
                <div className="space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
                    <div>
                      <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                        Status Special ID BMN
                      </span>
                      {specialId ? (
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-xl font-extrabold text-[#1E2B4C] tracking-wide">
                            {specialId}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            Terdaftar Resmi
                          </span>
                        </div>
                      ) : (
                        <div className="mt-1">
                          {isFormComplete ? (
                            <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                              Spesifikasi lengkap &bull; Siap diterbitkan
                            </p>
                          ) : (
                            <p className="text-xs text-[#64748B] flex items-center gap-1.5">
                              <Lock className="w-3.5 h-3.5 text-slate-400" />
                              Isi lengkap spesifikasi di Bagian 1 untuk membuka penerbitan ID
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons with Clear Visual State */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {specialId && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={handleCopyId}
                          icon={copied ? Check : Copy}
                        >
                          {copied ? 'Tersalin' : 'Salin'}
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant={isFormComplete || specialId ? 'primary' : 'outline'}
                        onClick={handleGenerateId}
                        isLoading={isGeneratingId}
                        icon={specialId ? KeyRound : isFormComplete ? KeyRound : Lock}
                        className={
                          !isFormComplete && !specialId
                            ? 'text-[#64748B] border-slate-300 hover:text-[#1E2B4C] hover:border-[#1E2B4C]'
                            : 'bg-[#1E2B4C] hover:bg-[#162038] text-white'
                        }
                      >
                        {specialId
                          ? 'Generate Ulang'
                          : isFormComplete
                          ? 'Generate Special ID'
                          : 'Lengkapi Data Dulu'}
                      </Button>
                    </div>
                  </div>

                  <div className="p-3 bg-[#f0f3f8] rounded-md text-[#374774] text-[11px] flex items-start gap-2 border border-[#d2dbe8]">
                    <Info className="w-4 h-4 text-[#374774] shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>Standar SIM-BMN:</strong> Nomor Special ID diterbitkan berdasar rincian spesifikasi unit dan diotentikasi secara unik di pangkalan data inventaris Kementerian Pekerjaan Umum.
                    </p>
                  </div>
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* STEP 3: ACTION BUTTONS (RESPONSIVE) */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleCancel}
            disabled={submitting}
            className="w-full sm:w-auto h-10 px-5 text-sm"
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={submitting}
            icon={Save}
            className="w-full sm:w-auto h-10 px-6 text-sm font-semibold bg-[#1E2B4C] hover:bg-[#162038] text-white shadow-xs"
          >
            {isEditMode ? 'Simpan Perubahan' : 'Simpan Data Perangkat'}
          </Button>
        </div>
      </form>

      {/* UNSAVED CHANGES CONFIRMATION */}
      <ConfirmDialog
        isOpen={showLeaveConfirm}
        onClose={() => setShowLeaveConfirm(false)}
        onConfirm={() => {
          setShowLeaveConfirm(false);
          navigate('/admin/devices');
        }}
        title="Tinggalkan Formulir?"
        message="Perubahan yang telah Anda ketik belum disimpan. Jika keluar sekarang, isian formulir akan hilang."
        confirmText="Tinggalkan"
        cancelText="Batal"
        variant="warning"
      />
    </div>
  );
};
