import { apiClient } from './api';
import { delay } from '../utils/helpers';
import {
  getMockAdmins,
  saveMockAdmins,
  appendMockLog,
} from '../mocks/initialData';

export const adminService = {
  // GET /api/admins
  getAll: async ({ search = '', status = '' } = {}) => {
    try {
      const res = await apiClient.get('/admins', { search, status });
      if (res && res.data) return res;
    } catch {
      // Fallback
    }

    await delay(250);
    let admins = getMockAdmins();

    if (search) {
      const q = search.toLowerCase();
      admins = admins.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.email.toLowerCase().includes(q) ||
          a.subdit.toLowerCase().includes(q)
      );
    }

    if (status) {
      admins = admins.filter((a) => a.status === status);
    }

    return {
      success: true,
      data: admins,
    };
  },

  // POST /api/admins
  create: async (data, actor) => {
    try {
      const res = await apiClient.post('/admins', data);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(350);
    const admins = getMockAdmins();

    if (admins.some((a) => a.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'Email tersebut sudah terdaftar.' };
    }

    const newAdmin = {
      id: `adm-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role || 'ADMIN',
      subdit: data.subdit || 'Subdit Infrastruktur & Jaringan',
      status: 'ACTIVE',
      lastLogin: null,
      createdAt: new Date().toISOString(),
    };

    saveMockAdmins([newAdmin, ...admins]);

    appendMockLog({
      actorName: actor?.name || 'Superadmin',
      actorEmail: actor?.email || 'superadmin@pu.go.id',
      role: actor?.role || 'SUPERADMIN',
      actionType: 'CREATE_ADMIN',
      description: `Membuat akun admin baru: ${newAdmin.name} (${newAdmin.email})`,
    });

    return {
      success: true,
      data: newAdmin,
      message: 'Akun Admin berhasil dibuat.',
    };
  },

  // PUT /api/admins/:id
  update: async (id, updateFields, actor) => {
    try {
      const res = await apiClient.put(`/admins/${id}`, updateFields);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(300);
    const admins = getMockAdmins();
    const index = admins.findIndex((a) => a.id === id);

    if (index === -1) {
      return { success: false, error: 'Admin tidak ditemukan.' };
    }

    const updated = {
      ...admins[index],
      ...updateFields,
    };

    admins[index] = updated;
    saveMockAdmins(admins);

    appendMockLog({
      actorName: actor?.name || 'Superadmin',
      actorEmail: actor?.email || 'superadmin@pu.go.id',
      role: actor?.role || 'SUPERADMIN',
      actionType: 'UPDATE_ADMIN',
      description: `Memperbarui data akun admin: ${updated.name} (${updated.email})`,
    });

    return {
      success: true,
      data: updated,
      message: 'Data akun Admin berhasil diperbarui.',
    };
  },

  // PUT /api/admins/:id/toggle-status
  toggleStatus: async (id, actor) => {
    try {
      const res = await apiClient.put(`/admins/${id}/toggle-status`);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(300);
    const admins = getMockAdmins();
    const target = admins.find((a) => a.id === id);

    if (!target) {
      return { success: false, error: 'Admin tidak ditemukan.' };
    }

    if (target.role === 'SUPERADMIN' && target.status === 'ACTIVE') {
      return { success: false, error: 'Tidak dapat menonaktifkan akun Superadmin utama.' };
    }

    const newStatus = target.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    target.status = newStatus;
    saveMockAdmins(admins);

    appendMockLog({
      actorName: actor?.name || 'Superadmin',
      actorEmail: actor?.email || 'superadmin@pu.go.id',
      role: actor?.role || 'SUPERADMIN',
      actionType: 'TOGGLE_ADMIN_STATUS',
      description: `Mengubah status akun ${target.name} menjadi ${newStatus}`,
    });

    return {
      success: true,
      data: target,
      message: `Status akun ${target.name} diubah menjadi ${newStatus}.`,
    };
  },
};
