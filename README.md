# LIBRAVA: Layanan Peminjaman & Persetujuan Perpustakaan

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** B. Organizational Management & Governance

**Tim:** LIBRAVA

**Perguruan Tinggi:** Universitas Islam Negeri Sultan Syarif Kasim Riau

**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek

Permohonan peminjaman buku di banyak perpustakaan masih dicatat manual. Pemohon tidak tahu sampai mana permohonannya diproses, satu eksemplar bisa dijanjikan kepada dua orang, dan alasan penolakan jarang tercatat.

LIBRAVA memindahkan proses itu ke web. Anggota perpustakaan mengajukan peminjaman dari katalog tanpa membuat akun, lalu memantau statusnya dengan kode permohonan. Pengelola memprosesnya dalam dua tahap: verifikasi petugas dan persetujuan pimpinan. Stok dicadangkan selama permohonan diproses, dan alasan penolakan yang diisi pengelola dapat dibaca pemohon.

## 2. Kategori Studi Kasus

**Kategori terpilih:** B. Organizational Management & Governance.

LIBRAVA mencakup pengajuan layanan, persetujuan berjenjang, dan pemantauan status administrasi, yaitu tiga hal yang menjadi fokus Kategori B.

## 3. Fitur Utama

| No. | Fitur | Peran pengguna | Keterangan |
| --- | --- | --- | --- |
| 1 | Katalog dan pencarian | Pemohon | Mencari judul, penulis, atau kategori, serta melihat ketersediaan stok |
| 2 | Pengajuan peminjaman | Pemohon | Mengisi nama dan email, lalu menerima kode permohonan |
| 3 | Pelacakan status | Pemohon | Melihat tahap terbaru atau alasan penolakan tanpa login |
| 4 | Persetujuan dua tahap | Pengelola | Verifikasi petugas, lalu persetujuan pimpinan; dapat ditolak di kedua tahap |
| 5 | Pencadangan stok | Sistem | Menahan satu eksemplar selama permohonan diproses dan melepasnya bila ditolak |
| 6 | Pengelolaan data | Pengelola | Mengelola buku, anggota, peminjaman, dan pengembalian |
| 7 | Cadangan data | Pengelola | Mengunduh data dalam format JSON dan memulihkan data contoh |

## 4. Teknologi yang Digunakan

- **Teknologi frontend:** HTML5, CSS3, dan JavaScript tanpa framework.
- **Sumber data:** data simulasi di `localStorage`; sesi login di `sessionStorage`.
- **Hosting:** Vercel.

## 5. Alur Pengguna

```mermaid
flowchart LR
    A[Diajukan] --> B[Verifikasi petugas]
    B --> C[Persetujuan pimpinan]
    C --> D[Disetujui: peminjaman terbentuk]
    B --> E[Ditolak]
    C --> E
```

**Mencoba alur utama:**

1. Buka website, pilih buku, lalu klik **Ajukan peminjaman**.
2. Isi nama dan email, lalu kirim. Kode permohonan otomatis terisi di bagian **Cek status permohonan**. Salin kode tersebut.
3. Klik **Masuk** dan gunakan akun demo juri.
4. Buka menu **Permohonan**, klik **Verifikasi petugas**, lalu **Setujui sebagai pimpinan**.
5. Buka menu **Peminjaman** untuk melihat transaksi yang terbentuk.
6. Klik **Keluar**, lalu masukkan kode tadi di **Cek status permohonan**. Statusnya menjadi disetujui.

Untuk mencoba penolakan, ulangi langkah 1 sampai 3, lalu klik **Tolak** dan isi alasannya.

> Gunakan browser yang sama untuk seluruh langkah, karena data tersimpan secara lokal di browser.

## 6. Menjalankan Karya

Tidak perlu instalasi, runtime, atau server. Cukup browser modern.

```bash
git clone https://github.com/mfahrilluthfi-create/LIBRAVA-PROJECT.git
```

Buka `index.html` di browser. Data contoh dimuat otomatis dan dapat dikembalikan lewat tombol **Pulihkan data contoh** di dashboard.

| Berkas | Isi |
| --- | --- |
| `index.html` | Struktur halaman publik, login, dan dashboard |
| `style.css` | Tampilan dan aturan responsif |
| `app.js` | Data contoh, logika alur, dan interaksi |

## 7. Pengujian Fungsional

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- |
| Buka menu utama | Halaman tujuan tampil | Beranda dan lima menu dashboard tampil | Lulus |
| Ajukan, verifikasi, setujui | Status disetujui | Status disetujui dan peminjaman terbentuk | Lulus |
| Tolak dengan alasan | Alasan tampil ke pemohon | Alasan tampil pada cek status | Lulus |
| Kirim form kosong | Form tidak terkirim | Validasi menahan pengiriman | Lulus |
| Kode permohonan salah | Pesan jelas | Pesan "tidak ditemukan" tampil | Lulus |
| Pinjam lebih dari 14 hari | Ditolak sistem | Pesan batas 14 hari tampil | Lulus |
| Navigasi papan ketik | Fokus dapat diikuti | Fokus tetap di dalam dialog; Esc menutup dialog | Lulus |
| Tampilan mobile | Antarmuka responsif | Lebar 360, 390, dan 430 px tanpa gulir horizontal halaman | Lulus |

## 8. Tautan Karya

- **Website yang sudah di-deploy:** https://librava-project.vercel.app/
- **Repository source code:** https://github.com/mfahrilluthfi-create/LIBRAVA-PROJECT
- **Video demo (maksimal 3 menit):** [https://youtu.be/__36qRROOC8?si=eLT-fF7ESy4i-wIA]
- **Dokumen ringkasan PDF (3 sampai 5 halaman):** [docs/LIBRAVA-Ringkasan-Karya.pdf](docs/LIBRAVA-Ringkasan-Karya.pdf)

## 9. Akun Demonstrasi untuk Juri

Kredensial akun demo dikirim melalui formulir pengumpulan resmi.

## 10. Tim Pengembang

- M. Fahril Luthfi (Ketua)
- Nazwa Azzahra
- Aura Putri Natasya

## 11. Lisensi dan Atribusi

Karya ini dibuat untuk AXIS 2026. Aplikasi tidak memakai library atau font pihak ketiga, dan ikon SVG ditulis langsung di kode. Judul dan nama penulis buku digunakan sebagai data contoh; hak ciptanya tetap milik masing-masing pemegang hak.

## Batasan

Data hanya tersimpan di browser yang dipakai, sehingga tidak tersinkron antarperangkat. Pada versi demo, satu akun admin menjalankan kedua tahap persetujuan.
