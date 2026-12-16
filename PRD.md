# PRD --- Special ID Device Inventory System

**Dokumen:** `PRD.md`\
**Versi:** 1.1\
**Fokus pengerjaan:** Frontend UI only\
**Status:** Draft spesifikasi pengembangan

------------------------------------------------------------------------

## 1. Ringkasan Proyek

Special ID Device Inventory System adalah aplikasi web untuk menampilkan
informasi spesifikasi PC/Laptop berdasarkan Special ID. Admin mengelola
data perangkat melalui dashboard, kemudian pengguna publik memasukkan
Special ID untuk melihat hasil pendataan dalam bentuk tabel.

**Batasan utama proyek:** Pengerjaan pada tahap ini hanya mencakup
frontend. Tidak ada pembuatan, perubahan, atau implementasi backend,
database, API, autentikasi server, maupun algoritma generator Special
ID.

## 2. Tujuan

1.  Menyediakan halaman publik untuk mencari data menggunakan Special
    ID.
2.  Menyediakan dashboard Admin untuk mengelola tampilan data perangkat.
3.  Menyediakan dashboard Superadmin untuk antarmuka pengelolaan akun
    dan pengawasan.
4.  Membuat UI responsif, konsisten, dan mudah digunakan.
5.  Menyiapkan struktur frontend agar nantinya dapat diintegrasikan
    dengan backend oleh tim yang bertanggung jawab.

## 3. Ruang Lingkup dan Batasan

### 3.1 Termasuk dalam pengerjaan frontend

-   Halaman Public User / pencarian Special ID.
-   Halaman Login Admin dan Superadmin.
-   Dashboard Admin.
-   Halaman daftar, detail, tambah, dan edit data perangkat.
-   UI tombol Generate Special ID dan tampilan hasil ID.
-   Halaman pengelolaan akun Admin untuk Superadmin.
-   Halaman riwayat aktivitas.
-   Validasi input di sisi frontend.
-   State UI: loading, success, empty, error, modal konfirmasi, toast,
    dan pagination.
-   Data dummy/mock untuk kebutuhan pengembangan dan demonstrasi UI.
-   Routing dan proteksi tampilan halaman berdasarkan role menggunakan
    state/mock sementara.

### 3.2 Tidak termasuk dalam pengerjaan frontend

-   Membuat atau mengubah backend Node.js/Express.
-   Membuat database atau menjalankan query SQL.
-   Membuat endpoint/API.
-   Membuat algoritma dan proses pembuatan Special ID yang sebenarnya.
-   Menyimpan data secara permanen ke server.
-   Implementasi keamanan server, JWT, password hashing, RBAC
    server-side, rate limiting, atau audit log server-side.
-   Deployment backend.

**Catatan:** UI tidak boleh mengklaim data sudah tersimpan permanen atau
Special ID sudah benar-benar dibuat oleh sistem apabila backend belum
terhubung. Untuk demo frontend, gunakan data mock dan tandai sebagai
simulasi.

## 4. Pengguna dan Role

### 4.1 Public User

Pengguna publik tidak perlu login. Mereka dapat: - Membuka halaman
pencarian. - Memasukkan Special ID. - Melihat tabel informasi perangkat
jika data mock/API memberikan hasil valid. - Melihat pesan jika ID tidak
ditemukan atau tidak aktif.

Pengguna publik tidak dapat mengubah data.

### 4.2 Admin

Admin memiliki antarmuka untuk: - Melihat dashboard dan daftar
perangkat. - Menambahkan data perangkat. - Mengedit data perangkat. -
Membuka detail perangkat. - Memulai proses Generate Special ID melalui
tombol UI. - Melihat dan menyalin Special ID yang dikembalikan oleh
backend setelah integrasi.

Admin tidak memiliki menu pengelolaan akun atau pengaturan sistem
Superadmin.

### 4.3 Superadmin

