# 🚗 Aplikasi Persewaan Mobil

Aplikasi Persewaan Mobil ini dikembangkan menggunakan **Laravel 11**, **React.js (Inertia.js)**, dan **Tailwind CSS** sebagai bagian dari *Technical Assessment Test* Software Engineer / Web Developer untuk **PT Jasamedika Transmedic**.

---

## 🛠️ Teknologi yang Digunakan

* **Backend Framework:** Laravel 11 (PHP 8.2+)
* **Integration Layer:** Inertia.js (Server-Driven SPA)
* **Frontend Library:** React.js
* **Styling Framework:** Tailwind CSS
* **Database Management:** MySQL
* **UI Components & Charts:** MUI X Charts (`@mui/x-charts`), React Icons (`react-icons`)

---

## 🚀 Fitur Utama Aplikasi

1. **Registrasi & Autentikasi Pengguna:**
   * Pendaftaran akun dengan mengisi Nama Lengkap, Email, Password, Alamat Domisili, Nomor Telepon, dan Nomor SIM (unik).
   * Login & Logout sesi pengguna yang aman.

2. **Manajemen & Data Mobil:**
   * Menambahkan armada mobil baru (Merek, Model, Nomor Plat, Tarif/Hari) menggunakan Popup Modal.
   * Menampilkan Master Data Mobil dalam bentuk tabel yang rapi.

3. **Sewa & Peminjaman Mobil:**
   * Pencarian mobil berdasarkan Merek, Model, atau Filter Tanggal Sewa.
   * **Verifikasi Otomatis Anti-Bentrok Tanggal:** Sistem secara otomatis memverifikasi bahwa mobil yang dipilih bebas dari jadwal sewa aktif pengguna lain.
   * Estimasi otomatis durasi hari dan total biaya sewa sebelum konfirmasi.

4. **Pengembalian Mobil & Kalkulasi Otomatis:**
   * Pengembalian mobil cukup dengan memasukkan Nomor Plat Mobil.
   * Verifikasi otomatis status sewa aktif milik pengguna yang sedang login.
   * Perhitungan otomatis durasi hari sewa dan total biaya yang harus dibayar.

5. **Dashboard & Grafik Statistik Real-Time:**
   * Ringkasan informasi profil pengguna (No. SIM, Telepon, Alamat).
   * Kartu statistik armada (Total Armada, Mobil Tersedia, Sewa Aktif Saya, Total Riwayat).
   * **Grafik Visual Interaktif (MUI X Charts):** Tren transaksi penyewaan bulanan (Bar Chart) dan rasio status ketersediaan armada (Donut Chart).

6. **Landing Page Publik:**
   * Halaman utama publik yang menampilkan informasi rental, keunggulan layanan, auto-slider hero section, dan katalog 5 mobil teratas.

---

## 🗄️ Database

Dump file database MySQL aplikasi ini telah disimpan di dalam folder proyek pada lokasi:
`database/db_rental_mobil.sql`

---

## 💻 Cara Menjalankan & Menggunakan Sistem

### 1. Prasyarat
Pastikan komputer Anda telah terinstall:
* PHP >= 8.2 & Composer
* Node.js >= 18.x & NPM
* MySQL Database (Laragon / XAMPP)

### 2. Langkah Instalasi

1. **Kloning Repositori:**
   git clone https://github.com/SalehMall/Aplikasi-Persewaan-Mobil.git
   cd Aplikasi-Persewaan-Mobil

2. **Install Dependency Backend & Frontend:**
   composer install
   npm install

3. **Setup File Environment (.env):**
   Salin file `.env.example` menjadi `.env`:
   cp .env.example .env
   
   Atur konfigurasi database di file `.env`:
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=db_rental_mobil
   DB_USERNAME=root
   DB_PASSWORD=
   SESSION_DRIVER=file

4. **Generate Application Key:**
   php artisan key:generate

5. **Import Database:**
   * Buat database baru bernama `db_rental_mobil` di MySQL / phpMyAdmin.
   * Import file `database/db_rental_mobil.sql` ke dalam database tersebut.
   * Atau jalankan via migration & seeder:
     php artisan migrate:fresh --seeder=CarSeeder

6. **Jalankan Aplikasi:**
   Buka 2 terminal terpisah:
   * Terminal 1 (Backend): php artisan serve
   * Terminal 2 (Frontend): npm run dev

7. **Akses di Browser:**
   Buka browser dan navigasi ke: http://127.0.0.1:8000

---

## 📝 Lisensi & Hak Cipta

Dikembangkan untuk **PT Jasamedika Transmedic Technical Assessment Test**.  
© 2026 **SalehMall**. All rights reserved.