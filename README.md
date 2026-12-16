# LIBRAVA — Administrasi Layanan Perpustakaan

LIBRAVA adalah aplikasi demo administrasi perpustakaan yang berfokus pada **Kategori B AXIS 2026: Organizational Management & Governance**. Pengunjung dapat mengajukan peminjaman dari katalog dan memantau statusnya; pengelola memproses setiap permohonan melalui verifikasi petugas dan persetujuan pimpinan.

## Menjalankan demo

1. Buka `index.html` di browser modern. Tidak ada proses instalasi atau server backend.
2. Pada katalog, pilih **Lihat info** pada buku yang tersedia, lalu **Ajukan peminjaman**. Isi nama dan email, kemudian simpan kode pelacakan yang ditampilkan.
3. Masuk sebagai admin. Kredensial demo diberikan juri melalui formulir pengumpulan resmi.
4. Buka menu **Permohonan**. Klik **Verifikasi petugas** (tahap 1), lalu **Setujui sebagai pimpinan** (tahap 2) untuk menyelesaikan alur. Permohonan dapat ditolak dengan alasan opsional di tahap mana pun.
5. Kembali ke katalog dan masukkan kode di bagian **Cek status permohonan**. Persetujuan akhir otomatis membuat data anggota (jika belum ada) dan transaksi peminjaman selama 14 hari.

Permohonan yang menunggu keputusan akan menahan satu eksemplar agar tidak dipinjam oleh permohonan lain. Penolakan membebaskan stok kembali. Pengelola juga dapat mengelola buku, anggota, peminjaman, pengembalian, serta mengunduh atau memulihkan data contoh.

## Data dan batasan demo

Data disimpan di `localStorage` browser. Karena belum memakai backend, data dan status hanya tersedia di browser/perangkat yang sama; ini adalah simulasi frontend, bukan layanan multi-pengguna lintas perangkat. Gunakan **Unduh cadangan data** sebelum menghapus data browser. **Pulihkan data contoh** mengembalikan seluruh data demo.

## Teknologi dan aksesibilitas

- HTML5, CSS3, dan JavaScript tanpa dependensi eksternal.
- Layout responsif untuk desktop dan smartphone.
- Formulir memakai validasi browser dan pesan umpan balik; navigasi keyboard memiliki indikator fokus yang terlihat.

## Kesiapan pengumpulan AXIS 2026

Sebelum dikumpulkan, deploy situs pada hosting publik dan uji URL tanpa login tambahan. Ikuti struktur resmi [submission-template](https://github.com/axis-competition/submission-template), buat repositori GitHub publik, serta siapkan dokumen ringkasan 3–5 halaman dan video demonstrasi maksimal 3 menit. Cantumkan URL live, repositori, video, dan langkah mencoba alur utama pada berkas submission.