Superadmin memiliki antarmuka untuk: - Mengakses fitur pengelolaan
perangkat. - Melihat halaman manajemen Admin. - Membuat, mengubah, dan
menonaktifkan akun Admin melalui UI. - Melihat halaman riwayat
aktivitas. - Melihat status Special ID. - Mengakses UI penonaktifan
Special ID.

Hak akses sesungguhnya wajib ditegakkan backend. Penyembunyian menu atau
route pada frontend hanya mengatur pengalaman UI dan bukan pengamanan
data.

## 5. Alur Pengguna

### 5.1 Alur Admin

1.  Admin membuka halaman login.
2.  Admin memasukkan email dan password.
3.  Setelah proses autentikasi tersedia, frontend menampilkan dashboard
    sesuai role.
4.  Admin membuka menu Data Perangkat.
5.  Admin memilih Tambah Data.
6.  Admin mengisi informasi perangkat.
7.  Admin menekan tombol Generate Special ID.
8.  Frontend mengirim permintaan ke backend ketika API tersedia.
9.  Backend bertanggung jawab membuat ID unik dan menyimpan data.
10. Frontend menampilkan Special ID yang dikembalikan backend.
11. Admin dapat menyalin ID untuk diberikan kepada pengguna.

**Saat backend belum tersedia:** langkah 2 dan 8--10 hanya boleh
disimulasikan dengan mock data. Jangan membuat generator ID produksi di
frontend.

### 5.2 Alur Public User

1.  Pengguna membuka halaman publik.
2.  Pengguna memasukkan Special ID.
3.  Pengguna menekan tombol Cari Data.
4.  Frontend menampilkan loading state.
5.  Setelah API tersedia, frontend mengirim Special ID ke endpoint
    lookup.
6.  Jika ditemukan dan aktif, frontend menampilkan tabel perangkat.
7.  Jika tidak ditemukan atau tidak aktif, frontend menampilkan pesan
    yang sesuai tanpa membocorkan informasi internal.

## 6. Daftar Halaman dan Kebutuhan UI

### 6.1 Public Lookup Page

Komponen: - Logo/nama instansi. - Judul halaman, misalnya "Pencarian
Data Perangkat". - Deskripsi singkat cara menggunakan Special ID. -
Input Special ID. - Tombol Cari Data. - Area hasil pencarian. - Footer
sederhana.

State yang wajib dirancang: - Initial: instruksi memasukkan ID. -
Loading: indikator pencarian. - Success: tabel hasil. - Not found: ID
tidak ditemukan. - Inactive/revoked: ID tidak dapat digunakan. - Error:
terjadi kendala saat pencarian.

Kolom tabel hasil: \| Kolom \| Isi \| \|---\|---\| \| No \| Nomor urut
\| \| Subdit \| Nama Subdit \| \| Nama Pengguna \| Nama pengguna
perangkat \| \| Spesifikasi PC/Laptop \| CPU, RAM, dan Storage \| \|
Jenis \| Jenis/brand/model perangkat \| \| Keterangan Tambahan \|
Catatan perangkat \|

Tampilan harus nyaman digunakan pada desktop dan mobile. Pada layar
kecil, tabel dapat menggunakan horizontal scrolling atau layout detail
yang tetap mempertahankan keterbacaan.

### 6.2 Login Page

Komponen: - Logo/nama aplikasi. - Input email. - Input password dengan
opsi tampil/sembunyikan. - Tombol Login. - Pesan validasi dan error. -
Loading state saat proses login.

Jangan menanam akun atau password produksi di frontend. Untuk
demonstrasi, gunakan mock authentication yang jelas diberi label
simulasi.

### 6.3 Admin Dashboard

Komponen: - Sidebar navigasi. - Topbar berisi nama pengguna, role, dan
menu profil/logout. - Kartu ringkasan jumlah perangkat dan data yang
relevan. - Daftar perangkat terbaru. - Tombol aksi menuju pendataan
perangkat.

