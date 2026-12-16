// Initial seed data for Special ID Device Inventory System
// Standardized official BMN format with PU institutional identity.

export const INITIAL_DEVICES = [
  {
    id: 'dev-1',
    specialId: 'SP-2024-001',
    specialIdStatus: 'ACTIVE', // ACTIVE | REVOKED
    subdit: 'Subdit Infrastruktur & Jaringan',
    namaPengguna: 'Budi Santoso, S.Kom.',
    cpu: 'Intel Core i7-13700 (16-Core, up to 5.2 GHz)',
    ram: '32 GB DDR5 5600MHz',
    storage: '1 TB NVMe PCIe Gen4 SSD',
    jenis: 'Laptop ThinkPad T14 Gen 4',
    keterangan: 'Perangkat operasional NOC & pemeliharaan server pusat.',
    createdAt: '2024-03-12T08:30:00Z',
    updatedAt: '2024-08-15T11:20:00Z',
  },
  {
    id: 'dev-2',
    specialId: 'SP-2024-002',
    specialIdStatus: 'ACTIVE',
    subdit: 'Subdit Keamanan Informasi & Siber',
    namaPengguna: 'Siti Rahmawati, M.T.',
    cpu: 'AMD Ryzen 7 7840HS (8-Core 16-Thread)',
    ram: '32 GB LPDDR5X',
    storage: '1 TB NVMe M.2 SSD',
    jenis: 'Laptop Dell Latitude 7440',
    keterangan: 'Digunakan untuk tim audit SOC dan vulnerability assessment.',
    createdAt: '2024-04-05T09:15:00Z',
    updatedAt: '2024-04-05T09:15:00Z',
  },
  {
    id: 'dev-3',
    specialId: 'SP-2024-003',
    specialIdStatus: 'ACTIVE',
    subdit: 'Subdit Tata Kelola TI',
    namaPengguna: 'Ahmad Fauzi, S.Kom.',
    cpu: 'Intel Core i5-13500 (14-Core, 2.5 - 4.8 GHz)',
    ram: '16 GB DDR4 3200MHz',
    storage: '512 GB NVMe SSD + 1 TB HDD',
    jenis: 'Desktop PC HP ProDesk 400 G9',
    keterangan: 'PC Administrasi penyusunan standar operasional & regulasi.',
    createdAt: '2024-05-18T10:00:00Z',
    updatedAt: '2024-05-18T10:00:00Z',
  },
  {
    id: 'dev-4',
    specialId: 'SP-2024-004',
    specialIdStatus: 'ACTIVE',
    subdit: 'Subdit Pengembangan Aplikasi',
    namaPengguna: 'Dewi Lestari, S.Tr.Kom.',
    cpu: 'Apple M3 Pro (12-Core CPU, 18-Core GPU)',
    ram: '36 GB Unified Memory',
    storage: '1 TB SSD',
    jenis: 'Laptop MacBook Pro 14"',
    keterangan: 'Perangkat workstation pengembangan frontend & mobile apps.',
    createdAt: '2024-06-02T13:45:00Z',
    updatedAt: '2024-09-10T14:10:00Z',
  },
  {
    id: 'dev-5',
    specialId: 'SP-2024-005',
    specialIdStatus: 'REVOKED',
    subdit: 'Subdit Layanan Data & Integrasi',
    namaPengguna: 'Eko Prasetyo, S.Si.',
    cpu: 'Intel Core i5-10400',
    ram: '8 GB DDR4',
    storage: '256 GB SATA SSD',
    jenis: 'Desktop PC Lenovo ThinkCentre',
    keterangan: 'Perangkat sudah ditarik karena mutasi pegawai dan pergantian unit.',
    createdAt: '2023-11-10T07:30:00Z',
    updatedAt: '2024-02-14T16:00:00Z',
  },
  {
    id: 'dev-6',
    specialId: 'SP-2024-006',
    specialIdStatus: 'ACTIVE',
    subdit: 'Subdit Infrastruktur & Jaringan',
    namaPengguna: 'Rudi Hermawan, S.Kom.',
    cpu: 'AMD Ryzen 5 PRO 5650GE',
    ram: '16 GB DDR4',
    storage: '512 GB NVMe SSD',
    jenis: 'Desktop Mini HP EliteDesk 805',
    keterangan: 'Stasiun monitoring bandwidth & gateway kantor wilayah.',
    createdAt: '2024-07-20T11:00:00Z',
    updatedAt: '2024-07-20T11:00:00Z',
  },
];

export const INITIAL_ADMINS = [
  {
    id: 'adm-1',
    name: 'Bambang Sudibyo',
    email: 'admin@pu.go.id',
    role: 'ADMIN',
    subdit: 'Subdit Infrastruktur & Jaringan',
    status: 'ACTIVE',
    lastLogin: '2026-11-20T14:12:00Z',
    createdAt: '2024-01-10T08:00:00Z',
  },
  {
    id: 'adm-2',
    name: 'Ratna Kusuma',
    email: 'ratna.kusuma@pu.go.id',
    role: 'ADMIN',
    subdit: 'Subdit Pengembangan Aplikasi',
    status: 'ACTIVE',
    lastLogin: '2026-11-19T09:45:00Z',
    createdAt: '2024-02-15T08:00:00Z',
  },
  {
    id: 'adm-3',
    name: 'Hendra Gunawan',
    email: 'hendra.gunawan@pu.go.id',
    role: 'ADMIN',
    subdit: 'Subdit Tata Kelola TI',
    status: 'INACTIVE',
    lastLogin: '2024-09-01T10:15:00Z',
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: 'sup-1',
    name: 'Dr. Ir. Suryanto, M.Sc.',
    email: 'superadmin@pu.go.id',
    role: 'SUPERADMIN',
    subdit: 'Pusat Data dan Informasi TI',
    status: 'ACTIVE',
    lastLogin: '2026-11-20T15:20:00Z',
    createdAt: '2023-12-01T08:00:00Z',
  },
];

