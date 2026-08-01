# 🚗 Aplikasi Persewaan Mobil (Car Rental System)

[![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-1.0-9553E9?style=for-the-badge&logo=inertia&logoColor=white)](https://inertiajs.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com)

Aplikasi Web Manajemen Persewaan Mobil 

Sistem ini dirancang menggunakan arsitektur **Monolith Modern (Server-Driven SPA)** berbasis **Laravel 11, React.js (via Inertia.js), dan Tailwind CSS**, dengan fokus pada kemudahan penggunaan (*usability*), pencegahan bentrok tanggal peminjaman (*date-overlap prevention*), serta otomatisasi kalkulasi sewa.

---

## 📋 Daftar Isi
- [Fitur Utama Aplikasi](#-fitur-utama-aplikasi)
- [Tech Stack & Library](#-tech-stack--library)
- [Arsitektur & Skema Basis Data](#-arsitektur--skema-basis-data)
- [Algoritma Kunci & Logika Bisnis](#-algoritma-kunci--logika-bisnis)
- [Petunjuk Instalasi & Pengoperasian](#-petunjuk-instalasi--pengoperasian)
- [Struktur Folder Utama](#-struktur-folder-utama)
- [Kontak & Penulis](#-kontak--penulis)

---

## ✨ Fitur Utama Aplikasi

Sistem ini telah memenuhi seluruh 5 spesifikasi fungsionalitas yang dipersyaratkan:

### 1. Registrasi & Autentikasi Pengguna
- Form registrasi akun dengan input data pribadi lengkap: **Nama, Email, Alamat Domisili, Nomor Telepon/WA, dan Nomor SIM** (unik).
- Tampilan login & register modern bergaya *Split-Screen* dengan fitur intip password (👁️).
- Pengelolaan sesi login dan logout yang aman.

### 2. Manajemen & Master Data Mobil
- **Halaman Data Mobil (`/cars-data`):** Menampilkan tabel master seluruh armada mobil terdaftar.
- **Tambah Mobil Baru:** Formulir modal popup untuk menambahkan armada baru (Merek, Model, Nomor Plat, dan Tarif Sewa/Hari).
- **Pencarian Fleksibel:** Pengguna dapat mencari mobil berdasarkan kata kunci Merek atau Model.

### 3. Peminjaman Mobil (Date-First Workflow)
- **Halaman Sewa Mobil (`/rent-car`):** Pengguna memilih **Tanggal Mulai** & **Tanggal Selesai** sewa untuk menyaring ketersediaan armada.
- **Verifikasi Anti-Bentrok:** Sistem memverifikasi dan hanya menampilkan armada yang **BEBAS BENTROK** pada tanggal tersebut.
- **Kalkulator Estimasi Biaya:** Modal konfirmasi sewa menampilkan kalkulasi otomatis durasi hari dan **Total Estimasi Biaya Sewa (Rp)** sebelum transaksi dikonfirmasi.

### 4. Pengembalian Mobil & Invoice
- **Halaman Pengembalian (`/return-car`):** Pengguna mengembalikan mobil dengan memasukkan **Nomor Plat Mobil**.
- **Verifikasi Kepemilikan:** Sistem memverifikasi bahwa nomor plat tersebut merupakan transaksi sewa aktif milik pengguna yang sedang login.
- **Kalkulasi Biaya Otomatis:** Menghitung durasi hari sewa dan mengalikan dengan tarif harian secara presisi.
- **Rincian Invoice:** Menampilkan rincian *invoice* pengembalian dan memperbarui status transaksi di database menjadi `Selesai / Lunas`.

### 5. Riwayat Transaksi & Dashboard Interaktif
- **Halaman Riwayat Sewa (`/my-rentals`):** Menampilkan seluruh rekam jejak penyewaan dalam format tabel data rapi dengan status badge berpenanda warna (`Sedang Disewa` [Kuning] vs `Selesai` [Hijau]).
- **Interactive Dashboard (`/dashboard`):** Dilengkapi kartu statistik ringkasan dan **MUI X Charts** (Bar Chart tren sewa bulanan real-time & Pie Chart rasio ketersediaan armada).

---

## 🛠️ Tech Stack & Library

### Backend
- **Laravel 11.x:** Framework PHP utama.
- **Eloquent ORM:** Pengelolaan relasi basis data.
- **Carbon:** Manipulasi tanggal dan kalkulasi durasi sewa.

### Frontend
- **React.js 18.x:** Single Page Application UI.
- **Inertia.js 1.x:** Adapter penghubung Laravel & React tanpa REST API terpisah.
- **Tailwind CSS 3.x:** Framework styling antarmuka.
- **React Icons (`react-icons/hi2` & `react-icons/fa6`):** Library ikon vektor SVG.
- **MUI X Charts (`@mui/x-charts`):** Library grafik visualisasi data interaktif.

