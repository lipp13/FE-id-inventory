import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  History,
  Laptop,
  ArrowRight,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { deviceService } from '../../services/deviceService';
import { activityLogService } from '../../services/activityLogService';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatDateTime } from '../../utils/helpers';

export const SuperadminDashboardPage = () => {
  const [stats, setStats] = useState({
    totalAdmins: 0,
    activeAdmins: 0,
    totalDevices: 0,
    totalLogs: 0,
  });
  const [recentLogs, setRecentLogs] = useState([]);
  const [recentAdmins, setRecentAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSuperStats = async () => {
      setLoading(true);
      const [admRes, devRes, logRes] = await Promise.all([
        adminService.getAll(),
        deviceService.getAll({ limit: 1000 }),
        activityLogService.getAll(),
      ]);

      if (admRes.success) {
        const admins = admRes.data;
        const active = admins.filter((a) => a.status === 'ACTIVE').length;
        setRecentAdmins(admins.slice(0, 4));
        setStats((prev) => ({
          ...prev,
          totalAdmins: admins.length,
          activeAdmins: active,
        }));
      }

      if (devRes.success) {
        setStats((prev) => ({
          ...prev,
          totalDevices: devRes.data.length,
        }));
      }

      if (logRes.success) {
        setRecentLogs(logRes.data.slice(0, 5));
        setStats((prev) => ({
          ...prev,
          totalLogs: logRes.data.length,
        }));
      }

      setLoading(false);
    };

    fetchSuperStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <span className="text-[10px] font-bold text-purple-700 tracking-wider uppercase block">
            Konsol Pengawasan & Otoritas Sistem
          </span>
          <h2 className="text-xl font-bold text-[#202938] tracking-tight mt-0.5">
            Dashboard Superadmin
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Pusat tata kelola akun administrator instansi dan audit trail aktivitas Kementerian Pekerjaan Umum.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/superadmin/admins">
            <Button variant="primary" icon={Users} size="md">
              Manajemen Admin
            </Button>
          </Link>
          <Link to="/superadmin/activity-logs">
            <Button variant="outline" icon={History} size="md">
              Riwayat Aktivitas
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card>
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Akun Administrator</span>
              <Users className="w-4 h-4 text-purple-700" />
            </div>
            <div className="text-2xl font-bold text-[#202938]">
              {loading ? '...' : stats.totalAdmins}
            </div>
            <p className="text-[11px] text-[#26966D] font-medium mt-1">
              {stats.activeAdmins} akun berstatus aktif
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Inventaris Perangkat</span>
              <Laptop className="w-4 h-4 text-[#374774]" />
            </div>
            <div className="text-2xl font-bold text-[#202938]">
              {loading ? '...' : stats.totalDevices}
            </div>
            <p className="text-[11px] text-[#64748B] mt-1">Total unit kerja terdata</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Log Aktivitas</span>
              <History className="w-4 h-4 text-[#374774]" />
            </div>
            <div className="text-2xl font-bold text-[#374774]">
              {loading ? '...' : stats.totalLogs}
            </div>
            <p className="text-[11px] text-[#64748B] mt-1">Audit log tercatat</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-4">
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-medium">Status Akses RBAC</span>
              <ShieldCheck className="w-4 h-4 text-[#26966D]" />
            </div>
            <div className="text-base font-bold text-[#26966D] mt-1">
              Terkontrol
            </div>
            <p className="text-[11px] text-[#64748B] mt-1">Otoritas peran ganda aktif</p>
          </CardBody>
        </Card>
      </div>

      {/* Two Column Section: Logs & Admins */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Audit Logs */}
        <Card>
          <CardHeader
            title="Riwayat Aktivitas Terkini"
            subtitle="Jejak audit aksi pengguna sistem inventaris"
            action={
              <Link to="/superadmin/activity-logs">
                <Button variant="ghost" size="sm" icon={ArrowRight}>
                  Lihat Semua
                </Button>
              </Link>
            }
          />
          <div className="divide-y divide-[#E2E8F0]">
            {recentLogs.map((log) => (
              <div key={log.id} className="p-3.5 flex items-start gap-3 hover:bg-slate-50/60 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-[#374774] mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs text-[#202938]">
                      {log.actorName}
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">
                      {formatDateTime(log.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">{log.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Admins Overview */}
        <Card>
          <CardHeader
            title="Akun Administrator Terdaftar"
            subtitle="Petugas pengelola pendataan di setiap unit"
            action={
              <Link to="/superadmin/admins">
                <Button variant="ghost" size="sm" icon={ArrowRight}>
                  Kelola Akun
                </Button>
              </Link>
            }
          />
          <div className="divide-y divide-[#E2E8F0]">
            {recentAdmins.map((adm) => (
              <div key={adm.id} className="p-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-slate-100 flex items-center justify-center font-bold text-xs text-[#374774]">
                    {adm.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#202938]">{adm.name}</p>
                    <p className="text-[11px] text-[#64748B]">{adm.email} • {adm.subdit}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={adm.role === 'SUPERADMIN' ? 'superadmin' : 'admin'}>
                    {adm.role}
                  </Badge>
                  <Badge>{adm.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
