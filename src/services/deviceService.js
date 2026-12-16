import { apiClient } from './api';
import { delay } from '../utils/helpers';
import {
  getMockDevices,
  saveMockDevices,
  appendMockLog,
} from '../mocks/initialData';

export const deviceService = {
  // GET /api/devices
  getAll: async ({ search = '', subdit = '', jenis = '', page = 1, limit = 10 } = {}) => {
    try {
      const res = await apiClient.get('/devices', { search, subdit, jenis, page, limit });
      if (res && res.data) return res;
    } catch {
      // Fallback
    }

    await delay(250);
    const devices = getMockDevices();

    let filtered = devices.filter((d) => {
      const matchSearch =
        !search ||
        d.namaPengguna?.toLowerCase().includes(search.toLowerCase()) ||
        d.specialId?.toLowerCase().includes(search.toLowerCase()) ||
        d.subdit?.toLowerCase().includes(search.toLowerCase()) ||
        d.jenis?.toLowerCase().includes(search.toLowerCase());

      const matchSubdit = !subdit || d.subdit === subdit;
      const matchJenis = !jenis || d.jenis?.toLowerCase().includes(jenis.toLowerCase());

      return matchSearch && matchSubdit && matchJenis;
    });

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const start = (page - 1) * limit;
    const paginated = filtered.slice(start, start + limit);

    return {
      success: true,
      data: paginated,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  },

  // GET /api/devices/:id
  getById: async (id) => {
    try {
      const res = await apiClient.get(`/devices/${id}`);
      if (res && res.data) return res;
    } catch {
      // Fallback
    }

    await delay(200);
    const devices = getMockDevices();
    const found = devices.find((d) => d.id === id);
    if (!found) {
      return { success: false, error: 'Data perangkat tidak ditemukan' };
    }
    return { success: true, data: found };
  },

  // POST /api/devices
  create: async (deviceData, actor) => {
    try {
      const res = await apiClient.post('/devices', deviceData);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(350);
    const devices = getMockDevices();

    const newDevice = {
      id: `dev-${Date.now()}`,
      specialId: deviceData.specialId || `SP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      specialIdStatus: 'ACTIVE',
      subdit: deviceData.subdit,
      namaPengguna: deviceData.namaPengguna,
      cpu: deviceData.cpu,
      ram: deviceData.ram,
      storage: deviceData.storage,
      jenis: deviceData.jenis,
      keterangan: deviceData.keterangan || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updated = [newDevice, ...devices];
    saveMockDevices(updated);

    appendMockLog({
      actorName: actor?.name || 'Admin',
      actorEmail: actor?.email || 'admin@pu.go.id',
      role: actor?.role || 'ADMIN',
      actionType: 'CREATE_DEVICE',
      description: `Menambahkan perangkat untuk ${newDevice.namaPengguna} (${newDevice.specialId})`,
    });

    return {
      success: true,
      data: newDevice,
      message: 'Perangkat berhasil ditambahkan.',
    };
  },

  // PUT /api/devices/:id
  update: async (id, updatedFields, actor) => {
    try {
      const res = await apiClient.put(`/devices/${id}`, updatedFields);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(300);
    const devices = getMockDevices();
    const index = devices.findIndex((d) => d.id === id);

    if (index === -1) {
      return { success: false, error: 'Perangkat tidak ditemukan untuk diperbarui' };
    }

    const existing = devices[index];
    const updatedDevice = {
      ...existing,
      ...updatedFields,
      id: existing.id,
      specialId: existing.specialId,
      specialIdStatus: existing.specialIdStatus,
      updatedAt: new Date().toISOString(),
    };

    devices[index] = updatedDevice;
    saveMockDevices(devices);

    appendMockLog({
      actorName: actor?.name || 'Admin',
      actorEmail: actor?.email || 'admin@pu.go.id',
      role: actor?.role || 'ADMIN',
      actionType: 'UPDATE_DEVICE',
      description: `Memperbarui data perangkat ${updatedDevice.namaPengguna} (${updatedDevice.specialId})`,
    });

    return {
      success: true,
      data: updatedDevice,
      message: 'Data perangkat berhasil diperbarui.',
    };
  },

  // DELETE /api/devices/:id
  delete: async (id, actor) => {
    try {
      const res = await apiClient.delete(`/devices/${id}`);
      if (res && res.success) return res;
    } catch {
      // Fallback
    }

    await delay(300);
    const devices = getMockDevices();
    const found = devices.find((d) => d.id === id);

    if (!found) {
      return { success: false, error: 'Perangkat tidak ditemukan untuk dihapus' };
    }

    const filtered = devices.filter((d) => d.id !== id);
    saveMockDevices(filtered);

    appendMockLog({
      actorName: actor?.name || 'Admin',
      actorEmail: actor?.email || 'admin@pu.go.id',
      role: actor?.role || 'ADMIN',
      actionType: 'DELETE_DEVICE',
      description: `Menghapus perangkat ${found.namaPengguna} (Special ID: ${found.specialId})`,
    });

    return {
      success: true,
      message: 'Data perangkat berhasil dihapus.',
    };
  },
};