Menu Admin: 1. Dashboard 2. Data Perangkat 3. Tambah Data Perangkat 4.
Special ID (opsional sebagai halaman daftar/status) 5. Profil

### 6.4 Data Perangkat

Komponen: - Judul halaman. - Tombol Tambah Perangkat. - Search input. -
Filter Subdit dan jenis perangkat. - Tabel data perangkat. -
Pagination. - Aksi Detail dan Edit. - Empty state ketika belum ada data.

### 6.5 Form Tambah/Edit Perangkat

Field: \| Field \| Tipe UI \| Wajib \| \|---\|---\|---\| \| Subdit \|
Select/input \| Ya \| \| Nama Pengguna \| Text input \| Ya \| \| CPU \|
Text input \| Ya \| \| RAM \| Text input \| Ya \| \| Storage \| Text
input \| Ya \| \| Jenis PC/Laptop \| Text input \| Ya \| \| Keterangan
Tambahan \| Textarea \| Tidak \|

Ketentuan UI: - Tampilkan label dan contoh input yang jelas. - Validasi
field wajib di frontend. - Tampilkan pesan error di dekat field
terkait. - Tombol Batal dan Simpan/Gererate ID. - Minta konfirmasi jika
pengguna meninggalkan form yang sudah berubah.

### 6.6 Generate Special ID UI

Tombol "Generate Special ID" hanya menjadi pemicu permintaan ke backend
saat integrasi tersedia.

Tanggung jawab backend: - Membuat kode secara aman dan unik. - Memeriksa
keunikan kode. - Menyimpan relasi ID dengan data perangkat. -
Mengembalikan ID yang berhasil dibuat.

Tanggung jawab frontend: - Menampilkan tombol dan loading state. -
Mengirim payload sesuai kontrak API. - Menampilkan hasil ID dari
response backend. - Menyediakan tombol Salin. - Menampilkan pesan gagal
jika proses tidak berhasil.

Ketentuan penting: - Jangan membuat ID final menggunakan
`Math.random()`, timestamp, atau generator frontend. - Jangan menganggap
klik tombol berarti ID sudah tersimpan. - Jangan menampilkan ID contoh
sebagai ID produksi. - Pada mode mock, gunakan data simulasi yang diberi
penanda "Demo".

### 6.7 Superadmin Dashboard

Menu Superadmin: 1. Dashboard 2. Data Perangkat 3. Manajemen Admin 4.
Special ID 5. Riwayat Aktivitas 6. Profil

Halaman Manajemen Admin: - Tabel daftar Admin. - Search dan filter
status. - Form tambah/edit Admin. - Aksi aktif/nonaktif. - Dialog
konfirmasi.

Halaman Riwayat Aktivitas: - Tabel aktivitas. - Nama aktor. - Jenis
aktivitas. - Deskripsi. - Waktu aktivitas. - Filter tanggal dan jenis
aktivitas.

Halaman Special ID: - Tabel kode (tampilan kode dapat dimasking sesuai
kebijakan). - Perangkat terkait. - Status Active/Revoked. - Tanggal
dibuat. - Aksi penonaktifan dengan dialog konfirmasi.

## 7. Aturan Bisnis yang Perlu Didukung UI

1.  Satu data perangkat memiliki satu Special ID.
2.  Special ID bersifat permanen dan tidak memiliki tanggal kedaluwarsa.
3.  Special ID tetap sama ketika informasi perangkat diedit.
4.  Special ID dapat berstatus Active atau Revoked.
5.  ID yang berstatus Revoked tidak dapat digunakan untuk pencarian
    publik.
6.  Proses pembuatan dan validasi ID merupakan tanggung jawab backend.
7.  Data publik hanya menampilkan field yang telah disetujui untuk
    ditampilkan.
8.  UI harus menangani response gagal, data kosong, dan koneksi
    bermasalah.
