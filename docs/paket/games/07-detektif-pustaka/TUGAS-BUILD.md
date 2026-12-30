# Tugas Build — Detektif Pustaka

Baca [KONSEP.md](KONSEP.md) dan lihat gambar di folder ini. Tandai setiap kotak setelah benar-benar diuji.

## Langkah
- [ ] Ajukan pertanyaan desain kepada pemilik dan catat jawabannya di `docs/PROGRES.md`.
- [ ] Buat proyek Vite + TypeScript + Three.js sesuai [TEKNIS.md](../../TEKNIS.md).
- [ ] Buat prototipe lokal: **Kasus 1–3, termasuk kasus Buku yang Hilang sesuai gambar**.
- [ ] Kirim screenshot preview HP pertama dan perbaiki berdasarkan tanggapan pemilik.
- [ ] Lengkapi **21 level** sebagai data JSON, termasuk musuh, bos atau tantangan, dan progresi.
- [ ] Tambahkan penyimpanan `semuaide_detective_v1`, power-up otomatis, hadiah buku, audio, dan semua layar UI.
- [ ] Jalankan daftar uji mobile dan perbaiki bug.
- [ ] Kirim screenshot preview HP final. Tunggu persetujuan jelas sebelum publikasi ke `semuaide/detektif-pustaka`.
- [ ] Setelah disetujui dan diterbitkan, siapkan integrasi portal dengan kategori **Santai & Puzzle** dan tampilkan preview portal.

## Kriteria penerimaan khusus
- [ ] Kasus 3 menampilkan judul Buku yang Hilang dan tujuh petunjuk; tuduhan benar dan salah memberi hasil sesuai aturan.
- [ ] Seluruh dialog, papan, dan petunjuk di 21 kasus berbahasa Indonesia; setiap kasus memiliki solusi yang dapat dicapai.
- [ ] Tombol Tuduh hanya aktif setelah syarat petunjuk terpenuhi, atau memberi penjelasan singkat jika belum.

## Kriteria penerimaan umum
- [ ] Minimal 20 level dapat dimainkan dari awal sampai akhir; total sesuai konsep: 21.
- [ ] Tampilan gameplay menyerupai gambar referensi dan mengikuti panduan visual.
- [ ] Seluruh teks untuk pemain berbahasa Indonesia.
- [ ] Semua karakter memiliki rambut atau aksesori; tidak ada karakter atau merek bajakan.
- [ ] Kontrol sentuh nyaman pada layar 360 × 640 dan 390 × 844.
- [ ] Power-up aktif otomatis tanpa pop-up yang menghentikan permainan.
- [ ] Hadiah buku memakai sampul asli; kalah tetap memberi 1 kartu sinopsis.
- [ ] Progres tersimpan dan hadiah tidak diberikan dua kali.
- [ ] `robots.txt` dan meta `noindex, nofollow` tersedia.
- [ ] `npm run build` dan tes berhasil tanpa error.
