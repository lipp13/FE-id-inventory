import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Laptop,
  Monitor,
  CheckCircle2,
  HardDrive,
  PlusCircle,
  ArrowRight,
  Download,
  Building2,
} from 'lucide-react';
import { deviceService } from '../../services/deviceService';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const DashboardPage = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [stats, setStats] = useState({
    totalDevices: 0,
    totalPC: 0,
    totalLaptop: 0,
    activeSpecialIds: 0,
  });
  const [subditDistribution, setSubditDistribution] = useState([]);
  const [recentDevices, setRecentDevices] = useState([]);
  const [filteredDevices, setFilteredDevices] = useState([]);
  const [activeFilterTab, setActiveFilterTab] = useState('ALL'); // 'ALL' | 'LAPTOP' | 'PC' | 'ACTIVE' | 'REVOKED'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      const res = await deviceService.getAll({ limit: 10 });
      if (res.success) {
        setRecentDevices(res.data);
        setFilteredDevices(res.data);

        const allRes = await deviceService.getAll({ limit: 1000 });
        if (allRes.success) {
          const all = allRes.data;
          const pcCount = all.filter(
            (d) =>
              d.jenis?.toLowerCase().includes('desktop') ||
              d.jenis?.toLowerCase().includes('pc') ||
              d.jenis?.toLowerCase().includes('workstation')
          ).length;
          const laptopCount = all.filter(
            (d) =>
              d.jenis?.toLowerCase().includes('laptop') ||
              d.jenis?.toLowerCase().includes('macbook') ||
              d.jenis?.toLowerCase().includes('notebook')
          ).length;
          const activeCount = all.filter((d) => d.specialIdStatus === 'ACTIVE').length;

          // Calculate subdit breakdown
          const subditMap = {};
          all.forEach((d) => {
            subditMap[d.subdit] = (subditMap[d.subdit] || 0) + 1;
          });
          const dist = Object.entries(subditMap).map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / all.length) * 100) || 0,
          }));

          setSubditDistribution(dist);
          setStats({
            totalDevices: all.length,
            totalPC: pcCount,
            totalLaptop: laptopCount,
            activeSpecialIds: activeCount,
          });
        }
      }
      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const handleFilterTab = (tab) => {
    setActiveFilterTab(tab);
    if (tab === 'ALL') {
      setFilteredDevices(recentDevices);
    } else if (tab === 'LAPTOP') {
      setFilteredDevices(
        recentDevices.filter(
          (d) =>
            d.jenis?.toLowerCase().includes('laptop') ||
            d.jenis?.toLowerCase().includes('macbook')
        )
      );
    } else if (tab === 'PC') {
      setFilteredDevices(
        recentDevices.filter(
          (d) =>
            d.jenis?.toLowerCase().includes('desktop') ||
            d.jenis?.toLowerCase().includes('pc')
        )
      );
    } else if (tab === 'ACTIVE') {
      setFilteredDevices(recentDevices.filter((d) => d.specialIdStatus === 'ACTIVE'));
    } else if (tab === 'REVOKED') {
      setFilteredDevices(recentDevices.filter((d) => d.specialIdStatus === 'REVOKED'));
    }
  };

  const handleExportCsv = () => {
    if (recentDevices.length === 0) return;
    const headers = 'Special ID,Subdit,Nama Pengguna,Jenis,CPU,RAM,Storage,Status\n';
    const rows = recentDevices
      .map(
        (d) =>
          `"${d.specialId}","${d.subdit}","${d.namaPengguna}","${d.jenis}","${d.cpu}","${d.ram}","${d.storage}","${d.specialIdStatus}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `inventaris-bmn-kemen-pu-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('File CSV inventaris berhasil diunduh.', 'Unduhan Selesai');
  };

  const pcPercent = stats.totalDevices ? Math.round((stats.totalPC / stats.totalDevices) * 100) : 0;
  const laptopPercent = stats.totalDevices ? Math.round((stats.totalLaptop / stats.totalDevices) * 100) : 0;
  const activePercent = stats.totalDevices ? Math.round((stats.activeSpecialIds / stats.totalDevices) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Executive Command Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold text-[#64748B] tracking-wider uppercase">
              Kementerian Pekerjaan Umum • PUSDATIN
            </span>
            <span className="text-[#94A3B8] text-xs">•</span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#26966D] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#26966D] animate-pulse"></span>
              <span>Sinkronisasi BMN Aktif</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#202938] tracking-tight">
            Dashboard Administrasi Perangkat
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Selamat bertugas, <strong className="text-[#202938]">{user?.name || 'Petugas'}</strong> ({user?.subdit || 'Unit Kerja TI'}).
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

      {/* 4 Focused Metrics with Micro-Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card className="hover:border-slate-300 transition-colors">
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Total Perangkat</span>
              <HardDrive className="w-4 h-4 text-[#374774]" />
            </div>
            <div className="text-2xl font-bold text-[#1E2B4C] tracking-tight">
              {loading ? '...' : stats.totalDevices}
            </div>
            <div className="mt-2.5">
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#374774] h-full rounded-full" style={{ width: '100%' }} />
              </div>
              <p className="text-[10px] text-[#64748B] mt-1.5 flex justify-between">
                <span>Terdata di PUSDATIN</span>
                <span className="font-semibold text-[#202938]">100%</span>
              </p>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:border-slate-300 transition-colors">
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Perangkat PC Desktop</span>
              <Monitor className="w-4 h-4 text-[#374774]" />
            </div>
            <div className="text-2xl font-bold text-[#1E2B4C] tracking-tight">
              {loading ? '...' : stats.totalPC}
            </div>
            <div className="mt-2.5">
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#374774] h-full rounded-full" style={{ width: `${pcPercent}%` }} />
              </div>
              <p className="text-[10px] text-[#64748B] mt-1.5 flex justify-between">
                <span>Porsi Desktop/AIO</span>
                <span className="font-semibold text-[#202938]">{pcPercent}%</span>
              </p>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:border-slate-300 transition-colors">
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Perangkat Laptop</span>
              <Laptop className="w-4 h-4 text-[#374774]" />
            </div>
            <div className="text-2xl font-bold text-[#1E2B4C] tracking-tight">
              {loading ? '...' : stats.totalLaptop}
            </div>
            <div className="mt-2.5">
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#EAB630] h-full rounded-full" style={{ width: `${laptopPercent}%` }} />
              </div>
              <p className="text-[10px] text-[#64748B] mt-1.5 flex justify-between">
                <span>Porsi Portabel/Laptop</span>
                <span className="font-semibold text-[#202938]">{laptopPercent}%</span>
              </p>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:border-slate-300 transition-colors">
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Special ID Aktif</span>
              <CheckCircle2 className="w-4 h-4 text-[#26966D]" />
            </div>
            <div className="text-2xl font-bold text-[#26966D] tracking-tight">
              {loading ? '...' : stats.activeSpecialIds}
            </div>
            <div className="mt-2.5">
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#26966D] h-full rounded-full" style={{ width: `${activePercent}%` }} />
              </div>
              <p className="text-[10px] text-[#64748B] mt-1.5 flex justify-between">
                <span>Rasio Validitas BMN</span>
                <span className="font-semibold text-[#26966D]">{activePercent}%</span>
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Subdit Distribution Breakdown Bar (Enterprise Polish) */}
      <Card>
        <CardHeader
          title="Distribusi Perangkat Antar Subdit"
          subtitle="Sebaran alokasi unit perangkat TI pada masing-masing unit kerja"
        />
        <CardBody className="p-4 sm:p-5">
          <div className="space-y-3">
            {subditDistribution.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-[#202938] flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#374774]" />
                    <span>{item.name}</span>
                  </span>
                  <span className="font-semibold text-xs text-[#64748B]">
                    <strong className="text-[#1E2B4C]">{item.count}</strong> unit ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#374774] h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(item.percentage, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Recent Devices Table with Filter Tabs */}
      <Card>
        <CardHeader
          title="Data Perangkat Terbaru"
          subtitle="Daftar inventaris yang terakhir didata atau dimodifikasi"
          action={
            <Link to="/admin/devices">
              <Button variant="ghost" size="sm" icon={ArrowRight}>
                Kelola Semua Data
              </Button>
            </Link>
          }
        />

        {/* Quick Filter Tabs */}
        <div className="px-5 pt-3 border-b border-[#E2E8F0] flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'ALL', label: 'Semua Perangkat' },
            { id: 'LAPTOP', label: 'Laptop Saja' },
            { id: 'PC', label: 'Desktop PC' },
            { id: 'ACTIVE', label: 'Special ID Aktif' },
            { id: 'REVOKED', label: 'Dicabut' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleFilterTab(tab.id)}
              className={`px-3 py-1.5 rounded-t text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                activeFilterTab === tab.id
                  ? 'border-[#374774] text-[#374774] font-semibold bg-slate-50'
                  : 'border-transparent text-[#64748B] hover:text-[#202938]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-2.5 px-4">Special ID</th>
                <th className="py-2.5 px-4">Pengguna & Subdit</th>
                <th className="py-2.5 px-4">Perangkat</th>
                <th className="py-2.5 px-4">Spesifikasi Singkat</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {filteredDevices.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-[#64748B]">
                    Tidak ada perangkat untuk filter yang dipilih.
                  </td>
                </tr>
              ) : (
                filteredDevices.map((dev) => (
                  <tr key={dev.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#1E2B4C] tracking-wide">
                      {dev.specialId}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#202938]">{dev.namaPengguna}</p>
                      <p className="text-[11px] text-[#64748B]">{dev.subdit}</p>
                    </td>
                    <td className="py-3 px-4 font-medium text-[#202938]">
                      {dev.jenis}
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">
                      <p className="truncate max-w-xs text-[#202938] font-medium">{dev.cpu}</p>
                      <p className="text-[11px]">{dev.ram} • {dev.storage}</p>
                    </td>
                    <td className="py-3 px-4">
                      <Badge>{dev.specialIdStatus}</Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link to={`/admin/devices/edit/${dev.id}`}>
                          <Button variant="outline" size="sm" className="h-7 px-2.5 text-xs">
                            Edit
                          </Button>
                        </Link>
                      </div>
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