export const INITIAL_ACTIVITY_LOGS = [
  {
    id: 'log-1',
    timestamp: '2026-11-20T15:20:00Z',
    actorName: 'Dr. Ir. Suryanto, M.Sc.',
    actorEmail: 'superadmin@pu.go.id',
    role: 'SUPERADMIN',
    actionType: 'LOGIN',
    description: 'Berhasil login ke sistem Superadmin.',
  },
  {
    id: 'log-2',
    timestamp: '2026-11-20T14:12:00Z',
    actorName: 'Bambang Sudibyo',
    actorEmail: 'admin@pu.go.id',
    role: 'ADMIN',
    actionType: 'UPDATE_DEVICE',
    description: 'Memperbarui data perangkat ID dev-1 (Budi Santoso - ThinkPad T14).',
  },
  {
    id: 'log-3',
    timestamp: '2026-11-19T11:05:00Z',
    actorName: 'Dr. Ir. Suryanto, M.Sc.',
    actorEmail: 'superadmin@pu.go.id',
    role: 'SUPERADMIN',
    actionType: 'REVOKE_SPECIAL_ID',
    description: 'Mencabut status Special ID SP-2024-005 untuk perangkat Lenovo ThinkCentre.',
  },
  {
    id: 'log-4',
    timestamp: '2026-11-18T16:40:00Z',
    actorName: 'Ratna Kusuma',
    actorEmail: 'ratna.kusuma@pu.go.id',
    role: 'ADMIN',
    actionType: 'CREATE_DEVICE',
    description: 'Mendaftarkan perangkat baru MacBook Pro 14" dengan Special ID SP-2024-004.',
  },
  {
    id: 'log-5',
    timestamp: '2026-11-17T10:15:00Z',
    actorName: 'Dr. Ir. Suryanto, M.Sc.',
    actorEmail: 'superadmin@pu.go.id',
    role: 'SUPERADMIN',
    actionType: 'CREATE_ADMIN',
    description: 'Menambahkan akun Admin baru untuk Ratna Kusuma.',
  },
];

export const SUBDIT_OPTIONS = [
  'Subdit Infrastruktur & Jaringan',
  'Subdit Keamanan Informasi & Siber',
  'Subdit Tata Kelola TI',
  'Subdit Pengembangan Aplikasi',
  'Subdit Layanan Data & Integrasi',
  'Subdit Operasional TI Wilayah',
];

export const DEVICE_TYPE_OPTIONS = [
  'Laptop',
  'Desktop PC',
  'Desktop Mini / All-in-One',
  'Workstation',
  'Server Rack / Tower',
];

const STORAGE_KEYS = {
  DEVICES: 'special_id_devices_bmn_v2',
  ADMINS: 'special_id_admins_bmn_v2',
  LOGS: 'special_id_logs_bmn_v2',
};

export const getMockDevices = () => {
  // Check v2 storage first, then legacy v1 storage with sanitization
  let data = localStorage.getItem(STORAGE_KEYS.DEVICES);
  if (!data) {
    const legacy = localStorage.getItem('special_id_devices_mock_v1');
    if (legacy) {
      try {
        const parsed = JSON.parse(legacy);
        const sanitized = parsed.map((d) => (d.specialId === 'SP-2024-REV' ? { ...d, specialId: 'SP-2024-005' } : d));
        localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(sanitized));
        return sanitized;
      } catch {
        // Fall through
      }
    }
    localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(INITIAL_DEVICES));
    return [...INITIAL_DEVICES];
  }

  try {
    const parsed = JSON.parse(data);
    let migrated = false;
    const sanitized = parsed.map((d) => {
      if (d.specialId === 'SP-2024-REV') {
        migrated = true;
        return { ...d, specialId: 'SP-2024-005' };
      }
      return d;
    });
    if (migrated) {
      saveMockDevices(sanitized);
    }
    return sanitized;
  } catch {
    return [...INITIAL_DEVICES];
  }
};

export const saveMockDevices = (devices) => {
  localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(devices));
};

export const getMockAdmins = () => {
  let data = localStorage.getItem(STORAGE_KEYS.ADMINS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(INITIAL_ADMINS));
    return [...INITIAL_ADMINS];
  }
  try {
    return JSON.parse(data);
  } catch {
    return [...INITIAL_ADMINS];
  }
};

export const saveMockAdmins = (admins) => {
  localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(admins));
};

export const getMockLogs = () => {
  let data = localStorage.getItem(STORAGE_KEYS.LOGS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(INITIAL_ACTIVITY_LOGS));
    return [...INITIAL_ACTIVITY_LOGS];
  }
  try {
    return JSON.parse(data);
  } catch {
    return [...INITIAL_ACTIVITY_LOGS];
  }
};

export const appendMockLog = ({ actorName, actorEmail, role, actionType, description }) => {
  const logs = getMockLogs();
  const newLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorName: actorName || 'Petugas BMN',
    actorEmail: actorEmail || 'petugas.bmn@pu.go.id',
    role: role || 'ADMIN',
    actionType,
    description,
  };
  const updatedLogs = [newLog, ...logs];
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(updatedLogs));
  return newLog;
};

export const resetAllMockData = () => {
  localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(INITIAL_DEVICES));
  localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(INITIAL_ADMINS));
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(INITIAL_ACTIVITY_LOGS));
};