9.  Penghapusan data harus melalui konfirmasi UI.
10. Perubahan data harus menampilkan indikator berhasil hanya setelah
    backend mengonfirmasi keberhasilan.

## 8. Rancangan Integrasi API (Kontrak Awal)

Bagian ini hanya menjadi acuan integrasi frontend di kemudian hari. Ini
bukan instruksi untuk membuat backend.

  -------------------------------------------------------------------------------
  Method                  Endpoint                        Kegunaan UI
  ----------------------- ------------------------------- -----------------------
  POST                    `/api/auth/login`               Mengirim kredensial
                                                          login

  GET                     `/api/auth/me`                  Memuat profil dan role

  GET                     `/api/devices`                  Memuat daftar perangkat

  GET                     `/api/devices/:id`              Memuat detail perangkat

  POST                    `/api/devices`                  Mengirim data perangkat
                                                          baru

  PUT                     `/api/devices/:id`              Mengirim perubahan
                                                          perangkat

  DELETE                  `/api/devices/:id`              Meminta penghapusan
                                                          perangkat

  POST                    `/api/special-ids/generate`     Meminta backend membuat
                                                          Special ID

  GET                     `/api/special-ids`              Memuat daftar Special
                                                          ID

  POST                    `/api/special-ids/:id/revoke`   Meminta penonaktifan ID

  POST                    `/api/public/lookup`            Mencari perangkat
                                                          berdasarkan Special ID

  GET                     `/api/admins`                   Memuat daftar Admin

  POST                    `/api/admins`                   Mengirim data Admin
                                                          baru

  PUT                     `/api/admins/:id`               Mengirim perubahan
                                                          Admin

  GET                     `/api/activity-logs`            Memuat riwayat
                                                          aktivitas
  -------------------------------------------------------------------------------

Kontrak request/response final perlu disepakati dengan developer backend
sebelum integrasi. Frontend sebaiknya memusatkan pemanggilan API di
folder `services/` agar mudah disesuaikan.

## 9. Arsitektur Frontend

Rekomendasi stack: - React.js + Vite - Tailwind CSS - React Router -
Axios atau Fetch API - React Hook Form (opsional) - Zod untuk validasi
form frontend (opsional) - Lucide React untuk ikon

Struktur folder yang disarankan:

``` text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── forms/
│   │   └── tables/
│   ├── pages/
│   │   ├── public/
│   │   │   └── LookupPage.jsx
│   │   ├── auth/
│   │   │   └── LoginPage.jsx
│   │   ├── admin/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── DevicesPage.jsx
│   │   │   ├── DeviceCreatePage.jsx
│   │   │   └── DeviceEditPage.jsx
│   │   └── superadmin/
│   │       ├── DashboardPage.jsx
│   │       ├── AdminManagementPage.jsx
│   │       └── ActivityLogsPage.jsx
│   ├── layouts/
│   ├── routes/
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── deviceService.js
│   │   └── specialIdService.js
│   ├── mocks/
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
└── package.json
```

## 10. Design System

Arah visual: - Gaya: modern enterprise, minimal, profesional. - Warna
utama: navy/slate atau biru profesional. - Background: putih atau
abu-abu sangat muda. - Font: Inter atau font sans-serif sejenis. -
Komponen: card, sidebar, topbar, data table, modal, badge status, toast,
dan form. - Gunakan konsistensi spacing, radius, ukuran teks, dan
ikon. - Pastikan kontras teks dan elemen interaktif memadai.

Responsiveness: - Desktop: sidebar dan tabel penuh. - Tablet: sidebar
dapat dipadatkan. - Mobile: navigasi menjadi drawer/menu, tabel dapat
di-scroll horizontal, form menjadi satu kolom.

## 11. Non-Functional Requirements Frontend

