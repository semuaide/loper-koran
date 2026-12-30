# Tugas Build — Tower Defense Hutan

Baca [KONSEP.md](KONSEP.md) dan lihat gambar di folder ini. Tandai setiap kotak setelah benar-benar diuji.

## Langkah
- [ ] Ajukan pertanyaan desain kepada pemilik dan catat jawabannya di `docs/PROGRES.md`.
- [ ] Buat proyek Vite + TypeScript + Three.js sesuai [TEKNIS.md](../../TEKNIS.md).
- [ ] Buat prototipe lokal: **Level 1-1 sampai 1-8, ketiga menara, 3 jenis musuh, bos dunia 1**.
- [ ] Kirim screenshot preview HP pertama dan perbaiki berdasarkan tanggapan pemilik.
- [ ] Lengkapi **40 level** sebagai data JSON, termasuk musuh, bos atau tantangan, dan progresi.
- [ ] Tambahkan penyimpanan `semuaide_tower_defense_v1`, power-up otomatis, hadiah buku, audio, dan semua layar UI.
- [ ] Jalankan daftar uji mobile dan perbaiki bug.
- [ ] Kirim screenshot preview HP final. Tunggu persetujuan jelas sebelum publikasi ke `semuaide/tower-defense-hutan`.
- [ ] Setelah disetujui dan diterbitkan, siapkan integrasi portal dengan kategori **Santai & Puzzle** dan tampilkan preview portal.

## Kriteria penerimaan khusus
- [ ] Ketiga menara dapat dibangun dengan biaya 150, 200, dan 250; koin berkurang dengan benar dan menara tidak bisa dibangun jika koin kurang.
- [ ] Tombol x2, jeda, upgrade, jual, dan prioritas target berfungsi.
- [ ] Level 4-8 menjalankan 20 gelombang dan menampilkan bos golem batu pada gelombang terakhir.

## Kriteria penerimaan umum
- [ ] Minimal 20 level dapat dimainkan dari awal sampai akhir; total sesuai konsep: 40.
- [ ] Tampilan gameplay menyerupai gambar referensi dan mengikuti panduan visual.
- [ ] Seluruh teks untuk pemain berbahasa Indonesia.
- [ ] Semua karakter memiliki rambut atau aksesori; tidak ada karakter atau merek bajakan.
- [ ] Kontrol sentuh nyaman pada layar 360 × 640 dan 390 × 844.
- [ ] Power-up aktif otomatis tanpa pop-up yang menghentikan permainan.
- [ ] Hadiah buku memakai sampul asli; kalah tetap memberi 1 kartu sinopsis.
- [ ] Progres tersimpan dan hadiah tidak diberikan dua kali.
- [ ] `robots.txt` dan meta `noindex, nofollow` tersedia.
- [ ] `npm run build` dan tes berhasil tanpa error.
