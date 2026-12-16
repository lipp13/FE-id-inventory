# Special ID Device Inventory System — Frontend UI

Aplikasi web antarmuka inventarisasi perangkat PC/Laptop berdasarkan Special ID untuk lingkungan instansi/pemerintah, dikembangkan sesuai spesifikasi `PRD.md` (Versi 1.1).

> [!NOTE]
> **Status Implementasi:** Frontend UI Only (Simulasi Mock Data Client-Side). Sistem saat ini beroperasi dengan simulasi respons API yang terpusat di folder `services/` dan siap dihubungkan langsung ke backend produksi ketika API telah tersedia.

---

## 🚀 Panduan Menjalankan Aplikasi

### 1. Prasyarat
- Node.js versi 18+ (Disarankan v20+)
- npm / yarn / pnpm

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Menjalankan Server Development
```bash
npm run dev
```
Akses di browser: `http://localhost:5173`

### 4. Build untuk Lingkungan Produksi
```bash
npm run build
```
Output static files akan berada di folder `dist/`.

---

## 🔑 Kredensial Akun Demonstrasi (Mock)

Aplikasi menyediakan tombol *autofill* instan di halaman login:

| Role | Email | Password | Hak Akses |
|---|---|---|---|
| **Admin** | `admin@instansi.go.id` | Bebas / `admin123` | Dashboard perangkat, tambah/edit spek, trigger simulasi Generate Special ID |
| **Superadmin** | `superadmin@instansi.go.id` | Bebas / `super123` | Semua fitur Admin + Manajemen Akun Admin + Audit Riwayat Log Aktivitas |

*(Catatan: Pengguna publik dapat mengakses halaman utama `/` tanpa perlu login).*

---

## 📋 Fitur yang Telah Diimplementasikan

### 1. Portal Publik (`/`)
- Pencarian data spesifikasi perangkat menggunakan Special ID.
- Menangani 6 state: *initial, loading, success (tabel resmi), not found, revoked/nonaktif,* dan *error*.
- Tombol cepat untuk mencoba sampel ID: `SP-2024-001` (aktif), `SP-2024-004` (MacBook), `SP-2024-REV` (dicabut), dan `SP-999` (tidak ada).
- Tabel detail spesifikasi (Subdit, Pengguna, CPU, RAM, Storage, Jenis, Keterangan).
- Tombol salin Special ID.

### 2. Autentikasi (`/login`)
- Form login dengan toggle tampilkan/sembunyikan sandi.
- Validasi form frontend.
- Tombol cepat isi akun Admin & Superadmin demo.

### 3. Dashboard Admin (`/admin`)
- Kartu statistik: Total Perangkat, Special ID Aktif, Special ID Dicabut, Jumlah Subdit.
- Tabel 5 perangkat terbaru dengan tombol aksi cepat.
- Navigasi sidebar responsif dan topbar dengan tombol pemindah role instan (*role switcher*).

### 4. Manajemen Perangkat (`/admin/devices`)
- Tabel data perangkat lengkap dengan pagination.
- Pencarian multi-kolom (Special ID, Nama Pengguna, Subdit, Jenis).
- Filter berdasarkan Subdit dan Jenis Perangkat.
- Modal Detail Spesifikasi Perangkat.
- Dialog konfirmasi hapus data.
- Tombol salin Special ID.

### 5. Formulir Tambah & Edit Perangkat (`/admin/devices/create` & `/admin/devices/edit/:id`)
- Field: Subdit, Nama Pengguna, CPU, RAM, Storage, Jenis Perangkat, Keterangan.
- Validasi wajib isi dengan pesan error interaktif.
- Dialog konfirmasi jika meninggalkan formulir yang telah diubah (*unsaved changes*).
- **Simulasi Generate Special ID:** Tombol memicu simulasi respons API dengan loading state dan hasil ID berlabel "Demo Mock ID".
- Pada mode edit, Special ID dikunci secara permanen sesuai Aturan Bisnis #3 PRD.

### 6. Status & Manajemen Special ID (`/admin/special-ids`)
- Tabel status seluruh Special ID terdaftar.
- Fitur *Masking / Unmasking* kode ID (`SP-****-001`).
- Aksi pencabutan ID (*Revoke*) dengan isian alasan penonaktifan dan konfirmasi modal.
- Aksi pengaktifan kembali (*Reactivate*) untuk kebutuhan uji coba.

### 7. Superadmin Console (`/superadmin`)
- **Dashboard Superadmin:** Ringkasan audit eksekutif dan status operasional sistem.
- **Manajemen Akun Admin (`/superadmin/admins`):** Daftar admin, tambah admin baru, edit profil/subdit, serta aktifkan/nonaktifkan akun dengan proteksi konfirmasi.
- **Riwayat Log Aktivitas (`/superadmin/activity-logs`):** Pencatatan kronologis (Waktu, Aktor, Role, Aksi, Deskripsi) dengan filter tanggal, pencarian, dan jenis aksi.

---

## 🛠️ Arsitektur Kode

```text
src/
├── components/
│   ├── layout/       # Navbar, Footer, Sidebar, Topbar
│   └── ui/           # Button, Input, Select, Badge, Card, Modal, ConfirmDialog, Pagination, Toast
├── context/          # AuthContext (state sesi & role), ToastContext (notifikasi)
├── layouts/          # PublicLayout & DashboardLayout
├── mocks/            # Mock seed data (disimpan & sinkron di localStorage)
├── pages/
│   ├── auth/         # LoginPage
│   ├── public/       # LookupPage
│   ├── admin/        # DashboardPage, DevicesPage, DeviceFormPage, SpecialIdsPage
│   └── superadmin/   # SuperadminDashboardPage, AdminManagementPage, ActivityLogsPage
├── routes/           # AppRoutes dengan ProtectedRoute guard
├── services/         # Layer pemanggilan API (apiClient, deviceService, specialIdService, adminService, activityLogService)
└── utils/            # Helper formatDateTime, maskSpecialId, copyToClipboard
```

---

## 🔌 Kebutuhan Integrasi Backend (Endpoint Contract)

Ketika tim backend siap, cukup isi variabel lingkungan di `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Dan hubungkan service di `src/services/` ke endpoint berikut:

| Method | Endpoint | Kegunaan |
|---|---|---|
| `POST` | `/api/auth/login` | Autentikasi kredensial |
| `GET` | `/api/auth/me` | Memuat profil dan peran |
| `GET` | `/api/devices` | Mengambil daftar perangkat (query `search`, `subdit`, `page`, `limit`) |
| `GET` | `/api/devices/:id` | Mengambil detail 1 perangkat |
| `POST` | `/api/devices` | Menyimpan perangkat baru |
| `PUT` | `/api/devices/:id` | Memperbarui spesifikasi perangkat |
| `DELETE` | `/api/devices/:id` | Menghapus perangkat |
| `POST` | `/api/special-ids/generate` | Menghasilkan kode Special ID unik dari server |
| `GET` | `/api/special-ids` | Mengambil daftar status Special ID |
| `POST` | `/api/special-ids/:id/revoke` | Mencabut/menonaktifkan Special ID |
| `POST` | `/api/public/lookup` | Pencarian publik perangkat berdasarkan kode Special ID |
| `GET` | `/api/admins` | Mengambil daftar akun admin |
| `POST` | `/api/admins` | Menambahkan akun admin baru |
| `PUT` | `/api/admins/:id` | Mengubah akun admin |
| `GET` | `/api/activity-logs` | Mengambil audit trail log aktivitas |
