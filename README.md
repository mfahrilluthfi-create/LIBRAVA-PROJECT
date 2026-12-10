# LIBRAVA

**LIBRAVA** adalah aplikasi manajemen perpustakaan berbasis web yang ringan, responsif, dan berjalan sepenuhnya di browser. Aplikasi ini menyediakan dashboard, pengelolaan koleksi buku, data anggota, serta pencatatan peminjaman dan pengembalian.

Proyek ini dibangun sebagai website statis dengan HTML, CSS, dan JavaScript murni, sehingga tidak memerlukan backend atau proses instalasi paket.

## Fitur Utama

- Dashboard ringkasan koleksi, peminjaman aktif, anggota, dan total transaksi
- Grafik aktivitas peminjaman dan pengembalian enam bulan terakhir
- Pengelolaan koleksi buku:
  - Tambah, ubah, dan hapus buku
  - Pencarian buku berdasarkan judul, penulis, kategori, atau ISBN
  - Penyaringan berdasarkan kategori
  - Pemantauan jumlah eksemplar dan ketersediaan
- Pengelolaan anggota perpustakaan:
  - Tambah, ubah, dan hapus anggota
  - Pencarian berdasarkan nama atau email
- Sirkulasi peminjaman:
  - Catat peminjaman buku oleh anggota
  - Tentukan tanggal pinjam dan batas pengembalian
  - Catat pengembalian secara otomatis
  - Filter transaksi aktif, riwayat pengembalian, dan semua transaksi
- Aktivitas terbaru dan penanda peminjaman yang terlambat
- Unduh cadangan data dalam format JSON
- Tampilan responsif untuk desktop dan perangkat mobile
- Pemilihan mode Pengunjung (katalog baca-saja) atau Petugas (dashboard pengelolaan)

## Mode Pengunjung dan Petugas

Saat aplikasi dibuka, pilih salah satu mode:

- **Pengunjung** dapat mencari dan menyaring buku yang tersedia, tanpa tombol untuk mengubah data.
- **Petugas** dapat mengelola buku, anggota, serta peminjaman dan pengembalian. Gunakan **Ganti mode** untuk kembali ke pemilihan mode.

Pemilihan mode hanya membedakan tampilan, bukan autentikasi. Karena tidak ada backend, siapa pun dapat memilih mode Petugas. Data disimpan di `localStorage` browser, sehingga perubahan petugas hanya terlihat pada browser/perangkat yang sama dan tidak tersinkron ke pengunjung lain. Jangan gunakan aplikasi ini untuk menyimpan data anggota sungguhan atau operasional bersama tanpa backend dan autentikasi server.

## Teknologi

- HTML5
- CSS3
- JavaScript
- Web Storage API (`localStorage`)

## Menjalankan Lokal

### Pilihan 1: Membuka langsung

1. Unduh atau clone repository ini.
2. Buka file `index.html` menggunakan browser.

### Pilihan 2: Menggunakan server lokal

Dengan Python:

```bash
python -m http.server 8000
```

Kemudian buka:

```text
http://localhost:8000
```

Dengan VS Code, Anda juga dapat menggunakan ekstensi **Live Server** lalu pilih **Open with Live Server** pada file `index.html`.

## Menyimpan dan Mencadangkan Data

Seluruh data aplikasi disimpan otomatis pada `localStorage` browser dengan key:

```text
ruang-baca-library-v1
```

Data tetap tersimpan selama penyimpanan browser tidak dihapus atau situs tidak dibuka dalam mode privat/incognito. Data tiap perangkat/browser terpisah. Untuk menyimpan salinan data, gunakan ikon unduh pada bagian atas halaman atau tombol **Unduh cadangan data** di sidebar.

> Data cadangan hanya mencakup isi aplikasi saat itu dan diunduh sebagai file JSON.

## Struktur Proyek

```text
.
├── index.html  # Tampilan, komponen, gaya, dan logika aplikasi
└── README.md   # Dokumentasi proyek
```

## Deploy ke GitHub Pages

1. Push proyek ke repository GitHub.
2. Buka **Settings** repository.
3. Pilih **Pages** pada menu samping.
4. Pada bagian **Build and deployment**, pilih:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Simpan pengaturan dan tunggu deployment selesai.
6. Buka URL GitHub Pages yang ditampilkan repository.
