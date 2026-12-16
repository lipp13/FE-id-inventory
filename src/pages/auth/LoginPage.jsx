import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email.trim()) {
      setFormError('Alamat email dinas instansi wajib diisi.');
      return;
    }
    if (!password.trim()) {
      setFormError('Kata sandi wajib diisi.');
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      toast.success(`Selamat datang, ${res.user.name}`, 'Autentikasi Berhasil');
      if (res.user.role === 'SUPERADMIN') {
        navigate('/superadmin');
      } else {
        navigate('/admin');
      }
    } else {
      const errMsg = res.error || 'Autentikasi gagal. Periksa kembali email dan kata sandi Anda.';
      setFormError(errMsg);
      toast.error(errMsg, 'Login Gagal');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 my-auto">
      <div className="w-full max-w-md">
        {/* Ministry Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-2 bg-white rounded-xl shadow-xs border border-slate-200 mb-3">
            <img
              src="/pu.jpg"
              alt="Logo Kementerian Pekerjaan Umum"
              className="h-12 w-auto object-contain mx-auto"
            />
          </div>
          <span className="text-[10px] font-bold text-[#EAB630] bg-[#1E2B4C] px-2.5 py-0.5 rounded tracking-wider uppercase inline-block mb-1.5">
            PUSDATIN KEMENTERIAN PEKERJAAN UMUM
          </span>
          <h2 className="text-xl font-extrabold text-[#1E2B4C] tracking-tight">
            Portal Administrasi Inventaris TI
          </h2>
          <p className="text-xs text-[#64748B] mt-1 max-w-xs mx-auto">
            Masuk untuk mengelola data perangkat, menerbitkan Special ID, dan memantau status aset BMN.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl border-2 border-slate-300 shadow-md overflow-hidden">
          {/* Top Gold Line */}
          <div className="h-1.5 w-full bg-[#EAB630]" />

          <div className="p-6 sm:p-7">
            {formError && (
              <div className="mb-5 p-3 bg-rose-50 border border-rose-200 text-[#DC4545] text-xs rounded-lg font-semibold leading-relaxed flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0"></span>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email Dinas / Akun Petugas"
                type="email"
                placeholder="nama@pu.go.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                required
              />

              <Input
                label="Kata Sandi Akun"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                required
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[#64748B] hover:text-[#202938] p-1 cursor-pointer"
                    aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
              />

              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={loading}
                className="w-full mt-2 font-bold bg-[#1E2B4C] hover:bg-[#162038] text-white h-10"
                icon={ArrowRight}
              >
                Masuk ke Sistem Administrasi
              </Button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#26966D]" />
              <span>Autentikasi Aman Terkoneksi SIM-BMN PUSDATIN</span>
            </div>
          </div>
        </div>

        {/* Public backlink */}
        <p className="text-center text-xs text-[#64748B] mt-5">
          <Link to="/" className="text-[#1E2B4C] hover:text-[#EAB630] font-semibold transition-colors flex items-center justify-center gap-1.5">
            <span>&larr;</span>
            <span>Kembali ke Halaman Pencarian Publik</span>
          </Link>
        </p>
      </div>
    </div>
  );
};
