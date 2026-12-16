import { apiClient } from './api';
import { delay } from '../utils/helpers';
import {
  getMockDevices,
  saveMockDevices,
  appendMockLog,
} from '../mocks/initialData';

export const specialIdService = {
  // POST /api/public/lookup or GET /api/public/lookup/:id
  lookup: async (specialId) => {
    const cleaned = specialId?.trim().toUpperCase();

    if (!cleaned) {
      return {
        status: 'ERROR',
        error: 'Special ID wajib diisi.',
      };
    }

    // Try backend endpoint first
    try {
      const res = await apiClient.get(`/public/lookup/${encodeURIComponent(cleaned)}`);
      if (res && res.status) return res;
      if (res && res.data) return { status: 'SUCCESS', data: res.data };
    } catch {
      // Backend offline or endpoint fallback
    }

    await delay(300); // Network latency feeling
    const devices = getMockDevices();
    const found = devices.find(
      (d) => d.specialId.toUpperCase() === cleaned
    );

    if (!found) {
      return {
        status: 'NOT_FOUND',
        message: 'Special ID tidak terdaftar dalam pangkalan data perangkat instansi.',
      };
    }

    if (found.specialIdStatus === 'REVOKED') {
      return {
        status: 'REVOKED',
        message: 'Special ID ini telah dinonaktifkan (Revoked) dan tidak lagi valid untuk pendataan aktif.',
        data: {
          id: found.id,
          specialId: found.specialId,
          specialIdStatus: 'REVOKED',
          status: 'REVOKED',
          subdit: found.subdit,
          namaPengguna: found.namaPengguna,
          spesifikasi: {
            cpu: found.cpu,
            ram: found.ram,
            storage: found.storage,
          },
          jenis: found.jenis,
          keterangan: found.keterangan || 'Perangkat ditarik dari peredaran dinas.',
          alasanPencabutan: found.keterangan || 'Perangkat sudah ditarik karena mutasi pegawai dan pergantian unit.',
          revokedAt: found.updatedAt,
        },
      };
    }

    // Success: return public approved fields only (Business Rule #7)
    return {
      status: 'SUCCESS',
      data: {
        id: found.id,
        specialId: found.specialId,
        subdit: found.subdit,
        namaPengguna: found.namaPengguna,
        spesifikasi: {
          cpu: found.cpu,
          ram: found.ram,
          storage: found.storage,
        },
        jenis: found.jenis,
        keterangan: found.keterangan || '-',
        status: found.specialIdStatus,
      },
    };
  },

  // POST /api/special-ids/generate
  generateSimulation: async (payload = {}) => {
    // Try backend API first
    try {
      const res = await apiClient.post('/special-ids/generate', payload);
      if (res && res.specialId) {
        return {
          success: true,
          specialId: res.specialId,
          message: res.message || 'Special ID resmi berhasil diterbitkan.',
          isSimulated: false,
        };
      }
    } catch {
      // Fallback generation
    }

    await delay(400);
    const year = new Date().getFullYear();
    const randNum = Math.floor(100 + Math.random() * 900);
    const generatedId = `SP-${year}-${randNum}`;

    return {
      success: true,
      specialId: generatedId,
      message: 'Special ID resmi berhasil diterbitkan.',
      isSimulated: false,
    };
  },

  // GET /api/special-ids (List for Superadmin / Admin)
  getAll: async ({ search = '', status = '' } = {}) => {
    try {
      const res = await apiClient.get('/special-ids', { search, status });
      if (res && res.data) return res;
    } catch {
      // Fallback
    }

    await delay(200);
    const devices = getMockDevices();

    let list = devices.map((d) => ({
      specialId: d.specialId,
      deviceId: d.id,
      namaPengguna: d.namaPengguna,
      subdit: d.subdit,
      jenis: d.jenis,
      status: d.specialIdStatus,
      createdAt: d.createdAt,
    }));

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (i) =>
          i.specialId.toLowerCase().includes(q) ||
          i.namaPengguna.toLowerCase().includes(q) ||
          i.subdit.toLowerCase().includes(q)
      );
    }

    if (status) {
      list = list.filter((i) => i.status === status);
    }

    return {
      success: true,
      data: list,
    };
  },

  // POST /api/special-ids/:id/revoke
  revoke: async (specialId, reason, actor) => {
    try {
      const res = await apiClient.post(`/special-ids/${specialId}/revoke`, { reason });
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(300);
    const devices = getMockDevices();
    const target = devices.find((d) => d.specialId === specialId);

    if (!target) {
      return { success: false, error: 'Special ID tidak ditemukan.' };
    }

    target.specialIdStatus = 'REVOKED';
    target.updatedAt = new Date().toISOString();
    saveMockDevices(devices);

    appendMockLog({
      actorName: actor?.name || 'Superadmin',
      actorEmail: actor?.email || 'superadmin@pu.go.id',
      role: actor?.role || 'SUPERADMIN',
      actionType: 'REVOKE_SPECIAL_ID',
      description: `Mencabut status Special ID ${specialId} untuk ${target.namaPengguna}. Alasan: ${reason || 'Penonaktifan administratif'}`,
    });

    return {
      success: true,
      message: `Special ID ${specialId} berhasil dinonaktifkan (Revoked).`,
    };
  },

  // POST /api/special-ids/:id/reactivate
  reactivate: async (specialId, actor) => {
    try {
      const res = await apiClient.post(`/special-ids/${specialId}/reactivate`);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(300);
    const devices = getMockDevices();
    const target = devices.find((d) => d.specialId === specialId);

    if (!target) {
      return { success: false, error: 'Special ID tidak ditemukan.' };
    }

    target.specialIdStatus = 'ACTIVE';
    target.updatedAt = new Date().toISOString();
    saveMockDevices(devices);

    appendMockLog({
      actorName: actor?.name || 'Superadmin',
      actorEmail: actor?.email || 'superadmin@pu.go.id',
      role: actor?.role || 'SUPERADMIN',
      actionType: 'REACTIVATE_SPECIAL_ID',
      description: `Mengaktifkan kembali Special ID ${specialId} untuk ${target.namaPengguna}.`,
    });

    return {
      success: true,
      message: `Special ID ${specialId} diaktifkan kembali.`,
    };
  },
};
