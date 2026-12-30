# Tugas Build — Loper Kampung: BMX Koran Pagi

Baca [KONSEP.md](KONSEP.md) dan lihat gambar di folder ini. Tandai setiap kotak setelah benar-benar diuji.

## Langkah
- [x] Ajukan pertanyaan desain kepada pemilik dan catat jawabannya di `docs/PROGRES.md`.
- [x] Buat proyek Vite + TypeScript + Three.js sesuai [TEKNIS.md](../../TEKNIS.md).
- [x] Buat prototipe lokal: **Level 1–5, termasuk bos Darto, 4 musuh awal, 3 peningkatan**.
- [x] Kirim screenshot preview HP pertama dan perbaiki berdasarkan tanggapan pemilik.
- [x] Lengkapi **20 level** sebagai data JSON, termasuk musuh, bos atau tantangan, dan progresi.
- [x] Tambahkan penyimpanan `semuaide_loper_koran_v1`, power-up otomatis, hadiah buku, audio, dan semua layar UI.
- [x] Jalankan daftar uji mobile dan perbaiki bug.
- [ ] Kirim screenshot preview HP final. Tunggu persetujuan jelas sebelum publikasi ke `semuaide/loper-koran`.
- [ ] Setelah disetujui dan diterbitkan, siapkan integrasi portal dengan kategori **Aksi & Arkade** dan tampilkan preview portal.

## Kriteria penerimaan khusus
- [x] Koran yang masuk kotak pos, jatuh di teras, atau mengenai rumah bukan pelanggan memberi skor yang benar.
- [x] Lonceng menghentikan anjing selama 2 detik; Raka dapat menghindari becak dan skater.

## Kriteria penerimaan umum
- [x] Minimal 20 level dapat dimainkan dari awal sampai akhir; total sesuai konsep: 20.
- [x] Tampilan gameplay menyerupai gambar referensi dan mengikuti panduan visual.
- [x] Seluruh teks untuk pemain berbahasa Indonesia.
- [x] Semua karakter memiliki rambut atau aksesori; tidak ada karakter atau merek bajakan.
- [x] Kontrol sentuh nyaman pada layar 360 × 640 dan 390 × 844.
- [x] Power-up aktif otomatis tanpa pop-up yang menghentikan permainan.
- [x] Hadiah buku memakai sampul asli; kalah tetap memberi 1 kartu sinopsis.
- [x] Progres tersimpan dan hadiah tidak diberikan dua kali.
- [x] `robots.txt` dan meta `noindex, nofollow` tersedia.
- [x] `npm run build` dan tes berhasil tanpa error.
