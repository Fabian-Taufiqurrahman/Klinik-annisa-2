# Klinik Annisa — Sistem Manajemen Klinik (MVP)

Aplikasi web prototipe (MVP) untuk mengelola data pasien, dokter, obat, dan kwitansi pembayaran Klinik Annisa secara lokal di browser.

## Struktur Folder
```text
klinik-annisa/
├── index.html
├── style.css
├── app.js
└── README.md
```

## index.html
Kerangka halaman utama yang memuat navigasi modul, konten tab, formulir CRUD, kwitansi pembayaran, modal detail, area cetak, dan notifikasi.

- **Topbar & Navigasi**: identitas Klinik Annisa, menu tab (**Dashboard**, **Pasien**, **Dokter**, **Obat**, **Kwitansi**, **Laporan**, **Pengaturan**), tombol notifikasi, dan badge **Admin Klinik**.
- **Banner Aksi Cepat**: tombol aksi cepat (**+ Tambah Pasien Baru** dan **Cetak Data Pasien**).
- **Dashboard (`#tab-dashboard`)**: ringkasan jumlah pasien, jumlah dokter, jenis obat, total kwitansi/pendapatan, serta tombol akses cepat.
- **Pasien (`#tab-pasien`)**: toolbar pencarian/filter/urutkan, tabel data pasien beserta pagination, dan form tambah/edit data pasien.
- **Dokter (`#tab-dokter`)**: pencarian dokter, tabel data dokter (kode dokter, nama dokter, spesialis, tarif), dan form CRUD dokter.
- **Obat (`#tab-obat`)**: pencarian obat, tabel katalog data obat lengkap (kode obat, nama obat, harga, stok), dan form CRUD obat.
- **Kwitansi (`#tab-kwitansi`)**: daftar kwitansi pembayaran serta form penyusunan rincian obat, kalkulasi tarif dokter + total obat = total bayar, dan cetak kwitansi.
- **Laporan & Pengaturan**: cetak rekap pasien, unduh CSV pasien, pulihkan data contoh awal, atau hapus semua data.

## style.css
Mengatur warna tema, tipografi, tata letak grid responsif, gaya tombol, tabel, formulir, ringkasan kwitansi, modal, toast, serta aturan tampilan cetak (`@media print`).

## app.js
Mengatur seluruh logika aplikasi di browser, mulai dari penyimpanan `localStorage` (dengan fallback memori sesi) untuk pasien, dokter, obat, dan kwitansi, operasi CRUD, pencarian/filter/pengurutan/pagination, kalkulasi rincian obat dan total bayar kwitansi, cetak data/kwitansi, ekspor CSV, hingga pemasangan event listener.
