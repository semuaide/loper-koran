# Urutan Pengerjaan

Urutan ini adalah **usulan**. Kerjakan game yang dipilih pemilik terlebih dahulu. Bangun **satu game sampai selesai** sebelum memulai game berikutnya, kecuali pemilik meminta lain.

Rencana sebelumnya: **Kopi Tycoon** (tidak ada dalam paket ini) dibangun lebih dahulu setelah kuota reset pada Kamis, 31 Desember 2026 pukul 20.30 WIB. Tanyakan kepada pemilik apakah Kopi Tycoon tetap didahulukan.

## Tahap 0 — Fondasi
Kerjakan bersama game pertama, lalu gunakan ulang:
- Proyek Vite, renderer, kamera, input sentuh, pengaturan kualitas.
- Menu, jeda, hasil menang/kalah, koleksi buku, penyimpanan, audio.
- Skrip pemeriksaan rilis untuk robots.txt, meta noindex, dan tautan terlarang.

## Urutan game
| Urutan | Game | Lingkup prototipe lokal untuk preview pertama | Total level v1 | Alasan |
|---|---|---|---|---|
| 1 | [Loper Kampung: BMX Koran Pagi](games/06-loper-koran/KONSEP.md) | Level 1–5, termasuk bos Darto, 4 musuh awal, 3 peningkatan | 20 | Mekanik lajur sederhana; cocok untuk membangun fondasi bersama. |
| 2 | [Detektif Pustaka](games/07-detektif-pustaka/KONSEP.md) | Kasus 1–3, termasuk kasus Buku yang Hilang sesuai gambar | 21 | Tidak membutuhkan fisika aksi; menguji dialog, investigasi, dan hadiah buku. |
| 3 | [Mancing Nusantara](games/10-mancing-nusantara/KONSEP.md) | Danau Pagi dan Dermaga Kampung, kontrol lempar dan tarik, koleksi ikan, beberapa pelayaran awal | 27 | Mekanik inti singkat dan mudah diuji di HP. |
| 4 | [Candi Hilang](games/11-candi-hilang/KONSEP.md) | Dunia 1: level 1-1 sampai 1-5, uji visual level 1-7, dan bos Raja Kumbang | 32 | Membangun pengontrol platformer 3D. |
| 5 | [Kancil Cilik dan Candi Rimba](games/01-kancil-rimba/KONSEP.md) | Level 1–4, termasuk peti buah dan pengejaran batu, 3 musuh awal | 20 | Memakai ulang pengontrol lompat dan kamera pengejar. |
| 6 | [Tower Defense Hutan](games/08-tower-defense-hutan/KONSEP.md) | Level 1-1 sampai 1-8, ketiga menara, 3 jenis musuh, bos dunia 1 | 40 | Menambah sistem grid, gelombang, dan ekonomi. |
| 7 | [Benteng Mainan: Tank Kecil](games/02-benteng-mainan/KONSEP.md) | Level 1–5, termasuk bos 1, 3 jenis musuh, 3 jenis dinding | 20 | Memakai ulang grid dan proyektil. |
| 8 | [Sayap Nusantara (nama lama: Galaksi Tembak)](games/12-sayap-nusantara/KONSEP.md) | Level 1–5, termasuk bos pertama, 1 pesawat, 3 jenis musuh | 20 | Memakai ulang proyektil, gelombang, dan bos. |
| 9 | [Pasukan Rimba: Tirta dan Arka](games/05-pasukan-rimba/KONSEP.md) | Level 1–5, 2 karakter, pendamping AI, 3 senjata, 4 musuh, 1 bos | 20 | Pertempuran dengan dua karakter dan AI pendamping. |
| 10 | [Jagoan Malam Jakarta](games/04-jagoan-malam-jakarta/KONSEP.md) | Level 1–5, 2 petarung, 4 jenis musuh, 3 senjata, bos 1 | 20 | Membutuhkan animasi kombo dan AI jarak dekat. |
| 11 | [Gas Puncak: Rival Lereng Nusantara](games/03-gas-puncak/KONSEP.md) | Level 1–5, 2 motor, 3 jenis rival, bos 1 | 20 | Membutuhkan lintasan spline dan AI balapan. |
| 12 | [Pemburu Pola](games/09-pemburu-pola/KONSEP.md) | Level 1–5 Kota Grafika dan satu adegan uji Pelabuhan Kripto serta bos | 65 | Konten terbesar: 65 level, generator grafik, dan tiga kota. |

## Batas versi
- **Prototipe lokal:** sebagian level, hanya untuk mengumpulkan masukan pemilik. Jangan dipublikasikan.
- **v1 untuk rilis:** seluruh level dasar dalam tabel, minimal 20 level. Beberapa dokumen lama menyebut MVP dengan kurang dari 20 level; anggap bagian itu sebagai prototipe lokal. Setiap rilis publik pertama harus memiliki minimal 20 level, semua fitur wajib, dan hadiah buku.
- **Pemburu Pola v1:** kampanye utama 20 level, bos akhir, dan ensiklopedia dasar. Karena pemilik memilih gambar kripto dan bos, buat satu adegan uji Pelabuhan Kripto sejak awal agar tampilannya dapat dinilai. Pelabuhan Kripto lengkap (20 level) dan Kota Bursa (20 level) dibuat setelah v1 sesuai rencana rilis di dokumen Pemburu Pola. Jika pemilik ingin Pelabuhan Kripto langsung tersedia, ubah urutan setelah bertanya.
- **Setelah v1:** co-op online, mode tanpa akhir, editor peta, papan skor online, dan kosmetik tambahan. Jangan membuat server untuk v1.

## Pekerjaan akhir setiap game
1. Mainkan seluruh level dan perbaiki bug.
2. Bandingkan screenshot dengan gambar referensi.
3. Kirim preview HP kepada pemilik.
4. Setelah disetujui, publikasikan di **semuaide** dan tambahkan ke portal.
5. Catat hasilnya di `docs/PROGRES.md`.