1.  Tampilan responsif pada desktop, tablet, dan smartphone.
2.  Navigasi antarhalaman konsisten.
3.  Semua tombol memiliki aksi yang jelas.
4.  Semua form memiliki validasi dan pesan kesalahan.
5.  Semua proses asynchronous memiliki loading state.
6.  Daftar data memiliki empty state.
7.  Tabel mendukung pencarian, filter, dan pagination pada sisi UI.
8.  Komponen reusable dan mudah dipelihara.
9.  Tidak ada secret, password, atau private API key di kode frontend.
10. UI tidak boleh menganggap role frontend sebagai pengamanan server.

## 12. Acceptance Criteria

Pengerjaan frontend dianggap memenuhi PRD jika:

-   [ ] Public User dapat membuka halaman lookup tanpa login.
-   [ ] Input Special ID memiliki validasi dasar.
-   [ ] UI lookup memiliki state initial, loading, success, not found,
    revoked, dan error.
-   [ ] Hasil lookup dapat ditampilkan dalam format tabel sesuai contoh
    pendataan.
-   [ ] Login UI tersedia untuk Admin dan Superadmin.
-   [ ] Dashboard Admin memiliki menu dan ringkasan data.
-   [ ] Admin dapat membuka UI tambah, detail, dan edit perangkat.
-   [ ] Form perangkat memuat semua field yang ditentukan.
-   [ ] Tombol Generate Special ID memiliki loading, success, dan error
    state.
-   [ ] Kode yang ditampilkan setelah integrasi berasal dari response
    backend, bukan generator frontend.
-   [ ] Superadmin memiliki UI manajemen Admin dan riwayat aktivitas.
-   [ ] UI status Active dan Revoked tersedia.
-   [ ] Navigasi dan layout responsif.
-   [ ] Data mock diberi penanda simulasi dan tidak dianggap sebagai
    data produksi.
-   [ ] Tidak ada file backend atau database yang dibuat/diubah dalam
    scope frontend.

## 13. Tahapan Implementasi Frontend

### Tahap 1 --- Foundation

-   Setup React + Vite.
-   Setup Tailwind CSS.
-   Setup routing.
-   Buat design tokens dan komponen UI dasar.
-   Buat layout publik dan layout dashboard.

### Tahap 2 --- Public Portal

-   Implementasi halaman lookup.
-   Implementasi input dan validasi Special ID.
-   Implementasi tabel hasil.
-   Implementasi seluruh state pencarian menggunakan mock data.

### Tahap 3 --- Admin UI

-   Implementasi login mock.
-   Implementasi dashboard Admin.
-   Implementasi tabel perangkat.
-   Implementasi form tambah/edit.
-   Implementasi UI Generate Special ID dengan mock response.

### Tahap 4 --- Superadmin UI

-   Implementasi dashboard Superadmin.
-   Implementasi manajemen Admin.
-   Implementasi riwayat aktivitas.
-   Implementasi tampilan status dan penonaktifan Special ID.

### Tahap 5 --- Quality Check

-   Uji semua route.
-   Uji validasi form.
-   Uji state loading, error, empty, dan success.
-   Uji responsive.
-   Pastikan seluruh aksi tombol berfungsi dalam mode mock.
-   Siapkan service layer untuk integrasi API.

## 14. Ketentuan Serah Terima

Hasil pengerjaan tahap frontend mencakup: - Source code frontend. -
Komponen dan halaman sesuai ruang lingkup. - Mock data untuk
demonstrasi. - Dokumentasi cara menjalankan frontend. - Daftar kebutuhan
endpoint dan kontrak integrasi. - Catatan bagian yang masih menunggu
backend.

**Penegasan akhir:** Developer frontend hanya mengerjakan UI, interaksi
sisi client, validasi tampilan, routing, dan simulasi data. Pembuatan
Special ID otomatis yang sesungguhnya adalah tanggung jawab backend.
Frontend hanya meminta proses tersebut dan menampilkan hasil yang
dikirim backend setelah integrasi tersedia.
